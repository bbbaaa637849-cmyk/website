$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$studyHtmlDir = 'C:\Users\SABER\Downloads\New folder (8)\study_html'
$studyPdfDir  = 'C:\Users\SABER\Downloads\New folder (8)\study_pdfs'
$tempProfile  = 'C:\Users\SABER\AppData\Local\Temp\edge_pdf_render'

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
    Write-Output "Rendering $($f.Pdf)..."

    # Edge headless command with --no-pdf-header-footer and virtual time budget for KaTeX rendering
    $args = @(
        "--headless=new",
        "--disable-gpu",
        "--user-data-dir=`"$tempProfile`"",
        "--no-pdf-header-footer",
        "--virtual-time-budget=4000",
        "--run-all-compositor-stages-before-draw",
        "--print-to-pdf=`"$outPdf`"",
        "`"$inUrl`""
    )

    $p = Start-Process -FilePath $edge -ArgumentList $args -PassThru -Wait
    if (Test-Path $outPdf) {
        $len = (Get-Item $outPdf).Length
        Write-Output " -> OK! Size: $len bytes"
    } else {
        Write-Output " -> FAILED!"
    }
}
