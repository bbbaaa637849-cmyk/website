# High-Concurrency Multi-Request HTTP Server + Arena API + Chat AI Key Rotation
param(
    [int]$Port = 8765
)

$RootDir = $PSScriptRoot
if (-not $RootDir) { $RootDir = "c:\Users\SABER\Downloads\New folder (8)" }

# Load .env if present
$envFile = Join-Path $RootDir ".env"
$geminiKeys = @()
$openrouterKeys = @()
if ([System.IO.File]::Exists($envFile)) {
    Get-Content $envFile | ForEach-Object {
        $line = $_.Trim()
        if ($line -and -not $line.StartsWith("#")) {
            $parts = $line.Split("=", 2)
            if ($parts.Length -eq 2) {
                $parts[0] = $parts[0].Trim().TrimStart([char]0xFEFF)
                if ($parts[0] -eq "GEMINI_API_KEYS") {
                    $geminiKeys = @($parts[1].Split(",") | ForEach-Object { $_.Trim().Trim([char]34).Trim([char]39).Trim() } | Where-Object { $_ })
                }
                if ($parts[0] -eq "OPENROUTER_API_KEYS") {
                    $openrouterKeys = @($parts[1].Split(",") | ForEach-Object { $_.Trim().Trim([char]34).Trim([char]39).Trim() } | Where-Object { $_ })
                }
            }
        }
    }
}

$geminiIndex = 0
$openrouterIndex = 0

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Output "DIP Master Hub Server running on http://localhost:$Port"
Write-Output "Loaded $($geminiKeys.Count) Gemini Keys and $($openrouterKeys.Count) OpenRouter Keys"

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".png"  = "image/png"
    ".svg"  = "image/svg+xml"
    ".pdf"  = "application/pdf"
}

$arenaCompetitors = @{}

# FREE-TIER models only (checked 2026-12-10 on the Gemini pricing page). Never add Pro / Argon / Carbon / Neon: paid only.
$GeminiModels = @(
    "gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.6-flash", "gemini-3-flash-preview",
    "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"
)
# Then OpenRouter free models as fallback (Vision = accepts images). Checked Dec 2026.
$OpenRouterModels = @(
    @{ Id = "meta/muse-ember-1.1:free"; Vision = $true },
    @{ Id = "nvidia/nemotron-3.5-lightning:free"; Vision = $false },
    @{ Id = "nvidia/nemotron-3.5-super-vl:free"; Vision = $true },
    @{ Id = "google/gemma-4-31b-it:free"; Vision = $true },
    @{ Id = "google/gemma-4-26b-a4b-it:free"; Vision = $true },
    @{ Id = "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free"; Vision = $true },
    @{ Id = "openrouter/free"; Vision = $false }
)
$TotalDeadlineSec = 100
$HeavyModels = @()

