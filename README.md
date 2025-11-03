# 프리미엄 웹사이트 디자인

Canva 디자인을 기반으로 제작된 고급스럽고 현대적인 반응형 웹사이트입니다.

## 📁 프로젝트 구조

```
html_new/
├── index.html          # 메인 HTML 파일
├── styles.css          # 모든 스타일 (CSS 변수, 반응형, BEM)
├── scripts.js          # JavaScript 기능 (메뉴, 모달, 폼 검증)
├── README.md           # 프로젝트 문서
└── assets/             # 이미지 및 아이콘
    ├── favicon.svg     # SVG 파비콘
    ├── favicon.ico     # ICO 파비콘
    ├── hero-bg.jpg     # 히어로 섹션 배경 이미지
    ├── gallery-1.jpg   # 갤러리 이미지 1
    ├── gallery-2.jpg   # 갤러리 이미지 2
    └── gallery-3.jpg   # 갤러리 이미지 3
```

## 🚀 실행 방법

### 로컬에서 실행

1. **파일 탐색기에서 실행**
   - 프로젝트 폴더를 엽니다
   - `index.html` 파일을 더블클릭하여 브라우저에서 열기

2. **Live Server 사용 (추천)**
   - VS Code의 Live Server 확장 프로그램 설치
   - `index.html`에서 우클릭 → "Open with Live Server"

3. **터미널에서 실행**
   ```bash
   # Python 3 사용
   python -m http.server 8000
   
   # Node.js http-server 사용
   npx http-server
   ```
   브라우저에서 `http://localhost:8000` 접속

## 🎨 디자인 가이드

### 컬러 팔레트

CSS 변수로 관리되는 컬러 시스템:

```css
--color-bg-primary: #FAF7F2      /* 베이지/아이보리 배경 */
--color-bg-secondary: #FFFFFF     /* 흰색 배경 */
--color-text-primary: #222222     /* 챠콜/짙은 그레이 텍스트 */
--color-text-secondary: #666666   /* 중간 회색 텍스트 */
--color-accent-blue: #1F5BFF      /* 딥 블루 포인트 컬러 */
--color-accent-terracotta: #D9644A /* 테라코타 포인트 컬러 */
```

### 타이포그래피

- **제목 폰트**: Inter (Google Fonts)
- **본문 폰트**: Noto Sans KR (Google Fonts)
- **제목 크기**: 48px ~ 32px (반응형)
- **서브타이틀**: 20px ~ 18px
- **본문**: 16px

### 반응형 브레이크포인트

- **모바일**: 320px ~ 767px (기본)
- **태블릿**: 768px 이상
- **데스크탑**: 1024px 이상

## 📝 주요 기능

### ✅ 구현된 기능

1. **반응형 내비게이션**
   - 모바일: 햄버거 메뉴
   - 데스크탑: 가로 메뉴
   - 키보드 접근성 지원 (ESC, Tab)

2. **스무스 스크롤**
   - 앵커 링크 클릭 시 부드러운 스크롤
   - 헤더 높이 자동 보정

3. **이미지 갤러리 모달**
   - 클릭 시 이미지 확대 보기
   - 키보드 네비게이션 (ESC, Tab)
   - 포커스 트랩 구현

4. **폼 유효성 검사**
   - 실시간 입력 검증
   - 이메일 형식 확인
   - 필수 필드 체크
   - 성공/오류 토스트 알림

5. **접근성 기능**
   - 시맨틱 HTML5 태그
   - ARIA 속성
   - 키보드 네비게이션
   - 스크린 리더 지원
   - 스킵 링크

6. **성능 최적화**
   - 이미지 lazy loading
   - CSS 변수 활용
   - will-change 속성으로 애니메이션 최적화
   - Intersection Observer API 사용

## 🖼️ 이미지 설정 가이드

### 현재 상태

현재 `assets/` 폴더의 이미지 파일들은 placeholder입니다. 실제 이미지로 교체해주세요.

### 권장 이미지 사양

#### 히어로 배경 이미지 (`hero-bg.jpg`)
- **크기**: 1920x1080px (16:9)
- **포맷**: JPG 또는 WebP
- **파일 크기**: 500KB 이하
- **스타일**: 추상적, 미니멀, 또는 그라데이션

