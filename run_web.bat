@echo off
REM File: run-all.bat
REM Chạy backend, frontend và dịch vụ scraper trong 3 cửa sổ CMD riêng

SETLOCAL ENABLEDELAYEDEXPANSION

REM Lấy đường dẫn thư mục chứa file .bat
set "ROOT=%~dp0"

echo ===============================
echo   Đang khởi động các dịch vụ...
echo ===============================
echo.

REM ===== BACKEND (cổng 4000) =====
start "Dịch vụ Backend" cmd /k "cd /d "%ROOT%backend" && npm start"

REM ===== FRONTEND (Vite React - cổng 5173) =====
start "Dịch vụ Frontend" cmd /k "cd /d "%ROOT%frontend" && npm run dev"

REM ===== SCRAPER SERVICE (cổng 3001) =====
start "Dịch vụ Scraper" cmd /k "cd /d "%ROOT%scraper-service" && npm run dev"

echo Tất cả dịch vụ đã được khởi động.
pause
