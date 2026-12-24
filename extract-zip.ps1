# Run this PowerShell script in the same folder as shaaram-khan-website.zip.
$zip = Join-Path $PSScriptRoot 'shaaram-khan-website.zip'
$destination = Join-Path $PSScriptRoot 'shaaram-khan-website'

if (-not (Test-Path $zip)) {
  Write-Error "ZIP file not found: $zip"
  exit 1
}

Expand-Archive -LiteralPath $zip -DestinationPath $destination -Force
Write-Host "Extracted website to: $destination"