#### 갤러리 이미지 (`gallery-1.jpg`, `gallery-2.jpg`, `gallery-3.jpg`)
- **크기**: 1200x750px (16:10)
- **포맷**: JPG 또는 WebP
- **파일 크기**: 각 300KB 이하
- **컨텐츠**: 프로젝트 쇼케이스, 포트폴리오 작품

### 이미지 최적화 도구

- [TinyPNG](https://tinypng.com) - 온라인 이미지 압축
- [Squoosh](https://squoosh.app) - Google 이미지 최적화 도구
- [ImageOptim](https://imageoptim.com) - Mac용 이미지 최적화

### 무료 이미지 리소스

- [Unsplash](https://unsplash.com) - 고품질 무료 사진
- [Pexels](https://pexels.com) - 무료 스톡 사진
- [Pixabay](https://pixabay.com) - 무료 이미지 및 벡터

## 🛠️ 커스터마이징

### 컬러 변경

`styles.css` 파일의 `:root` 섹션에서 CSS 변수를 수정하세요:

```css
:root {
  --color-accent-blue: #1F5BFF;  /* 포인트 컬러 변경 */
  --color-bg-primary: #FAF7F2;   /* 배경색 변경 */
  /* ... */
}
```

### 폰트 변경

`index.html`의 Google Fonts 링크를 수정하거나, `styles.css`의 `--font-primary` 변수를 변경하세요.

### 섹션 추가/제거

1. HTML에서 섹션 추가/제거
2. 내비게이션 메뉴에 링크 추가/제거
3. CSS에서 필요시 스타일 추가

## 📱 브라우저 호환성

- ✅ Chrome (최신)
- ✅ Firefox (최신)
- ✅ Safari (최신)
- ✅ Edge (최신)
- ❌ IE11 (미지원)

## 🎯 디자인 결정사항

### 1. 미니멀리즘 접근
- 과도한 색상과 그림자를 제거하고 깔끔한 디자인으로 통일
- 충분한 여백으로 가독성 향상

### 2. 타이포그래피 계층 구조
- Inter 폰트로 제목의 모던함 강조
- Noto Sans KR로 본문의 가독성 확보

### 3. 색상 시스템
- CSS 변수로 일관된 컬러 관리
- 베이지 배경과 챠콜 텍스트의 고급스러운 조화

### 4. 애니메이션
- 성능을 해치지 않는 경미한 hover 효과
- `will-change` 속성으로 GPU 가속 활용
- `prefers-reduced-motion` 지원

### 5. 접근성 우선
- 시맨틱 HTML 구조
- ARIA 속성으로 스크린 리더 지원
- 키보드 네비게이션 완전 지원

## 📸 스크린샷

프로젝트를 실행한 후 데스크탑과 모바일 화면을 캡처하여 `assets/` 폴더에 추가하시거나, README에 이미지를 포함하세요.

### 데스크탑 스크린샷 예시
- 해상도: 1920x1080 또는 1440x900
- 파일명: `screenshot-desktop.png`

### 모바일 스크린샷 예시
- 해상도: 375x667 (iPhone SE) 또는 390x844 (iPhone 12)
- 파일명: `screenshot-mobile.png`

## 🔧 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 변수, Grid, Flexbox, 애니메이션
- **JavaScript (Vanilla)**: ES6+, 모듈화된 함수
- **Google Fonts**: Inter, Noto Sans KR

## 📄 라이선스

이 프로젝트는 자유롭게 사용, 수정, 배포할 수 있습니다.

## 💡 추가 개선 아이디어

- [ ] 다크 모드 지원
- [ ] 다국어 지원 (i18n)
- [ ] 블로그 섹션 추가
- [ ] 실시간 폼 제출 (백엔드 연동)
- [ ] 애니메이션 라이브러리 추가 (GSAP, Framer Motion)
- [ ] PWA 기능 추가

## 📞 문의

프로젝트에 대한 질문이나 제안사항이 있으시면 언제든지 연락주세요.

---

**제작일**: 2024년  
**버전**: 1.0.0

