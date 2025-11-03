# 🎯 초보자를 위한 수정 가이드

**⚠️ 중요**: 수정하기 전에 원본 파일을 백업하세요!

---

## 📸 1. 사진(이미지) 삽입 방법

### 간단 요약
1. 사진을 `assets` 폴더에 넣기
2. HTML 파일에서 `<img src="assets/파일이름.jpg">` 형태로 삽입

### Step 1: 이미지 파일 준비
1. 사진 파일을 `assets` 폴더에 넣으세요 (예: `assets/nfc-image.jpg`)
2. 파일 이름은 영어로, 소문자, 하이픈(-) 사용 권장 (예: `nfc-image.jpg`, `card-photo.png`)

### Step 2: HTML 파일에서 이미지 삽입
`index.html` 파일을 열어서 다음 부분을 찾으세요:

#### 예시 1: NFC 기능 이미지 삽입
**위치**: 약 118번째 줄 근처
```html
<!-- 이 부분을 찾아서 -->
<div class="feature-item__image-placeholder feature-item__image-placeholder--nfc">
  <!-- SVG 코드가 있는 부분 -->
</div>

<!-- 이렇게 바꾸세요 -->
<div class="feature-item__image">
  <img src="assets/nfc-image.jpg" alt="NFC 태그 인식" class="feature-item__real-image">
</div>
```

#### 예시 2: 선불카드 이미지 삽입
**위치**: 약 155번째 줄 근처
```html
<!-- 이 부분을 찾아서 -->
<div class="feature-item__image-placeholder feature-item__image-placeholder--card">
  <!-- SVG 코드가 있는 부분 -->
</div>

<!-- 이렇게 바꾸세요 -->
<div class="feature-item__image">
  <img src="assets/card-image.jpg" alt="디지털 선불카드" class="feature-item__real-image">
</div>
```

#### 예시 3: T3 프로세스 이미지 (Touch, Transform, Thrive)
**위치**: 약 195번째, 231번째, 267번째 줄 근처
```html
<!-- Touch 이미지 -->
<div class="process-step__image-placeholder process-step__image-placeholder--touch">
  <!-- SVG 코드가 있는 부분 -->
</div>
<!-- 이렇게 바꾸세요 -->
<img src="assets/touch-image.jpg" alt="Touch 프로세스" class="process-step__real-image">

<!-- Transform 이미지 -->
<div class="process-step__image-placeholder process-step__image-placeholder--transform">
  <!-- SVG 코드가 있는 부분 -->
</div>
<!-- 이렇게 바꾸세요 -->
<img src="assets/transform-image.jpg" alt="Transform 프로세스" class="process-step__real-image">

<!-- Thrive 이미지 -->
<div class="process-step__image-placeholder process-step__image-placeholder--thrive">
  <!-- SVG 코드가 있는 부분 -->
</div>
<!-- 이렇게 바꾸세요 -->
<img src="assets/thrive-image.jpg" alt="Thrive 프로세스" class="process-step__real-image">
```

---

## 🔗 2. 링크 URL 삽입 방법

### 간단 요약
1. 링크할 주소 준비 (예: `https://www.naver.com`)
2. HTML에서 `href="#nfc-detail"` 부분을 `href="실제주소"`로 변경

### Step 1: 링크할 주소 준비
- 예: `https://www.example.com`
- 예: `https://www.naver.com`

### Step 2: HTML에서 링크 수정
`index.html` 파일을 열어서 다음 부분을 찾으세요:

#### 예시 1: "자세히 알아보기" 링크 (NFC 기능)
**위치**: 약 145번째 줄
```html
<a href="#nfc-detail" class="feature-item__link">
```
**이렇게 바꾸세요:**
```html
<a href="https://www.example.com/nfc-detail" target="_blank" rel="noopener" class="feature-item__link">
```
- `https://www.example.com/nfc-detail` ← 여기에 실제 링크 주소 넣기
- `target="_blank"` ← 새 창에서 열기

#### 예시 2: "자세히 알아보기" 링크 (선불카드)
**위치**: 약 176번째 줄
```html
<a href="#card-detail" class="feature-item__link">
```
**이렇게 바꾸세요:**
```html
<a href="https://www.example.com/card-detail" target="_blank" rel="noopener" class="feature-item__link">
```

#### 예시 3: T3 프로세스 링크들
**위치**: 약 219번째, 252번째, 285번째 줄
```html
<!-- Touch -->
<a href="#touch-detail" class="process-step__link">
→ <a href="https://www.example.com/touch" target="_blank" rel="noopener" class="process-step__link">

<!-- Transform -->
<a href="#transform-detail" class="process-step__link">
→ <a href="https://www.example.com/transform" target="_blank" rel="noopener" class="process-step__link">

<!-- Thrive -->
<a href="#thrive-detail" class="process-step__link">
→ <a href="https://www.example.com/thrive" target="_blank" rel="noopener" class="process-step__link">
```

#### 예시 4: 솔루션 카드 링크들
**위치**: 약 340-430번째 줄 근처
```html
<!-- 디지털 회원증 -->
<a href="#solution-digital" class="solution-card">
→ <a href="https://www.example.com/digital" target="_blank" rel="noopener" class="solution-card">

<!-- 내 손 키오스크 -->
<a href="#solution-kiosk" class="solution-card">
→ <a href="https://www.example.com/kiosk" target="_blank" rel="noopener" class="solution-card">

<!-- 승선/출입 관리 -->
<a href="#solution-entry" class="solution-card">
→ <a href="https://www.example.com/entry" target="_blank" rel="noopener" class="solution-card">

<!-- 지역/관광 카드 -->
<a href="#solution-tourism" class="solution-card">
→ <a href="https://www.example.com/tourism" target="_blank" rel="noopener" class="solution-card">

<!-- 스마트 전자명함 -->
<a href="#solution-namecard" class="solution-card">
→ <a href="https://www.example.com/namecard" target="_blank" rel="noopener" class="solution-card">
```

