@echo off
chcp 65001 >nul
echo ========================================
echo Safe Name TAG - GitHub 업로드
echo ========================================
echo.

REM Git이 설치되어 있는지 확인
git --version >nul 2>&1
if errorlevel 1 (
    echo Git이 설치되어 있지 않습니다.
    echo https://git-scm.com/downloads 에서 설치하세요.
    pause
    exit
)

echo Git 저장소 초기화 중...
git init

echo.
echo 모든 파일 추가 중...
git add .

echo.
echo 커밋 생성 중...
git commit -m "Initial commit: Safe Name TAG website"

echo.
echo main 브랜치로 설정 중...
git branch -M main

echo.
echo 원격 저장소 연결 중...
git remote add origin https://github.com/bohyung4-byte/safetag.git

echo.
echo GitHub에 업로드 중...
echo (GitHub 사용자명과 비밀번호 또는 토큰을 입력하세요)
git push -u origin main

echo.
echo ========================================
echo 완료!
echo.
echo 다음 단계:
echo 1. GitHub 저장소 페이지에서 Settings 이동
echo 2. Pages 메뉴 클릭
echo 3. Source: main, Folder: / (root) 선택
echo 4. Save 클릭
echo 5. 5-10분 후 https://bohyung4-byte.github.io/safetag 접속
echo ========================================
pause

