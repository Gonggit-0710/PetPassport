# 이전 작업 기준 기록 (A단계) — 2026-12-14 / Claude

이번 작업: (1) 게임 페이지를 gogogong.us로 이전, (2) pawtrip.us를 GitHub Pages에서 Cloudflare 동적 호스팅으로 이전.
이 문서는 아무것도 바꾸기 전 상태를 남긴다. 계정 이메일은 적지 않는다.

## 1. 지금 주소 응답 (2026-12-14 07:5x PT, 앱 내장 브라우저에서 fetch, cache: no-store, redirect: manual)

| 주소 | 상태 | Content-Type | 바이트 | md5 |
|---|---|---|---|---|
| https://pawtrip.us/games/ | 200 | text/html; charset=utf-8 | 2758 | 3168e19dbb0f6ac5065d87eecf62ef3f |
| https://pawtrip.us/games/not-the-vacuum/ | 200 | text/html; charset=utf-8 | 5909 | e60c310e1c0b2954174c1dd979d60f76 |
| https://pawtrip.us/games/not-the-vacuum/privacy/ | 200 | text/html; charset=utf-8 | 27104 | 287567f94ef06eced90468f614aa1ddd |
| https://pawtrip.us/games/not-the-vacuum/privacy/2026-10-21/ | 200 | text/html; charset=utf-8 | 23083 | 1d0ba5360df42d78953e0afc04c2aa21 |
| https://pawtrip.us/games/not-the-vacuum/privacy/2026-10-12/ | 200 | text/html; charset=utf-8 | 14893 | 4b9add50e8a8f96b98bd590927b74b11 |
| https://pawtrip.us/app-ads.txt | 200 | text/plain; charset=utf-8 | 59 | d362ad8553fff731fac93f6c6e8b857a |
| https://pawtrip.us/ | 200 | text/html; charset=utf-8 | 119154 | fc6a4c78623a94bb71ac10db26c2a072 |
| https://pawtrip.us/games/nonexistent-test/ (없는 경로) | 404 | text/html; charset=utf-8 | 906 | — |

- 리디렉션 없음(모두 basic 응답). md5 계산기는 'abc' → 900150983cd24fb0d6963f7d28e17f72로 자체 검증.
- 이 작업 공간의 명령줄에서는 pawtrip.us·gogogong.us 접속이 막혀 있어 curl 결과는 없음(브라우저 결과만).

## 2. 방침 원본 대조 (1장 기준값)

| 파일 | 게임 원본(Dev\release\privacy) | 저장소 games/ | 운영 게시본 |
|---|---|---|---|
| index.html | 287567f9… | 287567f9… | 287567f9… |
| 2026-10-21/index.html | 1d0ba536… | 1d0ba536… | 1d0ba536… |
| 2026-10-12/index.html | 4b9add50… | 4b9add50… | 4b9add50… |

