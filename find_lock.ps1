# Find who holds locks on study_pdfs
$file = 'C:\Users\SABER\Downloads\New folder (8)\study_pdfs\01_SOS_Zero_Prep_Crash_Course.pdf'
$processes = [System.Diagnostics.Process]::GetProcesses()
foreach ($p in $processes) {
    try {
        if ($p.Modules.FileName -contains $file) {
            Write-Output "Locked by module in: $($p.ProcessName) ($($p.Id))"
        }
    } catch {}
}
