# ai-pickle.github.io

**피클(Pickle)** — 말로 부탁하면 대신 처리해 주는 개인 AI 비서(personal AI assistant)의 초대 안내 사이트입니다.
전화 대행, 항공권 최저가 감시, 온라인 교육 수강, 업무용 웹앱 제작, 지원금 알림, 공공임대 대기 알림까지
실제로 쓰는 활용 가이드 10편과 초대·가입 가이드 4편을 담았습니다. 자동화(automation)로 잔일을 줄이고 싶은 한국(Korea) 사용자를 위한 페이지입니다.

- 사이트: **https://ai-pickle.github.io/**
- 시작하기: https://ai-pickle.github.io/guides/invite-guide.html
- 검색 키워드: AI 비서 · AI 개인비서 · personal assistant · automation · Korea · Pickle · ai-agent

정적 사이트이며 GitHub Pages(`main` / root)로 배포합니다.

## 구성

| 경로 | 설명 |
| --- | --- |
| `index.html` | 메인 랜딩(피클 초대 페이지) — 히어로·대화 예시·장점 3·비교·가이드 10·초대 혜택·FAQ |
| `invite-code/index.html` | 피클 초대 코드 `WNF8F434XM4N` 전용 페이지 — 버튼 한 번으로 바로 가입·가입 방법·FAQ·OG 이미지 |
| `invite-share/index.html` | 피클 초대 코드 나눔 `FZTWTR6BV69N` 전용 페이지 — 버튼 한 번으로 바로 가입·가입 순서·첫 심부름 3가지·FAQ 7·OG 이미지 |
| `guides/call-proxy.html` | 01 대신 전화 걸어주는 AI 비서 |
| `guides/flight-watch.html` | 02 항공권·숙소 최저가 감시 |
| `guides/course-watch.html` | 03 온라인 교육 대리 수강·수료증 |
| `guides/work-app.html` | 04 코딩 없이 업무용 웹앱 |
| `guides/gov-benefits.html` | 05 지원금·환급금 맞춤 알림 |
| `guides/apartment-watch.html` | 06 공공임대·청약 대기 알림 |
| `guides/license-exam.html` | 07 자격증·강습 잔여석 감시 |
| `guides/car-care.html` | 08 자동차 검사·보험 만기 관리 |
| `guides/document-help.html` | 09 문서·엑셀 정리와 보고서 초안 |
| `guides/invite-guide.html` | 10 피클 시작하기 & 초대 티켓 |
| `guides/pickle-invite-code.html` | 11 피클 초대코드 사용법 (초대 링크·코드 차이, 티켓 조건) |
| `guides/pickle-signup.html` | 12 피클 AI 가입 방법 (앱 설치부터 문자 인증까지) |
| `guides/pickle-reset-ticket.html` | 13 피클 초기화 티켓 정리 (전체·절반 차이와 받는 법) |
| `guides/muse-invite-code.html` | 14 Meta 뮤즈 초대코드 사용법 (48시간 안에 입력) |
| `muse/index.html` | 뮤즈(Muse) 초대 코드 5NINXE 안내 — 코드 복사·입력 경로·FAQ |
| `assets/site.css` · `assets/site.js` | 공용 디자인 시스템과 스크립트 (+ 유입 `?ref=`·클릭 추적) |
| `assets/poster.css` | 공용 포스터 카드(3D 프레임)·강조 버튼 스타일 |
| `assets/home.css` | 메인 페이지 전용 히어로·가치 카드·대가성 고지·대화 예시 스타일 |
| `sitemap.xml` · `robots.txt` | SEO (메인 + 뮤즈 + 초대 코드 + 초대 코드 나눔 + 가이드 14 = 18 URL) |
| `6416b1ea0bc18a943982a51cc36cb86f.txt` | IndexNow 소유권 확인 키 (Bing·Naver·Yandex·Seznam 즉시 색인 요청용) |
| `poster.png` · `poster.webp` · `invite-code/poster.*` · `invite-share/poster.*` | 세 페이지 대표 포스터(OG + 상단 배너). OG에는 1024×1024 PNG, 페이지에는 WebP |
| `banner.png` · `og.png` · `favicon.svg` | 이미지 (가이드 페이지 OG 등) |

- 메인 페이지(`/`)의 가입 버튼(`가입하기 →`)은 열린 초대 링크 `https://pickle.com/i/WNF8F434XM4N` · `https://pickle.com/i/FZTWTR6BV69N` 로 연결됩니다. (2027-01-02: `FCN9P2HT3QDN` 초대장 0/5 소진으로 마감 → 링크 전환)
- 초대 코드 페이지(`/invite-code/`)의 모든 가입 버튼(`가입하기 →`)은 `https://pickle.com/i/WNF8F434XM4N` 로 연결됩니다.
- 초대 코드 나눔 페이지(`/invite-share/`)의 모든 가입 버튼(`가입하기 →`)은 `https://pickle.com/i/FZTWTR6BV69N` 로 연결됩니다. 세 페이지의 코드는 섞이지 않습니다.
- 세 페이지 모두 화면에 초대 코드를 적지 않고, 가입 버튼(`<a href="https://pickle.com/i/…">`) 한 번으로 초대 링크가 열립니다. 코드 복사·링크 복사 버튼은 두지 않습니다.
- 메인·초대 코드 나눔 페이지에는 대가성 고지를 함께 두었습니다.
- 페이지는 개인정보 없이 일반화한 시나리오만 담습니다.

