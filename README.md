# 🍌 Nano Banana CMF Tool

Nano Banana (Gemini) AI를 활용한 실시간 CMF(Color, Material, Finish) 디자인 도구입니다.

## ✨ 주요 기능

- 🎨 **실시간 재질 변경**: 금속, 나무, 플라스틱, 가죽 등 8가지 재질로 제품 변경
- 🌈 **색상 커스터마이징**: 프리셋 색상 선택 또는 커스텀 색상 피커 사용
- 📊 **일괄 변형 생성**: 여러 재질과 색상 조합으로 한 번에 12개 변형 생성
- 🔄 **실시간 미리보기**: 선택한 재질과 색상으로 즉시 결과 확인
- 💾 **결과 다운로드**: AI가 생성한 변경 설명을 텍스트 파일로 저장
- 📱 **반응형 디자인**: 데스크톱과 모바일 환경 모두 지원

## 🚀 설치 및 실행

1. **의존성 설치**
```bash
npm install
```

2. **환경 변수 설정**
```bash
cp .env.example .env
```

`.env` 파일에 Gemini API 키를 추가하세요:
```
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

3. **개발 서버 실행**
```bash
npm run dev
```

4. **빌드**
```bash
npm run build
```

## 🎯 사용 방법

### 1. 개별 편집
1. 제품 이미지를 드래그 앤 드롭 또는 클릭하여 업로드
2. 원하는 재질 선택 (금속, 나무, 플라스틱 등)
3. 색상 선택 (프리셋 또는 커스텀 색상)
4. AI가 실시간으로 변경된 결과를 설명으로 제공

### 2. 일괄 변형 생성
1. '일괄 변형' 탭 선택
2. '12개 변형 일괄 생성' 버튼 클릭
3. 4가지 재질 × 3가지 색상 조합 결과를 한 번에 확인

### 3. 결과 관리
- **갤러리 뷰**: 격자 형태로 모든 결과 확인
- **비교 뷰**: 원본과 변경된 결과들을 나란히 비교
- **상세 보기**: 각 결과의 자세한 AI 설명 확인
- **다운로드**: 결과를 텍스트 파일로 저장

## 🛠️ 기술 스택

- **Frontend**: React 18, Vite
- **AI API**: Google Gemini (Nano Banana)
- **UI Components**: React Color (색상 피커)
- **Styling**: CSS3, Backdrop Filter
- **Build Tool**: Vite

## 🎨 지원 재질

| 재질 | 특징 | 아이콘 |
|------|------|--------|
| 금속 | 광택이 나는 메탈릭 재질 | ✨ |
| 나무 | 자연스러운 목재 질감 | 🌳 |
| 플라스틱 | 매끄러운 플라스틱 재질 | 🔷 |
| 가죽 | 부드러운 가죽 질감 | 🎒 |
| 유리 | 투명한 유리 재질 | 💎 |
| 세라믹 | 광택 나는 도자기 | 🏺 |
| 섬유 | 직물 패브릭 재질 | 🧵 |
| 고무 | 매트한 고무 재질 | ⚫ |

## 🌈 색상 옵션

- **프리셋 색상**: 12가지 인기 색상 제공
- **커스텀 색상**: React Color 피커로 무제한 색상 선택
- **색상 코드**: HEX 코드로 정확한 색상 지정

## 📊 프로젝트 구조

```
src/
├── components/
│   ├── ImageUpload.jsx        # 이미지 업로드 컴포넌트
│   ├── CMFControls.jsx        # 재질/색상 선택 컴포넌트
│   └── ResultsGallery.jsx     # 결과 표시 컴포넌트
├── config/
│   └── nanoBanana.js          # Nano Banana API 연동
├── App.jsx                    # 메인 앱 컴포넌트
└── main.jsx                   # 앱 진입점
```

## 🔧 API 요구사항

이 프로젝트는 Google Gemini API를 사용합니다.
API 키는 [Google AI Studio](https://aistudio.google.com/)에서 발급받을 수 있습니다.

## 🎪 데모

1. 제품 이미지 업로드
2. 다양한 재질과 색상 조합 테스트
3. AI가 생성한 상세한 변경 설명 확인
4. 원본과 변경된 결과 비교
5. 마음에 드는 결과 다운로드

## 📱 반응형 지원

- **데스크톱**: 좌우 패널 레이아웃
- **태블릿**: 세로 스택 레이아웃
- **모바일**: 최적화된 터치 인터페이스

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

MIT License

---

**Powered by Nano Banana (Gemini) AI • Made with ❤️**