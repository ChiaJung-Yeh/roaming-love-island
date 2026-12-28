$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
Write-Host '漫遊嶼你：http://127.0.0.1:4173（關閉此視窗即可停止）'
Start-Process 'http://127.0.0.1:4173'
node server.mjs
