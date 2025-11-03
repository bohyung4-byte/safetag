# 🔧 Git 설치 및 명령어 실행 방법

## Git 설치 (아직 설치하지 않았다면)

### Step 1: Git 다운로드
https://git-scm.com/download/win

### Step 2: 설치
1. 다운로드한 파일 실행
2. **"Next"** 클릭 (기본 설정 유지)
3. 설치 완료

### Step 3: 설치 확인
PowerShell 또는 명령 프롬프트에서:
```bash
git --version
```

버전이 표시되면 설치 완료!

---

## 명령어 실행 방법

### 방법 1: PowerShell 사용
1. `C:\Users\user\Desktop\html_new` 폴더에서 우클릭
2. **"터미널에서 열기"** 또는 **"PowerShell에서 열기"**
3. 다음 명령어들을 하나씩 입력:

```powershell
git init
git add .
git commit -m "Initial commit: Safe Name TAG website"
git branch -M main
git remote add origin https://github.com/bohyung4-byte/safetag.git
git push -u origin main
```

### 방법 2: 명령 프롬프트 사용
1. `Win + R` 키 누르기
2. `cmd` 입력 후 Enter
3. 다음 명령어 입력:
```bash
cd C:\Users\user\Desktop\html_new
git init
git add .
git commit -m "Initial commit: Safe Name TAG website"
git branch -M main
git remote add origin https://github.com/bohyung4-byte/safetag.git
git push -u origin main
```

### 방법 3: Git Bash 사용
1. Git 설치 후 **Git Bash** 실행
2. 다음 명령어 입력:
```bash
cd /c/Users/user/Desktop/html_new
git init
git add .
git commit -m "Initial commit: Safe Name TAG website"
git branch -M main
git remote add origin https://github.com/bohyung4-byte/safetag.git
git push -u origin main
```

---

## ⚠️ 주의사항

### 첫 push 시:
- GitHub 사용자명과 **비밀번호** 또는 **Personal Access Token** 입력 필요
- 비밀번호는 더 이상 사용 불가하므로 **Personal Access Token** 필요

### Personal Access Token 만들기:
1. GitHub 로그인
2. 오른쪽 위 프로필 → **"Settings"**
3. 왼쪽 메뉴 맨 아래 **"Developer settings"**
4. **"Personal access tokens"** → **"Tokens (classic)"**
5. **"Generate new token (classic)"** 클릭
6. Note: `safetag upload` (이름 아무거나)
7. Scopes: **`repo`** 체크
8. **"Generate token"** 클릭
9. **토큰 복사** (나중에 다시 볼 수 없음!)
10. `git push` 할 때 비밀번호 대신 이 토큰 입력

---

## ✅ 명령어 설명

- `git init`: Git 저장소 초기화
- `git add .`: 모든 파일 추가
- `git commit -m "메시지"`: 변경사항 저장
- `git branch -M main`: 브랜치 이름을 main으로 변경
- `git remote add origin URL`: 원격 저장소 연결
- `git push -u origin main`: GitHub에 업로드

---

## 🚀 더 쉬운 방법 (Git 없이)

Git 설치가 어렵다면 **웹에서 직접 업로드**하는 방법이 더 쉬워요!
→ `GitHub_웹에서_업로드.md` 파일 참고