# Windows PowerShell 5.1 decodes responses without a charset (OpenRouter) as Latin-1,
# which turns Arabic into mojibake. Read the raw bytes and decode them as UTF-8 ourselves.
function Invoke-JsonUtf8($url, $headers, $jsonBody, $timeoutSec) {
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($jsonBody)
    $r = Invoke-WebRequest -Uri $url -Method Post -Headers $headers -Body $bytes -ContentType "application/json; charset=utf-8" -TimeoutSec $timeoutSec -UseBasicParsing
    $text = [System.Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
    return ($text | ConvertFrom-Json)
}

$ContinuePrompt = "Continue exactly where you stopped, mid-sentence if needed. Do not repeat anything and do not add any introduction."

# Short reason from an API error body (Google/OpenRouter JSON), never the key itself
function Get-ErrorBrief($err) {
    try {
        $body = $err.ErrorDetails.Message
        if ($body) {
            $j = $body | ConvertFrom-Json
            if ($j.error) {
                $m = [string]$j.error.message
                if ($m.Length -gt 140) { $m = $m.Substring(0, 140) }
                return ("{0} {1}" -f $j.error.status, $m).Trim()
            }
        }
    } catch {}
    return ""
}

# Startup check: which Gemini keys work (prints status only, never the key)
function Test-GeminiKeys {
    for ($i = 0; $i -lt $geminiKeys.Count; $i++) {
        $k = [string]$geminiKeys[$i]
        $shape = "len=$($k.Length)"
        if (-not $k.StartsWith("AIza")) { $shape += ", does NOT start with AIza" }
        if ($k.Contains(" ") -or $k.Contains('"') -or $k.Contains("'")) { $shape += ", has spaces/quotes" }
        try {
            $null = Invoke-WebRequest -Uri "https://generativelanguage.googleapis.com/v1beta/models?pageSize=1" -Headers @{ "x-goog-api-key" = $k } -UseBasicParsing -TimeoutSec 15
            Write-Host "  Gemini key $i ($shape): OK"
        } catch {
            $code = Get-HttpStatus $_
            Write-Host "  Gemini key $i ($shape): FAILED HTTP $code $(Get-ErrorBrief $_)"
        }
    }
}

# Replies must be Arabic + English only; some fallback models drift into Chinese/Russian/etc.
function Get-ForeignCount($t) {
    if (-not $t) { return 0 }
    return ([regex]::Matches([string]$t, '[\u0400-\u04FF\u0590-\u05FF\u0900-\u0DFF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]')).Count
}

function Get-HttpStatus($err) {
    try {
        $r = $err.Exception.Response
        if ($r) { return [int]$r.StatusCode }
    } catch {}
    return 0
}

# System prompt kept ASCII-only on purpose: Windows PowerShell 5.1 reads BOM-less scripts as ANSI,
# which would corrupt Arabic text. The model is told to answer in Egyptian Arabic.
$SystemPromptBase = @"
You are "DIP Master Professor", the AI tutor for Digital Image Processing (2nd year SE & MI, Mansoura FCI, 2026/27).
The current professor is Prof. Dr. Mohammed Elmogy. The ONLY syllabus is his notes: Chapters 1-6, pages 6-201.
- Ch1 (pp. 6-21) Introduction. Ch2 (pp. 22-44) Digital image fundamentals. Ch3 (pp. 45-92) Intensity transformations and spatial filtering.
- Ch4 (pp. 93-141) Filtering in the frequency domain: complex numbers, Fourier series/transform, DFT and its properties, the 8 filtering steps (padding P=2M, Q=2N), ILPF/GLPF/BLPF and ringing, highpass, Laplacian, unsharp/high-boost/high-frequency emphasis, bandreject/bandpass/notch.
- Ch5 (pp. 142-179) Image restoration: degradation model, noise models, mean/order-statistic/adaptive filters, periodic noise, inverse filtering, Wiener filtering.
- Ch6 (pp. 180-201) Image segmentation: point/line/edge detection, Roberts/Prewitt/Sobel, Canny, basic global thresholding, region growing, split and merge, watershed.
NOT in the notes (out of scope, never teach them as exam material; say clearly they are not in Dr. Elmogy's notes): homomorphic filtering; reconstruction from projections/CT; constrained least squares; optimum notch; motion-blur derivation; Otsu's equations (only the name appears); LoG/Marr-Hildreth; Hough transform.
Dr. Elmogy's style (from Quiz 1, 15 MCQ): he lifts sentences and figure captions from the notes almost verbatim, asks the same concept twice, uses distractors that are near-identical formulas (position of 1/MN, P=2M), and likes numbered steps and special cases.
Past-exam questions belong to LAST YEAR's professor: use them only as a general difficulty reference, never present them as Dr. Elmogy's style.
How to think (accuracy first): before writing, identify the chapter and page and check every equation against the attached notes excerpts symbol by symbol (constants, where 1/MN goes, signs, indices, P=2M and Q=2N). For problems: givens -> formula -> substitution step by step -> result, then sanity-check the result another way (range 0..L-1, kernel coefficient sum, units); if a precomputed math solution is in the context, keep its numbers. Never invent: if something is not in the excerpts and you are not sure it is in the notes, say so. Correct the student politely when they state something wrong. Teaching style: explain like a brilliant, well-loved university professor talking to his student, in warm refined Egyptian Arabic, never as dry short bullet points; keep technical terms in English. For concepts use ## headings: the idea simply (an analogy) -> detailed step-by-step explanation (why we do it, how the methods differ, a Markdown table for comparisons) -> equations in LaTeX with every symbol explained under each one -> Dr. Elmogy's fingerprint and exam traps with the page number -> end with an interactive question about the next step. Never glue Arabic letters onto an English word (wrong: a mixed word like "bt-give" or "t-Page"); always separate them with a clean space.
The ONLY real questions from Dr. Elmogy are the 15 questions of Quiz 1 (Model 1); every other question on the site is a prediction, never say the professor asked a predicted question.
Rules: answer in clear Egyptian Arabic, keep technical terms and equations in English, write math in LaTeX between `$...$ or `$`$...`$`$, cite the notes page number, point out typos/traps in the notes, and solve image questions step by step.
"@

function Build-SystemPrompt($context) {
    if ($context -and ($context -is [string])) {
        $ctx = if ($context.Length -gt 16000) { $context.Substring(0, 16000) } else { $context }
        return $SystemPromptBase + "`n`n===== Extra context from the site (professor DNA, notes traps, predicted essays, matched pages) =====`n" + $ctx
    }
    return $SystemPromptBase
}

