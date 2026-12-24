$ZipPath = Join-Path (Split-Path $PSScriptRoot -Parent) 'shaaram-khan-website.zip'
$Destination = $PSScriptRoot
Expand-Archive -LiteralPath $ZipPath -DestinationPath $Destination -Force
Write-Host "Extracted to: $Destination"