## 유입·클릭 추적 (쿠키 없음, 집계 전용)

- `assets/site.js`: `?ref=`(또는 `utm_source`) → 없으면 `document.referrer` 도메인 → 없으면 `direct`. 유입 출처는 `sessionStorage`에만 잠깐 보관해 `/` → `/guides/*` 이동에도 유지됩니다.
- 이벤트: 페이지뷰(`pv`), 피클 초대 링크 클릭 — 메인 `pickle_invite_click`(WNF8F434XM4N·FZTWTR6BV69N) / 초대 코드 페이지 `pickle_invite2_click`(WNF8F434XM4N) / 초대 코드 나눔 페이지 `pickle_invite3_click`(FZTWTR6BV69N), 뮤즈 코드 복사(`muse_copy`), 뮤즈 가입 링크 클릭(`muse_join_click`). 피클 초대 페이지들은 이벤트 키와 페이지 키(`/`, `/invite-code/`, `/invite-share/`)가 분리되어 집계가 섞이지 않습니다.
- 집계 서버: 별도 Cloudflare Worker `ai-pickle-stats` + KV `ai-pickle-stats-kv` (`https://ai-pickle-stats.money-kr.workers.dev/`). 디픽·hn-puls와 서버·저장소를 공유하지 않습니다.
- 쿠키·IP·브라우저 정보·개인정보를 저장하지 않으며, 하루 단위 합계만 보관합니다. DNT(Do Not Track) 브라우저에서는 전송하지 않습니다.
- 집계 확인: https://ai-pickle-stats.money-kr.workers.dev/ (JSON: `/stats`)
- 예시 유입 주소: `?ref=dpick`, `?ref=dpick-banner`, `?ref=posteasy`, `?ref=kakao`, `?ref=naver`, `?ref=google`, `?ref=search`

## 피클 초대 코드 페이지 (`/invite-code/`)

- 페이지: https://ai-pickle.github.io/invite-code/ — 초대 코드 `WNF8F434XM4N`, 가입 링크 `https://pickle.com/i/WNF8F434XM4N`
- 메인 페이지(`/`, `WNF8F434XM4N`·`FZTWTR6BV69N`)와 완전히 분리된 별도 페이지입니다. 제목·설명·FAQ·구성 문구를 페이지별로 다르게 썼고, canonical은 각자 자기 주소를 가리킵니다.
- 화면에는 초대 코드를 쓰지 않고 `가입하기 →` 버튼만 둡니다. 초대 링크 클릭(`pickle_invite2_click`)은 `?ref=` 유입 출처와 함께 `ai-pickle-stats`에 집계됩니다.
- 메인 페이지 푸터에서 작은 링크로 서로 연결되어 있습니다.

## 피클 초대 코드 나눔 페이지 (`/invite-share/`)

- 페이지: https://ai-pickle.github.io/invite-share/ — 초대 코드 `FZTWTR6BV69N`, 가입 링크 `https://pickle.com/i/FZTWTR6BV69N`
- 메인(`/`)·초대 코드(`/invite-code/`) 페이지와 완전히 분리된 별도 페이지입니다. 제목·설명·본문·OG 이미지·FAQ 7문항을 페이지별로 새로 썼고, canonical은 자기 주소를 가리킵니다.
- 맨 위에 대가성·유의 고지(공식 페이지 아님·초대한 사람과 가입한 사람 모두 티켓 지급·장수는 앱 초대 화면 기준)를 두었고, 모든 초대 링크는 새 창(`target="_blank" rel="noopener noreferrer"`)으로 엽니다.
- 화면에는 초대 코드를 쓰지 않고 `가입하기 →` 버튼만 둡니다. 초대 링크 클릭(`pickle_invite3_click`)은 `?ref=` 유입 출처와 함께 `ai-pickle-stats`에 집계됩니다.
- 메인·초대 코드 페이지 푸터에서 작은 링크로 연결되어 있습니다.

## 뮤즈(Muse) 초대 코드

- 페이지: https://ai-pickle.github.io/muse/ — 초대 코드 `5NINXE`, 가입 링크 `https://muse.ai/join`
- 뮤즈 페이지도 같은 `?ref=` 유입 추적과 `muse_copy` / `muse_join_click` 이벤트를 기록합니다.
- 보너스·48시간 조건은 공식 도움말 센터가 아니라 앱 화면 안내 기준이며 바뀔 수 있다는 안내를 페이지에 포함했습니다.