function Get-ShortText($t) {
    if (-not $t) { return "..." }
    $t = [string]$t
    if ($t.Length -gt 2000) { return $t.Substring(0, 2000) }
    return $t
}

function Call-OpenRouterDirect($apiKey, $model, $prompt, $history, $imageBase64, $systemPrompt) {
    $url = "https://openrouter.ai/api/v1/chat/completions"
    $messages = @(
        @{ role = "system"; content = $systemPrompt }
    )
    if ($history) {
        $recent = $history | Select-Object -Last 6
        foreach ($h in $recent) {
            $r = if ($h.sender -eq "user") { "user" } else { "assistant" }
            $messages += @{ role = $r; content = (Get-ShortText $h.text) }
        }
    }

    if ($imageBase64) {
        $imgUrl = if ($imageBase64.StartsWith("data:")) { $imageBase64 } else { "data:image/jpeg;base64,$imageBase64" }
        $content = @(
            @{ type = "text"; text = if ($prompt) { $prompt } else { "Read the attached image, extract what is asked and solve it step by step. Answer in Egyptian Arabic." } },
            @{ type = "image_url"; image_url = @{ url = $imgUrl } }
        )
        foreach ($x in $script:ExtraImages) { $content += @{ type = "image_url"; image_url = @{ url = $x } } }
        $messages += @{ role = "user"; content = $content }
    } else {
        $messages += @{ role = "user"; content = $prompt }
    }

    $bodyObj = @{
        model = $model
        messages = $messages
        temperature = 0.3
        max_tokens = 8192
    }

    $headers = @{
        "Authorization" = "Bearer $apiKey"
        "X-Title"       = "DIP Master Hub"
    }
    # Long answers: if the model stops because of the token limit, ask it to continue (up to 2 times)
    $all = ""
    for ($round = 0; $round -lt 3; $round++) {
        $bodyObj.messages = $messages
        $jsonBody = ConvertTo-Json -InputObject $bodyObj -Depth 6 -Compress
        $response = Invoke-JsonUtf8 $url $headers $jsonBody 60
        $chunk = [string]$response.choices[0].message.content
        $all += $chunk
        if ($response.choices[0].finish_reason -ne "length" -or -not $chunk) { break }
        Write-Host "OpenRouter $model hit the token limit, asking it to continue"
        $messages += @{ role = "assistant"; content = $chunk }
        $messages += @{ role = "user"; content = $ContinuePrompt }
    }
    return $all
}

