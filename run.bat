@echo off
chcp 65001 > nul
echo.
echo ========================================
echo   Interactive Resume Launcher
echo   전서기 AI Creative Director Portfolio
echo ========================================
echo.
echo 브라우저에서 이력서를 여는 중...
echo.

:: 현재 디렉토리 저장
set CURRENT_DIR=%~dp0

:: index.html 파일 경로
set HTML_FILE=%CURRENT_DIR%index.html

:: 파일 존재 확인
if not exist "%HTML_FILE%" (
    echo [ERROR] index.html 파일을 찾을 수 없습니다!
    echo 경로: %HTML_FILE%
    pause
    exit /b 1
)

:: 기본 브라우저로 열기
start "" "%HTML_FILE%"

echo.
echo ✅ 이력서가 브라우저에서 열렸습니다!
echo.
echo 문제가 있으신가요?
echo 1. 다른 브라우저에서 index.html을 직접 열어보세요
echo 2. Chrome 또는 Edge 브라우저 사용을 권장합니다
echo 3. compatibility-test.html을 실행하여 호환성을 확인하세요
echo.
echo Contact: jsg5080@gmail.com
echo.
timeout /t 5 > nul