세 곳 모두 같음 → 멈출 이유 없음. 세 파일 안의 링크는 모두 상대 경로(#ko·#en·./2026-10-21/·./2026-10-12/·../)라 바이트 그대로 새 도메인으로 옮겨도 깨지지 않음. 스크립트 0개.

## 3. app-ads.txt

- 내용 한 줄: `google.com, pub-6262324542700705, DIRECT, f08c47fec0942fa0` (59바이트, md5 d362ad8553fff731fac93f6c6e8b857a). 저장소 파일과 운영 응답 같음.

## 4. Cloudflare 기록 (사용자 캡처·내보내기로 받을 것 — 대기 중)

- [x] 두 영역 DNS 내보내기(사용자 제공, 2026-12-14 16:23 UTC) 원본: docs/baseline/dns-pawtrip.us-2026-12-14.txt, docs/baseline/dns-gogogong.us-2026-12-14.txt. 파일의 cf_tags에 프록시 상태가 들어 있음.

### pawtrip.us (이전 전)
| 이름 | 종류 | 값 | 프록시 | T1에서 |
|---|---|---|---|---|
| pawtrip.us | A ×4 | 185.199.108.153 / .109.153 / .110.153 / .111.153 (GitHub Pages) | 꺼짐 | 바꿈(Cloudflare 사용자 지정 도메인으로) |
| www | CNAME | gonggit-0710.github.io | 꺼짐 | 바꿈 |
| yami | CNAME | gonggit-0710.github.io | 꺼짐 | 손대지 않음(사용자 확인 08:38: 베타 게임 페이지, 이번 이전 범위 아님) |
| pawtrip.us | MX ×3 | route1(82)·route2(45)·route3(49).mx.cloudflare.net | — | 그대로 |
| cf2024-1._domainkey | TXT | DKIM 공개 키 | — | 그대로 |
| pawtrip.us | TXT | v=spf1 include:_spf.mx.cloudflare.net ~all | — | 그대로 |
| pawtrip.us | TXT | google-site-verification=… (Search Console) | — | 그대로 |
| _github-pages-challenge-gonggit-0710 | TXT | GitHub 도메인 인증 | — | 그대로(되돌릴 길) |
| NS | | leif·ollie.ns.cloudflare.com | — | 그대로 |

### gogogong.us (G1 전)
- A·AAAA·CNAME 없음(웹 기록 없음). MX ×3(route1 7·route2 51·route3 70), DKIM TXT, SPF TXT가 이미 있음 → 이 영역에도 Email Routing이 켜져 있는 것으로 보임. G1은 웹 기록만 추가하고 이 기록들은 손대지 않음.
- [x] pawtrip.us Email Routing 설정 화면의 DNS 기록 (사용자 캡처, 2026-12-14 08:20 PT) — 이 기록들은 T1에서 손대지 않는다
  - MX pawtrip.us 82 route1.mx.cloudflare.net. (잠김)
  - MX pawtrip.us 45 route2.mx.cloudflare.net. (잠김)
  - MX pawtrip.us 49 route3.mx.cloudflare.net. (잠김)
  - TXT cf2024-1._domainkey.pawtrip.us "v=DKIM1; h=sha256; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAiweykoi…IDAQAB" (잠김, 공개 키 전체는 캡처에 있음)
  - TXT pawtrip.us "v=spf1 include:_spf.mx.cloudflare.net ~all" (잠김 아님)
  - 하위 주소(Subaddressing) 꺼짐
- [x] pawtrip.us Email Routing 규칙(사용자 캡처, 08:36 PT): help@pawtrip.us → 동작 "Send to an email"(전달), 목적지는 캡처에서 잘림(기록하지 않음). 규칙 목록(08:40 PT 캡처, 받는 쪽 주소는 기록하지 않음):
  - pawtrip.us: 나머지 모두 받기(Catch-all) 꺼짐(동작 Drop). 사용자 지정 주소 2개 모두 켜짐 — help@pawtrip.us, 개인 이름 주소 1개. 둘 다 같은 개인 메일로 전달.
  - gogogong.us: 나머지 모두 받기 꺼짐(동작 Drop). 사용자 지정 주소 3개 모두 켜짐 — help@gogogong.us, 개인 이름 주소 2개(목적지 2곳).
  - T1 뒤 시험 메일: help@pawtrip.us와 pawtrip.us의 개인 이름 주소 두 곳 모두 수신 확인. gogogong.us 메일 기록은 G1에서 손대지 않음.
- [x] 영역 설정(사용자 캡처, 09:04 PT)
  | 항목 | pawtrip.us | gogogong.us |
  |---|---|---|
  | SSL/TLS 모드 | Full | Full |
  | 이메일 주소 난독화 | **켜짐** | 켜짐 → 09:05 PT 사용자가 끔(캡처 확인) |
  | Web Analytics | 등록된 사이트 없음('Get started' 화면) | 같음 |
  | 규칙(Rules) | Overview 캡처에 템플릿만 보임 — 만든 규칙 없음으로 보이나 목록 화면은 따로 확인하지 않음. G2 규칙 만들 때 다시 확인 | 캡처 없음(웹 기록이 없어 지금은 적용될 곳 없음) |
  | 최근 24시간 요청 | — | 0 |

## 5. 지금 배포 구조(참고)

- .github/workflows/pages.yml: build_pages.py → unittest → prepare_site.py(목록 복사, games·app-ads.txt 포함) → check_release.py → GitHub Pages.
- sw.js는 /app-ads.txt, /games, /games/* 를 서비스 워커 처리에서 이미 제외 → 리디렉션 규칙이 네트워크에서 그대로 보임.
