# 🎨 Favicon 생성 가이드

## 현재 문제
SVG favicon이 일부 브라우저에서 표시되지 않을 수 있습니다.

## 해결 방법

### 방법 1: 온라인 도구 사용 (추천) ⭐

1. **Favicon Generator** 사용:
   - https://realfavicongenerator.net 접속
   - 또는 https://favicon.io 접속

2. 이미지 업로드 또는 텍스트로 생성
3. 필요한 모든 크기 다운로드
4. `assets` 폴더에 파일 복사

### 방법 2: SVG를 PNG로 변환

1. SVG 파일을 PNG로 변환하는 사이트 사용:
   - https://svgtopng.com
   - https://convertio.co/kr/svg-png

2. 필요한 크기:
   - 16x16px
   - 32x32px
   - 180x180px (Apple)
   - 192x192px
   - 512x512px

### 방법 3: 현재 SVG 파일 사용 (임시)

현재 `favicon.svg` 파일이 있지만, PNG 파일도 함께 넣으면 더 안정적입니다.

---

## 필요한 파일 목록

`assets` 폴더에 다음 파일들을 넣으세요:

1. `favicon.svg` ✅ (이미 있음)
2. `favicon-16x16.png` (16x16 픽셀)
3. `favicon-32x32.png` (32x32 픽셀)
4. `apple-touch-icon.png` (180x180 픽셀) - iOS용
5. `favicon-192x192.png` (192x192 픽셀) - 선택사항
6. `favicon-512x512.png` (512x512 픽셀) - 선택사항

---

## 빠른 해결 (가장 쉬움)

### 온라인 생성기 사용:

1. https://favicon.io 접속
2. "Text" 클릭
3. "SNT" 또는 원하는 텍스트 입력
4. 배경색 선택 (예: #4F46E5)
5. "Generate" 클릭
6. 다운로드
7. 압축 해제 후 `assets` 폴더에 모든 파일 복사

**끝!** 자동으로 모든 크기의 favicon이 생성됩니다.

---

## 파일이 없어도 작동합니다

PNG 파일이 없어도 웹사이트는 정상 작동합니다.
SVG favicon이 지원되지 않는 브라우저에서만 아이콘이 표시되지 않을 수 있습니다.

