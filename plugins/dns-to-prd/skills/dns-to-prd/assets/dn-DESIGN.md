---
version: alpha
name: DN-Solutions-web-pretendard
description: DN솔루션즈 공식 웹사이트(dn-solutions.com)의 시각 언어를 사내 업무 앱에 옮긴 디자인 시스템. 흰 바탕에 검정(#111111) 글자와 굵은 Pretendard 제목, 신호색은 DN Blue(#0B50F2) 하나. 버튼·표·입력은 각진 모서리, 태그만 알약 모양. 장식 그라데이션 없이 얇은 회색 선과 연한 회색 면으로 구역을 나눈다.

colors:
  primary: "#0b50f2"
  primary-hover: "#1142b6"
  primary-tint: "#d7e3ff"
  navy-deep: "#001230"
  ink: "#111111"
  body: "#444444"
  body-muted: "#767676"
  disabled: "#a9a9a9"
  line-strong: "#111111"
  line: "#d4d4d4"
  line-soft: "#d9d9d9"
  divider: "#eeeeee"
  canvas: "#ffffff"
  surface: "#f4f4f4"
  surface-soft: "#f8f8f8"
  utility-bar: "#000000"
  on-primary: "#ffffff"
  on-dark: "#ffffff"
  # 아래 상태색은 웹사이트에 없는 값이다. 업무 앱에 필요해 더한 [기본값]이다.
  status-ok: "#0f766e"
  status-warn: "#b45309"
  status-error: "#d92d20"

typography:
  page-title:
    fontFamily: "Pretendard, 'Malgun Gothic', '맑은 고딕', sans-serif"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.25
  section-title:
    fontFamily: "Pretendard, 'Malgun Gothic', '맑은 고딕', sans-serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.3
  block-title:
    fontFamily: "Pretendard, 'Malgun Gothic', '맑은 고딕', sans-serif"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.4
  sub-title:
    fontFamily: "Pretendard, 'Malgun Gothic', '맑은 고딕', sans-serif"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.6
  body-lg:
    fontFamily: "Pretendard, 'Malgun Gothic', '맑은 고딕', sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Pretendard, 'Malgun Gothic', '맑은 고딕', sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  button:
    fontFamily: "Pretendard, 'Malgun Gothic', '맑은 고딕', sans-serif"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.0
  caption:
    fontFamily: "Pretendard, 'Malgun Gothic', '맑은 고딕', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  fine-print:
    fontFamily: "Pretendard, 'Malgun Gothic', '맑은 고딕', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  number-kpi:
    fontFamily: "Pretendard, 'Malgun Gothic', '맑은 고딕', sans-serif"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.1
    fontVariantNumeric: tabular-nums

rounded:
  none: 0px
  sm: 4px
  card: 20px
  pill: 30px
  circle: 50%

spacing:
  unit: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 60px
  page-top: 80px
---

# DN솔루션즈 웹 디자인 시스템 (업무 앱용)

## Overview

출처: DN솔루션즈 공식 웹사이트 공개 페이지(https://www.dn-solutions.com/kr/board/show/showList.do)와 그 스타일시트 `common.css?ver=20260611`, 확인일 2026-12-07. 웹사이트에서 쓰는 색·글꼴·크기·모서리·선을 측정해 옮겼고, 업무 앱에 필요하지만 웹사이트에 없는 것(상태색, 숫자 표기, 계산 결과 표시)은 `[기본값]`으로 더했다.

분위기: 흰 바탕, 검정 글자, 굵은 제목. 신호색은 DN Blue 하나다. 강조할 곳에만 파랑을 쓰고 나머지는 검정·회색 단계로 정리한다. 장식 그라데이션과 큰 그림자는 쓰지 않는다.

이 파일은 사내 업무 앱(견적·생산계획·서비스 등)의 화면 기준이다. 회사 홍보 페이지를 복제하는 기준이 아니다.

## Colors

### Brand & Accent
- `primary` #0B50F2 (DN Blue): 주 버튼, 선택된 탭·태그, 링크, 현재 위치 표시, 핵심 숫자 하나.
- `primary-hover` #1142B6: 파란 버튼을 누르거나 올렸을 때.
- `primary-tint` #D7E3FF: 선택된 행, 추천안 칸의 옅은 배경.
- `navy-deep` #001230: 어두운 띠(표지 영역, 요약 카드)의 배경. 글자는 흰색.

### Surface
- `canvas` #FFFFFF: 기본 바탕.
- `surface` #F4F4F4: 표 머리칸, 보조 버튼 바탕, 입력 묶음 배경.
- `surface-soft` #F8F8F8: 넓은 구역 구분.
- `utility-bar` #000000: 맨 위 보조 메뉴 줄(쓸 때만).

### Text
- `ink` #111111: 제목, 표 머리글, 중요한 값.
- `body` #444444: 본문, 표 내용.
- `body-muted` #767676: 보조 설명, 날짜, 단위, 비활성 탭.
- `disabled` #A9A9A9: 쓸 수 없는 버튼·입력.

### Hairlines & Borders
- `line-strong` #111111: 표 위·아래 굵은 테두리(1px), 강조 구분선.
- `line` #D4D4D4: 표 칸 사이 선, 입력 테두리.
- `line-soft` #D9D9D9: 태그 테두리.
- `divider` #EEEEEE: 머리띠 아래 선, 구역 사이 옅은 선.

### Status `[기본값]`
웹사이트에는 상태색이 없다. 업무 앱의 상태 표시에만 쓴다.
- `status-ok` #0F766E: 계산 완료, 제약 충족, 합격.
- `status-warn` #B45309: 기준일 경과, 확인 필요, 계산 불가 안내.
- `status-error` #D92D20: 입력 오류, 하드 제약 위반.
색만으로 뜻을 전하지 않는다. 항상 글자(「계산 완료」, 「제약 위반」)를 함께 쓴다.

## Typography

### Font Family
Pretendard 하나. 대체 글꼴은 맑은 고딕. 웹사이트와 같다.

### Hierarchy
| 역할 | 크기 | 굵기 | 쓰는 곳 |
|---|---|---|---|
| page-title | 48px | 700 | 화면 제목 하나(웹사이트 64px를 업무 화면에 맞게 줄임) |
| section-title | 32px | 700 | 화면 안 큰 구역 |
| block-title | 24px | 700 | 카드·표 제목 |
| sub-title | 20px | 500 | 제목 아래 설명(`body-muted`) |
| body-lg | 18px | 400 | 표 내용, 중요한 본문 |
| body | 16px | 400 | 기본 본문, 입력 |
| caption | 14px | 400 | 단위, 기준일, 출처 |
| number-kpi | 40px | 700 | 핵심 숫자(수주 가능성 중앙값 등) |

### Principles
- 굵기는 700·500·400 세 단계만 쓴다.
- 숫자는 `tabular-nums`로 자릿수를 맞추고 오른쪽 정렬한다. 금액 옆에 통화 코드(KRW·USD·EUR)를, 아래에 기준일을 `caption`으로 쓴다.
- 범위 예측은 「하한 ~ 중앙 ~ 상한」 순서로 쓰고 중앙값만 `ink` 굵게 표시한다.

### Font Policy
Pretendard 외 글꼴을 쓰지 않는다. 이미지 글자를 쓰지 않는다.

## Layout

### Spacing System
4px 단위. 8·12·16·24·32·48·60px을 쓴다. 화면 제목 위 80px, 구역 사이 60px.

### Grid & Container
- 내용 폭 최대 1280px, 좌우 여백 40px 이상.
- 머리띠 높이 80px, 흰 바탕, 아래 `divider` 1px.
- 업무 화면은 왼쪽에 입력·조건, 오른쪽에 계산 결과를 두는 2단을 기본으로 한다(7:5 또는 1:1).

### Whitespace Philosophy
구역은 선보다 여백으로 나눈다. 선은 표와 머리띠에만 쓴다.

## Elevation & Depth
- 기본은 그림자 없음.
- 떠 있는 카드: `2px 2px 12px rgba(0,0,0,0.08)`.
- 화면에 떠 있는 둥근 버튼(맨 위로 등): `6px 6px 12px rgba(0,0,0,0.3)`.

### Decorative Depth
그라데이션·유리 효과·큰 그림자를 쓰지 않는다.

## Shapes

### Border Radius Scale
- 버튼·입력·표·드롭다운: 0px(각진 모서리). 웹사이트 버튼과 입력은 모서리를 둥글리지 않는다.
- 카드: 20px.
- 태그·필터 칩·토글: 30px(알약).
- 원형 아이콘 버튼: 50%.

### Photography Geometry
제품 사진·도면은 사내 승인 자료만 쓴다. 실습 화면에는 사진을 넣지 않는다.

### Logo
모든 앱의 모든 화면(로그인 포함) 머리띠 왼쪽에 로고를 넣는다(필수). 로고는 사용자가 제공한 아래 두 파일만 쓴다. 다시 그리거나 색·비율을 바꾸지 않는다.
| 파일 | 크기 | 쓰는 곳 |
|---|---|---|
| `assets/img/DN_Solutions_logo_transparent.png` | 544×110, 투명 바탕 | 기본. 흰 머리띠·흰 바탕 위 |
| `assets/img/DN_Solutions_logo.png` | 544×110, 흰 바탕 | 인쇄·PDF·보고서처럼 투명 처리가 안 되는 곳 |
- 머리띠에서는 높이 28~32px(가로는 비율대로)로 표시하고, 주위에 로고 높이의 절반 이상 여백을 둔다.
- `alt="DN Solutions"`를 붙인다. 로고를 누르면 앱 첫 화면으로 간다.
- 어두운 바탕(`navy-deep`, 검정) 위에는 이 로고를 올리지 않는다. 그 자리에는 흰 글자 「DN Solutions」를 쓴다.
- 정적 화면 실습에서는 `<img src="assets/img/DN_Solutions_logo_transparent.png">`처럼 상대 경로로 넣어 더블클릭으로 열어도 보이게 한다.

## Components

### Top Navigation
흰 머리띠 80px. 왼쪽에 로고 이미지(투명 바탕, 높이 28~32px)와 앱 이름(16px 500 `ink`), 가운데 메뉴(16~18px, 500), 오른쪽에 사용자 역할 표시와 로그아웃. 현재 메뉴는 `primary` 글자와 아래 2px 선.

### Buttons
높이 48px, 좌우 안쪽 여백 24px, 16px 500, 모서리 0px.
| 종류 | 바탕 | 글자 | 테두리 | 누를 때 | 쓰는 곳 |
|---|---|---|---|---|---|
| 주(파랑) | #0B50F2 | #FFFFFF | #0B50F2 | 바탕 #1142B6 | 화면에서 가장 중요한 행동 하나(「승인 요청」, 「계산」) |
| 기본(검정) | #111111 | #FFFFFF | #111111 | 바탕 #767676 | 일반 확정·저장 |
| 선(파랑) | #FFFFFF | #0B50F2 | #0B50F2 | 글자·선 #1142B6 | 보조 행동(「결과 기록」) |
| 선(회색) | #FFFFFF | #767676 | #767676 | 글자 #111111 | 취소, 되돌리기 |
| 비활성 | #F4F4F4 | #A9A9A9 | #D4D4D4 | — | 조건이 안 맞을 때 |
한 화면에 파란 주 버튼은 하나만 둔다. 버튼 여러 개는 가운데 정렬, 간격 12px, 폭 200px.

### Cards & Containers
- 정보 카드: 흰 바탕, 1px `line` 테두리 또는 떠 있는 그림자, 모서리 20px, 안쪽 여백 24~32px.
- 요약 띠: `navy-deep` 바탕에 흰 글자, 핵심 숫자는 `number-kpi`. 화면 맨 위 한 곳에만.
- 추천안 카드: `primary-tint` 바탕, 왼쪽 4px `primary` 선, 「추천」 태그.

### Tables (업무 앱 핵심)
- 표 위 테두리 1px `line-strong`, 칸 사이 1px `line`.
- 머리칸: `surface` 바탕, `ink` 16~18px 700, 가운데 정렬.
- 내용칸: `body` 16~18px 400, 위아래 여백 16~20px. 글자는 왼쪽, 숫자는 오른쪽 정렬.
- 선택된 행: `primary-tint` 바탕. 마우스를 올린 행: `surface-soft`.
- 비교표(할인율×납기 등)의 추천 칸은 `primary-tint` 바탕과 굵은 숫자, 기준안 칸은 「기준」 태그.

### Tags & Filters
알약 모양 30px, 높이 32~36px, 16px. 기본: 흰 바탕, `line-soft` 테두리, `body-muted` 글자. 선택: `primary` 테두리와 글자.

### Inputs & Forms
높이 48px, 1px `line` 테두리, 모서리 0px, 안쪽 여백 16px, 16px 글자. 초점: 테두리 `primary`. 오류: 테두리 `status-error`와 아래 14px 안내 문구. 라벨은 입력 위에 16px 500 `ink`, 단위는 입력 오른쪽에 `body-muted`.

### States
- 불러오는 중: 표 자리에 회색 줄 자리 표시.
- 빈 상태: `body-muted` 문장 한 줄과 다음 행동 버튼.
- 계산 불가: `status-warn` 글자의 안내 상자(옅은 `surface` 바탕)와 「직접 판단」 버튼. 오류처럼 빨갛게 보이지 않게 한다.
- 권한 없음: 기밀 값 자리에 「권한 없음」 글자. 값을 흐리게 가리지 않는다.

### Footer
`surface-soft` 바탕, 14px `body-muted`. 「모든 값은 실습용 합성 데이터입니다」와 데이터 기준일을 쓴다.

## Do's and Don'ts

### Do
- 파랑은 행동과 선택에만 쓴다.
- 금액에는 통화 코드, 환산 값에는 기준일을 붙인다.
- 계산 결과 옆에 계산 방법 한 줄과 데이터 기준일을 `caption`으로 쓴다.
- 사람이 확정하는 칸은 계산 값과 다른 칸으로 두고 「확정」 표시를 단다.

### Don't
- 파랑 외의 브랜드색을 만들지 않는다.
- 버튼·입력·표 모서리를 둥글리지 않는다.
- 제공된 두 로고 파일 외의 로고를 쓰거나, 로고를 다시 그리거나 늘이지 않는다.
- 제품 사진, 도면을 넣지 않는다.
- 색만으로 상태를 알리지 않는다.
- 그라데이션, 유리 효과, 큰 그림자를 쓰지 않는다.

## Responsive Behavior

### Breakpoints
- 1280px 이상: 2단.
- 1024~1279px: 2단, 여백 축소.
- 1023px 이하: 1단(조건 위, 결과 아래).

### Touch Targets
버튼·입력 높이 48px 이상.

### Collapsing Strategy
좁은 화면에서는 비교표를 가로 스크롤로 두고 첫 열(조건)을 고정한다.

### Image Behavior
이미지를 쓰지 않는 것이 기본이다.

## Iteration Guide
- 웹사이트 디자인이 바뀌면 같은 공개 페이지의 `common.css`를 다시 확인하고 색·크기 값을 고친 뒤 확인일을 바꾼다.
- 사내 공식 디자인 가이드를 받으면 그 값을 따르고 이 파일의 출처를 바꾼다.

## Known Gaps
- 상태색(ok·warn·error)과 숫자 표기 규칙은 웹사이트에 없어 `[기본값]`으로 정했다.
- 사내 공식 브랜드 가이드(로고 최소 크기·여백 규정 등)는 확인하지 않았다. 로고 파일은 사용자가 제공한 것이다(2026-12-07).
