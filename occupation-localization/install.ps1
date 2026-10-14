$ErrorActionPreference = 'Stop'
$taskStage = 'C:\Users\aaron\OneDrive\Desktop\chechenwar new\occupation-localization'
$taskGame = 'C:\Users\aaron\OneDrive\Desktop\1999-1'
$taskBaseline = Get-Content -LiteralPath (Join-Path $taskStage 'baseline-manifest.json') -Raw | ConvertFrom-Json -AsHashtable
foreach ($taskName in $taskBaseline.Keys) {
  $taskTarget = Join-Path (Join-Path $taskGame 'game') $taskName
  if ((Get-FileHash -LiteralPath $taskTarget).Hash.ToLowerInvariant() -ne $taskBaseline[$taskName]) { throw "Source changed since audit: $taskName. Preserve and reconcile it before installing." }
}
$taskSources = @()
$taskSources += Get-ChildItem -LiteralPath (Join-Path $taskStage 'game') -File -Recurse
$taskSources += Get-Item -LiteralPath (Join-Path $taskStage 'package.json')
foreach ($taskName in @('prepare-chechnya.mjs','expansion.test.mjs','occupation-localization.test.mjs','validate-localization.mjs')) { $taskSources += Get-Item -LiteralPath (Join-Path $taskStage "scripts\$taskName") }
$taskSources += Get-ChildItem -LiteralPath (Join-Path $taskStage 'public\fonts') -File
$taskBackup = Join-Path $taskStage 'pre-install-backup'
$taskCount = 0
foreach ($taskSource in $taskSources) {
  $taskRelative = [System.IO.Path]::GetRelativePath($taskStage, $taskSource.FullName)
  $taskTarget = [System.IO.Path]::GetFullPath((Join-Path $taskGame $taskRelative))
  if (-not $taskTarget.StartsWith($taskGame + '\', [System.StringComparison]::OrdinalIgnoreCase)) { throw 'Invalid install target' }
  if (Test-Path -LiteralPath $taskTarget) {
    if ((Get-FileHash -LiteralPath $taskSource.FullName).Hash -eq (Get-FileHash -LiteralPath $taskTarget).Hash) { continue }
    $taskBackFile = Join-Path $taskBackup $taskRelative
    New-Item -ItemType Directory -Force -Path ([System.IO.Path]::GetDirectoryName($taskBackFile)) | Out-Null
    Copy-Item -LiteralPath $taskTarget -Destination $taskBackFile
  }
  New-Item -ItemType Directory -Force -Path ([System.IO.Path]::GetDirectoryName($taskTarget)) | Out-Null
  Copy-Item -LiteralPath $taskSource.FullName -Destination $taskTarget
  $taskCount++
}
Write-Output "Installed $taskCount changed/new files; original sources backed up locally."
