# Portfolio - 개인 포트폴리오 웹 사이트

모던한 분위기의 개인 포트폴리오 웹 사이트입니다. HTML, CSS, 바닐라 자바스크립트로 구성되었으며, PC와 모바일 모두에서 사용할 수 있는 반응형 디자인을 적용했습니다.

## 📋 페이지 구성

| 섹션 | 설명 |
|------|------|
| **로고 & 네비게이션** | 상단 고정 헤더. 로고와 Home, Projects, Contact 링크 포함. 모바일에서는 햄버거 메뉴로 전환 |
| **히어로** | 전체 화면 배경 이미지와 인트로 문구. 스크롤 인디케이터 제공 |
| **프로젝트** | 카드 형태로 나열된 3개의 프로젝트. 호버 시 이미지 확대 및 상세 링크 표시 |
| **컨택트** | 이름, 이메일, 메시지 입력 필드가 있는 연락처 폼 |
| **푸터** | 저작권 표시 |

## 🛠 기술 스택

- **HTML5** - 시맨틱 마크업
- **CSS3** - Flexbox, Grid, CSS Variables, 반응형 미디어 쿼리
- **Vanilla JavaScript** - 외부 라이브러리 없음

## 📁 파일 구조

```
portfolio/
├── index.html    # 메인 HTML 구조
├── styles.css    # 전체 스타일 (반응형 포함)
├── script.js     # 인터랙션 및 동작 처리
└── README.md     # 프로젝트 설명서
```

## 📄 코드 설명

### index.html

- **헤더**: `.header` - 로고(`.logo`), 네비게이션(`.nav`), 모바일 토글 버튼(`#navToggle`)
- **히어로**: `.hero` - 배경 이미지, 오버레이, 인트로 텍스트, CTA 버튼
- **프로젝트**: `.projects` - `.project-grid` 내 3개의 `.project-card` (이미지 + 태그 + 제목 + 설명)
- **컨택트**: `.contact` - `#contactForm` (이름, 이메일, 메시지 입력 필드)
- **폰트**: Google Fonts - DM Sans(본문), Playfair Display(제목)

### styles.css

| 구역 | 역할 |
|------|------|
| `:root` | CSS 변수 (색상, 폰트, 라운드, 트랜지션) 정의 |
| `.header` | `position: fixed` 상단 고정, `backdrop-filter` 블러 효과 |
| `.hero` | `min-height: 100vh` 전체 화면, 이미지 `object-fit: cover` |
| `.project-grid` | `grid-template-columns: repeat(auto-fit, minmax(320px, 1fr))` 반응형 그리드 |
| `.contact-form` | max-width 560px 중앙 정렬, 포커스 시 accent 색상 테두리 |
| `@media (max-width: 768px)` | 모바일: 햄버거 메뉴, 네비 세로 정렬, 프로젝트 1열 |
| `@media (max-width: 480px)` | 소형 모바일: 패딩 축소, 폰트 크기 조정 |

### script.js

| 함수 | 기능 |
|------|------|
| `initNavigation()` | 모바일 햄버거 메뉴 토글, 메뉴 열림/닫힘 처리 |
| `initSmoothScroll()` | `#` 앵커 링크 클릭 시 부드러운 스크롤 이동 |
| `initContactForm()` | 폼 제출 시 유효성 검사(필수값, 이메일 형식), 전송 시뮬레이션, 성공/에러 메시지 표시 |
| `initHeaderScroll()` | 스크롤 시 헤더 테두리 스타일 변경 |
| `initScrollReveal()` | Intersection Observer로 스크롤 시 프로젝트 카드·폼 페이드인 애니메이션 |

## 🎨 디자인 특징

- **테마**: 다크 배경(`#0a0a0b`) + 앰버 포인트(`#f59e0b`)
- **타이포그래피**: Playfair Display(제목, 로고), DM Sans(본문)
- **반응형 브레이크포인트**: 768px, 480px
- **이미지**: Unsplash CDN 사용 (인터넷 연결 필요)

## 🚀 실행 방법

1. `index.html` 파일을 브라우저에서 직접 열기
2. 또는 Live Server 등 로컬 서버로 실행

```bash
# 폴더로 이동
cd portfolio

# 브라우저에서 index.html 열기 (경로 예시)
start index.html   # Windows
open index.html    # macOS
```

## ✏️ 커스터마이징

- **텍스트 수정**: `index.html` 내 해당 섹션 텍스트 변경
- **프로젝트 추가/수정**: `.project-card` 블록 복제 또는 내용 수정
- **색상 변경**: `styles.css`의 `:root` 변수 수정
- **이미지 변경**: `src` 속성의 URL을 원하는 이미지로 교체
- **폼 백엔드 연동**: `script.js`의 `initContactForm()` 내 `setTimeout`을 `fetch()` 등 API 호출로 교체
