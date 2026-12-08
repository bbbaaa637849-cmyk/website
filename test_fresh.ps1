$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$inHtml = 'C:\Users\SABER\Downloads\New folder (8)\study_html\01_SOS_Crash_Course.html'
$testPdf = 'C:\Users\SABER\Downloads\New folder (8)\study_pdfs\test_fresh.pdf'
$inUrl = "file:///$($inHtml.Replace('\', '/'))"

Write-Output "Printing test fresh..."
$p = Start-Process -FilePath $edge -ArgumentList "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--print-to-pdf=`"$testPdf`"", "`"$inUrl`"" -PassThru -Wait
Write-Output "Exit: $($p.ExitCode), Length: $((Get-Item $testPdf).Length)"
