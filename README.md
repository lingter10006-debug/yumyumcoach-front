# 냠냠코치 (YumYum Coach)

식단 관리 웹 프론트엔드 프로젝트입니다.

## 프로젝트 소개

냠냠코치는 사용자가 일상의 식단을 기록하고, 음식별 영양 정보를 확인하며, 식단을 분석할 수 있는 프론트엔드 애플리케이션입니다.

## 기술 스택

- **HTML5**
- **CSS3** (Bootstrap 5.3.2)
- **JavaScript** (Vanilla JS)
- **Chart.js** (식단 분석 차트)
- **localStorage** (사용자·식단 데이터 저장)

## 폴더 구조

```
yumyumcoach-front/
├── css/
│   └── style.css          # 커스텀 스타일
├── data/
│   ├── 식단데이터.json     # 식단 관련 JSON 데이터
│   ├── 식단데이터.xml      # 식단 관련 XML 데이터
│   └── 음식DB.csv         # 음식 DB (CSV)
├── js/
│   ├── utils.js           # 공통 유틸 (localStorage, 사용자/식단 getter·setter)
│   ├── auth.js            # 로그인, 회원가입, 로그아웃, 프로필/탈퇴
│   ├── main.js            # 메인·식단 작성 화면 로직 (음식 목록, 식단 추가/수정/삭제)
│   ├── diet.js            # 식단 관련 로직
│   ├── chart.js           # 차트 렌더링
│   └── analysis.js        # 식단 분석
├── main.html              # 메인 페이지
├── login.html             # 로그인
├── register.html          # 회원가입
├── profile.html           # 프로필 조회/수정
├── diet-create.html       # 식단 작성
├── diet-edit.html         # 식단 수정
├── diet-list.html         # 식단 조회
├── analysis.html          # 식단 분석 (차트)
└── README.md
```

## 주요 기능

| 기능 | 설명 |
|------|------|
| **회원가입/로그인** | ID, 비밀번호, 나이, 성별, 키, 몸무게로 가입 후 로그인 |
| **식단 작성** | 음식 목록에서 선택해 식단에 추가 (칼로리, 탄수화물, 단백질, 지방 표시) |
| **식단 조회** | 저장된 식단 목록 확인 |
| **식단 수정/삭제** | 식단 항목 수정 및 삭제 |
| **식단 분석** | Chart.js를 이용한 식단 분석 차트 |
| **프로필** | 나이, 키, 몸무게 조회·수정, 회원 탈퇴 |

## 실행 방법

1. 저장소를 클론하거나 압축을 해제합니다.
2. `main.html` 또는 `login.html`을 웹 브라우저에서 엽니다.  
   (로컬 웹 서버 없이 파일을 직접 열어도 동작합니다.)
3. 회원가입 후 로그인하여 서비스를 이용합니다.

```bash
# 예: Live Server 등 로컬 서버 사용 시
# 프로젝트 루트를 서버 루트로 지정 후 브라우저에서 접속
```

## 데이터 저장

- **사용자 정보**: `localStorage` 키 `users`
- **현재 로그인 사용자**: `localStorage` 키 `currentUser`
- **식단 데이터**: `localStorage` 키 `diets`

브라우저 개발자 도구(F12) → Application → Local Storage에서 확인할 수 있습니다.