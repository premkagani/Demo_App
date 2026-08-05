param()

Write-Host "Checking backend health..."
$health = Invoke-RestMethod -Uri http://localhost:5000/health -UseBasicParsing -ErrorAction Stop
Write-Host "Backend health:" ($health.status)

Write-Host "Checking API /api/weather..."
$weather = Invoke-RestMethod -Uri http://localhost:5000/api/weather -UseBasicParsing -ErrorAction Stop
Write-Host "Got" ($weather.Count) "forecasts from API."

Write-Host "Checking frontend index..."
$index = Invoke-RestMethod -Uri http://localhost:4200/ -UseBasicParsing -ErrorAction SilentlyContinue
if ($index) { Write-Host "Frontend served index.html" } else { Write-Host "No response from frontend at http://localhost:4200" }

Write-Host "E2E script finished."
