# 백세수첩 (baekse-note)

50+ 어른과 4050 자녀가 꺼내 보는 생활정책 · 복지 · 건강 수첩 — 독립 디지털 웹진

- **제호**: 백세수첩
- **슬로건**: 50+ 어른과 4050 자녀가 꺼내 보는 생활정책 · 복지 · 건강 수첩
- **창간호**: 2026년 12월 31일 (창간호 · 제1호)
- **라이브 주소**: https://baeksenote.p-e.kr/
- **제보·문의**: zuvor79@naver.com

> 본 사이트는 「신문 등의 진흥에 관한 법률」상 등록된 인터넷신문이 아닌, 개인이 운영하는 시니어·복지·생활정책 디지털 웹진입니다.

## 구성

```
baekse-note/
├── index.html                     # 창간호 첫 화면 (톱 기사·주요 기사·섹션 필터·검색·기사 목록)
├── about.html                     # 웹진 소개·편집 원칙·미등록 고지
├── articles/
│   ├── 2027-four-insurance-numbers.html      # 정책·지원금 (톱) 2027년 4대보험·고용보험
│   ├── long-term-care-5-steps.html           # 건강·돌봄 부모님 장기요양등급 신청 5단계
│   ├── 2027-nps-senior-jobs.html             # 연금·일자리 2027년 국민연금·노인일자리
│   ├── year-end-tax-new-year-checklist.html  # 정책·지원금 연말 절세·1월 체크리스트
│   └── winter-cold-flu-safety-7.html         # 우리동네·생활 겨울 한파·독감 생활안전 7가지
├── assets/
│   ├── style.css                  # 신문형 웹진 스타일 (종이 톤·반응형·글자 크기 변수)
│   ├── app.js                     # 글자 크기 조절(localStorage)·섹션 필터·검색
│   ├── favicon.svg
│   ├── og-cover.png               # 1200×630 SNS 대표 이미지
│   └── img/                       # 기사별 도표 (1000×560 PNG 5장)
├── rss.xml
├── sitemap.xml
├── robots.txt
└── CNAME                          # 커스텀 도메인 baeksenote.p-e.kr (삭제 금지)
```

## 주요 기능

- **글자 크기 조절**: 헤더의 `가- / 가 / 가+` 버튼. 15·17·19·21px 네 단계이며 `localStorage`(`baekse-note-font-size`)에 저장되어 모든 페이지에 적용됩니다. 기본 본문 17px·행간 1.8·`word-break: keep-all`.
- **섹션 필터**: 전체 / 정책·지원금(`policy`) / 연금·일자리(`pension`) / 건강·돌봄(`health`) / 우리동네·생활(`local`). URL의 `?section=` 값으로도 진입할 수 있습니다.
- **검색**: 첫 화면에서 제목·요약·키워드를 함께 검색합니다. 필터와 동시에 적용됩니다.
- **반응형**: PC 1200px 신문형, 모바일 360px·390px에서 가로 넘침이 없습니다.
- **상대 경로**: 모든 내부 링크·자산은 `./`, `../` 상대 경로라 GitHub Pages 서브패스(`/baekse-note/`)에서도 그대로 동작합니다.

## 디자인 토큰

| 용도 | 색상 |
|---|---|
| 배경 | `#faf9f6` |
| 카드 | `#ffffff` |
| 본문 | `#1c2026` |
| 보조 | `#525c6a` |
| 테두리 | `#e2ddd3` |
| 주 강조(깊은 남색) | `#1e3a5f` |
| 보조 강조(따뜻한 앰버) | `#b45309` |

## 새 기사 추가하기

1. `articles/`에 기존 기사 HTML을 복사해 파일을 만들고 본문·출처·메타 태그를 수정합니다.
2. `index.html`의 그리드(`.card-grid`)와 목록(`.article-list`)에 같은 `data-article`(슬러그)·`data-cat`(섹션)·`data-keywords`(검색 키워드)로 항목을 추가합니다.
3. `rss.xml`과 `sitemap.xml`에 새 URL을 추가합니다.
4. 도표 이미지가 필요하면 `assets/img/`에 추가합니다(권장 1000×560).

## 이미지 제작

`og-cover.png`와 `assets/img/*.png`는 Pretendard 글꼴과 Pillow로 제작했습니다. 재생성 스크립트는 저장소 밖 작업 폴더의 `work/make_baekse_images.py`에 있습니다.

## 배포

GitHub 저장소 `seochanghee113-eng/baekse-note`의 `main` 브랜치 루트를 GitHub Pages로 게시합니다. 커스텀 도메인 `https://baeksenote.p-e.kr/`는 루트의 `CNAME` 파일(`baeksenote.p-e.kr`)과 DNS CNAME 레코드(`baeksenote.p-e.kr` → `seochanghee113-eng.github.io`)로 연결되어 있으며, `CNAME` 파일은 삭제하거나 수정하지 않습니다.

```bash
git add .
git commit -m "창간호 발행"
git push origin main
```

## 편집 원칙 요약

- 공식 부처·공공기관·법령 원문을 우선 확인하고, 출처와 기준일을 기사에 표시합니다.
- 확인되지 않은 수치는 쓰지 않으며, 제도의 조건(대상·시점·예외)을 함께 적습니다.
- 광고·협찬과 기사를 구분하고, 오류 정정 요청을 받습니다.
- 개인의 사적인 정보는 기사에 쓰지 않습니다.
- 기사 내용은 기준일 현재 일반 정보이며, 법률·세무·의학적 조언을 대신하지 않습니다.
