# Скрипт для запуска сервера с выводом логов
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
$env:NODE_ENV = "development"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  FamilyTaskFlow Server" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Starting server on http://localhost:5000" -ForegroundColor Yellow
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

# Запуск сервера
npx tsx server/index.ts