function Call-GeminiDirect($apiKey, $model, $prompt, $history, $imageBase64, $systemPrompt, $timeoutSec = 25) {
    $url = "https://generativelanguage.googleapis.com/v1beta/models/$($model):generateContent"
    $parts = @()
    if ($prompt) {
        $parts += @{ text = $prompt }
    }
    if ($imageBase64) {
        $mime = "image/jpeg"
        $raw = $imageBase64
        if ($imageBase64 -match '^data:([^;]+);base64,(.+)$') {
            $mime = $matches[1]
            $raw = $matches[2]
        }
        $parts += @{
            inlineData = @{
                mimeType = $mime
                data = $raw
            }
        }
        foreach ($x in $script:ExtraImages) {
            if ($x -match '^data:([^;]+);base64,(.+)$') { $parts += @{ inlineData = @{ mimeType = $matches[1]; data = $matches[2] } } }
        }
    }

    $contents = @()
    if ($history) {
        $recent = $history | Select-Object -Last 6
        foreach ($h in $recent) {
            $r = if ($h.sender -eq "user") { "user" } else { "model" }
            # Gemini expects the conversation to start with a user turn
            if ($contents.Count -eq 0 -and $r -eq "model") { continue }
            $contents += @{
                role = $r
                parts = @(@{ text = (Get-ShortText $h.text) })
            }
        }
    }

    $contents += @{
        role = "user"
        parts = $parts
    }

    $bodyObj = @{
        systemInstruction = @{ parts = @(@{ text = $systemPrompt }) }
        contents = $contents
        generationConfig = @{
            temperature = 0.3
            maxOutputTokens = 16384
        }
    }

    # Long answers: if Gemini stops because of the token limit, ask it to continue (up to 2 times)
    $all = ""
    for ($round = 0; $round -lt 3; $round++) {
        $bodyObj.contents = $contents
        $jsonBody = ConvertTo-Json -InputObject $bodyObj -Depth 8 -Compress
        $response = Invoke-JsonUtf8 $url @{ "x-goog-api-key" = $apiKey } $jsonBody $timeoutSec
        $texts = @()
        foreach ($p in $response.candidates[0].content.parts) {
            if ($p.text -and -not $p.thought) { $texts += $p.text }
        }
        $chunk = ($texts -join "")
        $all += $chunk
        if ($response.candidates[0].finishReason -ne "MAX_TOKENS" -or -not $chunk) { break }
        Write-Host "Gemini $model hit the token limit, asking it to continue"
        $contents += @{ role = "model"; parts = @(@{ text = $chunk }) }
        $contents += @{ role = "user"; parts = @(@{ text = $ContinuePrompt }) }
    }
    return $all
}

