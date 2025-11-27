Write-Host "Starting Online Examination System..."

# Start Frontend
Write-Host "Launching Frontend..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host "Frontend is starting..."
Write-Host "Frontend will be at http://localhost:5173"
Write-Host ""
Write-Host "IMPORTANT: Since 'mvn' is not installed, please run the Backend using your IDE."
Write-Host "1. Open 'd:/OES' in your IDE."
Write-Host "2. Open 'src/main/java/com/oes/OnlineExaminationSystemApplication.java'"
Write-Host "3. Click the 'Run' button."
