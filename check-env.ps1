# Скрипт для проверки переменных окружения
Write-Host "Проверка переменных окружения..." -ForegroundColor Cyan
Write-Host ""

if (Test-Path .env) {
    Write-Host "✓ Файл .env найден" -ForegroundColor Green
    
    # Читаем .env файл
    $envContent = Get-Content .env
    
    $hasSupabaseUrl = $envContent | Select-String -Pattern "VITE_SUPABASE_URL=(?!your_)" -Quiet
    $hasSupabaseKey = $envContent | Select-String -Pattern "VITE_SUPABASE_ANON_KEY=(?!your_)" -Quiet
    $hasDatabaseUrl = $envContent | Select-String -Pattern "DATABASE_URL=(?!your_)" -Quiet
    
    Write-Host ""
    Write-Host "Статус заполнения:" -ForegroundColor Yellow
    if ($hasSupabaseUrl) {
        Write-Host "  ✓ VITE_SUPABASE_URL заполнен" -ForegroundColor Green
    } else {
        Write-Host "  ✗ VITE_SUPABASE_URL не заполнен" -ForegroundColor Red
    }
    
    if ($hasSupabaseKey) {
        Write-Host "  ✓ VITE_SUPABASE_ANON_KEY заполнен" -ForegroundColor Green
    } else {
        Write-Host "  ✗ VITE_SUPABASE_ANON_KEY не заполнен" -ForegroundColor Red
    }
    
    if ($hasDatabaseUrl) {
        Write-Host "  ✓ DATABASE_URL заполнен" -ForegroundColor Green
    } else {
        Write-Host "  ✗ DATABASE_URL не заполнен" -ForegroundColor Red
        Write-Host ""
        Write-Host "Как найти DATABASE_URL:" -ForegroundColor Yellow
        Write-Host "  1. Откройте https://app.supabase.com" -ForegroundColor White
        Write-Host "  2. Выберите ваш проект" -ForegroundColor White
        Write-Host "  3. Settings → Database → Connection string" -ForegroundColor White
        Write-Host "  4. Выберите 'URI' и скопируйте строку" -ForegroundColor White
        Write-Host "  5. Или используйте Connection pooling → Session mode" -ForegroundColor White
    }
} else {
    Write-Host "✗ Файл .env не найден" -ForegroundColor Red
}

Write-Host ""




