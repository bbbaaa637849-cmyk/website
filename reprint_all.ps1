$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$studyHtmlDir = 'C:\Users\SABER\Downloads\New folder (8)\study_html'
$studyPdfDir  = 'C:\Users\SABER\Downloads\New folder (8)\study_pdfs'

# Terminate edge processes holding files if any
Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'msedge.exe' -and $_.CommandLine -like '*headless*' } | ForEach-Object {
    Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue
}
Start-Sleep -Milliseconds 800

$files = @(
    @{ Html = '01_SOS_Crash_Course.html';            Pdf = '01_SOS_Zero_Prep_Crash_Course.pdf' },
    @{ Html = '02_Comprehensive_Deep_Dive.html';     Pdf = '02_Comprehensive_Deep_Dive_Guide.pdf' },
    @{ Html = '03_Formulas_and_Solved_Problems.html'; Pdf = '03_Formulas_and_Solved_Problems_Bank.pdf' },
    @{ Html = '04_Past_Exams_and_Tricks.html';        Pdf = '04_Past_Exams_and_Tricks_Mastery.pdf' },
    @{ Html = '05_One_Page_Cheat_Sheets.html';       Pdf = '05_One_Page_Cheat_Sheets_Pack.pdf' }
)

foreach ($f in $files) {
    $inHtml = Join-Path $studyHtmlDir $f.Html
    $outPdf = Join-Path $studyPdfDir  $f.Pdf
    $inUrl  = "file:///$($inHtml.Replace('\', '/'))"
    Write-Output "Printing $($f.Pdf)..."

    $rnd = Get-Random -Minimum 1000 -Maximum 9999
    $tempProf = "C:\Users\SABER\AppData\Local\Temp\edge_pdf_$rnd"

    $proc = Start-Process -FilePath $edge -ArgumentList "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=3000", "--user-data-dir=`"$tempProf`"", "--print-to-pdf=`"$outPdf`"", "`"$inUrl`"" -PassThru -Wait
    $item = Get-Item $outPdf -ErrorAction SilentlyContinue
    if ($item) {
        Write-Output "  -> SUCCESS: $($item.Length) bytes (Modified: $($item.LastWriteTime))"
    } else {
        Write-Output "  -> FAILED"
    }
}