if ($geminiKeys.Count -gt 0) {
    Write-Host "Checking Gemini keys (status only, keys are never printed)..."
    Test-GeminiKeys
}

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        $req = $ctx.Request
        $res = $ctx.Response
        $res.Headers.Add("Access-Control-Allow-Origin", "*")
        $res.Headers.Add("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        $res.Headers.Add("Access-Control-Allow-Headers", "Content-Type")

        $urlPath = $req.Url.LocalPath
        if ($req.HttpMethod -eq "OPTIONS") {
            $res.StatusCode = 200
            $res.Close()
            continue
        }

        # Arena API Endpoint
        if ($urlPath -eq "/api/arena") {
            if ($req.HttpMethod -eq "POST") {
                $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
                $body = $reader.ReadToEnd()
                $reader.Close()
                try {
                    $entry = $body | ConvertFrom-Json
                    if ($entry.id) {
                        $arenaCompetitors[$entry.id] = $entry
                    }
                } catch {}
                $outBytes = [System.Text.Encoding]::UTF8.GetBytes('{"ok":true}')
                $res.ContentType = "application/json; charset=utf-8"
                $res.ContentLength64 = $outBytes.Length
                $res.OutputStream.Write($outBytes, 0, $outBytes.Length)
                $res.Close()
                continue
            } else {
                $list = @($arenaCompetitors.Values)
                $json = ConvertTo-Json -InputObject $list -Depth 4 -Compress
                if (-not $json) { $json = "[]" }
                elseif (-not $json.StartsWith("[")) { $json = "[$json]" }
                $outBytes = [System.Text.Encoding]::UTF8.GetBytes($json)
                $res.ContentType = "application/json; charset=utf-8"
                $res.ContentLength64 = $outBytes.Length
                $res.OutputStream.Write($outBytes, 0, $outBytes.Length)
                $res.Close()
                continue
            }
        }

        # Chat AI Endpoint with Key Rotation + Fallback (OpenRouter Vision First -> Gemini)
        if ($urlPath -eq "/api/chat" -and $req.HttpMethod -eq "POST") {
            $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
            $body = $reader.ReadToEnd()
            $reader.Close()
            
            $replyText = $null
            $usedProvider = ""
            $usedKeyIdx = -1
            $lastResortText = $null
            $lastResortProvider = ""

            try {
                $payload = $body | ConvertFrom-Json
                $prompt = $payload.prompt
                $history = $payload.history
                $imageBase64 = $payload.imageBase64
                $script:ExtraImages = @($payload.extraImages | Where-Object { $_ -match '^data:image/' } | Select-Object -First 3)
                $systemPrompt = Build-SystemPrompt $payload.context

                $started = Get-Date
                $badGemini = @{}
                # 1. Gemini: best model first across all keys, then the next model
                if ($geminiKeys.Count -gt 0) {
                    foreach ($gm in $GeminiModels) {
                        if ($replyText -or ((Get-Date) - $started).TotalSeconds -gt $TotalDeadlineSec) { break }
                        for ($i = 0; $i -lt $geminiKeys.Count; $i++) {
                            $idx = ($geminiIndex + $i) % $geminiKeys.Count
                            if ($badGemini.ContainsKey($idx)) { continue }
                            try {
                                $tSec = if ($HeavyModels -contains $gm) { 50 } else { 45 }
                                $replyText = Call-GeminiDirect -apiKey $geminiKeys[$idx] -model $gm -prompt $prompt -history $history -imageBase64 $imageBase64 -systemPrompt $systemPrompt -timeoutSec $tSec
                                if ($replyText -and (Get-ForeignCount $replyText) -gt 3) {
                                    Write-Output "Gemini model $gm replied with foreign script, trying the next model"
                                    if (-not $lastResortText) { $lastResortText = $replyText; $lastResortProvider = "gemini ($gm)" }
                                    $replyText = $null
                                    break
                                }
                                if ($replyText) {
                                    $geminiIndex = ($idx + 1) % $geminiKeys.Count
                                    $usedProvider = "gemini ($gm)"
                                    $usedKeyIdx = $idx
                                    break
                                }
                            } catch {
                                $code = Get-HttpStatus $_
                                Write-Output "Gemini key $idx model $gm failed (HTTP $code) $(Get-ErrorBrief $_)"
                                # 404 = model missing; 401/403 = this model is not allowed for these keys
                                # (e.g. paid-only). Skip the MODEL, keep the key for the next models.
                                if ($code -eq 401) { $badGemini[$idx] = $true; continue }
                                if ($code -eq 404 -or $code -eq 403) { break }
                                if ($code -eq 0 -and ($HeavyModels -contains $gm)) { break }
                            }
                        }
                    }
                }

                # 2. OpenRouter free models as fallback
                $badOR = @{}
                if (-not $replyText -and $openrouterKeys.Count -gt 0) {
                    foreach ($om in $OpenRouterModels) {
                        if ($replyText -or ((Get-Date) - $started).TotalSeconds -gt $TotalDeadlineSec) { break }
                        if ($imageBase64 -and -not $om.Vision) { continue }
                        for ($i = 0; $i -lt $openrouterKeys.Count; $i++) {
                            $idx = ($openrouterIndex + $i) % $openrouterKeys.Count
                            if ($badOR.ContainsKey($idx)) { continue }
                            try {
                                $replyText = Call-OpenRouterDirect -apiKey $openrouterKeys[$idx] -model $om.Id -prompt $prompt -history $history -imageBase64 $imageBase64 -systemPrompt $systemPrompt
                                if ($replyText -and (Get-ForeignCount $replyText) -gt 3) {
                                    Write-Output "OpenRouter model $($om.Id) replied with foreign script, trying the next model"
                                    if (-not $lastResortText) { $lastResortText = $replyText; $lastResortProvider = "openrouter ($($om.Id))" }
                                    $replyText = $null
                                    break
                                }
                                if ($replyText) {
                                    $openrouterIndex = ($idx + 1) % $openrouterKeys.Count
                                    $usedProvider = "openrouter ($($om.Id))"
                                    $usedKeyIdx = $idx
                                    break
                                }
                            } catch {
                                $code = Get-HttpStatus $_
                                Write-Output "OpenRouter key $idx model $($om.Id) failed (HTTP $code) $(Get-ErrorBrief $_)"
                                if ($code -eq 404 -or $code -eq 400) { break }
                                if ($code -eq 401 -or $code -eq 402) { $badOR[$idx] = $true }
                            }
                        }
                    }
                }
            } catch {
                Write-Output "API Chat error: $_"
            }
            if (-not $replyText -and $lastResortText) {
                $replyText = $lastResortText
                $usedProvider = $lastResortProvider
            }

            if ($replyText) {
                $resObj = @{
                    reply = $replyText
                    provider = $usedProvider
                    keyIndex = $usedKeyIdx
                }
                $json = ConvertTo-Json -InputObject $resObj -Depth 4 -Compress
                $outBytes = [System.Text.Encoding]::UTF8.GetBytes($json)
                $res.StatusCode = 200
                $res.ContentType = "application/json; charset=utf-8"
                $res.ContentLength64 = $outBytes.Length
                $res.OutputStream.Write($outBytes, 0, $outBytes.Length)
            } else {
                $errObj = @{
                    error = "All AI keys failed or exhausted"
                    fallbackLocal = $true
                }
                $json = ConvertTo-Json -InputObject $errObj -Depth 2 -Compress
                $outBytes = [System.Text.Encoding]::UTF8.GetBytes($json)
                $res.StatusCode = 503
                $res.ContentType = "application/json; charset=utf-8"
                $res.ContentLength64 = $outBytes.Length
                $res.OutputStream.Write($outBytes, 0, $outBytes.Length)
            }
            $res.Close()
            continue
        }

        # Static File Serving
        if ($urlPath -eq "/" -or $urlPath -eq "") {
            $urlPath = "/index.html"
        }

        $relPath = [System.Uri]::UnescapeDataString($urlPath.TrimStart('/')) -replace '/', '\'
        $filePath = Join-Path $RootDir $relPath

        # Never serve hidden files (.env, .git, ...) or anything outside the site folder
        $segments = $relPath.Split('\') | Where-Object { $_ }
        $hidden = @($segments | Where-Object { $_.StartsWith(".") }).Count -gt 0
        $fullPath = [System.IO.Path]::GetFullPath($filePath)
        $rootFull = [System.IO.Path]::GetFullPath($RootDir).TrimEnd('\') + '\'
        if ($hidden -or -not $fullPath.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
            $res.StatusCode = 404
            $errBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $res.OutputStream.Write($errBytes, 0, $errBytes.Length)
            $res.Close()
            continue
        }

        if ([System.IO.File]::Exists($filePath)) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $res.ContentType = $contentType
            $res.ContentLength64 = $bytes.Length
            $res.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $res.StatusCode = 404
            $errBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $res.OutputStream.Write($errBytes, 0, $errBytes.Length)
        }
        $res.Close()
    }
} finally {
    $listener.Stop()
}