---

## 👤 3. 회원 가입 기능 및 목록 보기

### ✅ 이미 완료됨!
- 회원 가입 폼이 추가되었습니다
- 가입된 회원 목록이 화면에 표시됩니다

### 회원 목록 보는 방법

#### 📍 위치
1. 웹사이트에서 "회원가입" 메뉴 클릭
2. 회원 가입 폼 아래에 "가입된 회원 목록" 섹션이 자동으로 나타납니다

#### 📋 표시되는 정보
- 회원 번호
- 이름
- 이메일
- 전화번호
- 회사/단체명 (입력한 경우)

#### 💾 저장 위치
- 회원 정보는 브라우저의 **localStorage**에 저장됩니다
- 같은 컴퓨터, 같은 브라우저에서만 볼 수 있습니다
- 브라우저 캐시를 지우면 삭제됩니다

#### 🗑️ 목록 지우기
- "목록 지우기" 버튼을 클릭하면 모든 회원 정보가 삭제됩니다

### ⚠️ 주의사항
- **브라우저를 닫거나 캐시를 지우면 데이터가 사라질 수 있습니다**
- 실제 서비스에서는 서버에 저장해야 합니다 (초보자에게는 복잡함)

---

## 📱 4. 휴대폰에서 보는 방법

### ✅ 모바일 최적화 완료!
- 휴대폰에서도 완벽하게 보이도록 설정되었습니다
- 버튼과 입력 필드가 터치하기 쉽게 만들어졌습니다

### 방법 1: 직접 파일 열기 (가장 쉬움) ⭐ 추천
1. `index.html` 파일과 `assets` 폴더를 휴대폰으로 복사 (USB 또는 이메일)
2. 휴대폰에서 파일 관리자 앱 열기
3. `index.html` 파일 찾기
4. 파일을 클릭하면 브라우저에서 열림

### 방법 2: 같은 WiFi로 공유하기
1. 컴퓨터와 휴대폰이 **같은 WiFi**에 연결
2. 명령 프롬프트(Windows) 또는 터미널(Mac) 열기
3. 다음 명령어 실행:
   ```bash
   # 현재 폴더로 이동 후
   python -m http.server 8000
   ```
   (Python이 없다면: `npx http-server`)
4. 컴퓨터 IP 주소 확인:
   - Windows: `ipconfig` 입력 후 "IPv4 주소" 확인
   - Mac: `ifconfig` 입력 후 "inet" 확인
5. 휴대폰 브라우저에서 입력:
   ```
   http://192.168.0.XXX:8000
   (XXX는 실제 IP 주소의 마지막 숫자)
   ```

### 방법 3: 온라인에 올리기 (추천) ⭐⭐⭐
#### Netlify 사용 (가장 쉬움)
1. https://www.netlify.com 접속
2. 무료 계정 만들기
3. 드래그 앤 드롭으로 폴더 올리기
4. 자동으로 URL 제공 (예: `https://yoursite.netlify.app`)
5. 이 URL을 휴대폰에서 열기

#### GitHub Pages 사용
1. https://github.com 접속
2. 새 저장소(repository) 만들기
3. 파일 업로드
4. Settings → Pages 설정
5. 제공된 URL 사용

### 방법 4: 브라우저 개발자 도구로 모바일 미리보기
1. 컴퓨터 브라우저에서 `index.html` 열기
2. **F12** 키 누르기
3. 상단의 **모바일 아이콘** (📱) 클릭
4. 휴대폰 화면 크기로 확인 가능

---

## 💡 팁

### 이미지 최적화
- 이미지 크기는 너무 크지 않게 (1MB 이하 권장)
- JPG 또는 PNG 형식 사용
- 온라인 이미지 최적화 도구 사용: https://tinypng.com

### 링크 테스트
- 링크를 수정한 후 반드시 테스트하세요
- 브라우저에서 Ctrl + 클릭 (또는 Cmd + 클릭)으로 새 창에서 열기

### 모바일 확인
- 브라우저 개발자 도구에서 모바일 화면 크기로 테스트 가능
- F12 → 상단 모바일 아이콘 클릭

---

## ❓ 문제 해결

### 이미지가 안 보여요
- 파일 경로가 맞는지 확인 (`assets/파일이름.jpg`)
- 파일 이름에 한글, 공백, 특수문자가 없는지 확인
- 대소문자 구분 주의 (예: `Image.jpg` ≠ `image.jpg`)

### 링크가 안 열려요
- `http://` 또는 `https://` 포함되어 있는지 확인
- URL 끝에 `/` 필요 없는지 확인
- 새 창에서 열리게 하려면 `target="_blank"` 추가

### 모바일에서 이상해요
- `styles.css` 파일이 제대로 연결되어 있는지 확인
- 브라우저 캐시 지우기
- `index.html`, `styles.css`, `scripts.js` 파일이 같은 폴더에 있는지 확인

### 회원 목록이 안 보여요
- 회원 가입을 먼저 해야 목록이 나타납니다
- 브라우저를 닫았다가 열면 저장된 목록이 다시 나타납니다
- 다른 브라우저나 다른 컴퓨터에서는 보이지 않습니다 (localStorage는 각 브라우저에 저장됨)

