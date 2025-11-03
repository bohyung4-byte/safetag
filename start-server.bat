@echo off
chcp 65001 >nul
echo ========================================
echo Safe Name TAG - 로컬 서버 시작
echo ========================================
echo.
echo 현재 위치: %CD%
echo.
echo 컴퓨터의 IP 주소를 확인하세요:
echo ----------------------------------------
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4"') do (
    set ip=%%a
    set ip=!ip:~1!
    echo   http://!ip!:8000
)
echo ----------------------------------------
echo.
echo Python 서버를 시작합니다...
echo.
echo 휴대폰에서 위의 주소로 접속하세요!
echo (같은 WiFi에 연결되어 있어야 합니다)
echo.
echo 종료하려면 Ctrl+C를 누르세요
echo ========================================
echo.

REM Python 3 시도
python -m http.server 8000 2>nul
if errorlevel 1 (
    REM Python 2 시도
    python -m SimpleHTTPServer 8000 2>nul
    if errorlevel 1 (
        echo Python이 설치되어 있지 않습니다.
        echo.
        echo 다음 중 하나를 설치하세요:
        echo 1. Python: https://www.python.org/downloads/
        echo 2. Node.js: https://nodejs.org/
        echo    (설치 후: npm install -g http-server)
        echo.
        pause
    )
)

