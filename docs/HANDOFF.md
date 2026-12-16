# PawTrip 작업 인수인계

## 항공사 비교 표 잘림 수정 — 2026-12-17 한국시간 / Codex

- `/#airlines` 비교 표의 최소 너비가 본문보다 커서 오른쪽 주의·연락처 열이 처음 화면에서 잘려 보였습니다. `base.css`와 `index.html`을 수정해 넓은 본문에서는 6개 열을 본문 너비에 맞추고, 좁은 본문에서는 항공사별 항목을 줄을 나눠 표시합니다. 주의·연락처와 출처 링크가 좁은 폭에서도 줄바꿈되도록 했습니다.
- 로컬 Chromium에서 320·390·768·1024·1280·1440·2017px 화면의 셀과 링크가 가로로 잘리지 않는 것을 확인했습니다. 모바일 견종 검색과 기존 아시아나 기록 링크도 검증했습니다. 단위·회귀 검사 23개와 공개 파일 125개 검사를 통과했습니다. 변경을 로컬에 저장했습니다.
- [커밋 `4f06105`](https://github.com/Gonggit-0710/PetPassport/commit/4f0610560a8ce0beb2bf67174987ac27dfa00484)를 `main`에 푸시한 뒤 Cloudflare 자동 배포에 성공했습니다. 확인 당시 `pawtrip-web` 운영 버전 `a1c7a8a7`은 `Ready` 상태로 트래픽 100%를 처리했습니다. [Cloudflare 빌드 기록](https://dash.cloudflare.com/4c54467afae8b671f9cc0d0d5d04eb92/workers/services/view/pawtrip-web/production/builds/f8f666cb-3508-4843-a59f-09206b796125)
- 배포 후 Chromium에서 실제 페이지를 열어 데스크톱 1440px에서는 6개 열이 본문 안에 들어오고, 모바일 390px에서는 항공사별 항목이 여러 줄로 표시되는 것을 확인했습니다. 두 화면 모두 가로 잘림 없이 ‘주의·연락처’ 제목, 전화번호, 공식 페이지 링크가 보였습니다. [PawTrip 항공사 비교](https://pawtrip.us/#airlines)

## 대한항공·아시아나 운항 통합 반영 — 2026-12-17 한국시간 / Codex

- 2026년 12월 17일 출발편부터 기존 아시아나 운항편이 대한항공 편명으로 전환되는 점을 반영했습니다. 항공편 추천과 비용 계산은 출발일 미입력 또는 12월 17일 이후에 구 아시아나를 제외합니다. 12월 16일까지의 날짜를 명시하면 통합 전 요금을 참고할 수 있습니다. 일정 계산의 추천도 같은 전환 기준을 사용합니다. [대한항공 예약 이관 공식 공지](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2609-rservation-information?hl=ko)
- `data.json`에 전환일과 승계 항공사를 기록하고, `index.html`, `trip-plan.js`, 페이지 생성기에서 추천과 표시를 갱신했습니다. 기존 `/airlines/oz/`와 `/domestic/#air-oz`는 유지하고 대한항공 규정 및 기존 예약의 승인·요금 확인을 안내합니다. 구 아시아나 상세 규정과 요금표는 접힌 통합 전 자료에 남겼습니다. 대한항공 일반 운송 요금은 종전 수치를 유지하고 인천공항 T2 카운터 변경 안내를 추가했습니다.
- 생성 27개 페이지, 단위·회귀 검사 23개, 배포 준비 및 공개 파일 125개 검사를 통과했습니다. 390px Chromium 로컬 확인에서 날짜 없음·12월 16일·17일·이후의 추천과 비용, 일정 계산의 제외 처리, 아시아나 기존 상세·국내 이동 링크를 검증했습니다. 사이트와 이 기록을 로컬에 저장했습니다.

## Codex 프로젝트 분리와 운영 검증 — 2026-12-16 / Codex

| Codex 프로젝트 | 기본 폴더 및 GitHub 원격 | 담당 범위 | 운영 배포 |
|---|---|---|---|
| PawTrip 홈페이지 | `C:\Dev\PetPassport\PetPassport` · `Gonggit-0710/PetPassport` | `pawtrip.us` 반려견 해외 동반 여행 서비스, 국가·항공사 규정, My Dog, PawLog | `main` 푸시 → Cloudflare Workers `pawtrip-web` |
| GoGoGong Games | `C:\Dev\GoGoGong-web` · `Gonggit-0710/GoGoGong-web` | `gogogong.us` 게임 목록과 게임별 소개·지원·개인정보처리방침. 공개 소스는 `public/` | `main` 푸시 → Cloudflare Workers `gogogong-web` |

### 작업 폴더 점검

- 두 프로젝트의 새 로컬 작업에서 첫 PowerShell 호출의 시작 경로와 `git rev-parse --show-toplevel`이 각각 표의 기본 폴더와 일치했습니다. 두 Codex 프로젝트 간 연결 경로가 겹치지 않으며 Git 원격과 Cloudflare Worker도 각각 분리되어 있습니다.
- PawTrip 프로젝트에는 기본 Git 루트 `C:\Dev\PetPassport\PetPassport`와 PawLog 초안·이미지용 보조 폴더 `C:\Dev\PawTrip4u_Blog`만 연결되어 있습니다. 사용자가 상위 `C:\Dev\PetPassport`의 보조 연결을 제거했고, Codex 프로젝트 목록에서 두 폴더만 남은 것을 확인했습니다.
- GoGoGong은 기본 Git 루트 하나만 연결되어 있습니다. 이전 작업 폴더 `C:\ChatGPT\GoGoGong`은 연결 목록에서 빠져 있으며 과거 자료를 로컬에 보관합니다. 복사 명세 39개 파일의 해시를 대조했고 배포 저장소로 옮길 미반영 초안은 발견되지 않았습니다.
- PawTrip의 `AGENTS.md`에 게임 페이지 이전 및 호환 조건을 기록했습니다. PawTrip에 남은 `games/` 파일은 `prepare_site.py`와 `check_release.py`가 참조하므로 보존합니다. 공개 게임 페이지 변경은 GoGoGong 웹 저장소에서 진행합니다.

### 배포와 기존 주소 검증

- 프로젝트 분리 점검을 기록한 [커밋 `b776466`](https://github.com/Gonggit-0710/PetPassport/commit/b7764669d41a186b8876bfd67abd4a79a4e57f01)의 `main` 자동 배포가 2026년 12월 16일 19:16:43 UTC에 완료됐습니다. 확인 당시 `pawtrip-web` 운영 버전 `2757072c`는 `Ready` 상태로 트래픽 `100%`를 처리했습니다. 빌드·배포에는 54초가 걸렸습니다. 이 확인 결과는 인계 문서에 로컬로 기록했습니다. [Cloudflare 빌드 기록](https://dash.cloudflare.com/4c54467afae8b671f9cc0d0d5d04eb92/workers/services/view/pawtrip-web/production/builds/a3ec0440-ab12-4814-8c28-8bfc68416b7b)
- PawTrip 작업 지침·인계 문서 변경 [커밋 `b34a78b`](https://github.com/Gonggit-0710/PetPassport/commit/b34a78b176f437effd711e1d718340979b3595f1)를 `main`에 푸시했습니다. Cloudflare 자동 배포에서 `pawtrip-web` 버전 `9a15f455`가 `Ready`, 운영 트래픽 `100%`로 확인됐습니다. 테스트 23개와 공개 파일 125개 검사가 통과했습니다. [Cloudflare 빌드 로그](https://dash.cloudflare.com/4c54467afae8b671f9cc0d0d5d04eb92/workers/services/view/pawtrip-web/production/builds/2f1c1812-594e-465d-b32d-ce80b54440a5)
- GoGoGong의 독립 자동 배포 성공은 12월 14일 [배포 기록](#인계문서-github-게시자동-배포-성공-확정--2026-12-14--codex)에 있습니다. 이번 확인에서는 GoGoGong 운영 페이지 응답을 검증했습니다.
- PawTrip 배포 후 홈페이지는 HTTP `200`이었습니다. 이전 게임 주소 6개는 각각 GoGoGong의 대응 주소로 HTTP `301` 이동했고 대상은 모두 `200`이었습니다. 방침 주소의 쿼리도 유지됐습니다. 두 도메인의 `/app-ads.txt`는 각각 `200 text/plain`이었고 응답 본문 59바이트가 일치했습니다.
- 실제 브라우저에서 기존 [한국어 `#ko`](https://pawtrip.us/games/not-the-vacuum/privacy/#ko)와 [영어 `#en`](https://pawtrip.us/games/not-the-vacuum/privacy/#en) 주소를 각각 열었습니다. 최종 주소에 같은 앵커가 남았고, 각각 [개인정보처리방침](https://gogogong.us/not-the-vacuum/privacy/#ko)과 [Privacy Policy](https://gogogong.us/not-the-vacuum/privacy/#en) 제목이 화면 상단에 나타났습니다.

## 12월 누락 규정 점검 보완 — 2026-12-14 / Codex

- 사용자 요청으로 11월 1일 반영본 이후 현재 홈페이지가 수치를 제공하는 12개국·국제선 6개 항공사·국내선 6곳·철도·현지 이동·검역·항체검사·비용을 공식 출처와 대조했습니다. 상세 근거·항목별 결과·접근 제한·후속 점검은 [12월 조사 기록](monthly-reviews/2026-12-14.md)에 있습니다.
- 주요 반영: 싱가포르 12월 1일 AQC 요금과 5영업일 예약·하드 케이지, EU 채혈→증명서 발급 90일 및 서울 EU행 검사, 중국 항체검사 1년 유효, 필리핀 현재/2027년 신청분과 경과 규정, 호주 추가 검사·유효기간·멜버른 화물 경로, 트리니티 제한 노선·에어부산 케이지·코레일 좌석 요금. 아시아나 12월 17일 통합 이후 요금은 미확정으로 안내합니다.
- 원본 data.json과 tools/build_pages.py, 계산기 trip-plan.js·index.html·features.js, 생성기 tools/rule_pages.py, 날짜 회귀 검사 및 생성 HTML·검색·사이트맵을 수정했습니다. 확인일은 실제 조사일 2026-12-14이며 12월 1일로 소급하지 않았습니다. 서비스 워커 v62, 수정 JS URL 버전 갱신.
- 기존 국가·항공사 ID·체크 인덱스·준비일·난이도·거리 유지. 새 독립 요건은 끝에 추가. EU 90일과 영국 달력 3개월을 구분하고 입력한 채혈일을 일정표에 반영합니다. 호주 채혈일 기반 5일 운송 가정과 필리핀 2027년 신규 신청은 별도 확인 안내를 계산기·My Dog에 표시합니다.
- 검증: 27개 페이지·검색 178개 생성, Python 23개 검사(순수 Node 날짜 검사 포함) 통과, 125개 공개 파일 check_release 통과. 로컬 브라우저에서 EU 경계와 증명서·채혈일, 비용·시행일 구분, 싱가포르 체크 저장과 My Dog 1/10 연동 확인 후 시험 상태 복원. 운영 사용자 저장 정보는 접근하지 않았습니다.
- 게임 방침 3개·app-ads.txt 기존 MD5 동일. 게임 저장소·GoGoGong·yami·메일·DNS·Wallet 서버 변경 없음. 기존 레이아웃·로고·GA 운영 도메인 조건 유지.
- 월간 점검 담당은 사용자 승인에 따라 Claude에서 Codex로 이전됐으며 AGENTS.md의 담당 안내를 갱신했습니다. 기존 예약 중지 확인·매월 1일 미국 서부 08:51·검증 통과 변경 자동 게시 승인 상태를 보존하고 새 예약은 만들지 않았습니다.
- 이 절 작성 시 로컬 수정·검증을 마쳤으며 이번 변경을 main에 정상 커밋·푸시해 Cloudflare 자동 배포합니다. 실제 커밋·배포 성공·운영 응답 검수 결과는 게시 후 최종 보고에서 구분해 제공합니다. 자기 커밋 해시를 기록하기 위한 반복 푸시는 만들지 않습니다.


## 인계문서 GitHub 게시·자동 배포 성공 확정 — 2026-12-14 / Codex

사용자 요청에 따라 직전 문서 게시와 실제 자동 배포 성공 결과를 두 웹 저장소에 함께 기록합니다. 아래 '설정만 확인/추가 푸시 시험 없음/배포 결과 확인 예정' 서술은 당시 상태이며, 이후 다음 main 푸시에서 자동 배포까지 확인했습니다.

| 사이트 | GitHub main에 게시된 문서 커밋 | Cloudflare 활성 버전 | 실제 결과 |
|---|---|---|---|
| PawTrip / Gonggit-0710/PetPassport | bc361e976f09d7d51563de7b7b7c81d05a8e283c | 608a2c17 | 문서 main 푸시 → 자동 빌드·배포 → Ready 성공 |
| GoGoGong / Gonggit-0710/GoGoGong-web | 39ca6c1aa5fcc61477e5407083cc78f3e4c7e5f2 | 12c12649 | 문서 main 푸시 → 대기열 → 자동 배포 → Ready 성공 |

- PawTrip 게시 문서5개: docs/HANDOFF.md, docs/MIGRATION-BASELINE-2026-12-14.md, docs/MIGRATION-COMPLETED-2026-12-14.md, docs/baseline/dns-pawtrip.us-2026-12-14.txt, docs/baseline/dns-gogogong.us-2026-12-14.txt. GoGoGong은 docs/HANDOFF.md1개. 두 저장소 모두 로컬 HEAD/origin/main 일치0/0 및 작업 폴더 깨끗함 확인.
- 직전 게시·배포에서 사이트 소스/방침/광고 파일/메일/yami/DNS/Pages 설정은 변경하지 않았습니다. PetPassport의 기존 Pages와 Pages 워크플로는 계속 꺼짐, yami-playground의 Pages는 유지됩니다.
- 공개 응답 재검수: pawtrip.us200, gogogong.us200, yami.pawtrip.us200, pawtrip.us/games/→https://gogogong.us/301. 실제 자동 배포는 GitHub Pages와 독립적으로 작동함을 확인했습니다.
- 증거: C:\Dev\PetPassport\handoff-pawtrip-deployed.jpg / handoff-gogogong-deployed.jpg. 운영 소스 최초 이전 커밋과 위 문서 커밋을 구분합니다.
- 이 절은 위 성공 확정 결과를 보존하는 후속 문서 변경이며, 사용자 명시 요청으로 docs/HANDOFF.md만 다시 커밋·푸시합니다. 위 커밋/버전은 이 후속 푸시의 식별자가 아닙니다. 후속 자동 배포 결과는 완료 후 대화에서 별도로 보고하며, 기록 자체를 재기록하기 위한 추가 푸시는 만들지 않습니다.


## 인계문서 GitHub 공유본 — 2026-12-14 / Codex

사용자의 '인계문서 깃허브 저장소에 업데이트' 요청으로 이 인계본을 해당 저장소 main에 커밋·푸시합니다. 아래 '로컬 저장만/미커밋/미푸시' 기록은 각 작성 시점의 이력입니다. 운영 소스 변경 없이 문서만 공유하며, main 푸시로 실행되는 Cloudflare 자동 배포의 결과는 이번 게시 후 별도로 확인합니다. 메일·yami·Pages 설정은 이 문서 게시에서 변경하지 않습니다.


## 다음 작업자가 먼저 읽을 현재 운영 상태 — 2026-12-14 / Codex

사용자 요청으로 이날의 이전·후속 확인을 종합한 최종 인계입니다. 아래 과거 기록의 '배포 대기', 'Pages 유지', '메일 실패 원인 미확인'은 작업 당시 상태이며, 현재 상태는 이 절과 [이전 완료 상세 보고서](MIGRATION-COMPLETED-2026-12-14.md)를 기준으로 합니다.

| 사이트 | 수정할 로컬 저장소 | GitHub / 운영 브랜치 | 현재 호스팅 |
|---|---|---|---|
| pawtrip.us·www.pawtrip.us | C:\Dev\PetPassport\PetPassport | Gonggit-0710/PetPassport / main | Cloudflare Workers: pawtrip-web |
| gogogong.us | C:\Dev\GoGoGong-web | Gonggit-0710/GoGoGong-web / main | Cloudflare Workers: gogogong-web |
| yami.pawtrip.us | 이번 작업에서 수정하지 않음 | Gonggit-0710/yami-playground / main | 기존 별도 GitHub Pages 유지 |

### 앞으로 수정하고 게시하는 방법

1. 해당 저장소의 AGENTS.md·HANDOFF.md를 읽고 로컬 변경을 보존합니다. PawLog 편집은 PAWLOG-WRITING-GUIDE.md도 따릅니다. 게임 Unity 프로젝트 수정과 웹 저장소 수정은 별개입니다.
2. PawTrip은 원본 HTML/JS/CSS, 규정 원본 data.json, PawLog 원본/생성기를 수정하고 기존 생성·검사를 실행합니다. 생성된 국가·항공사 HTML만 직접 바꾸지 않습니다. GoGoGong은 별도 웹 저장소의 public/를 수정하고 `python tools/check_site.py`로 검사합니다.
3. 사용자에게 필요한 미리보기·검토를 제공한 뒤 승인된 변경을 올바른 저장소 main에 커밋·푸시합니다. 기본 커밋·푸시는 사용자가 GitHub Desktop으로 진행하며, 에이전트 직접 게시 요청이 있으면 그 범위를 따릅니다.
4. Cloudflare가 GitHub 푸시를 받아 자동 빌드·배포합니다. 로컬 저장/커밋만으로는 운영 반영되지 않습니다. 두 Worker Settings → Builds에서 저장소·Production branch main·Disable builds=false 확인 완료. PawTrip Include paths는 `*`여서 문서만 푸시해도 빌드 대상입니다. 다른 브랜치·Preview URL을 운영 배포 완료로 해석하지 않습니다.
5. Cloudflare Workers & Pages → 해당 Worker → Deployments에서 새 커밋의 Ready/성공 여부를 확인하고 실제 도메인을 검수합니다. 이번에는 자동 배포 설정과 최초 운영 배포를 확인했으며, 확인만을 위한 추가 테스트 커밋·푸시는 만들지 않았습니다.

PawTrip Cloudflare 빌드 명령(루트 `/`):

```sh
python3 tools/build_pages.py && python3 -m unittest discover -s tools -p 'test_*.py' && python3 tools/prepare_site.py && python3 tools/check_release.py
```

배포 명령:

```sh
npx wrangler deploy --name pawtrip-web --assets ./_site --compatibility-date 2026-12-01
```

`_site/`는 무시되는 생성물입니다. `_site` 안만 수정해 푸시하려고 하지 않습니다. 빌드 설정은 현재 Cloudflare 대시보드에 있으며, PawTrip 저장소에는 Wrangler 설정 파일을 새로 추가하지 않았습니다. GoGoGong은 기존 wrangler.jsonc가 public/를 지정하고 배포 명령은 `npx wrangler deploy`입니다. GoGoGong Cloudflare 빌드 명령은 비어 있으므로 check_site.py를 자동 실행한다고 오해하지 않습니다.

### 종료한 것과 유지할 것

- PetPassport GitHub Pages Branch=None, UI Disabled. `.github/workflows/pages.yml`의 Build and deploy PawTrip도 GitHub UI에서 수동 Disabled. YAML·소스·커밋 이력은 삭제하지 않았습니다. Cloudflare Git 빌드는 독립적으로 계속 켜져 있으므로 Pages를 다시 켤 필요가 없습니다.
- yami-playground의 Pages와 CNAME, 두 도메인의 MX·SPF·DKIM·기타 TXT·메일 전달 규칙은 보존합니다. 사이트 수정이나 배포 때문에 메일 설정을 바꾸지 않습니다.
- pawtrip.us의 첫 규칙 Games to GoGoGong: `/games`·`/games/*` → 접두사만 뺀 gogogong.us 주소로301, 쿼리와 브라우저 앵커 보존. 두 번째 WWW to PawTrip: www → 루트301. `/gamesXYZ/`, 루트 app-ads.txt, yami는 게임 규칙에서 제외됩니다. 상세 표현식은 완료 보고서5절에 있습니다.
- 두 사이트 RUM·이메일 주소 난독화는 꺼짐 유지. PawTrip 기존 GA는 유지하고 GoGoGong·게임 방침에는 분석/추적/자동 삽입 스크립트를 넣지 않습니다.
- 게임 방침3개 원본 바이트와 #ko/#en, 양쪽 루트 app-ads.txt의200·text/plain·59바이트·원본 MD5를 보존합니다. GoGoGong 정책/광고 해시는 완료 보고서6절 및 게임 웹 저장소 인계에 있습니다.

### 검증·남은 확인·저장 상태

- 기존 Pages 종료 뒤 PawTrip/PawLog/My Dog/GoGoGong/현재 방침200, 게임301·www301 유지. PawTrip Hero 정상. yami는200·GitHub.com 응답·MD5 7b4763ce010ad766f29874fe162607f7로 이전 전후 동일. 메일·인증 TXT·yami DNS 전후 정확 동일.
- 메일 실패20회는 Google Play 안내 메일1통의 재시도였습니다. Gmail 일시 제한421/4.7.28,20회 모두 SPF/DKIM/DMARC pass. 12월11일07:06:12 PST 최종 Forwarded 성공으로 오늘 이전 전에 종료됐습니다. 사용자 받은편지함 위치·새 시험 수신은 미검증이며 실제 로그의 개인 목적지 주소/메시지 ID는 문서에 복사하지 않습니다.
- 로컬/Cloudflare PawTrip22개 테스트·공개125개 검사와 GoGoGong check_site 통과. 운영 모바일375/1440 검사는 별도 재실행하지 않았습니다. `/privacy.html`은 Cloudflare 기본307 `/privacy`→200, 없는 경로는빈본문404인 차이를 상세 보고서에 남겼습니다.
- 배포 소스: PawTrip c43795b7fbcef65c9ca77fd18f770394c87078de / GoGoGong4966c2d9d63af26828f14c9ebfd4333609eb4a50. 실제 호스팅 설정 변경과 이 문서 저장을 새 소스 커밋으로 혼동하지 않습니다.
- 증거는 C:\Dev\PetPassport\pages-retired-verification.json, pages-disabled.jpg, pages-workflow-disabled.jpg 및 완료 보고서7절. 민감한 로그·비밀키·토큰을 공개 파일이나 문서에 추가하지 않습니다.
- 이번 정리는 HANDOFF.md와 완료 상세 보고서, C:\Dev\GoGoGong-web\docs\HANDOFF.md의 로컬 문서 갱신입니다. 기존 미커밋 기준 문서/DNS 내보내기는 보존했으며 커밋·푸시·재배포는 하지 않았습니다. 되돌리기 전에 완료 보고서9절과 Pages 재활성화 조건을 읽습니다.

## PetPassport 기존 GitHub Pages 종료 완료 — 2026-12-14 / Codex

- 사용자 명시 요청으로 Gonggit-0710/PetPassport 저장소의 Pages Branch를 None으로 저장. GitHub UI 'GitHub Pages is currently disabled' 확인. 브랜치 기반 기본 Pages 배포도 중단 상태.
- 동일 저장소 Actions의 Build and deploy PawTrip(.github/workflows/pages.yml)만 Disable workflow 적용. UI 'This workflow was disabled manually'·Disabled·Enable workflow 표시 확인. 전체 Actions/다른 저장소/Cloudflare Git 빌드는 끄지 않음. 저장소 파일/워크플로 YAML 삭제·수정 및 커밋·푸시 없음.
- yami는 별도 Gonggit-0710/yami-playground Pages에서 계속 운영. 해당 저장소 설정·DNS·메일은 변경하지 않음. pawtrip.us·www.pawtrip.us·gogogong.us Cloudflare 연결도 유지.
- 종료 뒤 HTTP: PawTrip/PawLog/My Dog/GoGoGong/현재 게임 방침200·Server cloudflare. /games/→gogogong.us/301, www→pawtrip.us/301. pawtrip.us/app-ads200·59바이트·원본MD5 유지. yami200·Server GitHub.com·96843바이트·MD5 7b4763ce010ad766f29874fe162607f7 이전과 같음.
- 메일 MX·SPF·DKIM·루트 인증TXT·DMARC상태·yami CNAME을 이전 전 JSON과 대조해 동일 확인. 브라우저에서 PawTrip Hero readyState4/error없음 및 yami 제목/화면 정상 확인. 실제 메일 발송/수신 시험 추가 없음.
- 증거 C:\Dev\PetPassport\pages-retired-verification.json, pages-disabled.jpg, pages-workflow-disabled.jpg. 이 완료 기록은 로컬 문서 변경이며 커밋·푸시하지 않음.
- 이제 PawTrip과 GoGoGong 웹 호스팅은 모두 Cloudflare Workers, yami만 기존 별도 GitHub Pages. GitHub 저장소는 소스 보관·Cloudflare 자동 빌드 연결을 위해 유지.
- 아래 이전 기록의 'GitHub Pages 켜짐 유지'는 종료 전 상태. T1 롤백이 필요하면 PetPassport Pages main/root·사용자 지정 도메인 pawtrip.us를 다시 설정하고 필요 시 워크플로를 활성화해 게시 성공을 확인한 후 기존 웹 DNS를 복원해야 함. 메일/yami는 롤백 대상 아님.


## 메일 실패20회 원인 확인 — 2026-12-14 / Codex (설정 변경 없음)

- Cloudflare Email Routing 최근7일 활동21행 전수 확인: 전부 동일 Message-ID·동일 Google Play 안내 메일1통(help@pawtrip.us 수신)의 실패20회와 최종 Forwarded1회. 메일20통 유실로 해석하면 안 됨.
- 실패20회 상세를 모두 펼쳐 확인: 수신 Gmail 서버의 임시 오류421/4.7.28, 비정상적인 원치 않는 메일 전송량 감지에 따른 일시적 rate limit. 모두 SPF/DKIM/DMARC pass, ARC none. DNS/인증 실패가 사유로 기록된 건은 없음. Gmail 내부에서 어떤 IP/평판/신호 때문에 제한했는지는 이 로그로 확정 불가.
- 최초 실패2026-12-09 12:11:16 PST, 마지막 실패12-11 03:40:53 PST, 최종 전달성공12-11 07:06:12 PST. 오늘12-14 사이트 이전 전에 이미 종료된 지연 사건. 최근24시간 로그는 없음. Forwarded는 서버 전달 성공이며 받은편지함/스팸함 위치·사용자 열람까지 확인한 것은 아님.
- 메일 설정·DNS·라우팅·목적지 및 사이트 설정 변경 없음, 시험 메일 발송 없음. 외부에 개별 로그/목적지 개인 주소/메시지 식별자를 게시하거나 저장소 문서에 복사하지 않음.


## T1 PawTrip 이전 + G2 게임 301 적용 완료 — 2026-12-14 / Codex

- 사용자 요청 및 저장소 접근/HTML 자동 삽입 해제/웹 DNS5개 교체의 개별 승인 후 pawtrip.us와 www.pawtrip.us를 Worker pawtrip-web Production으로 이전 완료. 배포 소스 c43795b7fbcef65c9ca77fd18f770394c87078de, 빌드83ff8f2d-590e-4af6-a0d7-64e1e933bff1, 버전8d06ff81. 소스 커밋·푸시 없음, 기존 GitHub Pages 유지.
- Games to GoGoGong301 첫 번째, WWW to PawTrip301 두 번째 활성. /games 및 /games/*는 접두사만 제거한 gogogong.us 주소로 쿼리·브라우저 앵커 보존, /gamesXYZ/·app-ads·yami 제외. 기존 방침#ko/#en 및 두 보관판의 실브라우저 이동 확인. 양 도메인 루트 app-ads200/text/plain/59바이트/MD5 d362ad8553fff731fac93f6c6e8b857a 유지, 게임 방침3개 원본 MD5 일치.
- 메일 MX·SPF·DKIM·루트 인증TXT와 yami CNAME 전후 동일. Email Routing Enabled/Locked. yami200·내용MD5 7b4763ce010ad766f29874fe162607f7 전후 동일. 메일 전달 설정·주소·시험 발송 변경 없음. 실제 수신은 미검증이며 대시보드 최근7일 실패20건은 별도 확인 필요(이전 원인으로 판정하지 않음).
- 로컬/Cloudflare 자동테스트22개 및125공개파일 검사 통과. 실홈119154바이트 이전본 동일, Hero/로고/PawLog/GA 로드 정상. 자동 분석/난독화 삽입0. 운영 HTTP59개+누락된 /games 별도 검사 통과. 기존 /privacy.html은 Cloudflare 기본307 /privacy→200, 없는 경로는빈본문404 차이 기록. 개인 저장 정보 및 게임 원본·문장·규정일 변경 없음.
- 세부 설정/검증/증거/되돌리기/남은 일: C:\Dev\PetPassport\PetPassport\docs\MIGRATION-COMPLETED-2026-12-14.md. 이 기록들은 로컬 문서 변경만 추가하며 커밋·푸시하지 않음. 아래 T1/G2 대기 표는 이전 시점 기록.


## G1 gogogong.us 도메인 연결·실주소 검증 완료 — 2026-12-14 / Codex

- 사용자 요청으로 Worker gogogong-web Production에 루트 사용자 지정 도메인 https://gogogong.us/ 연결 완료. HTTPS 실페이지 정상. 기존 배포 커밋 4966c2d9d63af26828f14c9ebfd4333609eb4a50 그대로, 코드 수정·추가 커밋·푸시 없음.
- 연결 직후 Cloudflare 기본 RUM beacon 자동 삽입으로 HTML 367바이트 증가를 발견. 첫 비활성화는 자동 승인 검토가 명시 승인 범위 밖이라는 이유로 거부. 사용자가 '승인, gogogong.us RUM 비활성화'로 명시 승인한 뒤 비활성화 완료(UI RUM is currently disabled for this zone.). gogogong.us 웹 캐시 Purge Everything 후 자동 스크립트0·원본 바이트 일치 재검증 완료. 이메일 주소 난독화는 기존 꺼짐 상태 확인, 변경 없음.
- 실제 도메인의 목록·소개·방침3개·app-ads 모두 HTTP200/리디렉션 없음, 없는 경로404. HTML/광고 응답 금지어·스크립트0. 현재 방침 MD5 287567f94ef06eced90468f614aa1ddd, 10-21 1d0ba5360df42d78953e0afc04c2aa21, 10-12 4b9add50e8a8f96b98bd590927b74b11. app-ads59바이트/text/plain; charset=utf-8/MD5 d362ad8553fff731fac93f6c6e8b857a. 전부 로컬과 바이트 일치.
- 브라우저 #ko 약0.28px/#en 약-0.31px 이동·현재/보관3페이지 링크 목적지·각 실페이지 열림 확인. 게임 소개 이미지15개 정상, 영상2개 readyState4/error없음. 모바일375/PC1440 viewport override 호출이 실제 innerWidth2560에 적용되지 않아 이번 턴 모바일 재검증으로 인정하지 않음(기존 로컬375/1440 기록 유지). py -3 -B tools/check_site.py 사용자 환경 실행 통과(샌드박스 Python 설치 조회 실패 후 읽기 전용 재실행).
- 메일 MX3개·SPF TXT·DKIM TXT를 연결 전후 대조하여 정확히 동일. DMARC는 전후 모두 NXDOMAIN. Email Routing Enabled, DNS records Locked, 규칙3개/목적지2개 유지. 메일 설정·주소·전달 규칙 변경 및 시험 메일 발송 없음. 실제 수신 시험은 미실행이므로 수신까지 검증했다고 해석하지 않음.
- 증거 C:\Dev\PetPassport\gogogong-domain-http-check.json, gogogong-mail-dns-before.json, gogogong-mail-dns-after.json, gogogong-domain-live.jpg. before JSON의 DMARC null 항목은 비교 시 빈 배열로 정규화함.
- G1 도메인 연결 완료. pawtrip.us·yami DNS/기존 사이트/301은 변경하지 않음. T1+G2는 기존 결정대로 별도 승인 후 함께 진행. 이 완료 기록은 로컬 문서만 추가하며 커밋·푸시하지 않음. 아래 이전 '도메인 대기' 기록은 과거 상태.


## G1 Cloudflare Workers Git 연결·임시 배포 완료 — 2026-12-14 / Codex

- 사용자 요청으로 비공개 Gonggit-0710/GoGoGong-web 저장소를 Cloudflare Workers에 연결하고 gogogong-web 생성·main 첫 배포 완료. GitHub 앱은 한 저장소만 선택했고 실제 메타데이터 읽기/관리·검사·코드·배포·PR 읽기·쓰기 권한을 사용자에게 제시하여 최종 승인받음. 최초 로그인은 사용자가 직접 완료.
- 빌드 명령 비움, 배포 npx wrangler deploy, 루트 /, 자산 public/, 서버 코드 없음. 첫 빌드4bfb20cb-1870-4580-9bb0-106b9d8974f8 성공. Cloudflare 관리형 빌드 토큰 자동 생성(비밀 값 조회·기록 없음). Production workers.dev 활성화, Preview URL도 함께 활성화됨.
- 임시 주소 https://gogogong-web.eunjasunggong.workers.dev/ 에서 목록·소개·현재/보관 방침3개/app-ads 응답200·리디렉션 없음, 없는 경로404. 방침3개 MD5 및 app-ads59바이트/MD5 d362ad8553fff731fac93f6c6e8b857a/text/plain 정확 일치. 응답 HTML 스크립트·금지어0. 브라우저에서 현재판 #ko/#en 직접 이동·두 언어 표시·보관판 왕복 링크 확인. 이번 임시 운영 검수에서375px 검사는 재실행하지 않음.
- gogogong.us 사용자 지정 도메인·DNS·메일 설정·pawtrip.us·yami·301 규칙은 변경하지 않음. G1의 저장소 연결·임시 배포는 완료, gogogong.us 연결·실주소 검증은 남음. 다음은 도메인 연결을 사용자 승인 후 진행하고, T1+G2는 기존 계획대로 준비·승인 후 함께 실행.
- 증거 C:\Dev\PetPassport\gogogong-workers-http-check.json 및 gogogong-workers-live.jpg. GoGoGong-web/docs/HANDOFF.md에도 완료 기록. 이 기록들은 로컬 문서 수정이며 커밋·푸시하지 않음.

## GoGoGong-web GitHub 게시 완료 — 2026-12-14 / Codex

- 사용자 직접 작업 요청 및 정확한 대상·파일 범위의 명시 승인 후 GitHub Desktop으로 비공개 저장소 https://github.com/Gonggit-0710/GoGoGong-web 생성·업로드 완료. 추적 파일38개와 기존 커밋 이력 게시. 로컬 폴더 C:\Dev\GoGoGong-web, origin 연결 완료.
- Desktop 잠금 표시·게시 완료 상태 및 로컬 HEAD/origin/main 4966c2d9d63af26828f14c9ebfd4333609eb4a50 일치 확인. 기존 PawTrip의 미커밋 문서4개와 사이트 코드는 건드리지 않음(이 인계 추가만 예외).
- Cloudflare 연결·웹사이트 배포·DNS·도메인·301 규칙 변경 없음. 다음 단계: Cloudflare Workers Git 연결 → workers.dev 검증 → gogogong.us 연결·검수. G2와 T1은 기존 계획대로 별도 승인 후 함께 진행.
- 이 기록과 GoGoGong-web의 완료 기록은 게시 뒤 추가한 로컬 문서 변경이며 아직 커밋·푸시하지 않음. 아래 GitHub 원격 없음/게시 대기는 이 작업 이전 상태.

## 게임 페이지 gogogong.us 이전·여행 사이트 Cloudflare 이전 — 진행 중(G1 배포 대기) 2026-12-14 10:3x PT / Claude

### 1. 목적과 범위
- (1) 게임 페이지를 pawtrip.us/games/에서 gogogong.us로 옮김(G1 새 사이트 → G2 옛 주소 301). (2) 여행 사이트 pawtrip.us를 GitHub Pages에서 Cloudflare 동적 호스팅(Workers)으로 옮김(T1).
- 지시서 원문: 사용자가 대화에 붙인 '홈페이지 담당' 지시서(게임 기획 창 작성). 지난 지시서 C:\Dev\Not the Vacuum\release\pawtrip-games-handoff.md의 8장은 이번 일로 대신함.
- 스토어(Play Console·App Store Connect)·AdMob 설정은 이 창에서 바꾸지 않음(게임 기획 창 담당).

### 2. 단계별 상태
| 단계 | 상태 |
|---|---|
| A 기준 기록 | **완료** — docs/MIGRATION-BASELINE-2026-12-14.md, docs/baseline/dns-*.txt |
| G1 gogogong.us 사이트 만들기·로컬 확인 | **완료** — C:\Dev\GoGoGong-web, 로컬 커밋만(원격 없음) |
| G1★ 배포·실주소 확인 | **대기** — 사용자가 GitHub Desktop Publish → Cloudflare 연결 → gogogong.us 사용자 지정 도메인 추가 중 |
| G2★ /games/ 301 규칙 | **대기** — 사용자 결정으로 T1과 함께 |
| T1★ 여행 사이트 이전 | **대기** — 계획만 있음(아래 6) |
| 끝 보고(지시서 5장 형식) | 대기 |

### 3. 지금까지 한 일
- **운영 상태 기록(바꾸기 전)**: 게임 주소 5개·app-ads.txt 모두 200, 리디렉션 없음, app-ads.txt text/plain 59바이트 md5 d362ad8553fff731fac93f6c6e8b857a. 방침 3파일은 게임 원본 = 이 저장소 = 운영 게시본, md5가 지시서 1장 값과 같음(멈출 이유 없음). 없는 /games/ 경로는 404.
- **Cloudflare 기록(사용자 캡처·내보내기)**: DNS 두 영역 원본 저장. pawtrip.us 웹 기록은 A×4(GitHub Pages)·www CNAME 모두 DNS만(회색). Email Routing 규칙·SSL 모드(둘 다 Full)·Web Analytics(두 영역 모두 등록 없음)·난독화 상태 기록. gogogong.us에는 웹 기록 없음, 메일 기록(MX·DKIM·SPF)과 사용 중인 주소 3개가 있음.
- **설정 변경 1건(사용자가 직접)**: gogogong.us '이메일 주소 난독화' 끔(09:05 PT). pawtrip.us는 아직 켜져 있음(지금은 DNS만이라 작동 안 함).
- **G1 사이트**: C:\Dev\GoGoGong-web\public. 방침 3파일·app-ads.txt 바이트 그대로, 새 아이콘(final_v3_5 play_512·full_1024), 스크린샷 screenshots_v35 ko/en 01~05(720×1280 WebP, 내용 수정 없음), 홍보 영상 16:9 ko·en mp4 원본 그대로(faststart 확인)와 첫 화면 정지 그림, '이렇게 놀아요' 지시서 문구 그대로, 기존 승인 소개 문장 그대로, 스토어 글자 링크(매개변수 없음), 법적 문구, '출시 후 제공' 줄 삭제, 제목 ko 'GoGoGong 게임'/en 'Games by GoGoGong', 바닥글 '© GoGoGong', 연락처 help@pawtrip.us. 서버 코드 없음(wrangler.jsonc에 main 없음), _headers로 app-ads.txt text/plain. .gitattributes로 방침·app-ads 줄바꿈 변환 금지.
- **검증(로컬)**: tools/check_site.py 통과(방침 md5 3개, app-ads md5, 금지어 0, script·iframe·추적 흔적 0, 링크·#위치 정상, 스토어 링크 각 2회). Chromium 375px·1440px 가로 넘침 0, 이미지 깨짐 0, 방침 #ko·#en 위치 0px.
- **확인한 외부 사실**: App Store 짧은 주소 apps.apple.com/app/id6822975270 → 실제 앱 페이지로 열림(짧은 주소 사용). Apple 배지 규칙·법적 문구는 developer.apple.com/app-store/marketing/guidelines, Google은 Partner Marketing Hub(play.google.com/intl/…/badges/가 여기로 이동).

### 4. 사용자 결정(2026-12-14)
- gogogong.us 원본: 새 폴더 C:\Dev\GoGoGong-web + 새 GitHub 저장소 → Cloudflare 연결.
- 스토어 표시: 두 스토어 모두 글자 링크(Google 배지는 Partner Marketing Hub 가입·기밀 유지 동의가 있어야 받을 수 있어 받지 못함. Google 규칙상 Play 배지가 다른 배지보다 작으면 안 되므로 Apple도 글자로 맞춤).
- 스크린샷: 같은 장면 5장씩(en_06은 한국어 짝이 없어 뺌).
- G2(리디렉션)는 T1과 함께 — GitHub Pages 기록을 주황(프록시)으로 바꾸면 GitHub 인증서 갱신이 깨질 수 있어서.
- yami.pawtrip.us(CNAME → gonggit-0710.github.io)는 사용자의 베타 게임 페이지 → 이번 이전 범위 아님, 손대지 않음.

### 5. 지켜야 할 것(바꾸지 말 것)
- 보고·기록은 한국어만. 사용자 실명·개인 메일 주소·홈 경로는 문서에 쓰지 않음(Email Routing 목적지·개인 이름 주소는 기록하지 않았음).
- 게임 폴더(C:\Dev\Not the Vacuum, C:\Unity\Projects\Not the Vacuum)는 읽기·복사만. 이번 세션도 읽기 전용으로만 연결.
- 방침 문장 한 글자도 바꾸지 않음. #ko·#en 유지. 방침 md5: 현재판 287567f94ef06eced90468f614aa1ddd / 2026-10-21 1d0ba5360df42d78953e0afc04c2aa21 / 2026-10-12 4b9add50e8a8f96b98bd590927b74b11.
- 설치된 앱이 https://pawtrip.us/games/not-the-vacuum/privacy/#ko·#en 을 영원히 엶 → 옛 주소는 영구 301로 새 주소 같은 위치에(조각 #은 브라우저가 이어 붙임).
- **pawtrip.us/app-ads.txt는 어떤 경우에도 리디렉션하지 않음**: 도메인 맨 위, text/plain, 200, 바이트 그대로. gogogong.us/app-ads.txt도 같은 바이트.
- gogogong.us에 서버 코드·쿠키·방문 분석(Cloudflare Web Analytics 포함)·외부 추적 스크립트·YouTube 끼워 넣기 금지. 필요해지면 멈추고 보고.
- 금지어 0건(게임 페이지 전체): 지뢰·Minesweeper·Windows·mine(단어)·flag·깃발. 광고 종류 약속 표현, 다른 게임 이름, '어린이용'·'키즈' 금지.
- T1에서 DNS는 GitHub Pages용 A×4·www CNAME만 바꿈. MX·TXT(DKIM·SPF·Search Console·GitHub 인증)·Email Routing·yami CNAME 손대지 않음.
- GitHub Pages 저장소·배포는 T1 확인이 끝날 때까지 지우거나 끄지 않음(되돌릴 길).
- ★ 단계(배포·리디렉션 켜기·DNS 바꾸기)는 사용자 'OK' 뒤에만. 커밋·푸시는 사용자가 GitHub Desktop으로.

### 6. 다음 할 일(순서)
1. **G1★ 배포(사용자 진행 중)**: GitHub Desktop에서 C:\Dev\GoGoGong-web 추가 → Publish repository(비공개 권장) → Cloudflare Workers & Pages → 저장소 가져오기(빌드 명령 비움, 배포 명령 기본 npx wrangler deploy) → 사용자 지정 도메인 gogogong.us 추가.
2. **G1 실주소 확인(Claude)**: 모든 페이지 200, /not-the-vacuum/privacy/#ko·#en 위치, 보관판 링크 왕복, 방침 3파일 md5 = 5장 값, app-ads.txt md5 = d362ad85…·text/plain·리디렉션 없음, 금지어 0, 스크립트 0(Cloudflare가 끼워 넣는 것 포함), 375px·PC 화면. gogogong.us 주소로 시험 메일 1통(권장).
3. **T1 준비(OK 전)**:
   - 여행 사이트용 Workers 설정 초안: 빌드 = build_pages.py → unittest → prepare_site.py → check_release.py, 자산 폴더 _site, 서버 코드 없이 시작. 파일당 25MiB 제한 확인(히어로 영상 포함).
   - workers.dev 임시 주소에 먼저 올려 기존 페이지 상태 코드·app-ads.txt md5·/mycard/·/blog/ 이동·sw.js·GA(운영 도메인에서만 로드) 비교.
   - **www 처리**: 지금은 GitHub Pages가 www → 맨 위 도메인으로 보내 줌. 이전 뒤에도 같은 동작이 되도록 www도 사용자 지정 도메인에 넣거나 www→pawtrip.us 301 규칙 필요.
   - pawtrip.us '이메일 주소 난독화'를 T1 전에 끄기(사용자 OK 필요) — 켜 둔 채 프록시가 되면 여행 페이지에도 스크립트가 끼어듦.
   - G2 규칙 초안(pawtrip.us 영역 Redirect Rules, 301, 쿼리 유지): 조건 http.host in {"pawtrip.us" "www.pawtrip.us"} 이고 경로가 "/games" 또는 "/games/"로 시작 → 대상 concat("https://gogogong.us", substring(경로, 6)) 꼴로 나머지 경로 유지("/games"·"/games/" → https://gogogong.us/). /app-ads.txt는 조건에 걸리지 않음을 시험으로 확인. 규칙 만들 때 기존 규칙 목록도 다시 확인(Overview 캡처에는 템플릿만 보였음).
   - T1 시간대: DNS 바꾼 뒤 인증서가 붙기까지 몇 분 접속 오류 가능 → 방문 적은 시간 제안.
4. **T1★ + G2★ 실행(OK 뒤)**: 사용자 지정 도메인 연결로 A·www 교체 → 리디렉션 규칙 켜기 → 확인: 실제 브라우저에서 옛 …/privacy/#ko·#en → 새 같은 위치, 보관판 2개, /games/ 아래 아무 경로, pawtrip.us/app-ads.txt 200·text/plain·리디렉션 없음·md5 그대로, 여행 기존 페이지 상태 코드 비교, DNS 전·후 비교표, help@pawtrip.us와 pawtrip.us 다른 주소 시험 메일 수신(사용자 확인).
5. **끝 보고**(지시서 5장 형식 그대로 1~10항)와 이 문서·GoGoGong-web docs/HANDOFF.md 기록. 스크린샷 대체 텍스트 10개 목록 포함.
6. T1 확인이 끝난 뒤에만 GitHub Pages 끄기 여부를 사용자와 결정.

### 7. 주의할 것·발견한 점
- **작업 환경 제약**: 클라우드 작업 공간과 PC 셸 모두 pawtrip.us·gogogong.us에 직접 접속이 막혀 있음(curl 불가). 운영 확인은 앱 내장 브라우저에서 fetch로 함(사이트 승인 필요). Claude in Chrome은 이번 세션에 연결되지 않았고, 내장 브라우저에서는 Cloudflare Google 로그인이 안 됨 → Cloudflare 화면은 사용자 캡처로 받음. 이 작업 공간의 gh 로그인은 유효하지 않아 GitHub 새 저장소는 사용자가 만듦.
- **홍보 영상 끝 화면**이 "지금 Google Play에서 만나요 / Out now on Google Play"로 App Store 언급이 없음. 영상은 고치지 않음 → 게임 기획 창에 전달할 사항.
- screenshots_v35는 한국어 5장·영어 6장으로 수가 다름.
- gogogong.us 난독화 화면의 '⚙ 1'은 기본값 표시로 보이나, 경로별 설정 규칙 여부는 배포 뒤 md5·스크립트 0으로 확인해야 함.
- help@gogogong.us가 이미 있음. 지시서대로 연락처는 help@pawtrip.us 유지. 옮길지는 스토어·방침 문구와 함께 게임 기획 창에서 결정할 일(남은 일).
- G1~G2 사이에는 같은 게임 페이지가 두 도메인에 함께 열림(각자 자기 canonical). 짧은 기간이라 문제 작음.
- 방침 HTML 안 링크는 모두 상대 경로라 새 도메인에서도 보관판 링크가 깨지지 않음(확인함).
- 이 저장소의 sw.js는 /games·/games/*·/app-ads.txt를 서비스 워커 처리에서 이미 빼 둠 → 리디렉션이 네트워크에서 그대로 보임. T1 때 sw.js를 바꾸지 않는 한 유지.

### 8. 되돌리는 법
- G1: Cloudflare에서 gogogong.us 사용자 지정 도메인을 빼면 웹 기록이 사라짐(메일 기록은 그대로). pawtrip.us에는 영향 없음.
- G2: pawtrip.us 영역 Redirect Rules에서 해당 규칙 끄기 → 옛 /games/가 다시 그대로 열림(T1 뒤라면 새 호스팅에도 games 폴더가 남아 있어야 함 — T1 첫 배포에서는 games를 빼지 않을 것).
- T1: docs/baseline/dns-pawtrip.us-2026-12-14.txt의 A×4(185.199.108~111.153)·www CNAME(gonggit-0710.github.io)을 DNS만(회색)으로 되돌림. GitHub Pages가 켜져 있어야 함.

### 9. 이번에 이 저장소에서 바뀐 파일(커밋·푸시 안 함)
- docs/MIGRATION-BASELINE-2026-12-14.md(새), docs/baseline/dns-pawtrip.us-2026-12-14.txt·dns-gogogong.us-2026-12-14.txt(새, 사용자 제공 원본), 이 문서. 사이트 코드·games·app-ads.txt 변경 없음.

## 변경 이력 페이지 확인일 수정 — 2026-11-01 / Claude (클라우드 세션)

- 문제: 사용자 제보. `/changes/` 페이지가 2026.11.01 변경 기록을 보여 주면서 확인일은 고정값 VERIFIED(2026-10-08)로 표시.
- 수정: `tools/build_pages.py` changes 페이지 정의에 `verified=max(CHANGES 날짜)`를 지정. 이후 CHANGES에 새 날짜를 추가하면 자동으로 따라감. 국내 이동·항체가·현지 이동은 다시 확인하지 않았으므로 10-08 유지.
- 남은 일: `/cost/`는 항공 요금(data.json, 11-01)과 검역 수수료·항체가 비용(10-08)이 섞여 있는데 확인일이 10-08 하나로 표시됨. 항목별 확인일 분리 표시 여부를 사용자 결정 대기.
- 검증: build_pages(27페이지), Python unittest OK, prepare_site, check_release 통과. Playwright 390·1440px에서 상단·왼쪽 확인일 2026-11-01, 가로 넘침 0. /cost/·/domestic/은 10-08 유지 확인.
- 상태: 클라우드 로컬 커밋, 사용자 push 대기.

## 11월 월초 규정 점검 반영 — 2026-11-01 / Claude (클라우드 세션)

- 근거: 예약 작업 "펫패스포트 월간 규정 점검"(2026-11-01 08:51 PT 실행) 보고를 사용자가 붙여 줌. 예약 작업이 옛 주소의 9-29 데이터를 읽어, 보고의 "변경·누락" 중 상당수(호주 CIV, 제주 러시아·몽골, 아시아나 12-17 통합, EU 2026/705 근거)는 이미 10월에 반영돼 있었음. 베트남 "Form 3·48시간 전" 제안은 2차 자료이고 고시 01/2026 원문과 맞지 않아 반영하지 않음.
- 1차 출처를 직접 다시 열어 확인한 것만 `data.json`에 반영 (기존 요건 문장은 그대로 두고 목록 끝에 추가 — 체크 상태 `pp3c-{id}`가 순번 기준이라 중간 삽입 금지):
  - fr·de: 규정 2026/705 부속서 III 새 증명서 서식, 구 서식은 2026-10-01 이전 발급분만 2027-03-31까지 인정(제6조), 보호자 서면 선언서. 출처 EUR-Lex 2026/705 추가.
  - au: 브루셀라 캐니스(미중성화견 45일 이내 RSAT·TAT·IFAT 음성, 채혈 21일 전부터 교배 금지, 2026-03-02 이후 허가). 출처 DAFF 공지 37-2026 추가.
  - jp: '900' 칩 중복 공지, '900202' 칩 불인정(2025-12-19 시행). 출처 MAFF 공지 PDF 추가.
  - ph: 접종(첫·추가) 후 14일 지나 SPSIC 신청, 2027-01-01부터 RNATT 요건 적용(세부 기준 확인 대기). 요약문에 안내 1문장. BAI 공식 FAQ 확인.
  - `meta.verified` 2026-11-01. 이번에 확인 못 한 th·cn·yp(에어프레미아)·lj(진에어)는 항목별 `verified` 2026-10-01로 고정. 귀국 검역(qia·mafra)은 이번에도 원문 확인 못 함(항목별 날짜 필드 없음, 앱 화면은 meta 날짜 표시 — 한계로 남김).
  - `tools/build_pages.py` CHANGES에 2026-11-01 항목 추가.
- 반영하지 않음(1차 출처 미확인): EU·영국 항체가 검사기관을 검역본부 바이러스질병과(김천)로 한정(데일리벳 2026-04-21 보도만 있음, EU 승인 목록 2020/528에 김천 실험실 등재는 확인), 호주 Leishmania 검사 세부(2차 자료), 태국 격리 14일설(출처 모순).
- 검증: build_pages(27페이지·검색 176), Python unittest 22개 OK, prepare_site, check_release(공개 125개) 통과. Node 브라우저 테스트는 PAWTRIP_TEST_BROWSER + 127.0.0.1:8766 서버로 analytics·medical_card·mobile_brand·site_language·trip_plan·wallet_flow 통과. blog_browser·trip_mycard는 브라우저 경로가 Windows로 고정돼 클라우드에서 미실행, games_browser는 변경 전 코드에서도 같은 시간초과(이번 변경과 무관). Playwright로 fr·au(390px), ph(1440px), jp(320px), changes(390px) 화면과 가로 넘침 0 확인.
- 상태: 사용자가 맥에서 새로 clone 후 패치 적용·push(a2b15dc, 2026-11-01). 사용자가 운영 사이트 메인 확인일 2026-11-01 표시 확인. 윈도우 PC 저장소(C:\Dev\PetPassport\PetPassport)는 아직 pull 전 — 다음 작업 전 Pull 필수.
- 예약 작업 수정(사용자 A안 승인, 2026-11-01): 이름 'PawTrip 월간 규정 점검', 데이터는 raw main → pawtrip.us/data.json 순서로 읽고 옛 github.io 주소 금지, 이미 반영된 내용은 누락으로 보고하지 않음, requirements 수정안은 배열 끝 추가만, 결과는 Notion 'PawTrip 규정 점검 보고'(비공개 초안 페이지) 아래 'PawTrip 규정 점검 YYYY-MM' 하위 페이지로 저장(실패 시 Google Drive). 일정(매월 1일 08:51 PT)·자동 승인 설정은 그대로. 다음 세션은 Notion 페이지를 읽어 반영하면 됨.
- 남은 일: (1) EU·영국 검사기관 한정 여부를 검역본부 원문으로 확인, (2) 필리핀 2027 상세 지침 확인 후 난이도·준비일 재검토(1월 전), (3) 진에어·에어프레미아·귀국 검역 원문 확인, (4) 12월 1일 첫 실행 뒤 Notion 하위 페이지가 실제로 만들어지는지 확인.

## 게임 웹 작업 자료 GoGoGong 프로젝트 복사 — 2026-10-30 / Codex

- 사용자 ‘파일들 복사’ 요청에 따라 C:\ChatGPT\GoGoGong(앱 프로젝트 GoGoGong Games)에 게임 공개 파일18개 포함 원본자료39개를 바이트 그대로 복사. games 전체·app-ads·자산/방침 명세·.gitattributes·게임 배포문서·게임 기획 지시서·원본 방침 스냅샷·관련 검수자료 포함. 원본 홈페이지 배포코드/검사/전체 지침은 reference/pawtrip의 참고 스냅샷으로 구분. 기존 제품 파일 삭제·이동·내용 수정 없음. 게임 원본 저장소와 지시서 수정 없음.
- 새 폴더에 AGENTS.md/README.md/docs/HANDOFF.md를 작성해 최신 운영 주체 GoGoGong, PawTrip 제품명, 보관판 불변, 현재11-02시행/10-26최종수정, 사용자 직접 배포, 기존 공개 URL 보존과 배포 저장소 연결을 명시. tools/check_games.py 독립 정적 검사 도구 추가. 원본자료 SHA256·원래 위치·바이트 크기는 migration-manifest.json에 기록(복사 기준 홈페이지 HEAD3f8bea3c8544994f0d0e3f95f538602f52a5decc).
- 새 폴더 검사: HTML5개·승인 이미지7개·방침3개 해시, 로컬 링크/앵커, 금지어0건, app-ads 정확 본문 통과. 현재판 MD5 287567f94ef06eced90468f614aa1ddd /10-21보관1d0ba5360df42d78953e0afc04c2aa21 /10-12보관4b9add50e8a8f96b98bd590927b74b11 보존. 이전 검수 결과와 이번 복사 검증을 새 인계에서 구분. 운영 배포는 이번 복사에서 재확인하지 않음.
- 이후 게임 작업은 GoGoGong 프로젝트에서 관리하고 홈페이지의 games와 app-ads는 기존 주소를 위한 배포 사본으로 유지. 자동 동기화 도구는 아직 없으며 승인된 변경 파일만 명시적으로 대조해 복사 후 기존 홈페이지 전체 검사를 실행해야 함. 홈페이지 전체 도구는 여행 의존성이 있어 새 폴더 reference 안에서 실행하지 않음.
- 상태: 파일 복사·새 폴더 문서/검사 준비 완료. Git 초기화·스테이징·커밋·푸시·배포·프로젝트/채팅 이동 미실행. 현재 홈페이지 저장소에는 이 인계 기록만 새 로컬 변경. GoGoGong 폴더는 아직 Git 저장소가 아님.

## 게임 방침 2026-11-02 시행판 사전 게시 준비 — 2026-10-30 / Codex 로컬 수정

- 사용자 명시 지시로 게임 지시서 0장·7장을 읽고 7장의 11-02 작업 제한만 오늘로 앞당김. 시행일·변경 이력·보관본 머리줄 날짜6곳 및 최종 수정10-26은 변경하지 않음. 게임 저장소·지시서 파일 읽기만 수행. 시작 시 작업 폴더 깨끗함, fetch 후 HEAD/origin/main 0/0.
- 최초 비교: 홈페이지 games/not-the-vacuum/privacy/index.html 22,752바이트/MD5 4a3ac99d40460f94e214fd1ad5f4d332, 게임 release/privacy/index.html과 바이트까지 동일. 스타일/문장 차이 없음, 기존 본문 보정 불필요.
- 새 현재판은 release/privacy/next/index.html을 그대로 복사: 27,104바이트/MD5 287567f94ef06eced90468f614aa1ddd. 새 보관판 games/not-the-vacuum/privacy/2026-10-21/index.html은 지정 next/2026-10-21/index.html 그대로 복사: 23,083바이트/MD5 1d0ba5360df42d78953e0afc04c2aa21. 기존10-12보관판은 수정하지 않았고 14,893바이트/MD5 4b9add50e8a8f96b98bd590927b74b11 보존. 생성 후 _site 파일과 HTTP 로컬 응답도 같은 MD5 확인.
- tools/game-policies.json: 이번 승인/게시예정10-30/시행11-02 및 새 현재판·보관판 해시 기록. tools/check_release.py: 두 새 파일의 정규화 전 MD5 검증, 두 보관판 존재/한·영 앵커·스크립트 없음·상호 링크 검사. 기존 test_games.py의 보존 검사도 정확 MD5를 검사하도록 확대. .gitattributes에 두 새 방침 eol=lf 설정(원본 LF와 Windows 체크아웃의 바이트 일치 유지). tools/prepare_site.py는 기존 games 재귀 복사로 보관판 포함 확인 후 주석에 새 경로 명시. build_pages.py 원본 수정 불필요, 기존 생성기로 현재판 sitemap lastmod만10-30/seo-dates 갱신. 기존 보관판10-12는 sitemap에 없으며 새10-21도 같은 방식으로 제외, 현재판11항의 영구 내부 링크로 발견 가능. 두 보관판 HTML에 메타 등 추가하지 않음.
- 로컬 Chrome1440/390/320px 세 방침의 #ko/#en 직접 이동18회·두 언어 동시 표시·스크립트 없음 확인. 현재판→10-21/10-12 및10-21→10-12 보관 링크3개를 한·영 각각 클릭 통과, 10-21의 현재 방침 보기 한·영 왕복도 통과. 새 브라우저 컨텍스트의 현재판#ko/#en 직접 이동 통과.
- sw.js v61 기존 games 전체 네트워크 우회를 유지하므로 변경 없음. 활성 캐시에 가짜 이전 방침을 세 주소별로 주입한 뒤 각 언어 직접 이동·새로고침2회에서 서비스워커 응답 미사용 및 정확 MD5 확인. 테스트 캐시 항목 제거. 첫 검수의 새로고침 후 스크롤 복원 위치까지 앵커 위치로 고정하는 검사는 시간초과했고, 직접 URL 앵커 이동과 새로고침 콘텐츠/캐시 검사로 구분해 확인함. 정책 파일은 이에 따라 수정하지 않음.
- 금지어 지뢰/Minesweeper/Windows/mine(독립 단어)/flag(독립 단어)/깃발: 게임 목록·소개·세 방침 HTML 각각0건. Python22개·공개125개 check_release 및 diff 검사 통과. 검수자료 C:\Dev\PetPassport\policy-nov02-local.json, policy-nov02-ko.png/en.png 및 검수 스크립트는 저장소 밖, 공개 묶음 제외.
- 상태: 로컬 파일 수정·검수·_site 준비까지만 완료. 스테이징·git commit·push·배포 미실행. 사용자가 기획 창 검수 후 직접 배포 예정. 로컬 미리보기 http://127.0.0.1:8766/games/not-the-vacuum/privacy/#ko (영어 #en), 보관판 /2026-10-21/ 및 /2026-10-12/.

## 검색 수집 점검과 내부 탐색 개선 — 2026-10-22 / Codex 로컬 수정

- 사용자 요청: 검색 색인 보고서의 미색인 페이지 개선. 추가 화면은 발견됨 27개 중 항공사·국가·비용·변경 이력 등의 예시10개, 마지막 수집 해당사항 없음. 이 자료만으로 품질 문제나 서버 차단으로 확정하지 않음. 수집됐으나 제외된2개·대체1개의 정확한 주소는 미확인.
- 변경 전 운영 사이트맵38주소를 일반 요청으로 점검: 정상 응답·대표 주소·검색 차단·제목 중복 검사에서 문제0건. Googlebot의 과거 수집 결과나 실제 색인 여부를 확인한 것은 아님. 규정 페이지는 이미 여러 정적 내부 링크로 연결되어 있어 본문을 임의로 확대하거나 규정 확인일을 갱신하지 않음.
- tools/audit_indexing.py 추가: 로컬 파일 또는 지정 서버의 사이트맵·로봇 안내·응답·대표 주소·색인 차단·제목·정적 참조 페이지 검사. 결과를 외부 파일로 저장 가능. 승인 게임 방침은 대표 메타 없는 기존 원문을 예외로 보존. 실제 검색 색인 여부를 판정하는 도구가 아님.
- tools/seo.py와 tools/build_pages.py: 홈의 기존 접기 안내에 최신 블로그 글3개를 제목으로 연결. 다른 여행 페이지의 공통 안내에는 글 목록을 반복 추가하지 않음. 홈의 기존 화면 구성 유지.
- tools/blog_core.py와 pawlog/blog.css: 블로그 글 하단에 제목이 보이는 이전·다음 이야기 정적 탐색 추가, 모바일은 한 열. 기존 목록 이동 유지. 원본 글 JSON·본문·사진·대표 이미지·게시일은 그대로 보존. 블로그 스타일 참조5판.
- 생성된 홈·블로그 목록/글5개와 블로그5개 내용 해시 갱신. 실제 탐색 링크가 바뀐 옛 글4개만 사이트맵 수정일2026-10-22 반영, 게시일·규정 검증일·게임 방침 날짜 보존. 글별 내부 참조 페이지 수는 기존1·1·1·2·1개에서3·4·4·4·2개로 증가.
- tools/test_seo.py: 자바스크립트 없는 여행 주소 도달·차단 및 대표 주소 오류 검출·블로그 본문과 게시일 보존 검사 추가. 자동 검사22개·공개파일124개 검사·변경 형식 검사 통과. 자바스크립트 비활성 화면1440·390·320픽셀에서 홈 최신글3개와 블로그5개 탐색·가로 넘침 확인. 모바일 탐색 캡처 직접 확인.
- 규정 data.json·현재/이전 게임 방침·여행 방침·광고 판매자 파일·지정 release/pawtrip-games-handoff.md 보존. 게임 도메인이나 호스팅 이전 없음. 시작 시 작업 폴더는 깨끗했으며 이번 변경만 미스테이징 상태. 커밋·푸시·운영 배포·검색 콘솔 재요청은 수행하지 않음.
- 검수 자료는 저장소 밖 C:\Dev\PetPassport\indexing-live-before.json, indexing-local-after.json, indexing-navigation-320.png 등에 저장. 사용자가 로컬 검토 후 커밋·푸시·배포하면 운영 재검수 필요. 색인 여부는 주요 주소의 검색 콘솔 검사로 따로 확인.


## PawLog 다섯 번째 글 로컬 미리보기 — 2026-10-21 / Codex

- 사용자 요청: 네이버 최신 글을 편집 원칙에 맞춰 반영하고 미리보기부터 제시. RSS에서 새 글 `https://blog.naver.com/pawtrip/224450216322` 확인 후 공개 PostView 전체와 로컬 `C:\Dev\PawTrip4u_Blog\PawTrip_다섯번째글.html` 대조. 제목 ‘미국에서 공이랑 밥 먹고, 뛰고, 장 보기’, 주소 `/pawlog/gong-us-daily-life/`. 네이버 게시시각 Thu, 22 Oct 2026 15:41:29 +0900에 따라 게시일2026-10-22 보존(미국 서부10-21).
- `blog-content/posts/gong-us-daily-life.json`, `pawlog/media/gong-us-daily-life-{1..6}`: 게시본 문장·강조·실제 사진/삽화6장·순서·캡션·참고 링크 보존. 대표 이미지는 네이버 OG의 공 쫓는 장면(5번). 소제목은 초안과 일치하는 h2 7개/h3 4개만 적용, 본문 강조는 본문 크기 유지. 실제 표2개, 안내 스크린샷5개는 직접 확인 후 초안 동일 원문 상자6개와 목록2개로 대체. 게시본의 비어 있지 않은 본문·표 셀·캡션75문단 공백 정규화 대조 통과. 원본 초안·사진 수정 없음.
- 가이드대로 하단 PawTrip 홍보 카드 제외, 본문 PawTrip 언급 보존. 초안의 Pacific Catch 링크 카드는 네이버 게시본에 없으므로 추가하지 않음. `blog-content/import-manifest.json`에 사진 출처·대체·의도된 제외·게시일 기록, 작성 가이드에 대표 장면 추가. 기존 운영 주체 GoGoGong·게임 영역·방침·규정 데이터는 건드리지 않음.
- 생성기로 목록/개별 글/이전 blog 호환/검색/사이트맵/seo-dates 및 _site 갱신. 기존 test_blog.py/test_blog_browser.cjs의 글 개수 기대값5로 변경. Python19개·공개파일124개 check_release·diff 검사 통과. 별도 Chrome1440/390/320px 검수에서 목록5개/사진6개 로드/대표 이미지와 OG 일치/본문17px·소제목26/24px/안내·표 내부 스크롤/가로 넘침 없음/공식 로고/검색·사이트맵·이전 주소 query/hash 보존 확인. 로컬 GA 전송 없음 확인. 관리자 편집 전 과정은 이번 변경에서 재검사하지 않음.
- 상태: 로컬 작성·미리보기·배포 준비 완료, 사용자 명시 요청대로 스테이징·커밋·푸시·운영 게시 미실행. 미리보기 `http://127.0.0.1:8766/pawlog/gong-us-daily-life/`를 Codex 브라우저에 열도록 요청. 검수 이미지 C:\Dev\PetPassport\post5-*.png와 가져오기/검수 스크립트는 저장소 밖이며 배포 제외. 사용자 검토 후 다음 배포 지시를 기다림.

## 게임 목록 하단 여행 링크 삭제 — 2026-10-15 / Codex 로컬 수정

- 사용자 최종 요청에 따라 games/index.html 하단의 여행 홈페이지 링크와 기존 로고 표시를 삭제. GoGoGong 저작권 줄은 유지. 바로 아래의 로고 추가 기록은 이전 시안 이력이며 최종 적용 상태는 이번 삭제임.
- games/games.css의 링크 전용 규칙 두 개도 제거. 다른 페이지·로고 자산·게임 방침·지정 지시서 변경 없음. 로컬 수정만 수행하며 스테이징·커밋·푸시·배포하지 않음.


## 게임 하단 여행 링크에 기존 로고 표시 — 2026-10-15 / Codex 로컬 수정

- 사용자 화면 확인 후 games/index.html 하단 여행 홈페이지 링크 앞에 기존 media/logo-light.svg를 112픽셀 너비로 표시. 제품명은 이미지 대체 글자 PawTrip, 옆 안내는 여행 홈페이지로 유지. 이동 주소와 GoGoGong 저작권 보존.
- games/games.css에 해당 링크 전용 배치 추가, 목록의 스타일 참조만 4판으로 갱신. 새 로고 생성·기존 로고 파일 수정 없음. 게임 방침과 여행 페이지 추가 수정 없음.
- 공개 파일 116개 검사와 로컬 1440·320·390픽셀 로고 로드·주소·가로 넘침 검사 통과, 모바일 화면 직접 확인. 로컬 저장만 완료했으며 스테이징·커밋·푸시·배포 없음.


## 제작 주체와 여행 제품명 구분 — 2026-10-15 / Codex 로컬 수정

- 사용자 18:56 기준 적용. 제작·운영 주체는 GoGoGong, 여행 제품명은 PawTrip. 이번 작업은 로컬 파일 수정과 확인만 수행했으며 스테이징·커밋·푸시·배포는 하지 않음.
- 게임 목록 24줄에서 여행 홈페이지 링크 글자를 f9e0418 직전 원문으로 복원. 다른 게임 브랜드 변경은 게임 제작 주체를 뜻하여 유지. 현재판·이전판 방침과 광고 판매자 파일은 바이트 그대로 보존.
- 홈과 여행 방침의 저작권 줄, 여행 공용 생성 틀 tools/build_pages.py 및 블로그 공용 생성 틀 tools/blog_core.py의 저작권자를 GoGoGong으로 변경. 생성된 여행 27페이지와 블로그 5페이지 반영. 사이트명·로고·제목·메뉴·주소·메일은 보존.
- 법적 문구 privacy.html 133줄의 개인정보 보호책임자 표기는 사용자 판단 대기로 유지. 홈 및 블로그 네 글의 구조화 조직명도 해석이 필요해 유지. 방침 43줄의 서비스 정의와 소개 문구는 제품명으로 유지.
- 저장소 전체 옛 저작권 문자열 제거를 위해 과거 완료 기록의 저작권 인용 두 곳을 당시 저작권자 설명으로 풀어 씀. 과거 브랜드나 당시 배포 사실은 변경하지 않음.
- 자동 검사 19개·공개 파일 116개 검사·기존 게임 브라우저 검사 통과. 방침 본문 정규화 해시는 한국어 4549자 a77219dc59df6452, 영어 8599자 5aa722268a12ce70 유지. 내용 해시 명세와 사이트맵은 의미상 변경이 없어 그대로 유지.
- 시작 시 작업 폴더는 깨끗했고 이전 인계 변경은 사용자 커밋 07721fd에 포함되어 있었음. 이번 인계 추가와 역사 인용 풀이만 새 로컬 변경. 지정된 release/pawtrip-games-handoff.md는 수정하지 않음.
- 사용자 직접 검토 후 커밋·푸시·배포 예정. 아래 이전 기록의 게시 완료는 이전 작업 상태이며 이번 수정의 배포를 뜻하지 않음.


## 게임 개발자 GoGoGong 변경 게시 완료 — 2026-10-15 / Codex

- 사용자 최신 지시를 기존 브랜드 규칙보다 우선 적용. 게임 공개 문서 세 개의 표시·제목·메타를 GoGoGong으로 변경. 목록 제목은 한국어와 영어를 함께 표시. 공용 틀과 그림 파일은 변경하지 않음.
- 배포 커밋 `f9e0418622f700c8e0088be8d287dda39df17c41`, 원격 반영 완료. 자동 배포 38836743271 및 38836743420 성공. 운영 세 게임 문서와 광고 판매자 파일 응답 모두 200, 로컬 승인본과 운영 본문 일치.
- 방침은 지정된 네 문단의 개발자 이름만 변경. 운영 본문 태그 제거·문자 참조 복원·공백 정규화 후 한국어 4549자 `a77219dc59df6452`, 영어 8599자 `5aa722268a12ce70`. 지정값과 일치. 두 언어 앵커·날짜 줄·메일·주소 유지.
- 이전 방침은 바이트 보존, 원본 해시 `4b9add50e8a8f96b98bd590927b74b11`. 광고 판매자 파일과 이미지 변경 없음. 게임 영역의 주소·메일을 제외한 옛 브랜드 표기 0개.
- 커밋 파일: `games/index.html`, `games/not-the-vacuum/index.html`, `games/not-the-vacuum/privacy/index.html`, `tools/game-policies.json`, `seo-dates.json`. 내부 검증 명세는 현재판 승인 해시와 게임 세 주소의 내용 해시만 갱신. 여행 공개 파일 변경 0개.
- 자동 검사 19개·공개 파일 116개 검사 통과. 컴퓨터와 모바일 1440·320·390·430픽셀에서 게임 화면·양쪽 방침 앵커·서비스워커 우회 검사 통과. 첫 자동 검사의 검색 변경일 안정성 항목은 게임 내용 해시 갱신 전 실패했고, 생성 후 재검사 통과.
- 운영 검수 자료: `C:\Dev\PetPassport\gogogong-release-live.json`, 검수 스크립트 `C:\Dev\PetPassport\verify-gogogong.py`. 지정된 `release/pawtrip-games-handoff.md`는 수정하지 않음.
- 이 인계 기록은 로컬 문서 변경이며 커밋·푸시하지 않음. 시작 전부터 있던 최신 요약 39줄 변경을 보존하여 제품 커밋에서 제외. 아래 이전 최신 요약의 게임 운영자·브랜드·현재판 해시는 이번 완료 기록으로 대체됨.


## 새 창 시작용 최신 요약 — 2026-10-15 / Codex

**다음 담당자는 이 요약과 `AGENTS.md`를 먼저 읽으세요. 아래 개별 작업 기록의 ‘배포 전/미커밋’ 상태는 당시 이력이며, 현재 상태는 이 요약을 우선합니다. 진행 메모와 보고는 모두 한국어로 작성합니다.**

### 저장소·현재 상태

- 홈페이지 작업 저장소는 `C:\Dev\PetPassport\PetPassport`, 브랜치 main. 블로그 초안·사진 폴더는 `C:\Dev\PawTrip4u_Blog`. 게임 원본 저장소 `C:\Dev\Not the Vacuum`은 요청 없이 수정하지 않습니다.
- 이 요약 작성 직전 작업 폴더는 깨끗했고, HEAD `24a542c`(Update HANDOFF.md), fetch 후 origin/main과 차이 0/0. 브랜드 배포 커밋은 `3688089b53fe0c249b68186c51d059918dcde67f`. 그 뒤 완료 기록도 사용자가 커밋·푸시한 상태입니다. 이번 최신 요약 추가만 새 로컬 문서 변경이며 Codex는 아직 커밋·푸시하지 않았습니다.
- 승인받은 개발·배포 작업은 완료했습니다. 배포 대기 제품 변경이나 실패한 검사 없음. 다음 작업의 구체적인 목표는 사용자가 새 창에서 지정해야 합니다. 아래 남은 확인 항목을 새 작업 승인으로 간주하지 않습니다.

### 이번 창에서 완료한 일

- PawLog 4번째 글 `/pawlog/gong-second-us-trip/` 반영·운영 게시 확인. 네이버 게시본 기준 문장·사진5장·대표 이미지(새벽4시 시차 장면) 보존, 실제 HTML 표2개/안내상자3개/소제목 h2 9개·h3 1개. 게시일은 네이버 한국시간 2026-10-15. 후속 글 작업은 `docs/PAWLOG-WRITING-GUIDE.md`를 따릅니다.
- 게임 개인정보처리방침: Firebase 플레이 통계 개정 및 운영자 이름 PawTrip 변경 게시 완료. 현재판 `/games/not-the-vacuum/privacy/` 최종 수정 2026-10-15, 시행일 2026-10-21. 한·영 #ko/#en 직접 이동과 이전판/현재판 왕복 링크 확인 완료. 정책 자체에는 분석·광고·추적 스크립트를 넣지 않습니다.
- 브랜드 통일 완료: 게임 목록·게임 소개 title/게임 영역 이름/og:site_name은 PawTrip Games. 상단 브랜드와 공통 푸터는 PawTrip, 기존 GAMES 배지 유지. 홈페이지 og:site_name PawTrip. 게임 목록 설명은 ‘PawTrip Games가 만든 게임…’. 홈페이지·게임2페이지의 띄어 쓴 옛 표기0건 운영 확인. 과거 인용 기록·이전 방침·그림 내부 글자는 보존.
- 서비스 워커는 현재 `pawtrip-v61`. 실제 운영 Chrome에서 v61 활성화와 v60 캐시 제거 확인. `/games/` 전체는 서비스 워커 캐시 응답 대상에서 제외되어 두 방침도 네트워크로 읽습니다. 로고·이미지·app-ads·이메일·URL·코드 식별자 및 게임 저장소 변경 없음.
- 최종 제품 검증: Python19개·check_release116개·기존 게임 브라우저 검사 통과, PC1440/모바일390·320px 확인. 배포 Actions38808846845 / Pages38808846540 모두 성공. 반응형 화면 검수는 글꼴 로딩과 크기 변경 렌더 완료 후 수행합니다.

### 반드시 보존할 방침 해시

| 공개 경로 | 운영 응답/로컬 파일 MD5(브랜드 배포 전후 동일) |
|---|---|
| `/games/not-the-vacuum/privacy/` | `b900028d76a8ebfe1e3a7affde695e24` |
| `/games/not-the-vacuum/privacy/2026-10-12/` | `4b9add50e8a8f96b98bd590927b74b11` |

- 현재판 운영자는 PawTrip. 이전판의 과거 운영자 표기를 포함해 이전판은 한 글자도 수정하지 않습니다. 승인 원본 MD5와 배포 파일 MD5는 날짜 변경 때문에 다를 수 있으므로 `tools/game-policies.json`의 source_md5/sha256_lf를 구분합니다.

### GA 확인 수준과 남은 확인

- 측정 ID `G-6G8CX7W76G`. PawLog 목록/각 글 생성기에 page_view 포함, pawtrip.us에서만 실행하며 localhost 미리보기는 제외.
- 이 창에서 운영 PawLog 목록·4번째 글을 실제 방문하여 `/g/collect` page_view 요청과 Google HTTP204 응답, 올바른 제목·경로·측정 ID 확인 완료. GA 계정 보고서 내부에 실제 표시되는 것까지 확인한 것은 아닙니다.
- 사용자가 ‘인기 페이지/화면’ 요약에 PawLog가 없다고 보고했습니다. 전송은 확인됐으나 요약 누락의 정확한 원인은 미확정. 필요하면 사용자가 보는 GA 속성의 측정 ID·실시간 페이지·기간/필터·페이지 및 화면의 pawlog 검색을 확인합니다. 일반 보고서 처리 지연과 상위 요약 표시를 실제 수집 실패로 단정하지 않습니다. 추측으로 GA 코드를 중복 추가하지 않습니다.

### 새 창에서 이어가는 방법

- 첫 단계는 git status, AGENTS.md, 이 최신 요약 확인. 같은 제품 작업을 다시 구현하거나 완료된 배포를 재실행하지 말고 사용자의 다음 요청 범위에서 진행합니다.
- 변경 시 원본/생성물 일치, 로컬 저장/커밋/푸시/운영 배포 구분을 유지합니다. 기존 사용자 데이터와 다른 담당자의 변경을 보존합니다.
- 검수 자료는 저장소 밖 `C:\Dev\PetPassport\brand-release-live.json`, `brand-policy-before.json`, `policy-release-live.json`, `brand-audit-2026-10-15.txt`와 PNG들에 있습니다. 공개 배포에는 포함하지 않습니다. 로컬 미리보기는 127.0.0.1:8766였으며 새 창에서는 실행 여부부터 확인합니다.

## 브랜드 통일 운영 배포 확인 완료 — 2026-10-15 / Codex

- 배포 커밋 `3688089b53fe0c249b68186c51d059918dcde67f` 푸시 완료. Actions 38808846845 / Pages 38808846540 모두 completed/success. 운영 홈페이지 및 게임2페이지 HTTP200, HTML/화면의 띄어 쓴 옛 브랜드 표기0건. 게임 목록 title ‘PawTrip Games · 게임 소개와 지원’, og:title/og:site_name ‘PawTrip Games’, 상단 ‘PawTrip GAMES’, 푸터 ‘저작권자 PawTrip’. 소개 title ‘Not the Vacuum! · 청소기는 싫어멍! — PawTrip Games’, og:title ‘Not the Vacuum! · 청소기는 싫어멍!’, og:site_name ‘PawTrip Games’, 상단 ‘PawTrip GAMES’, 푸터 ‘저작권자 PawTrip · Not the Vacuum!’. 홈페이지 og:site_name PawTrip.
- 배포 전후 운영 MD5 정확히 동일: 현재 방침 b900028d76a8ebfe1e3a7affde695e24 / 이전판 4b9add50e8a8f96b98bd590927b74b11. 현재 운영자 PawTrip 유지. 이미지·app-ads·게임 저장소 변경 없음.
- 운영 실제 Chrome 서비스 워커 v61 및 기존 v60 캐시 삭제 확인. 1440/390/320px 글꼴 로딩과 반응형 크기 변경 완료 후 가로 넘침 없음. 첫 검수는 화면 크기 변경 직후 검사하여 일시적 넘침 판정이 났고, 검수 스크립트에 글꼴/2프레임 렌더 완료 대기를 추가한 뒤 통과. 홈페이지/게임 원본 코드는 추가 변경하지 않음. 검수 자료 C:\Dev\PetPassport\brand-release-live.json 및 brand-*-live.png.
- 이 완료 기록은 배포 후 추가한 로컬 문서 변경이며 아직 커밋·푸시하지 않음.

## 사이트 브랜드 표기 통일 — 2026-10-15 / Codex

- 사용자 조사 보고 승인 및 설명 문구 수정 요청에 따라 게임 목록·소개 9곳과 배포 문서 제목1곳을 반영. 게임 title/목록 소개/영역 이름은 PawTrip Games, 맨 위 브랜드·푸터는 PawTrip(기존 GAMES 배지 유지). 목록 description은 ‘PawTrip Games가 만든 게임 Not the Vacuum! (청소기는 싫어멍!) 소개, 지원 및 개인정보처리방침.’으로 나머지 문장 보존. 홈페이지 og:site_name PawTrip, 게임2페이지 og:site_name PawTrip Games 추가.
- 파일: games/index.html, games/not-the-vacuum/index.html, index.html, docs/GAMES-DEPLOYMENT.md, sw.js(v60→v61), 생성 seo-dates.json 및 AGENTS.md 브랜드 규칙. _site 재생성. 기존 과거 승인 인용 docs/HANDOFF.md 및 tools/game-policies.json은 이력 보존. 이미지·URL·메일·코드 식별자·app-ads.txt·두 방침·게임 저장소 수정 없음. 최초 조사29곳의 전체 목록 및 이미지 이름은 저장소 밖 C:\Dev\PetPassport\brand-audit-2026-10-15.txt.
- 배포 전 실제 운영/로컬 MD5 일치: 현재 방침 b900028d76a8ebfe1e3a7affde695e24, 이전판 4b9add50e8a8f96b98bd590927b74b11. 로컬 변경 후 동일 MD5 보존. 현재판 운영자 PawTrip 유지.
- 검증: Python19개·check_release116개·기존 게임 브라우저 검사 통과. 실제 Chrome 1440/390/320px 게임 화면 넘침 없음, 홈페이지/게임2페이지 본문 및 HTML의 띄어 쓴 옛 표기0건·title/OG/상단/푸터 대조. 서비스 워커 v61 활성화 및 테스트로 넣은 v60 캐시 삭제 확인. 로컬 검수 C:\Dev\PetPassport\brand-release-local.json.
- 이 기록은 배포 직전 상태. 승인 범위만 커밋·푸시하여 운영 배포 후 실제 메타·표기·두 방침 MD5·v61 캐시 갱신을 재확인하고 별도 완료 기록 예정.

## 운영자 이름 변경 운영 배포 확인 완료 — 2026-10-15 / Codex

- 배포 커밋 `e9d23efc03f8058f31ed750e1f94a7a6623201d4` 푸시 완료. GitHub Actions `38806419788` 및 Pages `38806419388` 모두 completed/success. fetch 후 HEAD/origin/main 0/0.
- 실제 `https://pawtrip.us/games/not-the-vacuum/privacy/` HTTP200, 한·영 최종 수정 2026-10-15/시행일2026-10-21, 승인 원문과 이름4곳 및 지정 날짜2곳 반영한 로컬 배포본 전체 LF 정규화 대조 일치(SHA ad40e23a1e901548a130acd2c963bad37cc6c605cf5416c13f4d9477eda08a59). 이전판 HTTP200·SHA 3f99c30b70c3d389d78af40f91e1e375ba4f6b5e39fbc281dc2c585ad6d5b25c 그대로.
- 실제 운영 Chrome 1440/390/320px #ko/#en 직접 이동 통과, 11항 한·영 이전 방침 링크 및 이전판의 현재 방침 링크 왕복 통과. 활성 sw v60 캐시에 가짜 이전 방침을 넣어도 네트워크 응답 fromServiceWorker=false·가짜 본문 미사용 확인(검수 후 테스트 캐시 항목 제거). 홈페이지 sw.js 수정 불필요.
- 게임 저장소 원문 MD5를 완료 시점에도 재확인하여 3a6a740213db0e374a0977cb30bcfd88 및 이전판 4b9add50e8a8f96b98bd590927b74b11 보존. 로컬 check_release116개·Python19개 통과. 운영 검수 자료 `C:\Dev\PetPassport\policy-release-live.json`. 이 완료 기록만 배포 후 추가한 로컬 문서 변경이며 아직 커밋·푸시하지 않음.

## 게임 개인정보처리방침 운영자 이름 변경 — 2026-10-15 / Codex

- 사용자 2026-10-15 승인 게시 요청. 게임 저장소 원문 `C:\Dev\Not the Vacuum\release\privacy\index.html` MD5 `3a6a740213db0e374a0977cb30bcfd88` 확인. 홈페이지 기존 방침과 LF 정규화 대조하여 Paw Trip→PawTrip 한·영 첫 문단/12항 총4곳 외 차이 없음 확인.
- 홈페이지 `games/not-the-vacuum/privacy/index.html`에 복사 후 실제 게시일(미국 서부 2026-10-15)에 맞춰 최종 수정 날짜만 한국어 2026년 10월 15일/영어 October 15, 2026으로 변경. 시행일 2026-10-21 유지. `tools/game-policies.json` 승인 기록·게시일·원문 MD5·배포 SHA 갱신, 생성기로 seo-dates/sitemap 갱신. 게임 저장소 파일 및 홈페이지 이전판 `/privacy/2026-10-12/` 수정 없음.
- 검증: Python19개·check_release 공개116개 통과. 실제 Chrome 1440/390/320px에서 두 방침 #ko/#en 직접 이동·두 언어 표시·현재/이전판 한·영 왕복 링크 통과. sw.js v60 기존 `/games/` 네트워크 우회 유지: 활성 캐시에 가짜 이전 본문을 넣어도 두 주소 응답 fromServiceWorker=false, 가짜 본문 미사용 확인. 이전판 정규화 SHA `3f99c30b70c3d389d78af40f91e1e375ba4f6b5e39fbc281dc2c585ad6d5b25c` 보존.
- 이 기록은 배포 직전. 요청 범위만 커밋·푸시하여 운영 배포 후 실제 본문·앵커·이전판 링크·캐시 우회를 재확인하고 결과를 별도 기록. 작업용 검수 자료 `C:\Dev\PetPassport\policy-release-local.json`은 저장소/공개 묶음 밖.

## 게임 개인정보처리방침 개정·이전판 게시 준비 — 2026-10-14 / Codex

- 사용자 명시 게시 요청 및 승인 기록 2026-10-14 20:33에 따라 Firebase 플레이 통계 개정판과 2026-10-12 이전판 반영. 원문 두 파일 MD5 `1d0524ab4bd7c9e76a6be80f1113d8c4` / `4b9add50e8a8f96b98bd590927b74b11` 일치 확인. 게임 저장소 파일은 읽기만 수행.
- `games/not-the-vacuum/privacy/index.html`은 승인 원문에서 실제 게시일(미국 서부 2026-10-14)에 맞춰 ‘최종 수정: 2026년 10월 15일’→‘최종 수정: 2026년 10월 14일’, ‘Last updated: October 15, 2026’→‘Last updated: October 14, 2026’ 두 곳만 변경. 시행일 2026-10-21 및 나머지 문장 유지. 이전판은 `games/not-the-vacuum/privacy/2026-10-12/index.html`로 그대로 복사.
- `tools/prepare_site.py`의 games 재귀 복사가 이전판까지 포함함을 확인·주석 기록. `tools/game-policies.json`에 원본 MD5·게시일·시행일·배포본 LF 정규화 SHA256 저장. `tools/check_release.py`에 두 방침 존재/승인 해시/두 언어 앵커/스크립트 없음/상호 링크 각2개 검증 추가, 기존 test_games.py 원문 보존 검사를 두 파일로 확대. build_pages.py는 개정판 sitemap 날짜를 게시일 기록에서 읽도록 변경. 규정·PawLog·게임 소개는 수정하지 않음.
- `sw.js`는 기존 v60에서 이미 `/games/` 전체를 캐시 처리에서 제외하므로 변경 불필요. 로컬 실제 Chrome에서 활성 v60 캐시에 가짜 이전 방침을 넣고 두 주소를 방문해 응답 fromServiceWorker=false·가짜 본문 미사용 확인 후 테스트 항목 제거. 두 방침 1440/390/320px #ko/#en 직접 이동·두 언어 표시·스크립트 없음·한국어/영어 이전판/현재판 링크 왕복 확인. 원문 대조: 개정판 날짜2곳 외 일치, 이전판 전체 일치.
- 로컬 검증: Python19개·공개파일116개 check_release·기존 게임 브라우저 검사 통과. 외부 링크4종은 공식 페이지 열림 확인; 배포 후 실제 클릭 검증 예정. 검수 자료는 저장소 밖 `C:\Dev\PetPassport\policy-release-local.json` 및 policy-release-*.png.
- 이 기록은 배포 직전 상태: 로컬 저장·검수 완료. 명령줄 푸시 인증 사용 불가로 로그인된 GitHub Desktop 푸시를 진행하며, 배포 커밋·실제 운영 대조 결과는 완료 후 별도 기록.

## PawLog 네 번째 포스팅 이전 — 2026-10-14 / Codex

- 사용자 요청: 네이버 `https://blog.naver.com/pawtrip/224442008839`를 기존 1~3차 작성 지침에 맞춰 홈페이지에 반영. 공개 PostView 게시본과 로컬 `PawTrip_네번째글.html` 대조. 제목 ‘두 번째 미국행, 공이는 이륙하자마자 발 뻗고 잤어요’, 정식 주소 `/pawlog/gong-second-us-trip/`. 네이버 RSS의 게시 시각 `2026-10-15 01:01:26 +0900`에 따라 표시 게시일 2026-10-15 보존(미국 서부 현지 날짜 10-14).
- `blog-content/posts/gong-second-us-trip.json`, `pawlog/media/gong-second-us-trip-{1..5}`: 게시본 문장·강조·사진 5장 순서·캡션·공식 링크 보존. 소제목은 초안과 일치하는 h2 9개/h3 1개만 분류. 실제 HTML 표 2개, 안내문 스크린샷 3개는 초안 동일 문장으로 note-box 3개, 목록 2개로 표시. 기존 가이드대로 하단 My Dog 홈페이지 홍보 링크 카드 제외, 본문 My Dog 언급 보존. 대표 이미지는 네이버 OG에 지정된 새벽 4시 시차 장면(3번)이며 목록/글 공유 이미지 일치.
- `blog-content/import-manifest.json`에 게시일·사진 출처·대체·의도된 제외 기록. 작성 가이드 대표 이미지 표 추가. 생성기로 PawLog 목록/글, 이전 `/blog/` 호환 페이지, 검색 색인·사이트맵·seo-dates 및 `_site` 갱신. 기존 게시물 원본과 규정 데이터 변경 없음. 기존 Python/브라우저 테스트의 포스팅 개수 기대값을 4개로 갱신.
- 검증: 네이버 모든 비어 있지 않은 본문·표 셀·사진 캡션 문단을 공백 정규화 대조 통과. Python 19개, 공개 묶음 115개·참조 검사, diff 검사 통과. 실제 Chrome 1440/390/320px 목록 4개/새 글 사진 전체 로드/대표 이미지/본문17px·h2 PC26px·모바일24px/표 내부 스크롤/페이지 가로 넘침 없음/공식 링크3개/이전 주소 query/hash 보존/검색 포함 확인. 검수 이미지 `C:\Dev\PetPassport\post4-*.png`, 작업용 이전·검수 스크립트와 네이버 원본 캡처는 저장소 바깥이며 배포 제외.
- 상태: 로컬 저장·검수·배포 준비 완료, 미리보기 `http://127.0.0.1:8766/pawlog/gong-second-us-trip/`. 이번 작업 커밋·푸시·운영 배포 미실행. 사용자 기존 방식대로 GitHub Desktop에서 변경을 커밋하고 Push origin 후 운영 주소 확인.

## 새로고침 시 레이아웃 이동 수정 — 2026-10-13 / Codex

- 사용자 요청: 영상에서 확인한 새로고침 시 상단/본문 튐 수정. features.css에서 상단 배치를 has-site-language의 뒤늦은 클래스 추가에 의존하지 않도록 변경. PC 80px 상단/레일 위치를 첫 CSS부터 유지, 모바일 도구 행48px·전체 첫행120px·묶음48px·하위메뉴54px 공간 확보. 기존 로고·색·두 줄 모바일 배치 유지.
- site-language.js/search.js는 상단 DOM이 있으면 DOMContentLoaded까지 기다리지 않고 도구를 장착. tools/seo.py는 실제 viewFlights 템플릿에서 초기 항공편 입력 화면을 생성하고, 빌드한 공개 data.json을 안전하게 이스케이프한 initial-rules JSON으로 홈페이지에 포함. index.html은 이 배포 데이터로 저장된 pp3/URL dest를 즉시 적용하여 네트워크 응답을 기다리는 안내문→계산기 교체 제거. 포함 데이터가 없는 경우에만 기존 fetch 실패 안내로 대체. 개인 입력 정보는 HTML에 포함하지 않음. 규정 수정 시 기존 의무 build_pages.py 실행으로 포함 데이터도 갱신하며 verified는 변경하지 않음.
- 항공편 카드 첫 등장 rise 애니메이션 제거, 계산/카드 펼침/해시 이동·검색·저장 키 보존. features CSS20/site-language5/search9/SW60, 생성 페이지 참조 및 sitemap/seo-dates 갱신. Games/정책/게임 원본/규정 원본/Hero 미디어 변경 없음.
- 검증: Python19개(빌드 데이터 반영과 </script> 삽입 안전성 포함) 통과, prepare/check_release 공개108개 통과, git diff --check 통과. Chrome1440/390/320/768px·라이트/다크, data.json 요청 차단 상태에서 결과6개 즉시 출력·목적지/무게 저장 및 새로고침 복원·plan/flights 이동·검색·미국 FAQ5개·넘침 없음 확인. JS 비활성 상태에서도 초기 입력 화면 표시. 저장 복원 첫 테스트는 테스트 자체가 새로고침 때 저장값을 덮어써 실패했으며, 최초 1회만 입력하는 격리 컨텍스트로 수정 후 통과.
- PerformanceObserver 직접 측정: 글꼴 요청을 차단한 PC 이동 합계 약0.00198/390px0.00059/320px0.00072, 실제 글꼴 로딩 PC약0.00099/390px약0.00074. 기존 진단의 상단81px 이동0.05625 및 안내문 교체0.0925와 비교하여 큰 이동 제거. 환경별 글꼴 교체에 따른 작은 이동은 가능하며 모든 실제 기기에서 CLS0을 보장하지 않음. 검수 C:\Dev\PetPassport\reload-fix-mobile.png.
- 상태: 로컬 수정·배포 준비 완료. 커밋·푸시·운영 배포 미실행, 사용자 GitHub Desktop 배포 후 실제 사이트 확인 필요. Cloudflare/야미 경로 이전은 이번 작업에서 실행하지 않음.

## 게임 개정 운영 배포·게시본 대조 완료 — 2026-10-13 / Codex

- 배포 커밋 `e444b6f57fdd211580995f5dc59954ba42f473f1`. Codex가 요청 범위16개 파일 커밋, CLI 푸시는 인증 부재로 실패(인증 팝업 실행 안 함). 사용자가 GitHub Desktop 푸시 완료 보고, fetch 후 HEAD/origin/main 0/0 확인. Actions `38484958013` 및 Pages `38484957681` 모두 completed/success 확인.
- 운영 직접 HTTP 대조: /games/와 /games/not-the-vacuum/ HTTP200, 각각 app-icon.png 0/‘원할 때만’0/‘only when’0, 새 아이콘 참조 각각3. 목록 스크린샷0/소개6, 지정alt 전부 일치. 새 아이콘200·122416바이트/SHA 지시서 일치. 스크린샷6장 전부200, 순서별252226/163154/200320/217907/183575/240018바이트, 원본SHA 일치.
- 게임 방침200·게시본과 저장소 원문 LF 정규화 비교 일치·ko/en 유지, app-ads200/text/plain/59바이트 원문 일치. 실제 Chrome 운영 모바일에서 본문/favicon/OG 새아이콘·6스크린샷 decode·ko/en 방침 앵커 이동/스크립트 없음 확인. 로컬 check_release108개 통과, Python18개 통과.
- 게시 대조 원자료 `C:\Dev\PetPassport\game-release-live-check.json`. 기획 창의 수동 Chrome 대조는 사용자 후속 작업이며 이 창에서 다른 채팅에 메시지 보내지 않음. 이 운영 결과 기록은 배포 커밋 이후 인계문서의 추가 로컬 수정이며 아직 커밋/푸시하지 않음.

## 게임 아이콘·소개·스크린샷 개정 — 2026-10-13 / Codex

- 사용자 지시서 `C:\Dev\Not the Vacuum\release\pawtrip-games-handoff.md` 10-13 16:28 개정본 다시 읽음. 새 아이콘122416바이트/SHA34636cba9c6c487cfd99146fe663ee3a2da8b12cae0e332f737c8821a1a3e1e2 확인 후 app-icon-v2.png로 복사, 두 페이지의 본문/favicon/og:image 6곳 변경. 옛 파일은 외부 캐시/이전 참조 호환용으로 남아 있지만 새 두 페이지의 옛 이름 참조는0.
- `games/not-the-vacuum/index.html`의 승인 소개에서 광고 문장만 삭제(한국어 로그인 없이 바로 시작./영어 No login needed.). 그 외 소개 문장·게임 이름·보리/Tori/구름 이름 유지. 방침 파일·#ko/#en·루트 app-ads.txt 바이트와 원본 게임 저장소 변경 없음.
- 확정 스크린샷6장 원본 그대로 `games/assets/screenshots/`에 복사. #ko: ko_01→ko_02→ko_03, #en: en_01→en_03→en_04, 정확한 alt/순서. 소개 목록 아래 버튼 위, PC 언어별3장/모바일 가로 스냅, 자르기/늘이기/문구 덧씌우기 없음. 목록 페이지에는 없음. games CSS v3.
- 내부 검증명세 `tools/game-assets.json`(각파일 바이트/SHA/alt), tests/check_release에 규약 추가. Python18개·공개 묶음108개 검사 통과. 기존 게임 브라우저 회귀(서비스워커/정책 언어 위치/스크립트 없음/app-ads MIME) 및 PC1440/모바일390·320px의6장 로드/1080×1920/9:16/순서/정확alt/가로 넘침 없음/스냅 검증. PC 스크린샷 직접 검수 `C:\Dev\PetPassport\game-screenshots-desktop.png`, 모바일 `game-screenshots-mobile.png`.
- 이번 사용자 요청은 배포 커밋과 게시본 확인 보고까지 포함하므로 이 범위만 커밋/푸시하여 배포 진행. 이 기록 시점은 로컬검증 완료·배포 직전이며 실제 게시 결과/커밋은 완료 보고와 후속 기록에서 구분. Cloudflare 이전은 수행하지 않음. 기획 창으로 메시지는 전송하지 않음.

## 기준·변경 이력 링크를 확인일 아래로 이동 — 2026-10-13 / Codex

- 사용자 요청: ‘기준과 출처 · 변경 이력’을 왼쪽 하단 확인일 아래에. `nav.js`에서 PawLog 아래의 링크 생성 제거, `index.html`과 `tools/build_pages.py`의 rail meta 확인일/출발 전 안내 아래에 정적 링크 배치. nav는 data-tab 기준 aria-current만 갱신. `base.css` 링크 여백12px/왼쪽 정렬.
- base v28, nav v13, sw v59. 생성/공개 묶음 갱신, Python17개·공개 파일101개 검사 통과. 홈/미국 상세/변경 이력에서 중복 링크 없음·확인 안내 아래 위치·활성 표시와 기준 페이지 이동 검증. AGENTS 기준 저장.
- 로컬 반영·배포 준비 완료, 이번 변경 커밋·푸시·운영 배포 미실행. PawLog 위 구분선 유지.

## PawLog 구분선 위로 이동 — 2026-10-13 / Codex

- 사용자 요청: 규정 메뉴와 PawLog를 구분하도록 PawLog의 아래 선을 위로 이동. `base.css`: border-bottom 제거, Paw 남색 border-top 2px, 위쪽 내부 여백16px. 중앙 정렬/설명/코럴 이름·발바닥 유지. My Dog 아래 선 유지, 모바일 묶음 메뉴 유지. AGENTS 최종 기준 갱신.
- base v27, sw v58, 생성/공개 묶음 갱신. Python17개·공개 파일101개 검사, 홈/미국 상세에서 위 선2px·아래 선0·색/정렬/발바닥·My Dog 아래 선 보존 및 모바일390/320px 넘침 없음 확인. 검수 `C:\Dev\PetPassport\pawlog-top-divider.png`.
- 로컬 반영·배포 준비 완료, 이번 변경 커밋·푸시·운영 배포 미실행. 미국 FAQ 푸시는 사용자 완료 보고, 실제 운영 반영 여부는 별도 확인.

## 미국 규정 페이지 자주 묻는 질문 추가 — 2026-10-13 / Codex

- 사용자 요청: 기존 미국 규정 페이지 안에 질문/답 접기 영역 추가. `data.json` 미국 항목에 5개 faq와 faqVerified 2026-10-13 추가(서류, 6개월 준비 오해, 칩/접종 기록, CDC 접수증, 한국 귀국). 기존 요건·체크 키·전체 meta/country verified·PawLog 원문 보존. FAQ만 확인했으므로 전체 국가 규정 재검증으로 표시하지 않음.
- 공식 확인: CDC 저위험 국가 조건/폼 작성 안내/고위험 국가 목록, 검역본부의 농식품부 공개 출국·귀국 안내(https://www.mafra.go.kr/bbs/home/792/574492/artclView.do), APHIS 한국 수출 안내(HTML 접근 일부 실패하여 공식 PDF https://www.aphis.usda.gov/ht/print/pdf/node/3661 참조). 미국 CDC 입국 조건과 한국 출국/귀국·항공사/주 요건 분리, 최근6개월 체류/생후6개월 나이와 준비 대기기간을 혼동하지 않도록 설명. 주별/항공사 모든 요건이나 전체 국가 규정을 재검증한 것은 아님.
- `tools/rule_pages.py`: 상세 페이지의 기존 국가 카드 다음에 #faq 섹션, native details/summary 5개, 질문별 공식 출처와 체크리스트/일정 계산/공이 경험/My Dog/귀국 안내 링크. 답은 JS 없이도 정적 HTML에 포함. FAQ 전용 검증 추가. 다른 국가/국가 목록에 FAQ 노출 없음.
- `rules.css` FAQ 소제목/출처 모바일 스타일, rules CSS v4, sw v57, 생성 HTML/사이트 검색173개/안정적인 sitemap lastmod 갱신. FAQPage 특수 검색결과 보장이나 별도 FAQ 구조화 데이터 추가 없음.
- 검증: Python17개(FAQ 날짜 분리/출처·필수 필드/HTML escaping·다른 국가 미노출 포함) 통과, 공개 파일101개 검사, 실제 Chrome에서 PC1440/모바일390·320px 질문5개 접기/펼치기·키보드 Enter·가로 넘침 없음·JS비활성 답 읽기 확인. 초기 브라우저 검증은 native toggle 직후 동기 판정으로 실패하여 상태가 반영될 때까지 기다리는 방식으로 재검증 통과. 검수 `C:\Dev\PetPassport\us-faq-mobile.png`(이미지 전체 캡처만 sticky header 임시 비고정). AGENTS 최신 기준 반영.
- 로컬 저장·배포 준비 완료, 이번 FAQ 변경 커밋·푸시·운영 배포 미실행. 사용자 Search Console4페이지 요청 완료 기록 및 Cloudflare 다음 작업 보존. 모바일 미리보기 `http://127.0.0.1:8766/countries/us/#faq`.

## Search Console 네 페이지 색인 요청 완료 — 2026-10-13 / Codex

- 사용자 보고: `/countries/us/`, `/countries/jp/`, `/pawlog/`, `/mydog/` 네 운영 URL 색인 생성 요청 완료. 홈페이지 `/`는 사용자 URL 검사 캡처에서 ‘Google에 등록되어 있음’/페이지 색인 생성됨/HTTPS 정상 확인.
- 이전 세 URL 검사 캡처는 ‘발견됨 — 현재 색인이 생성되지 않음’, 사이트맵 인식·최근 크롤링 해당사항 없음. 캡처 상단 URL이 보이지 않아 이미지 각각을 개별 경로와 확정 연결하지 않음. PawLog는 URL이 표시된 실시간 테스트 캡처에서 등록 가능/페이지 공개 정상/탐색경로 유효 1개 확인.
- 네 페이지의 요청 완료는 사용자 확인이며 실제 색인 완료나 특정 검색어 순위 상승 확인은 아님. 당장 같은 URL을 반복 요청하지 않고, 추후 Search Console URL 검사/페이지 색인 보고서에서 처리 결과와 최신 사유를 확인. 운영 실적은 검색어/노출/클릭으로 별도 확인.
- 이번 작업은 인계문서 기록만, 사이트 코드·규정·분석 계정 변경 없음. 다음 작업 Cloudflare 이전 준비와 광고 없이 My Dog 사용 흐름 검증 계획 유지.

## 성장 우선순위: 광고 없이 유용한 사용 흐름 검증 — 2026-10-13 / Codex

- 사용자 선택: Google Ads 프로모션 지출부터 시작하지 않고, 광고 없이도 유용하게 쓰이는 흐름을 먼저 확인. 광고 계정/캠페인 생성·프로모션 신청·지출은 승인하지 않았으며 수행하지 않음. Cloudflare 이전 준비 계획은 유지하고, 운영 안정화 후 아래 검증으로 이어갑니다.
- 첫 검증 경로: 처음 방문 → My Dog 찾기 → 예시 보기 → 내 정보 입력 → 진료용 카드 확인 → PNG 저장 요청 → 실제 휴대폰에서 저장된 카드 열기. 웹 분석 이벤트만으로 마지막 저장 성공/실제 사용까지 단정하지 않습니다.
- 준비: 운영 모바일 라이트/다크 로고·PawLog 탐색·작성/저장 동작 확인, GA 기존 `medical_example_view`, `medical_create_start`, `medical_create_complete`, `medical_image_download` 실제 수신과 개인 정보 제외 점검. 같은 기간 사용자 기준으로 단계별 도달을 확인하고, 현재 이벤트로 알 수 없는 My Dog 발견 여부/기기 저장 성공은 관찰·피드백으로 보완합니다. 계정 화면 미접근 시 필요한 보고서/값을 사용자에게 요청.
- 소규모 사용성 확인 제안: 반려견 보호자 3~5명에게 설명 없이 위 작업을 해보도록 부탁하고 ‘My Dog를 찾았는지, 다음 동작을 이해했는지, 저장한 카드가 어디 있는지, 실제 언제 쓸 것 같은지’를 기록. 참가자 모집/메시지 전송은 별도 사용자 실행 또는 명시 승인 필요. 개인 카드 내용을 수집하지 않습니다.
- 결과를 기준으로 가장 막힌 단계 한 가지부터 수정. 방문 수가 적은 기간의 비율로 효과를 확정하지 않고 실제 피드백과 함께 판단. 광고는 사용자 목적/사용 완료/측정이 확인된 뒤 별도 예산·목표를 정해 검토합니다. 미래 작업 계획이며 지금 사용자 모집/GA 설정 변경/추가 기능 개발을 수행한 것은 아님.

## PawLog 상단 네이버 링크 제거 — 2026-10-13 / Codex

- 사용자 모바일 캡처 피드백: 같은 내용이므로 PawLog 상단 ‘네이버 블로그’ 링크 불필요. `tools/blog_core.py`에서 링크 제거하고 목록/3개 글 재생성. 상단 로고/PawLog/My Dog 및 본문/사진 유지. 내부 네이버 출처 기록 보존. 작성 가이드·AGENTS 기준 반영.
- Python 16개·공개 묶음 101개 검사 통과. 로컬 변경·배포 준비 완료, 이번 변경 커밋·푸시·운영 배포 미실행.

## 모바일 브랜드 로고 축소/누락 수정 — 2026-10-13 / Codex

- 사용자 아이폰 라이트/다크 캡처: PawTrip 로고가 안 보이고 My Dog가 브랜드처럼 보임. 캡처에는 PawLog 링크가 실제로 표시되어 있어 PawLog 메뉴 삭제로 단정하지 않음. 좁은 상단 flex 행에서 로고가 도구에 밀려 실제 너비가 거의 0으로 축소되는 문제를 수정.
- `features.css`: 600px 이하에서 첫 줄 PawTrip 로고 150px 중앙 정렬·flex 0 0 100%, 둘째 줄 검색/언어/My Dog 중앙 정렬. 로고 이미지/SVG 비율 유지, 라이트/다크 기존 브랜드 자산 사용. 준비하기/규정/PawLog 및 아래 이동 메뉴 유지. 데스크톱 배치 유지.
- features CSS v19, sw v56. 생성 HTML/공개 묶음 갱신. Python16개·공개 파일101개 검사, `tools/test_mobile_brand.cjs` 실제 artwork 최소 크기·다크/라이트 이미지 선택·My Dog/PawLog 표시·가로 넘침·로고/도구 행 분리 검증(320/375/390/430/600/768/1024/1440px, 홈/My Dog/일본 상세), 기존4언어 UI 회귀 통과. Chrome 모바일 light/dark 스크린샷 직접 검수: `C:\Dev\PetPassport\mobile-brand-{light,dark}.png`. 실제 아이폰 Safari 재검증은 배포 후 필요.
- 로컬 서버가 꺼져 있어 테스트용 127.0.0.1:8766 서버를 다시 실행. 사용자 개인 정보를 입력/초기화하지 않음. AGENTS에 모바일 두 줄 브랜드 배치 기록.
- 상태: 로컬 수정·배포 준비 완료, 이번 변경 커밋·푸시·운영 배포 미실행. Cloudflare 이전은 여전히 다음 작업으로 보존.

## 내일 우선 작업 확정: Cloudflare Pages 이전 준비 — 2026-10-13 / Codex

- 사용자 결정: 내일(2026-10-14, America/Los_Angeles) 무료 호스팅 Cloudflare Pages 이전 작업 진행. 기존 홈페이지 개선/성장 과제보다 이전 준비와 검증을 먼저 수행. 이 기록은 다음 세션 작업 기억이며 자동 실행/알림 예약은 생성하지 않았습니다.
- 순서: AGENTS/이 문서·Git 상태 확인 → Cloudflare 계정/기존 DNS 확인 → GitHub 저장소 연결과 현재 공개 `_site` 생성 절차 설정 → 임시 pages.dev 주소 배포 → 실제 화면/파일/기능 검증 → 결과 확인 후 `pawtrip.us` 연결/DNS 전환. 검증 전에 현재 GitHub Pages 운영 연결을 제거하지 않습니다. 도메인 등록업체를 옮기는 작업은 필요하지 않습니다.
- 확인 대상: 홈/My Dog/PawLog/Games 각각의 경로, 승인된 게임 방침 #ko/#en·문장·추적 코드 없음, 루트 app-ads.txt 원문 및 응답, sitemap/robots/canonical, 이전 `/mycard/`·`/blog/` 이동, 폰트/발바닥/영상/서비스워커, 모바일 검색·언어·PNG 저장. Cloudflare Pages 파일당 25MiB 제한에 현재 영상 포함 모든 파일이 맞는지 사전 확인합니다.
- 개인정보/측정: 임시 도메인은 다른 origin이므로 기존 pawtrip.us의 기기 저장 기록이 자동으로 보이지 않음을 설명하고 실제 사용자 데이터를 테스트 주소에 복사하지 않습니다. 최종 동일 HTTPS 도메인에서는 저장 키/사진 저장소를 유지하고 실제 보존 확인. 기존 GA는 운영 도메인에서만 로드되며 미리보기에서 안 뜨는 것을 측정 실패로 오해하지 않습니다. Cloudflare 자동 분석 스크립트가 Games 방침에 삽입되지 않도록 확인합니다.
- DNS 전환 전 현재 레코드(메일 MX/TXT·Search Console 소유권 TXT 포함)를 보존하고 기존 설정 복구 방법 준비. 도메인/주소를 유지해 검색 링크와 정책 URL을 보존합니다. 계정 인증/접근에 필요한 단계는 사용자의 직접 로그인으로 처리하며 비밀 정보를 채팅에 요청하지 않습니다.
- GitHub Desktop Push origin → 자동 배포 흐름 유지. 무료 범위를 벗어나는 유료 기능/결제는 별도 선택으로 취급. 아직 Cloudflare 프로젝트 생성·계정 연결·DNS 수정·실제 이전은 수행하지 않았습니다.
- 공식 기준(이전 시 최신 조건 재확인): https://developers.cloudflare.com/pages/platform/limits/ , https://developers.cloudflare.com/pages/configuration/git-integration/ , https://developers.cloudflare.com/pages/configuration/custom-domains/ .

## My Dog 밑줄도 Paw 블루로 통일 — 2026-10-13 / Codex

- 사용자 요청: My Dog 아래 선도 로고 블루로. `features.css` 기본/선택/호버 밑줄을 코럴 → Paw #1E3A8A로 변경. 2px 두께·배경 없음·제목/아이콘/서체 및 PawLog 중앙 정렬/코럴 발바닥 유지. AGENTS 최신 기준 저장.
- features CSS v18, sw v55, 생성/공개 묶음 갱신. Python 16개·공개 파일101개 검사 및 홈/My Dog 기본/선택/호버 실제 색/두께/투명 배경 검증 통과.
- 로컬 수정·배포 준비 완료. 이번 밑줄 색 변경 커밋·푸시·운영 배포 미실행. 직전 사용자의 ‘배포할게’는 의사 표현이며 배포 성공 확인으로 단정하지 않음.

## PawLog 코럴 발바닥 B안 적용 — 2026-10-13 / Codex

- 사용자 B 선택. 중앙 정렬된 왼쪽 PawLog 이름 뒤에 기존 `logo-dark.svg` 발바닥 path를 재사용한 22px 코럴 아이콘 추가. `media/paw-coral.svg`, `nav.js`, `tools/seo.py`, `base.css` 수정. 제목+발바닥 그룹 전체를 밑줄 중앙 정렬, 설명/색/아래 선 유지. 장식 이미지 alt 빈 값으로 링크 이름 중복 방지. 로고 원본 변경 없음, 모바일 짧은 PawLog 메뉴 유지.
- base v26, nav v12, sw v54. 아이콘 오프라인 캐시/공개 묶음 포함. Python 16개·공개 파일101개 검사, 홈/My Dog/일본 상세에서 아이콘 로드/중앙 정렬/클릭 이동 확인. 검수 `C:\Dev\PetPassport\pawlog-coral-paw-final.png`.
- 중앙 정렬·코럴 발바닥 사용자 선택을 AGENTS에 확정 기록. 로컬 반영·배포 준비 완료, 이번 변경 커밋·푸시·운영 배포 미실행.

## PawLog 발바닥 두 색 비교 — 2026-10-13 / Codex

- 사용자 요청: Log 뒤에 다크모드 로고 발바닥과 코럴 버전 보기. `media/logo-dark.svg` 확인 결과 발바닥 자체는 이미 #FF6B5B 코럴이므로 동일 원본 path를 사용해 A 남색 #1E3A8A/B 코럴 #FF6B5B 비교 제공. 새 발바닥을 그리거나 로고 원본을 변경하지 않음.
- 가운데 정렬된 PawLog 이름 뒤 22px 아이콘, 설명/밑줄 유지. 비교 HTML·PNG는 저장소 밖 `C:\Dev\PetPassport\pawlog-paw-options.html`, `C:\Dev\PetPassport\pawlog-paw-options.png`. 실제 브라우저 폰트 로드·모양 직접 검수.
- 발바닥은 비교 시안 전용, 홈페이지에는 아직 적용하지 않음. 사용자 색상 선택 후 확정 버전 반영. 직전 PawLog 중앙 정렬 로컬 반영은 유지, 이번에는 인계문서만 추가.

## PawLog 밑줄 기준 중앙 정렬 보기 — 2026-10-13 / Codex

- 사용자 요청: PawLog 제목·설명을 밑줄 너비 중앙에 배치. `base.css` 왼쪽 PawLog에 align-items center/text-align center 적용. 기존 코럴 제목·남색 아래 선/서체/설명 유지. My Dog와 모바일 묶음 링크는 유지. 시안 확인 요청에 따라 로컬에 반영했으며 영구 선호로 AGENTS에 확정하지 않음.
- base v25, sw v53, 생성/공개 묶음 갱신. Python 16개·공개 파일 100개 검사 통과, Chrome에서 제목·설명 중심이 밑줄 중심과 일치 확인. 이미지 `C:\Dev\PetPassport\pawlog-centered.png`.
- 로컬 반영 완료. 이번 중앙 정렬 커밋·푸시·운영 배포 미실행.

## 로고를 데스크톱 상단 왼쪽으로 이동 — 2026-10-13 / Codex

- 사용자 요청: 상단 메뉴바 왼쪽에 PawTrip 로고. `features.css`에서 기존 topbar 로고를 데스크톱에도 표시하고 rail 중복 로고 숨김. 상단 왼쪽 로고 52.8px, 오른쪽 검색/언어/확인일/My Dog, 바 높이 80px로 여백 확보. sticky rail top/height도 80px 기준. 모바일은 기존 배치 유지.
- features CSS v17, sw v52, 생성 HTML/배포 묶음 갱신. Python 16개·공개 파일 100개 검사, 홈/My Dog/일본 상세의 1920·1440·1024px 상단 로고 표시/중복 로고 없음/도구와 겹침 없음, 모바일 390·320px 포함 가로 넘침 없음 및 검색 열기/닫기, 4언어 UI 회귀 통과. 화면 `C:\Dev\PetPassport\logo-in-header.png` 직접 확인.
- AGENTS 최종 배치 저장. 로컬 반영 완료, 이번 변경 커밋·푸시·운영 배포 미실행.

## 상단 도구 오른쪽 정렬·로고 위로 이동 — 2026-10-13 / Codex

- 사용자 운영 배포 완료 보고와 캡처 확인 후 추가 요청: 상단 검색/언어/규정 확인일/My Dog 오른쪽 정렬, PawTrip 로고 위로 이동. `features.css` 데스크톱 규칙을 `.has-site-language`로 구체화하여 홈에서 뒤에 로드된 base.css의 space-between에 덮어쓰이지 않게 함. 상단 max-width 1440px/좌우40px, 도구 margin-left auto. `base.css` 레일 상단 여백 40→24px, 로고 16px 위로 이동(52.8px 크기 유지). 모바일 탐색/밑줄 메뉴/색/서체 유지.
- base v24, features CSS v16, sw v51. 생성/공개 묶음 갱신. Python 16개·공개 파일100개 검사 통과. 홈/My Dog/일본 상세, 1920·1440·1024·390·320px에서 정렬/로고 여백/가로 넘침 없음/상단 검색 열기·닫기 검증. PC 화면 직접 확인, 검수 `C:\Dev\PetPassport\header-right-aligned.png`.
- 직전 디자인은 사용자가 운영 배포 완료 보고. 이번 정렬 변경은 로컬 저장·배포 준비 완료, 커밋·푸시·운영 배포 미실행. AGENTS 기준 갱신.

## 메뉴 디자인 확정·사용자 배포 대기 — 2026-10-13 / Codex

- 사용자가 최종 화면을 확인하고 현재 디자인 확정. 데스크톱 로고 52.8px, My Dog 남색 제목/코럴 밑줄·My 아이콘, PawLog 코럴 제목/남색 밑줄과 설명, Fredoka, PC·모바일 상단 검색 하나로 유지. 이전 카드/색 조합/로고 크기 시안은 재적용하지 않음.
- 최종 캐시: base v23, features CSS v15, search v8, nav v11, site-language v4, sw v50. 공개 묶음 `_site` 준비 완료. Python 16개 및 변경별 브라우저 검증은 직전 기록대로 통과. 마지막 공개 파일 100개·참조 검사/diff 검사 통과, Games/data.json 변경 없음 확인.
- 배포 방법: GitHub Desktop에서 이번 변경 전체(로컬 폰트와 라이선스, 생성 HTML, 코드, 인계문서/지침 포함)를 검토 후 커밋 → Push origin → Pages 배포 성공 확인. 운영에서 `/mydog/`, 이전 `/mycard/#trips` 호환, 상단 검색, 새 메뉴/로고/PawLog 표시 확인. 필요 시 새로고침 후 재확인.
- 상태: 로컬 확정·배포 준비 완료. Codex는 커밋·푸시·운영 배포를 수행하지 않음. 사용자가 직접 배포할 예정. 내일 운영/GA/Search Console 확인과 성장 과제는 아래 세션 종료 계획 유지.

## 왼쪽 로고 현재 크기에서 20% 확대 — 2026-10-13 / Codex

- 사용자 ‘20프로’ 요청: 직전 44px 기준 20% 확대하여 52.8px 적용. `base.css` 데스크톱 로고의 width auto/max-width none으로 원본 비율 유지, 실제 로고 너비 약 210px가 220px 레일 안에 들어오는지 확인. 밑줄/색/서체·모바일 상단 로고 유지.
- base v23, sw v50, 생성/공개 묶음 갱신. Python 16개·공개 파일 100개 검사 통과, 홈/My Dog 1440·1024px에서 높이/레일 내부 수용 확인 및 390·320px 포함 가로 넘침 없음 검증. AGENTS 최종 치수 저장.
- 로컬 반영 완료. 이번 변경 커밋·푸시·운영 배포 미실행.

## 밑줄 메뉴 유지·왼쪽 로고 소폭 확대 — 2026-10-13 / Codex

- 사용자 후속 요청으로 데스크톱 왼쪽 PawTrip 로고 높이 38→44px(약 16% 확대). `base.css`에서 기존 SVG/이미지 비율과 max-width 유지. My Dog·PawLog 밑줄/색/서체 유지, 모바일 상단 로고 크기는 그대로. AGENTS 최종 기준 반영.
- base v22, sw v49, 생성 HTML/공개 묶음 갱신. Python 16개·공개 파일 100개 검사, 홈/My Dog의 데스크톱 44px 및 1440·1024·390·320px 가로 넘침 없음 확인.
- 로컬 반영·배포 준비 완료. 이번 변경 커밋·푸시·운영 배포 미실행. 직전 B안의 ‘로고 38px 유지’는 이 후속 요청으로 변경됨.

## B안 확정: 기존 로고·밑줄 메뉴 — 2026-10-13 / Codex

- 사용자 B 선택. `features.css`, `base.css`: 왼쪽 My Dog·PawLog의 전체 박스 테두리/둥근 모서리 제거, 아래 선 2px만 유지하고 좌우 padding 0으로 시안 반영. 로고 높이 38px·현재 Fredoka·제목/설명·My 아이콘 유지. My Dog 남색 제목/코럴 아래 선, PawLog 코럴 제목/남색 아래 선. 기본·선택·호버 모두 배경 없음. 모바일 상단 메뉴 유지.
- base v21, features CSS v15, sw v48. 생성 HTML/공개 묶음 갱신, AGENTS 최종 기준 업데이트. 이전 카드/로고 확대 기록은 선택 과정의 이력이며 다시 적용하지 않음.
- 검증: Python 16개·공개 파일 100개 검사 통과. 홈/My Dog 실제 브라우저에서 위/좌/우 테두리 0·아래 2px 및 색/배경/호버/38px 로고 확인, 모바일 390·320px 가로 넘침 없음, PawLog 이동 확인. 검수 이미지 `C:\Dev\PetPassport\menu-underline-final.png`.
- 로컬 적용·배포 준비 완료. 이번 변경 커밋·푸시·운영 배포 미실행.

## 로고·메뉴 강조 비교 시안 — 2026-10-13 / Codex

- 사용자 요청: 현재 컬러를 유지하고 A(로고 확대+카드 유지), B(기존 로고+밑줄 메뉴) 두 옵션 비교. 현재 메뉴 DOM/스타일을 사용한 별도 미리보기 제작, Fredoka 실제 로드와 화면 직접 확인.
- A: 로고 높이 38→48px, 2px 카드 유지. B: 로고 38px 유지, My Dog 코럴 아래 선/PawLog 남색 아래 선만 표시하고 둥근 전체 테두리 제거. 제목·설명·My 아이콘·색상 유지.
- 비교 파일은 공개 저장소 밖 `C:\Dev\PetPassport\menu-options-preview.html`, `C:\Dev\PetPassport\menu-options-preview.png`. 시안 전용이며 실제 홈페이지 소스/배포 묶음에는 적용하지 않았음. 사용자가 A/B를 선택하면 확정안만 구현. 아직 선택되지 않았으므로 AGENTS의 기존 카드 기준은 유지.

## My 표시 대소문자·서체 크기와 테두리 조정 — 2026-10-13 / Codex

- 사용자 피드백: 상단 My Dog와 왼쪽 MY의 Y/y가 달라 보임. 두 요소는 Fredoka 700이지만 기존 MY는 13px, 상단은 17px였음. `features.css`에서 둘 다 17px/700으로 맞추고, `index.html`·`tools/build_pages.py`의 왼쪽 표기를 `MY` → `My`로 변경하여 소문자 y 통일.
- 양쪽 My Dog·PawLog 카드 테두리를 1px → 2px로 변경. 직전 남색/코럴 조합과 배경 없음 유지. base v20, features CSS v14, 최종 sw v47, 생성 HTML/공개 묶음 갱신. AGENTS에 최종 기준 반영.
- 검증: Python 16개·공개 파일 100개 검사 통과, Chrome 버튼/아이콘 서체·크기·두께 일치와 2px 카드 테두리 및 모바일 390·320px 가로 넘침 없음 확인. 최종 대소문자 수정 후 재생성/공개 파일 검사 통과. 로컬 완료, 커밋·푸시·운영 배포 미실행.

## My Dog·PawLog 색상 서로 교체 — 2026-10-13 / Codex

- 사용자 후속 요청에 따라 두 카드 색상 교체: My Dog는 Paw #1E3A8A 제목/Trip #FF6B5B 테두리, PawLog는 Trip 코럴 제목/Paw 남색 테두리. 배경 없음과 설명/Fredoka 유지. MY 아이콘·상단 My Dog 버튼은 남색 배경/코럴 글자로 맞춤.
- `features.css`, `base.css`, 생성기 캐시 토큰 갱신: base v19, features CSS v13, sw v45. AGENTS 최신 기준, 메뉴 색 회귀 기준 갱신. 생성/공개 묶음 100개 검사 및 Chrome 기본/선택/호버 양 카드 색상·배경 없음, 모바일 390·320px 헤더/가로 넘침, 여행 기록 회귀 통과. 검수 이미지 `C:\Dev\PetPassport\menu-colors-swapped.png`.
- 로컬 수정·배포 준비 완료. 커밋·푸시·운영 배포 미실행. 아래 이전 색상 기록은 변경 이력으로만 참고.

## PawLog 카드와 반대 색상 적용 — 2026-10-13 / Codex

- 사용자 요청: 왼쪽 PawLog도 My Dog처럼 카드 형태와 하단 설명, 색상은 반대로. `nav.js`, `tools/seo.py` 정적 메뉴에 이름+‘공이와 함께, 여행도 일상도.’ 추가. `base.css`에서 둥근 카드, 배경 없음, Paw 남색 #1E3A8A 제목/Trip 코럴 #FF6B5B 테두리 적용. My Dog는 기존 코럴 제목/남색 테두리 유지. 모바일 묶음 메뉴는 기존 간단 PawLog 링크 유지.
- `site-language.js`에 설명 한/영/일/중 번역 추가. base v18, nav v11, site-language v4, sw v44. 생성 HTML/배포 묶음 갱신.
- 검증: Python 16개·공개 파일 100개 검사, PawLog 카드 문구/반대 색상/기본·호버 배경 없음/클릭 이동, 모바일 390·320px 가로 넘침 없음, 여행 기록 회귀와 4언어 UI 회귀 통과. 카드 검수 이미지 `C:\Dev\PetPassport\pawlog-menu-card.png` 직접 확인.
- 로컬 저장·배포 준비 완료. 이번 수정 커밋·푸시·운영 배포 미실행. AGENTS.md 최신 기준 반영.

## 왼쪽 My Dog 배경 제거·Paw 테두리 — 2026-10-13 / Codex

- 사용자 후속 선택: 왼쪽 My Dog 큰 영역의 코럴 배경 제거, 테두리는 Paw #1E3A8A. `features.css`에서 기본/선택/호버 상태 모두 배경 transparent, 테두리 logo-navy로 변경. My Dog 제목·MY 아이콘·상단 버튼·Fredoka는 직전 선택 유지.
- features CSS v12, sw v43. 생성기·HTML·배포 묶음 갱신. Python 16개·공개 파일 100개 검사 통과, 홈/My Dog 실제 브라우저에서 기본/선택/호버 배경 및 테두리 확인. 검수 이미지 `C:\Dev\PetPassport\mydog-outline.png`.
- 로컬 저장·배포 준비 완료, 이번 수정 커밋·푸시·운영 배포 미실행. AGENTS.md에 최종 스타일 기록.

## My Dog·PawLog 브랜드 서체와 색상 — 2026-10-13 / Codex

- 사용자 요청: My Dog에 Trip 코럴색 적용, My Dog·PawLog 메뉴 서체를 PawTrip 로고와 비슷한 느낌으로. `base.css`, `features.css`, `pawlog/blog.css`: Fredoka 700을 상단/왼쪽 My Dog·PawLog와 PawLog 헤더 메뉴에 적용. My Dog 코럴 배경 #FF6B5B와 짙은 남색 글자, 왼쪽 제목 코럴/옅은 코럴 패널. 실제 SVG 로고·본문·규정 메뉴 서체 유지.
- 서체는 Google Fonts 공식 저장소의 Fredoka 가변 TTF를 `media/fonts/fredoka-variable.ttf`로 보관, 동일 폴더 `Fredoka-OFL.txt` 라이선스 동봉. 출처: https://github.com/google/fonts/tree/main/ofl/fredoka . 외부 폰트 서비스 요청 없이 로컬 제공, 서비스 워커 저장 목록 포함. Games의 철회된 폰트 시안을 재적용한 것이 아니며 Games 파일은 변경하지 않음.
- 캐시: base v17, features CSS v11, PawLog CSS v4, sw v42. 생성기와 공개 HTML/배포 묶음 갱신. 이전 중복 검색 제거 변경도 보존.
- 검증: Python 16개·공개 파일 100개 검사 통과. 실제 Chrome에서 로컬 폰트 로드/Trip 색/공유 서체 확인, 1440·390·320px My Dog/PawLog 가로 넘침 없음. 여행 기록/기존 저장/메뉴 회귀 통과, 모바일 화면 직접 검수. 검수 이미지 `C:\Dev\PetPassport\brand-menu-{width}.png`는 배포 대상 아님.
- 상태: 로컬 저장·배포 준비 완료. 이번 색/서체 변경과 중복 검색 제거는 커밋·푸시·운영 배포 미실행. 공통 지침에 사용자 선택 기록.

## 중복 검색 제거 — 2026-10-13 / Codex

- 사용자 최종 선택: PC·모바일 모두 상단 검색만 남기고 로고 아래 검색 제거. `search.js`의 rail 검색 생성/클릭 연결과 `features.css`의 사용하지 않는 rail 검색 스타일 제거. 상단 검색·`/` 키·검색 결과 기능 유지. AGENTS.md에 선택 기록.
- `index.html`, `tools/build_pages.py`: search v8, features CSS v10. sw v41 및 생성 HTML/배포 묶음 갱신.
- 검증: Python 16개·공개 파일 98개 검사 통과. 홈/My Dog/일본 상세에서 1440·1024·390·320px 상단 검색 표시, rail 검색 없음, 검색창 열기/My Dog 결과/Escape 닫기·가로 넘침 없음 확인.
- 상태: 로컬 수정·배포 준비 완료. 이번 수정은 커밋·푸시·운영 배포 미실행. 직전 인계문서/지침 푸시는 사용자 완료 보고.

## 세션 종료 요약·다음 작업 순서 — 2026-10-13 / Codex

**다음 담당자는 이 요약과 AGENTS.md를 먼저 읽으세요. 아래 작업별 배포 상태는 작업 당시의 이력입니다.**

### 저장 상태와 오늘 완료한 내용

- 홈페이지 저장소: `C:\Dev\PetPassport\PetPassport`, 브랜치 `main`. 종료 정리 시작 시 작업 폴더가 깨끗했고 `git fetch origin` 후 HEAD `e42539f`와 `origin/main` 차이는 0/0. 앞서 작업한 SEO·My Dog 주소·PawLog GA 변경은 커밋/원격 동기화 상태입니다. 이 종료 요약과 지침 보완은 이후 새 로컬 변경이며 Codex가 커밋·푸시하지 않았습니다. Git 원격 동기화만으로 Pages 배포 성공이나 실제 GA 수신까지 확인했다고 표현하지 않습니다.
- 오늘 주요 완료: 정적 검색 본문/탐색 링크·제목/h1·canonical·구조화 데이터·안정적인 sitemap lastmod·404 개선, Search Console 사이트맵 제출 성공(사용자 확인), My Dog 정식 주소 `/mydog/`와 이전 `/mycard/` query/hash 보존 이동, PawLog 목록/글 GA 누락 보완 및 현재 페이지 이름 측정.
- 검증 기록: Python 16개, 공개 묶음 98개·참조 검사, 4언어 UI·기존 저장 데이터·여행 기록/결산·진료용 PNG/공유/인쇄/오프라인 회귀. GA 테스트는 운영 도메인 모의와 Google 스크립트 가짜 응답으로 수행했고 실제 GA 수신 테스트가 아닙니다. 상세 파일/검증은 바로 아래 오늘 작업 기록에 있습니다. 이 종료 정리는 문서만 수정하므로 제품 테스트를 다시 실행하지 않았습니다.
- 계속 보존할 기존 결과: PawLog 3개 에피소드·대표 이미지/스크린샷 텍스트화·편집 기준, Games 독립 4주소와 승인 방침/Tori 표기, 히어로 발도장 방향 보정 영상, My Dog 여행 기록 통합. 이전 작업을 새로 개발할 필요 없이 해당 기록과 생성 원본을 확인합니다.

### 꼭 지킬 기준과 문서

- 공통 지침의 단일 기준은 `AGENTS.md`, Claude의 진입 안내는 `CLAUDE.md`. 실제 사이트 이름은 My Dog, 주소 `/mydog/`; 브라우저 저장 키·사진·이전 링크 호환 유지. 장기 방향은 규정/항공권 검색은 웹, 효용 검증 후 My Dog 기능의 앱 제공 검토. 앱 이름은 아직 확정하지 않았습니다.
- 홈페이지/PawLog에 기존 PawTrip 로고 사용(Games 예외). 정보 메뉴는 검은색 계열, PawLog는 큰 서체와 Trip 색 #FF6B5B. 기존 레이아웃/카드/접기 방식 유지, 폐기한 폰트·히어로 시안 재적용 금지. 현재 발도장 보정 영상 유지 기준은 `docs/HERO-STAMP-FIX.md`.
- PawLog: `/pawlog/`, ‘공이와 함께, 여행도 일상도.’. 네이버 작성 → 사용자 요청 시 AI가 반영 → GitHub Desktop 커밋/Push origin. 자동 동기화 없음. `docs/PAWLOG-WRITING-GUIDE.md`의 실제 소제목/본문 크기·스크린샷 텍스트/표·대표 이미지·홍보 링크 제거 기준을 따릅니다. 글 원본 JSON과 생성 HTML을 일치시키고 `C:\Dev\PawTrip4u_Blog` 원본은 보존합니다. 로컬 관리자 8767은 선택 도구이며 공개 관리 화면이 아닙니다.
- My Dog 개인정보는 기기 저장을 기본으로 하고 분석에 입력값/사진/전화번호를 전송하지 않습니다. 개인정보 안내는 실제 처리 방식과 일치해야 합니다. 언어는 한/영/일/중 UI·주요 안내 범위, 카드 명시 언어 선택 보존.
- 규정은 `data.json`에서 수정하고 생성기로 반영. verified는 실제 공식 확인일만, SEO lastmod는 실제 내용 변경만. 기존 Claude 월초 확인 예약을 중복 생성하지 않습니다. SEO/GA 운영 확인은 `docs/SEO.md`.
- Games는 목록/소개/게임 방침/app-ads.txt 분리, 승인 문장 그대로·#ko/#en 동시 유지·방침 추적 스크립트 금지. Tori 표기, 보리/토리/구름 그림 유지. 출시 전 여행 메뉴 Games 링크 없음. 기준 `docs/GAMES-DEPLOYMENT.md`, 외부 원본 지시서 `C:\Dev\Not the Vacuum\release\pawtrip-games-handoff.md`; 원본 게임 폴더 수정 금지.
- Apple Wallet은 마지막 사용자 확인 기준 Developer 승인 대기. 승인/인증서/서버/실제 아이폰 검증 전 준비 중 유지. 비밀키 공개 금지. Higgsfield 새 생성은 제작안/모델/비용 안내 후 명시 승인 필요. 사용자 GitHub Desktop 작업을 대신해 무단 커밋·푸시하지 않습니다.

### 내일(2026-10-14) 권장 작업 — 아직 실행 승인/예약된 작업 아님

| 순서 | 작업 | 완료 기준 |
|---|---|---|
| 1 | 운영 반영 확인 | Pages 배포 성공, `/mydog/`와 이전 `/mycard/?edit=1#backup` 이동, PawLog 목록/글, 모바일 기존 정보/여행 기록 및 한국어 PNG 정상 확인. 기존 사용자의 저장 데이터를 초기화하지 않음 |
| 2 | 검색/측정 기준선 확인 | Search Console sitemap 처리 상태·발견 URL·대표 주소 색인 사유 확인. GA 실제 PawLog/My Dog 조회 수신과 해시 메뉴 중복 측정 설정 확인. 계정 화면 접근이 없으면 필요한 화면/값만 사용자에게 요청. 과거 1개 색인/0클릭 캡처를 현재 수치로 단정하지 않음 |
| 3 | My Dog 이용 흐름의 이탈 지점 확인 | 예시 보기 → 작성 시작 → 작성 완료 → PNG 저장 요청의 기존 이벤트를 점검하고 동일 기간 사용자 기준으로 읽을 방법 정리. 다운로드 요청을 실제 휴대폰 저장 성공으로 단정하지 않음. 데이터가 적으면 소수 실제 사용자에게 휴대폰 사용을 부탁하고 어려운 단계 기록 |
| 4 | 가장 큰 불편 한 가지 개선 | 위 점검에서 나온 실제 문제 하나를 우선 수정. 후보는 My Dog 첫 화면의 다음 행동·저장/공유 안내·데이터 백업 안내. 불편 근거 없이 기능/메뉴를 늘리지 않음. 모바일 실기기 확인과 변경에 필요한 회귀 검증 |
| 5 | 다음 검색 유입 콘텐츠 1개 선정 | 실제 Search Console 검색어와 사용자 질문을 먼저 확인. 데이터가 없으면 기존 미국 서류/항공사 경험 글의 후속 질문 후보부터 선정. 검색 의도·글 목적·공식 근거·PawLog 또는 규정 페이지 배치를 정하고, 한 편의 작성 개요 준비 |

성장 판단의 세 질문: 검색에서 사람들이 들어오는가(노출/클릭/유입 경로), My Dog를 끝까지 사용하는가(작성/저장 요청 및 실제 사용 피드백), 다시 찾을 이유가 있는가(여행 준비/기록 반복 사용 피드백). 하루 수치로 효과를 확정하지 말고 운영 확인 후 약 1~2주 비교 기간을 제안합니다. 앱 전환·계정/기기 동기화·Wallet 활성화는 효용과 실제 요구를 확인한 뒤 별도 범위로 결정합니다.

### 내일 이어갈 요청 예시

> AGENTS.md와 docs/HANDOFF.md의 2026-10-13 종료 요약부터 읽고 이어서 진행해줘. 먼저 운영 배포와 `/mydog/` 이전 링크 호환, PawLog GA 측정, Search Console 상태를 확인하고, 확인된 문제와 사용자 흐름을 기준으로 홈페이지 개선 한 가지와 다음 콘텐츠를 정해줘. 기존 개인정보 저장·PawLog 작성·Games 방침 규칙을 지켜줘.

## My Dog 주소 변경·PawLog GA 측정 보완 — 2026-10-13 / Codex

- 사용자 요청: My Dog 주소도 명칭에 맞게 변경하고, GA 인기 페이지에 예전 이름이 남고 PawLog가 없는 원인 확인.
- 정식 주소는 `/mydog/`. 메뉴·검색·홈페이지 링크·PawLog 헤더·설치 바로가기·sitemap·canonical·오프라인 캐시와 생성기를 새 주소로 변경. 기존 `/mycard/`는 noindex 호환 페이지로 유지하고 query/hash를 보존해 새 주소로 이동. `/#wallet` 계열과 여행 기록의 기존 해시 경로도 새 주소로 연결. `pt-wallet`, `pt-trips`, 사진·체크 데이터 및 mycard.js 파일명은 유지.
- `tools/blog_core.py`: PawLog 목록과 3개 글에 빠져 있던 GA4 코드 추가. `G-6G8CX7W76G`, 운영 pawtrip.us 도메인에서만 로드, localhost·관리 미리보기에서 미전송. 제목은 `PawTrip · PawLog`/`PawTrip · PawLog · 글 제목`. 승인된 Games 방침에는 분석 코드 추가 없음.
- `tools/build_pages.py`: My Dog 측정 제목을 `PawTrip · My Dog`로 명시. 정적 페이지와 PawLog의 수동 page_view는 query/hash를 제외한 실제 경로만 전달. 개인 반려견 정보·사진·전화번호는 분석 매개변수에 포함하지 않음. GA 과거 제목/경로 기록을 새 이름으로 소급 변경한 것은 아님.
- 캐시: sw v40, nav v10, features v17, medical-card v6, search v7. `tools/prepare_site.py`, `tools/check_release.py`, AGENTS 및 테스트 경로 수정. sitemap은 새 주소만 제공하고 이전 주소는 호환용.
- 검증: Python 16개, 공개 묶음 98개·참조/비공개 파일 검사, My Dog 이전 주소 query/hash 보존·여행 기록 보존/결산, 4언어 UI·진료용 PNG/공유/인쇄/오프라인 회귀 통과. `tools/test_analytics.cjs`는 운영 도메인을 모의하여 PawLog 목록/3개 글·My Dog의 단일 page_view 제목/경로, localhost 제외, 게임 방침 제외 검증. Google 스크립트는 가짜 응답 처리하여 테스트 방문을 실제 GA로 보내지 않음. diff 검사 통과.
- 상태: 로컬 저장·배포 묶음 준비 완료. 이번 변경 커밋·푸시·운영 배포 미실행, 실제 GA 수신 미확인. 사용자 GitHub Desktop으로 배포 후 PawLog/My Dog 방문 → GA 실시간 → 일반 보고서 24~48시간 뒤 확인. 날짜 범위를 배포 후로 지정하고 ‘페이지 및 화면’에서 PawLog 검색(인기 요약은 상위 항목만 표시).
- 계정 설정 미확인: 홈페이지는 해시 이동을 수동 측정함. GA 데이터 스트림의 향상된 측정 > 페이지 조회 고급 설정에서 ‘브라우저 기록 이벤트를 기반으로 한 페이지 변경’이 켜져 있으면 중복 측정 가능. 이 옵션은 꺼서 수동 측정과 겹치지 않도록 확인하되 전체 향상된 측정을 끌 필요는 없음. 이번에 GA 계정 설정은 변경하지 않음. 공식 기준은 docs/SEO.md 참고.

## Google 검색 최적화·사이트맵 제출 확인 — 2026-10-13 / Codex

- 사용자 요청: Google 검색 노출 개선. Search Console 캡처에 속성 등록·색인 페이지 1개/검색 클릭 0회, 사이트맵 제출 없음 표시. 공개 sitemap(36 URL) HTTP 200 확인 후 제출 방법 안내, 사용자가 ‘제출 성공’ 확인. 실제 색인 미발견 사유를 전체 보고서 없이 단정하지 않았습니다.
- `tools/seo.py`, `tools/build_pages.py`, `index.html`: 정적 메뉴/목적지·항공사 상세 링크·홈페이지 안내, 검색 제목/단일 h1, 실제 경로 안내와 BreadcrumbList/WebPage, WebSite/Organization JSON-LD. 기존 화면·히어로·JS 계산기 유지. 국가 규정·개인 저장 데이터 변경 없음.
- `tools/blog_core.py`: 실제 PawLog 게시일/대표 이미지/제목으로 BlogPosting JSON-LD, Open Graph 유형·locale·Twitter 메타. 소개의 잘못된 ‘일상도.을’ 문구도 자연스럽게 수정. 본문/대표 장면 보존.
- `seo-dates.json`: 본문/메타데이터 지문 기준 실제 변경에만 사이트맵 lastmod 갱신, 반복 빌드와 캐시 토큰으로 날짜를 올리지 않음. 공식 verified는 별도 유지. `404.html`, prepare_site.py: 탐색 가능한 noindex 404 안내 포함. base.css v16, sw v39. Games 승인 방침은 변경하지 않음.
- `tools/test_seo.py`, `docs/SEO.md`: SEO 계약 검사, 공식 자료와 배포 후 Search Console/Rich Results 확인 절차.
- 검증: Python 16개·공개 묶음 97개·JavaScript 비활성 상태의 HTML/정적 링크/경로 안내/단일 제목·PC 1440·모바일 390/320px·4개 UI 언어·My Dog 여행 기록/결산·진료용 PNG/공유/인쇄/오프라인 회귀 통과. JSON-LD 구문/실제 글 원본 일치·재빌드 날짜 안정성 확인. PC 화면 검수·diff 통과. Google Rich Results Test는 아직 운영 새 코드 기준으로 수행하지 않음.
- 상태: 코드/페이지/배포 준비는 로컬 완료, 이번 SEO 개선 커밋·푸시·운영 배포 미실행. Search Console 사이트맵 제출은 사용자 완료. 배포 후 대표 URL 검사·필요 시 색인 요청·보고서 추적이 남아 있습니다. 순위/색인 보장은 하지 않습니다.

## 홈페이지 My Dog 명칭 적용 — 2026-10-12 / Codex

- 사용자 확정: 앱 이름은 나중에 검토하고 홈페이지는 My Dog로 변경. 공통 규칙 AGENTS.md에 명칭 반영. 기존 /mycard/·#trips 주소, CSS/DOM 식별자와 브라우저 저장 키는 유지합니다.
- 메뉴/상단 버튼/화면 제목/접근성 라벨/규정 안내/검색/앱 설치 바로가기/PawLog 헤더와 진료용 미리보기·PNG·공유·인쇄의 브랜드 문구를 My Dog로 통일. 진료용 카드 등 실제 기능 명칭은 유지. 설명은 ‘우리 강아지 정보와 여행 기록을 한곳에’, 4개 UI 언어 번역 포함.
- 원본 features.js·medical-card.js·mycard.js·site-language.js·search.js·manifest·페이지 생성기 수정, 공개 페이지/검색 색인/배포 묶음 갱신. features v16, medical-card v5, mycard v4, site-language v3, search v6, sw v38. Games의 기존 로컬 변경은 건드리지 않았습니다.
- 검증: Python 12개·공개 묶음 96개·4언어 UI/명시 카드 언어 유지·여행 기록 통합/기존 저장/결산·진료용 PNG 4언어/공유/인쇄/오프라인 회귀 통과. 대상 실행 코드에서 My Card 표기 잔존 없음, diff 통과.
- 상태: 로컬/배포 준비 완료, 이번 명칭 변경 커밋·푸시·운영 배포 미실행. 앱 이름으로 My Dog를 확정한 것은 아닙니다.

## 정보 메뉴 검은색으로 복원·이름 검토 — 2026-10-12 / Codex

- 사용자 후속 요청: 준비하기~귀국 검역은 검은색 계열로, PawLog는 현 상태 유지. base.css의 해당 링크·점·그룹 제목을 기존 본문 색 #222326으로 변경, PawLog의 Trip 색/서체/크기는 유지. base.css v15, 공개 묶음 갱신·검사·diff 통과. 작업 지침과 기존 메뉴 색 검사 기준 갱신.
- My Card를 대체할 card 없는 직관적인 이름은 검토 단계이며 사용자 선택 전까지 실제 명칭/주소는 유지합니다. 커밋·푸시·운영 배포 미실행.

## 여행 기록 My Card 통합·브랜드 메뉴 구분 — 2026-10-12 / Codex

- 사용자 요청: 여행 기록을 My Card 안에 넣고 ‘내 반려견’ 메뉴 카테고리 제거, PawLog는 더 큰 다른 서체·로고 Trip 색, 준비하기~귀국 검역 왼쪽 메뉴는 Paw 색 사용.
- 로고 SVG에서 색 확인: Paw #1E3A8A, Trip #FF6B5B. `nav.js`는 준비하기/규정 2그룹과 별도 PawLog 링크로 구성. `base.css`의 왼쪽 링크/점/그룹 제목은 Paw 색, PawLog는 별도 시스템 서체(Trebuchet MS 등)와 24px(모바일 21px) Trip 색. 외부 폰트 추가 없음.
- `features.js`: My Card에 여행 기록 details와 바로가기 추가, 기존 여행 렌더러를 해당 영역 안에서만 갱신하도록 DOM 쿼리와 재렌더링을 범위 제한. 기존 pt-trips·구간 추가/삭제·연도·결산 PNG·백업 유지. `mycard.js`는 #trips에서 펼침/스크롤, index.html의 /#trips는 /mycard/#trips로 이동.
- 캐시: base.css v14, nav.js v9, features.js v15, mycard.js v3, sw.js v37. 생성기·생성 페이지와 공개 묶음 갱신. 이전 영상 수정도 로컬 변경에 포함되어 있으므로 함께 검토 필요.
- 검증: 새 `tools/test_trip_mycard.cjs`에서 기존 기록 표시/주소 연결·추가/삭제·결산 이미지·새로고침·My Card 영역 보존·브랜드 색·PC/390·320px 메뉴 통과. 사이트 4언어·진료용 카드/오프라인 회귀 통과. Python 검사 중 버전 숫자에 고정된 기존 테스트를 스크립트 참조 검사로 수정 후 12개 통과. 공개 96개·diff 통과. PC/모바일 화면 직접 검수.
- 상태: 로컬/배포 준비 완료, 커밋·푸시·운영 배포 미실행. 사용자 실제 브라우저 저장소는 테스트하지 않았습니다.

## 공이 히어로 발도장 방향 수정 — 2026-10-12 / Codex

- 사용자 요청과 첨부 원본을 기준으로 기존 히어로 여권 발도장의 방향만 수정. AI 영상 생성/크레딧 사용 없이 로컬 픽셀 마스크 편집으로 잉크를 180도 회전, 발·얼굴에 가려지는 구간 유지. 히어로 레이아웃/캐릭터/나머지 모션 유지. 기존 Hero 시안 폐기 결정을 되돌린 작업이 아닙니다.
- `media/hero-loop.mp4`, `media/hero-loop.webm` 갱신. 원본 1440px/24fps/12.25초를 보정한 뒤 기존처럼 앞 0.5초를 제외해 960px/11.75초 무음 출력. `index.html` 영상 v2, `sw.js` v36. 원본/기존 루프 백업과 수정 고해상도 출력은 `C:\Dev\PetPassport\hero-stamp-review`에 보관. 이전 요약의 sw.js v35는 이 작업 직전 상태입니다.
- `tools/correct_hero_stamp.py`, `docs/HERO-STAMP-FIX.md`: 특정 원본의 잉크 영역 보정 도구와 재현·검수·백업 위치 기록. 웹 빌드에 보정 라이브러리 설치가 필요하지 않습니다.
- 검증: 수정 구간 프레임 시트 직접 검수, MP4/WebM 브라우저 디코딩/재생/해상도/길이 통과, 홈페이지 실제 재생 중 8.72초 도장 방향 확인, 공개 묶음 96개·diff 통과.
- 상태: 로컬과 배포 묶음 적용 완료. 이번 영상 수정 커밋·푸시·운영 배포 미실행. 아래 최신 상태 요약은 이 영상 수정 이전 운영 확인 기준입니다.

## 다음 담당자에게: 현재 상태 요약 — 2026-10-12 / Codex

이 요약을 먼저 읽고, 아래 작업별 기록은 당시의 변경·검증 이력으로 참고하세요. 아래의 ‘배포 전’·‘푸시 실패’는 각 작업 당시 상태이며 현재 상태를 의미하지 않습니다.

### 먼저 읽을 문서와 저장소

1. 공통 규칙: `C:\Dev\PetPassport\PetPassport\AGENTS.md`.
2. 현재 인수인계: 이 문서 `docs/HANDOFF.md`.
3. PawLog 작성·이전 기준: `docs/PAWLOG-WRITING-GUIDE.md` (후속 피드백 반영 완료).
4. 선택 도구인 로컬 관리자 사용법: `docs/PAWLOG.md`.
5. 게임 영역 게시 기준: `docs/GAMES-DEPLOYMENT.md` 및 `C:\Dev\Not the Vacuum\release\pawtrip-games-handoff.md`. 게임 방침 원본은 같은 release의 `privacy/index.html`.

홈페이지 저장소는 `C:\Dev\PetPassport\PetPassport`, 블로그 초안·사진은 `C:\Dev\PawTrip4u_Blog`입니다. 원본 블로그·게임 폴더를 임의 수정하지 않습니다.

### 오늘 확정된 결과와 사용자 선호

- **PawLog**: 정식 주소 `/pawlog/`, 설명 **공이와 함께, 여행도 일상도.**. 여행 외 일상도 포함합니다. `/blog/` 목록·글은 새 주소로 이동하는 정적 호환 페이지이며 query/hash를 보존합니다.
- 네이버 pawtrip 에피소드 3개 이전. 원본은 `blog-content/posts/*.json`, 사진은 `pawlog/media/`, 공개 HTML은 생성 결과입니다. 제목·본문·순서는 게시본 기준, 실제 소제목/스크린샷의 글·표는 로컬 초안과 대조합니다.
- 호텔 서류 글의 대표 사진은 수트케이스를 열고 당황한 장면, 7kg/9kg 글은 ‘이륙 후 다시 만난 공이는 바들바들 떨고 있었어요’ 장면. 첫 사진 자동 선택 금지. 대표 이미지·본문 크기·홍보 링크 등 구체적 기준은 작성 가이드에 있습니다.
- 작은 안내/표 스크린샷을 첫 글의 목록, 두 번째 글의 안내 상자 4개·실제 표로 대체. 강조된 긴 본문을 제목으로 잘못 분류한 부분 수정. 본문 17px, 실제 소제목만 h2/h3. 모바일 표는 내부 좌우 스크롤.
- PawLog 글의 ‘네이버 원문 보기’ 및 하단 PawTrip 홍보 링크/카드·My Card 홍보 버튼 제거. 일반 탐색·다른 이야기 읽기·공식 자료 링크는 유지합니다.
- **PawTrip 공식 로고를 홈페이지와 PawLog에 사용**, Games는 예외. 추천한 무료 폰트 시안은 사용자가 철회했고 파일을 삭제했으므로 다시 적용하지 않습니다.
- 사용자는 직접 관리 화면 편집보다 **네이버에 게시한 후 AI에게 PawLog 반영 요청**을 선호합니다. 자동 감시/동기화는 없습니다. `127.0.0.1:8767/admin/`은 이 PC의 선택 편집 도구이고 공개 관리자 페이지가 아닙니다. 도구 파일 `tools/blog_admin.py`, `tools/blog-admin.html`, 시작 파일 `Start-PawLog.cmd`. 초안/미게시 사진 `.blog-admin/`은 비공개·Git 제외입니다.
- **My Card**: 직접 카드 언어를 선택하지 않으면 현재 홈페이지 언어를 따르고, 명시 선택은 보존. 한국어 카드의 날짜는 한국어만 출력. 입력한 이름·메모와 기존 브라우저/사진 저장소 보존. 현재 features.js v14, medical-card.js v4, nav.js v8, sw.js v35.
- **Games**: 목록·소개·게임 방침·루트 app-ads.txt 독립 유지. Tori 표기·모바일 얼굴 잘림 수정. 방침은 20:45 수정본(광고 사전 로딩 설명 포함), #ko/#en과 양 언어·원문 보존, 분석/추적 스크립트 없음. 여행 메뉴에 Games 링크는 출시 후 추가하기로 확정.
- **Apple Wallet**: Developer 계정 승인 대기, 실제 인증서/서버/아이폰 검증 전에는 준비 중 유지. 비밀키·인증서를 공개 폴더나 Git에 넣지 않습니다.

### 현재 Git·운영 반영과 검증 범위

- 이 요약을 작성하기 직전 작업 폴더는 깨끗했고, main HEAD **7bf98d9**와 origin/main의 차이는 **0/0**이었습니다. 사용자의 커밋·푸시로 앞선 페이지 작업과 My Card 언어 수정이 GitHub에 반영된 상태입니다.
- 이번 읽기 전용 운영 확인: `https://pawtrip.us/pawlog/`, `/features.js`, `/medical-card.js`는 모두 HTTP 200이며 로컬 파일과 줄바꿈 정규화 후 동일합니다. 이 세 파일의 운영 반영을 확인했으며 모든 페이지/기기의 재검증으로 확대 해석하지 않습니다.
- 최근 검증: Python 12개, 공개 묶음 96개 검사, PawLog PC/모바일·이전 주소 이동·별도 임시 저장소 관리자 게시 흐름, 홈페이지 4언어·My Card PNG/공유/인쇄/오프라인 회귀 통과. 사용자 개인 저장소는 테스트하지 않았습니다.
- 이번 **최신 상태 요약 자체는 새 로컬 문서 변경**입니다. 이후 커밋·푸시 전에는 원격에서 이 추가 요약을 볼 수 없습니다. 같은 PC의 Claude는 이 로컬 파일을 바로 읽을 수 있습니다.

### 이어서 작업할 때

- 매번 git status·원격 차이를 확인하고 기존 로컬 변경을 보존합니다. 클로드의 작업 디렉터리를 홈페이지 저장소로 지정합니다.
- PawLog 반영 요청 시 작성 가이드를 먼저 읽고 글 원본 JSON을 수정한 뒤 `python tools/build_pages.py`, 변경에 맞는 테스트, `python tools/prepare_site.py`, `python tools/check_release.py`로 배포 묶음을 생성합니다. 생성 HTML만 고치지 않습니다.
- 실제 휴대폰의 PNG 저장·카카오톡 첨부·카드 언어는 사용자의 기기 확인이 필요합니다. 영문 카드 선호가 이미 저장된 기기는 카드 화면의 한국어 버튼으로 바꿀 수 있습니다.
- 현재 별도로 승인된 새 개발 작업은 없습니다. 자동 예약·새 AI 채팅·클로드 메시지를 임의로 만들거나 보내지 않았습니다.

## My Card 기본 언어·수정일 표시 수정 — 2026-10-12 / Codex

- 사용자 보고: 한국어 홈페이지에서 만든 카드가 영어로 출력. 첨부 PNG 본문은 한국어지만 수정일에는 영문/일문/한글이 혼합돼 있음. `features.js`의 pt-sos-lang 미선택 기본값 en과 `medical-card.js`의 고정 다국어 날짜 문구 확인.
- `features.js`: 카드 언어를 직접 선택한 기록이 있으면 유지하고, 없으면 현재 홈페이지 언어(PTLanguage/pt-ui-language)를 사용, 최종 기본값 ko. 기존 다국어 진료용 카드도 같은 기본값 사용. `medical-card.js`: 미리보기를 열 때 기본 언어를 다시 읽어 작성 중 홈페이지 언어 변경도 반영, 날짜 문구를 선택 언어로만 출력. My Card 서비스 명칭과 직접 작성한 이름·메모는 보존.
- 캐시 갱신: features.js v14, medical-card.js v4, sw.js v35. 페이지 생성·공개 묶음 갱신.
- `tools/test_site_language.cjs`: 명시 카드 언어 선택 전 4개 홈페이지 언어 추종·선택 기록 임의 생성 없음 추가. `tools/test_medical_card.cjs`: 한국어 기본 카드/수정일 확인 추가.
- 검증: 사이트 4언어·독립 카드 언어 유지·입력 보존·PNG 4언어·공유/인쇄·모바일·기존 SOS·오프라인 회귀 통과. Python 12개·공개 묶음 96개·diff 통과. 테스트는 격리 브라우저에서 수행해 사용자 카드 저장소 변경 없음.
- 상태: 로컬/배포 준비 묶음 완료, 이번 수정 커밋·푸시·운영 배포 미실행. 기존에 영어 카드를 직접 선택한 기기에서는 카드 화면의 한국어 버튼으로 변경할 수 있습니다.

## PawLog 주소·설명 변경 — 2026-10-12 / Codex

- 사용자 선택: 설명 ‘공이와 함께, 여행도 일상도.’, 정식 주소 `/blog/` 대신 `/pawlog/`로 변경.
- 공개 폴더를 `pawlog/`로 이동, 목록·3개 글·사진·CSS·메뉴·canonical/og:image·검색·사이트맵과 관리자 업로드/게시/미리보기 경로 변경. 글 slug는 유지. 글 원본 JSON·manifest와 저장된 초안 경로도 변경 대상에 포함했습니다. 내부 도구 이름과 비공개 `blog-content/` 폴더는 그대로 유지.
- `tools/blog_core.py`: `/blog/` 목록·기존 3개 글에 정식 canonical/noindex·자동 이동·수동 링크를 갖춘 호환 페이지 생성. 자동 이동은 query/hash 유지. GitHub Pages 정적 HTML 방식이며 HTTP 301 응답은 아닙니다. 관리자 서버에서는 기존 페이지 경로 302 이동 지원.
- `tools/prepare_site.py`는 새 PawLog와 기존 호환 페이지를 모두 포함. `nav.js` v8 참조, `sw.js` v34는 기존/신규 경로를 네트워크로 처리. `AGENTS.md`·작성 가이드·사용 문서에 새 주소와 설명 반영.
- 검증: Python 12개·공개 묶음 96개·PC/모바일 1440·390·320px 글/그림/문구/메뉴 확인. 임시 저장소에서 관리자 업로드→초안→복원→미리보기→게시·수정 통과. 기존 4개 주소의 query/hash 유지 이동·canonical과 실제 관리자 API 확인, diff 통과. 테스트 글은 실제 저장소에 게시하지 않음.
- 상태: 로컬/배포 준비 묶음 완료, 8767 관리자 새 경로 기준으로 재시작. 이번 변경 커밋·푸시·운영 배포 미실행.

## PawLog 작성 가이드·업데이트 방식 정리 — 2026-10-12 / Codex

- 사용자 요청: 로컬 관리 화면 위치 설명, 직접 편집 대신 네이버 작성 후 AI에게 PawLog 업데이트 요청, 오늘 피드백을 작성 가이드로 정리.
- `docs/PAWLOG-WRITING-GUIDE.md`: 이름/설명, 게시본·초안 우선순위, 소제목과 본문 강조, 스크린샷의 텍스트/표 대체, 네이버 대표 이미지·확정 장면, 공식 로고/Games 예외, 원문/홍보 링크 제외, 모바일 검수, 배포 단계, 다음 요청 문구 기록.
- `AGENTS.md`: PawLog 작업 전 가이드 필수 확인. `docs/PAWLOG.md`: AI 요청 방식이 기본이며 로컬 관리자 사용은 선택 도구임을 설명. 자동 감시/자동 동기화는 설정하지 않았습니다. 관리 프로그램은 삭제하지 않음.
- 상태: 문서만 로컬 저장, diff 검사 통과. 기존 페이지·사용자 초안·배포 파일에 변경 없음. 커밋·푸시·운영 배포 미실행.

## PawLog 소제목·본문 강조 크기 수정 — 2026-10-12 / Codex

- 사용자 보고: 실제 소제목보다 강조된 본문 문장이 크게 표시. 네이버에서 가져올 때 글자 크기/굵기로 제목을 추정한 분류 오류를 원본 초안의 h2/h3 구조와 대조해 수정했습니다.
- 세 글 원본 JSON의 문단 태그만 정리: 첫 글 6곳, 두 번째 글 21곳. 실제 제목은 첫 글 h2 4개·두 번째 h2 7개·세 번째 h2 8개/h3 10개. 세 번째 글은 이미 초안과 일치해 본문 태그 변경 없음. ‘그 순간 머릿속에 떠오른 장면 하나…’ 등 본문은 p로 복원해 17px, 강조 b는 유지. 글의 문장·강조·이미지·대표 사진은 보존.
- 검증: 수정 전후 모든 글의 본문 텍스트 동일, 초안 소제목 일치. 공개 묶음 92개·PC 1440px/모바일 390·320px 제목 개수·제목이 본문보다 큼·보고한 문장의 본문 크기/굵기·가로 넘침 없음 확인. diff 통과.
- 상태: 로컬/배포 준비 묶음 갱신. 커밋·푸시·운영 배포 미실행.

## 미국 여행 준비 글 스크린샷·글 하단 홍보 링크 정리 — 2026-10-12 / Codex

- 사용자 보고: 두 번째 글의 스크린샷도 작게 표시. 원본 `PawTrip_두번째글.html`의 안내 상자 4개와 서류 체크리스트 표를 그대로 옮겨 다섯 스크린샷(사진 번호 2·3·5·6·8)을 대체했습니다. 본문 여행 삽화 3개는 유지, 미사용 PNG 삭제, manifest에 대체 내역 기록. 원본 폴더 수정 없음.
- `tools/blog_core.py`, `blog/blog.css`: note-box/table-wrap 클래스만 허용해 편집·재게시에서도 안내/표 스타일 유지. CSS v3. 모바일 표는 내부 가로 스크롤과 안내 문구로 4개 열을 읽을 수 있게 구성했습니다. 문장·규정은 초안에서 그대로 복사했고 새 규정 검증으로 간주하지 않습니다.
- 사용자 후속 요청: PawLog 글 하단의 PawTrip 홍보 링크 불필요. 3개 글 본문의 홈 링크 카드/빈 링크와 공통 하단 My Card 홍보 버튼 제거. 다른 글 읽기와 일반 사이트 탐색 메뉴는 유지합니다.
- 검증: Python 12개·공개 묶음 92개·PC 1440px/모바일 390·320px 안내 상자 4개·서류 표 6행·삽화 3개·페이지 가로 넘침 없음 확인. 세 글의 하단 홍보 링크 제거 확인. 모바일 표 스크린샷 검수, diff 통과.
- 상태: 로컬/배포 준비 묶음 갱신 완료. 커밋·푸시·운영 배포 미실행.

## PawLog 대표 이미지 지정 — 2026-10-12 / Codex

- 사용자 요청대로 호텔 서류 에피소드의 대표 사진은 수트케이스를 열고 당황한 장면(`gong-us-hotel-documents-3.jpg`), 7kg/9kg 에피소드는 ‘이륙 후 다시 만난 공이는 바들바들 떨고 있었어요’ 장면(`gong-cabin-airline-experience-4.png`)으로 지정했습니다. 기존 사진을 직접 확인 후 글 원본 JSON의 cover만 변경했습니다.
- 공개 목록과 두 글의 공유 미리보기(og:image)·배포 묶음 재생성. 본문 사진 순서 유지. PC/모바일에서 대표 이미지 경로·로드·가로 넘침 확인, 공개 파일 검사 통과.
- 상태: 로컬 반영 완료. 커밋·푸시·운영 배포 미실행.

## PawLog 로고·작은 스크린샷·원문 링크 수정 — 2026-10-12 / Codex

- 사용자 지시: Games를 제외한 PawTrip 홈페이지에서 항상 기존 PawTrip 로고 사용. `AGENTS.md`에 규칙 기록. PawLog 목록·3개 글·관리 화면에 밝은 배경용 `media/logo-light.svg` 적용, CSS v2. 기존 여행 페이지는 이미 로고를 사용하며 Games는 유지. 로컬 관리 서버에서도 지정된 로고 파일을 제공하도록 수정.
- 첫 에피소드의 ‘그날 배운 것’ 아래 작은 스크린샷을 원본 초안의 제목과 세 항목 목록으로 대체. 문장은 초안 그대로 사용. 사용하지 않는 `gong-us-hotel-documents-5.png` 삭제, 이전 manifest에 텍스트 대체 내역 기록.
- 사용자 후속 요청에 따라 모든 PawLog 글의 ‘네이버 원문 보기 ↗’ 표시 제거. 원문 주소는 글 원본과 이전 기록에만 보존합니다.
- 검증: Python 12개·공개 묶음 97개·320/390/1440px 모든 PawLog 페이지 가로 넘침 없음, 공식 로고 로드, 관리자 로고 로드, 목록 3항목·스크린샷/원문 링크 제거 확인. diff 통과. Games 파일 수정 없음.
- 상태: 로컬/배포 준비 묶음 갱신. 커밋·푸시·운영 배포 미실행.

## PawLog 글 이전·로컬 관리 화면 — 2026-10-12 / Codex

- 사용자 요청: 네이버 pawtrip의 기존 에피소드 3개 이전과 사진 업로드→작성→미리보기→게시 관리 화면. 사용자 선택: 이 PC에서 관리하고 GitHub Desktop으로 커밋·Push origin. 메뉴 이름 PawLog, 설명은 후속 요청대로 **공이와 함께 한 시간들**. 여행 외 일상도 작성 가능.
- 네이버 RSS와 각 공개 PostView의 게시본 기준으로 제목·날짜·본문·강조·표·사진 순서 이전. 로컬 `C:\Dev\PawTrip4u_Blog`의 AGENTS 확인, 원본 초안·이미지는 수정하지 않음. 19개 사진 중 파일명이 일치하는 것은 로컬 복사, 네이버 추가 이미지(표·링크 카드 이미지 등)는 게시본에서 복사. 원문 링크·사진 출처는 `blog-content/import-manifest.json` 기록. 링크 카드 디자인은 일반 링크로 정리.
- `blog-content/posts/*.json`, `blog/media/`, `blog/`: 3개 글 원본·사진·PawLog 목록과 개별 페이지. 게시본의 비어 있지 않은 본문/표/사진 설명 문단 160개가 이전 본문에 모두 포함되는지 대조 완료. 그림 자르지 않고 전체 표시. 원문과 이후 자동 동기화는 하지 않음.
- `tools/blog_core.py`, `tools/build_pages.py`: 공개 페이지 생성과 검색/사이트맵 연동. `nav.js`: 내 반려견 메뉴에 PawLog 추가, 관련 HTML의 nav.js v7. `sw.js` v33: 블로그는 네트워크 사용. `tools/prepare_site.py`, `tools/check_release.py`: 공개 blog 포함, 관리 도구·초안·글 원본 JSON 제외.
- `tools/blog_admin.py`, `tools/blog-admin.html`, `Start-PawLog.cmd`: 127.0.0.1:8767의 로컬 관리자. 기존 글 수정, 사진 업로드/대표 사진/순서/설명/삭제, 기본 서식, 초안 저장·복원, iframe 미리보기, 공개 파일 게시·검색/사이트맵 갱신. 게시 이후 GitHub Desktop 커밋→Push origin을 안내하며 즉시 운영 게시로 표시하지 않음. 글 주소 충돌·동시 수정 방지, CSRF·Host/Origin 검증, HTML 허용 목록, 경로/업로드 제한. `.blog-admin/` 미게시 초안·사진은 Git·공개 묶음 제외. 공개 홈페이지에는 관리자 링크를 넣지 않음.
- `docs/PAWLOG.md`: 실행·작성·게시·백업 절차. 관리 서버 실행 창을 닫으면 종료. 인터넷 관리자 로그인/휴대폰 게시 서버는 이번 범위 아님(사용자가 PC 방식 선택).
- 검증: Python 12개, 공개 묶음 98개, PawLog 1440/390/320px 3개 글/전체 사진 로드·가로 넘침 없음·My Card 메뉴 링크, 별도 임시 저장소에서 업로드→초안 저장→새로고침 복원→미리보기→게시→기존 글 수정, 사진 설명/위치 변경, 동시 수정/CSRF/경로 보호 검사 통과. 게임 방침 #ko/#en 회귀·diff 검사 통과. 모바일 목록·글·관리 화면 스크린샷 검수.
- 상태: 로컬 개발·배포 준비 묶음 완료, 현재 8767 관리자 실행 중. 이번 PawLog 변경 커밋·푸시·운영 배포 미실행. 이전 방침 수정 커밋은 현재 origin과 일치함(fetch 확인). 관리 기능 테스트용 글은 별도 임시 저장소에서만 작성해 실제 글 목록에 없음.

## 게임 개인정보처리방침 20:45 수정본 재게시 — 2026-10-12 / Codex

- 사용자 요청: 제공한 방침 수정본으로 교체·재게시, #ko/#en 유지, Tory→Tori 함께 확인. 지시서 4-1절의 20:45 개정 내용 확인.
- games/not-the-vacuum/privacy/index.html: 제공된 최종 HTML을 바이트 단위 그대로 복사. 광고 사전 로딩과 미시청 시 Google 정보 처리, 광고 동의 설정, 국외 이전 시기·목적의 수정 문구 반영. 날짜·양 언어·앵커 유지, 스크립트 없음.
- tools/test_games.py: 승인된 수정본의 LF 정규화 SHA-256을 080d7671e73da38d5813c6b1e20c1c782a99556e5d39aec88e369fe33b327d5c로 갱신. 목록·소개 alt와 소개 이름 줄의 Tori 표기는 기존 HEAD에서 이미 맞게 적용되어 추가 변경 불필요.
- 검증: Python 9개·공개 묶음 74개·브라우저 PC/모바일 #ko/#en 및 SW/격리 컨텍스트 검사 통과. 제공 원본과 바이트 일치. 철회한 폰트는 포함하지 않음.
- 배포: main에 수정 커밋 완료. git push는 Git Credential Manager 인증 대기 후 중단했고, 저장된 인증을 이용한 재시도도 사용자 이름 인증 부재로 실패했습니다. 원격 main은 3064fb2 그대로이며 운영 재게시는 아직 미완료. GitHub Desktop에서 Push origin 또는 GitHub 인증 완료 후 푸시 필요. 게시 후 #ko/#en·원문 일치 확인 필요.


## 게임 폰트 시안 철회·정리 — 2026-10-12 / Codex

- 사용자 요청에 따라 게임 목록·소개 CSS와 HTML, 폰트용 검사 변경을 적용 전 상태로 복원했습니다. 기존 모바일 그림 잘림 수정과 Tori 표기는 유지합니다.
- 사용하지 않는 games/fonts/의 폰트·라이선스·README를 삭제하고 공개 배포 묶음도 원래 폰트로 다시 생성했습니다.
- 검증: 공개 파일 검사·게임 브라우저 검사·diff 검사 통과. 게임 파일은 폰트 적용 전 HEAD와 동일합니다.
- 상태: 폰트 시안은 배포하지 않음. 이번 정리는 로컬 반영이며 커밋·푸시·운영 배포 미실행.

## 게임 모바일 그림 잘림·Tori 표기 수정 — 2026-10-12 / Codex

- 사용자 보고: 모바일 게임 목록에서 오른쪽 구름 얼굴과 로고가 잘림. 후속 요청: 소개의 `토리 · Tory`와 목록/소개 이미지 alt의 `토리 / Tory`를 Tori로 변경.
- `games/games.css`: Grid의 자동 최소 폭으로 큰 PNG가 카드 내부를 넓히는 문제 수정. minmax(0,1fr) 트랙·자식 min-width:0·로고 width:100%·세 강아지 균등 Grid로 카드 내부에 전체 그림이 들어오도록 구성. 이미지 자체/원본은 수정하지 않았습니다.
- `games/index.html`, `games/not-the-vacuum/index.html`: CSS v2 캐시 갱신, 요청한 이름과 alt를 Tori로 수정. 자산 파일명 tory.png는 기존 파일 경로 그대로 유지.
- `tools/test_games_browser.cjs`: 게임 화면은 320·390·430·1440px에서 확인하고, 전체 페이지 가로 넘침 외에 각 그림 경계가 카드 안에 모두 들어오는지 검사 추가. 승인된 정책 원본은 변경하지 않았으며 해당 정책의 가로 폭 검사는 기존 390px 이상 범위를 유지합니다.
- 검증: 게임 브라우저·Python 9개·공개 묶음 74개 검사·diff 통과. 390px 게임 목록 스크린샷에서 세 얼굴과 로고 전체 표시 직접 확인. 로컬/배포 준비 파일 갱신 완료, 이번 수정 커밋·푸시·운영 배포 미실행.

## 게임 영역 작업 — 2026-10-12 / Codex

- 사용자 요청: 지시서 `C:\Dev\Not the Vacuum\release\pawtrip-games-handoff.md` 20:05 개정본과 `privacy/index.html` 최종본을 확인한 뒤 네 독립 URL 제작. 게임 메뉴 링크는 출시 후 추가하도록 사용자 답변 받았습니다. 원본 게임 폴더는 읽기와 그림 복사만 수행했습니다.
- `games/index.html`, `games/not-the-vacuum/index.html`, `games/games.css`, `games/assets/`: 독립 게임 목록과 한국어·영어 소개·지원. 승인된 소개 문장 그대로 사용, 다른 게임 언급/광고 없는 약속/어린이용 표현 없음. 실제 제공된 앱 아이콘·타이틀 로고와 보리/토리/구름 calm PNG 복사, 스토어는 곧 출시 표시이며 깨진 다운로드 링크 없음. 연락처 help@pawtrip.us.
- `games/not-the-vacuum/privacy/index.html`: 제공된 최종 HTML 그대로 복사. 정규화 SHA-256 `c1f3b07d4b91df5cb41773b33078bafa9f878fb4fd08e64aece1d5a1b3f40764`, 원본 일치. `id="ko"`·`id="en"`, 두 언어·날짜·본문 유지, 어떤 스크립트도 추가하지 않음. 여행 방침 privacy.html 유지.
- `app-ads.txt`: 루트에 지정된 한 줄, ASCII 호환 UTF-8/BOM 없음. 사용자가 지시서에 확정한 AdMob pub ID 사용, AdMob 콘솔의 해당 줄을 직접 확인한 것은 아님.
- `tools/prepare_site.py`, `tools/check_release.py`: games 전체와 app-ads를 공개 묶음에 포함하고 필수 파일·광고 텍스트·앵커/스크립트 제외를 검증. `tools/build_pages.py`, `sitemap.xml`: 게임 URL 3개 추가, 기존 검색 색인과 여행 페이지 생성 유지. `sw.js` v32: games와 app-ads를 처리하지 않도록 제외. 여행 메뉴 nav.js와 홈페이지는 변경하지 않음.
- 검증: Python 9개·공개 파일 검사·게임 브라우저 검증 통과. 로컬 네 URL HTTP 200/무리디렉션, app-ads text/plain/한 줄 정확성, PC 1440px·모바일 390px의 정책 #ko/#en 진입과 두 번 새로고침, 기존 SW 제어 브라우저와 새 격리 컨텍스트, 양 언어 표시/정책 스크립트 없음, 게임 그림 로드·가로 넘침 없음, 게임 파일 SW 캐시 없음 확인. 게임 소개 PC/모바일 스크린샷 직접 검수. 여행 방침·메뉴·규정·홈페이지는 HEAD와 동일.
- 상태: 로컬 페이지와 공개 배포 묶음 준비 완료. Git 커밋·푸시·운영 배포 미실행. 실제 휴대폰과 운영 URL 200/앵커/MIME·AdMob 콘솔 검증은 배포 후 확인해야 합니다. 운영 주소 4개 및 절차는 `docs/GAMES-DEPLOYMENT.md`. 배포 커밋 ID는 아직 없습니다.

## 운영 배포 확인 — 2026-10-12 / Codex

- 사용자가 홈페이지 배포 완료를 알렸습니다. 로컬 작업 폴더는 깨끗한 상태였습니다.
- 운영 `https://pawtrip.us/mycard/`와 features.js/css, medical-card.js, trip-plan.js, site-language.js, wallet-config.js, sw.js의 GET 응답 8개가 모두 HTTP 200이며 로컬 최신 파일과 줄바꿈 정규화 후 일치했습니다. 카드·견종/중성화·상단 언어·일정 연동·개인정보 안내의 최신 코드가 운영에 반영됐습니다.
- Wallet endpoint는 현재 빈 값으로 준비 중 유지. 이번 확인에서는 운영 사용자 입력이나 공유/분석 이벤트를 발생시키지 않았습니다. 실제 휴대폰 저장·공유와 운영 GA 이벤트 수신은 별도 확인 항목입니다.
- 상태: 사용자가 운영 배포 완료, Codex는 공개 파일 반영을 읽기 전용으로 확인. 이 인수인계 기록 추가는 새 로컬 변경이며 아직 커밋·푸시하지 않았습니다. 아래 과거 기록의 배포 전 상태는 각 작업 당시 기준입니다.

## 일정 계산기와 My Card 연결 — 2026-10-12 / Codex

- 사용자가 같은 채팅에서 이어서 진행을 허용해 기존 일정 계산기를 My Card에 연결했습니다. 새 채팅은 만들지 않았습니다.
- `trip-plan.js`: 기존 일정 계산기의 earliest 계산을 공통 함수로 추출. 국가별 기존 대기기간·leadDays·날짜 계산 그대로 재사용하며 My Card가 별도 규정 계산을 만들지 않게 했습니다. 달력 날짜 검증·날짜 차이는 DST에 영향받지 않는 달력일 기준. 기존 규정 데이터는 변경하지 않았습니다.
- `features.js`: 기존 준비 현황에 목적지·희망 출국일, D-day, 체크 진행률, 첫 미완료 요건, 가장 가까운 기존 timeline 일정, 전체 일정 보기·수정 링크 추가. 목적지/날짜는 기존 `pp3`에 저장하며 계산기와 양방향 공유합니다. 다른 필드는 merge하여 보존, 국가별 체크는 기존 `pp3c-*` 유지. 다른 탭의 `pp3` 변경도 다시 읽습니다.
- 체크 완료가 날짜 요건 충족/입국 허가를 의미하지 않음을 표시합니다. 희망 출국일까지 기존 계산기 추정 준비기간이 부족하면 경고와 추정 가장 빠른 날을 표시합니다. 가까운 일정은 미완료 체크와 자동 연결된 마감이 아니라 기존 timeline 권장 시점이며 이를 구분해 안내합니다. 날짜 미입력/과거 출국일/전체 체크 완료도 처리합니다.
- `index.html`, 생성 My Card 스크립트·공개 묶음·서비스 워커: 공통 날짜 스크립트 포함. features v13·CSS v9·site-language v2·trip-plan v1, 캐시 v31. 새 요약 제목과 주요 안내의 4개 UI 언어 번역 추가.
- 검증: Python 6개, 새 일정/브라우저 검증(달력 경계·입력/삭제·D-day·진행률·양방향 계산기 연동·국가별 기록 보존·준비 기간 부족·전체 체크 완료·모바일), 기존 카드·언어·Wallet 브라우저 통과. 모바일 요약 화면 직접 검수. 공개 파일 검사 64개·diff 확인 통과.
- 상태: 로컬 개발 완료, 운영 배포 없음. 배포 준비를 최신 요약까지 갱신한 ZIP은 `C:\Dev\PetPassport\releases\pawtrip-mycard-2026-10-12-4.zip`입니다. 기존 ZIP은 이 일정 연동 기능 추가 전입니다.

## 홈페이지 상단 언어 선택 — 2026-10-12 / Codex

- 사용자 요청과 답변: 상단 언어 선택 추가, 한국어·영어·일본어·중국어, 메뉴·My Card·주요 안내부터 적용.
- `site-language.js`: 로컬 번역 문구로 공통 메뉴·Hero 주요 안내·My Card 작성/저장/개인정보 안내를 전환. `pt-ui-language`로 선택을 보존하며 화면 이동·새로고침·동적 양식에서도 유지. 브라우저의 표시 텍스트와 안내 속성만 변경하고 입력값/선택값/저장 데이터는 변경하지 않습니다. implicit option value도 원문으로 고정합니다. 이름·의료 카드·기존 SOS·문서 이름·직접 입력 내용은 번역 대상에서 제외합니다. 진료용 카드 출력 언어는 별도로 유지합니다. 외부 자동 번역 요청 없음.
- 범위: 국가·항공사 규정과 다른 안내 글 본문은 한국어 원문 유지, 비한국어 선택 시 상단에 이를 안내합니다. 본문 전체 번역으로 표시하지 않습니다.
- `features.css`: 모바일 상단 언어 드롭다운, PC 상단 바 표시 및 메뉴 기존 배치 유지. `features.js`: 기존 선택형 의료 항목 번역 사전 재사용. `index.html`, `tools/build_pages.py`, `privacy.html`: 공통 스크립트 연결. CSS v8·features v12·site-language v1, 서비스 워커 v30·공개 파일 준비에 포함.
- 검증: 기존 Python 6개·카드/Wallet 브라우저 회귀 통과. `tools/test_site_language.cjs`에서 네 언어·새로고침·페이지 이동·입력 중 값 보존·canonical option value·독립 카드 언어·한국어 복원·개인정보가 외부 번역으로 전송되지 않음·PC 상단 표시·390px 모바일 넘침 없음 확인. 모바일·PC 화면을 캡처하고 모바일 화면 직접 검수. 공개 묶음 검사 63개 파일 통과.
- 배포 준비: 최신 언어 기능을 포함한 ZIP은 `C:\Dev\PetPassport\releases\pawtrip-mycard-2026-10-12-3.zip`. 기존 ZIP은 언어 메뉴 추가 전 버전입니다. 로컬 저장 완료, 커밋·푸시·운영 배포 없음.

## 견종 선택·성별·중성화 — 2026-10-12 / Codex

- 사용자 요청: 견종 드롭다운, 간단 작성의 중성화 입력, 영어 암컷/수컷 중성화 용어 구분.
- `features.js`, `medical-card.js`: 간단·상세 양식 모두 29개 견종 드롭다운과 기타 직접 입력 제공. 기존 목록 밖 견종을 직접 입력값으로 보존하며 알려진 견종은 외국어 카드에 영문명/한국어명 병기. 성별과 중성화 완료/안 함/미입력 선택 추가. 기존 `neut:true`는 완료로 읽고 기존 false 또는 누락은 안 함으로 단정하지 않고 미입력으로 읽습니다. `neutStatus`와 기존 호환 boolean `neut`를 함께 저장합니다.
- 출력: 미리보기·PNG·인쇄·기존 SOS·Wallet 상세 데이터에 성별/중성화 반영. 영어 Female · Spayed, Male · Neutered, 중성화 안 함은 Intact, 미입력은 not provided. 일본어 완료 표현도 성별에 맞게 避妊済み/去勢済み 사용. 직접 입력한 미등록 견종은 원문 유지.
- `wallet-service/pass.js`: 상세 필드에 성별/중성화 추가. 공개 스크립트 features v11·medical-card v3 연결과 페이지 재생성. 기존 개인정보 전송 동의 범위를 넘는 정보는 추가하지 않았습니다.
- 검증: Python 6개·카드 및 Wallet 브라우저·서버 3개·공개 파일 검사·diff 통과. 브라우저 검증에 직접 견종 보존, legacy 미입력, 암컷 Spayed, 상세 편집 후 수컷 Neutered, Intact 표시를 추가 확인. PNG 직접 시각 검수.
- 배포 준비 갱신: 최신 공개 ZIP `C:\Dev\PetPassport\releases\pawtrip-mycard-2026-10-12-2.zip`와 manifest 생성. 이전 접미사 없는 ZIP은 이번 견종/중성화 수정 전 버전입니다. 로컬 저장 완료, 커밋·푸시·운영 배포 없음.

## 외부 배포 준비 — 2026-10-12 / Codex

- 사용자 요청: 외부 배포 준비. 기존 로컬 변경을 유지하고 `git fetch origin` 후 HEAD와 origin/main의 차이 0/0을 확인했습니다. 실제 푸시·배포는 요청 범위에 포함하지 않고 준비 상태로 남겼습니다.
- `tools/check_release.py`, `.github/workflows/pages.yml`: Pages 업로드 전 공개 파일·HTML 내부 참조·필수 스크립트·CNAME·규정 일치 검증. Wallet 서버·도구·문서·비밀 파일이 공개 묶음에 들어가지 않도록 확인합니다. 이번 릴리스는 wallet-config endpoint가 빈 값인지도 검사합니다. 향후 Wallet 활성화 시 이 준비 중 검사를 해당 릴리스 조건에 맞춰 변경해야 합니다.
- `docs/DEPLOYMENT.md`: 이번 배포 내용·GitHub Desktop Commit/Push 절차·Actions/브랜치 배포 구분·배포 후 확인·되돌리기 안내. 현재 GitHub Pages Source 설정은 조회·변경하지 않았습니다.
- 검증: Python 6개, Wallet 서버 Node 3개, 카드와 Wallet 브라우저 검증 통과. `_site`를 별도 로컬 서버로 열어 같은 브라우저 검증을 추가 실행했습니다. 공개 파일 62개·생성 페이지 27개·검색 항목 169개. 카드 기록 보존·네 언어 PNG·모바일·오프라인과 Wallet 준비 중 상태 확인, diff 검사 성공. data.json·Hero 미디어는 HEAD와 동일합니다.
- 결과물: `_site/` 공개 배포 묶음과 저장소 밖 `C:\Dev\PetPassport\releases\pawtrip-mycard-2026-10-12.zip`, 해당 `.manifest.json`. ZIP의 CRC 및 파일별 SHA-256을 공개 묶음과 비교해 일치 확인했습니다. ZIP에는 서버 코드·개인 기록·인증서를 포함하지 않습니다.
- 상태: 로컬 파일·공개 묶음·ZIP 준비 완료. Git 커밋·원격 푸시·운영 배포는 수행하지 않았습니다. 실제 아이폰/안드로이드의 공유·사진첩·PDF 저장 최종 확인과 Apple Wallet의 실제 인증서/서버/아이폰 설치는 기존 미검증 항목입니다.

## My Card 상단 개인정보 안내 — 2026-10-12 / Codex

- 사용자 요청: My Card 진입 시 기기 보관 안내를 친절하고 눈에 띄는 위치에 표시.
- `features.js`, `features.css`: 페이지 제목 바로 아래에 방패 아이콘·연한 초록 안내 박스 추가. “입력한 정보는 이 기기에 보관돼요”, 반려견 정보·사진·서류의 브라우저 저장과 기본 작성 시 서버 전송/다른 사용자 공개 없음 안내. 직접 공유·Wallet 동의 발급 시 외부 전달 예외와 개인정보 상세 링크도 표시. 관리 화면과 상세 편집 화면에 공통 적용. 하단은 백업·기기 변경 안내로 정리.
- `tools/rule_pages.py`: JavaScript 실행 전 정적 My Card에도 같은 안내 제공. 생성기·홈페이지에서 features JS v10·CSS v7로 갱신. 페이지 재생성·검색 색인 169개·공개 파일 준비 완료.
- 검증: 기존 Python 6개·JS 구문·diff 검사 통과. 별도 브라우저에서 모바일 390px의 관리·편집 화면 모두 첫 화면 내 안내 노출과 가로 넘침 없음 확인, 화면 직접 검수. 기존 카드·Wallet 로직 변경 없음.
- 상태: 로컬 저장 완료, 커밋·푸시·운영 배포 없음.

## Apple Wallet 개발 — 2026-10-12 / Codex

- 사용자 요청: Wallet 지원을 지금 개발. 사용자 Apple Developer Program 가입은 승인 대기 중입니다. 코드와 연결 절차를 준비하되 실제 Apple 인증서·서버 배포·아이폰 설치 검증은 아직 수행할 수 없습니다.
- `wallet-service/`: 독립 Node 발급 서버와 선택적 Node serverless adapter. `passkit-generator` 3.6.1·`pngjs` 7.0.0 고정 의존성과 pnpm lockfile. 기존 PawTrip 아이콘을 재사용했습니다. 환경변수 인증서 로드, UID·Team ID·기간·발급자 서명·비밀키 일치 확인, 입력·사진 크기 검증, origin 제한, 요청 제한, `no-store` 응답, 로그/DB/파일에 개인 정보를 저장하지 않는 메모리 내 발급.
- 패스: generic 카드, 앞면 이름·체중·전화·지병·알레르기, 상세 정보·약·생성일·원문 안내, 사진 thumbnail. 서류 원본과 규정 데이터를 전송하지 않습니다. 자동 갱신·공개 QR·서버 프로필 저장은 없습니다. 무작위 새 serialNumber로 발급하므로 재발급은 새 카드이며 이전 카드는 이용자가 정리합니다.
- `wallet-config.js`, `medical-card.js`, `features.js`: 현재 endpoint는 빈 값이며 Wallet 버튼은 준비 중입니다. 연결 후 버튼 → 정보 전송 동의 → POST 발급 → `.pkpass` 파일 열기. 전송 정보는 미리보기에 표시할 항목과 180px PNG 사진뿐입니다. 실패 시 PNG 저장 대체 경로 유지, GA에는 언어·행동만 기록.
- `privacy.html`: Wallet 선택·동의 시 일시 서버 처리를 명시. 실제 배포 업체·처리 위치는 호스팅 결정 후 확인하고 운영 설정과 안내에 반영해야 합니다.
- `index.html`, `tools/rule_pages.py`, 생성 My Card HTML: wallet-config와 새 스크립트 버전 연결. `tools/prepare_site.py`, `sw.js`: 공개 설정만 포함, 서버 디렉터리는 공개 `_site`에 포함하지 않음. 캐시 v29, features JS v9, medical-card v2. `.gitignore`는 비밀 환경파일·certificates·node_modules·PKPass 결과를 제외합니다.
- 검증: 서버 Node 테스트 3개(시험용 인증서로 네 언어 패스·사진·manifest hash·CMS 서명 실제 암호 검증·인증서 불일치·필수값·origin·no-store·요청 크기·요청 제한), Wallet 브라우저 테스트(응답 모의)와 기존 카드 브라우저 테스트, Python 6개·페이지 생성·공개 묶음 준비·diff 검사 통과. 합성 인증서는 메모리에서만 생성하며 Apple가 발급한 인증서가 아니어서 실제 Wallet에는 사용할 수 없습니다.
- 상태: 로컬 개발 완료, Git 커밋·푸시·운영 배포 없음. Apple 인증서 미연결, 서버 미배포, 아이폰 Safari 실제 설치 미검증. 현재 사이트에 활성화된 Wallet 기능으로 안내하지 않습니다.
- 승인 후 절차: `wallet-service/README.md`와 `.env.example`에 기재. Apple Pass Type ID·인증서·비밀키·WWDR·Team ID 연결 → HTTPS 서버 배포와 origin/로그/edge 요청 제한 설정 → wallet-config endpoint 지정 → 실제 아이폰 파일 열기·Wallet 추가 검증 → 홈페이지 배포. 인증서·비밀키는 채팅에 보내지 않습니다.

## 공유 안내 수정 — 2026-10-12 / Codex

- 사용자가 Windows 공유 메뉴에서 카카오톡을 선택했으나 파일이 채팅에 붙지 않는다고 보고했습니다. 현재 공유는 URL이 아닌 PNG File 전달 방식이므로 외부 배포 전이라는 이유로 단정할 수 없습니다. 실제 카카오톡 연결 실패 원인은 미확인입니다.
- medical-card.js: 공유 완료를 단정하는 문구를 공유 메뉴 열림·앱 첨부 확인 안내로 변경하고, PC 카카오톡에는 PNG 다운로드 후 직접 파일 첨부 대체 경로를 안내합니다. Windows의 navigator.share 완료는 공유 팝업 실행 시점일 수 있어 앱 전송 성공으로 해석하지 않습니다.
- 검증: JS 구문·기존 브라우저 회귀 검증 통과. 카카오톡으로 실제 메시지를 보내는 테스트는 수행하지 않았습니다. 로컬 변경이며 운영 배포는 수행하지 않았습니다.

## 최신 작업: 진료용 카드 작성·휴대폰 저장 — 2026-10-12 / Codex

- 사용자 요청: 예시 → 간단 작성 → 언어별 미리보기 → 휴대폰 저장을 순차 개발. 현재 작업 범위를 이 카드 제작 흐름까지 확장했습니다. 아래 이전 기록의 범위·배포 상태는 당시 기준입니다.
- 시작 시 `main` 작업 폴더는 깨끗했고 `git fetch origin` 후 `HEAD...origin/main`은 0/0이었습니다. 사용자 최신 변경을 보존했습니다.
- `medical-card.js`: 가상 예시 카드, 간단 입력(이름·체중·보호자 전화 필수), 건강 선택·원문 메모·선택 사진, 네 언어 미리보기, PNG 생성·다운로드, 파일 공유 지원 판별과 대체 이미지 미리보기, 카드 전용 인쇄·PDF 저장. 내보내기 이미지에서 긴 메모를 줄바꿈하고 높이를 늘려 잘림을 방지합니다. 공유 파일은 버튼을 누르기 전에 준비합니다.
- `features.js`, `features.css`, `mycard.js`: My Card 상단에 제작 흐름 연결. 기존 `pt-wallet`·IndexedDB 사진 재사용, 간단 작성 시 접종·항체검사·칩·기존 추가 필드와 국가별 `pp3c-*` 기록 보존. 예시를 개인 데이터에 저장하지 않습니다. `없음`과 `미입력`을 구분하고 직접 쓴 내용은 원문으로 표시합니다. 사진 미리보기 URL은 기존 상세 카드와 독립시켰습니다. 검색의 `#medical`은 제작 영역으로 이동합니다.
- GA 이벤트: `medical_example_view`, `medical_create_start`, `medical_create_complete`, `medical_language_select`, `medical_image_download`, `medical_image_share`, `medical_print_request`. 전달 값은 언어뿐이며 개인 정보는 없습니다. 다운로드·인쇄 이벤트는 요청 동작이며 실제 사진첩 저장·PDF 저장 성공을 의미하지 않습니다.
- `tools/rule_pages.py`, `tools/build_pages.py`, 생성 HTML·검색 색인: 진료용 카드 안내 갱신과 스크립트 연결. `tools/prepare_site.py`, `sw.js`: 새 스크립트 배포·오프라인 캐시에 포함. 캐시 v28, features JS v8·CSS v6, medical-card v1, mycard v2.
- `tools/test_medical_card.cjs`: 개인 브라우저와 분리한 Chrome 자동 검증. 예시 비저장, 필수 입력, 기존 정보·체크 기록 보존, 건강 선택 상호 배제, 사진, 네 언어 PNG 다운로드, 공유 모의 실행·미지원 대체, GA 개인정보 제외, 모바일 390px 가로 넘침 없음, 실제 인쇄 문서 내용(인쇄 호출 모의), 저장 실패 처리, 긴 메모, 기존 SOS 호환, 서비스 워커 오프라인 이미지 생성 성공. 네 언어 PNG와 모바일 화면을 직접 열어 시각 검수했습니다.
- 검증: 페이지 생성·Python 검증 6개·공개 파일 준비·JS 구문 검증·브라우저 검증·git diff --check 통과. 공개 페이지 27개, 검색 항목 168개. Hero·규정 data.json은 변경하지 않았습니다.
- 상태: 로컬 저장과 `_site` 준비 완료. 커밋·푸시·운영 배포는 수행하지 않았습니다. 로컬 미리보기 `http://127.0.0.1:8766/mycard/`.
- 미검증: 실제 아이폰 Safari·안드로이드의 공유 메뉴/사진첩 저장, OS 인쇄 대화상자에서 PDF 저장 완료, 운영 GA 수신. 자동 검증의 공유·인쇄는 모의 호출입니다. 운영 배포 전 실제 휴대폰에서 저장·공유·인쇄를 확인하면 됩니다.
- 테스트 실행: 로컬 서버를 8766 포트로 실행한 뒤 Playwright가 설치된 Node 환경에서 `node tools/test_medical_card.cjs`. URL은 `PAWTRIP_TEST_URL`, 브라우저 실행 파일은 `PAWTRIP_TEST_BROWSER`, 결과 폴더는 `PAWTRIP_TEST_ARTIFACTS`로 지정할 수 있습니다. 테스트 결과물은 저장소 밖 `C:\Dev\PetPassport\mycard-verification`에 보관했습니다.

## 현재 범위 — 2026-10-12 / Codex

사용자 요청에 따라 검색 페이지 확장, 국가별 준비사항 체크박스, My Card의 체크 기록 관리만 남겼습니다. Hero는 Git HEAD의 기존 HTML·디자인·영상으로 복원했습니다. 이전 Hero 시안의 배치·색감·캐릭터·모션 제작 조건은 폐기했으며 다음 작업에 적용하지 않습니다.

- 소스: `C:\Dev\PetPassport\PetPassport`
- GitHub: `https://github.com/Gonggit-0710/PetPassport`
- 브랜치: `main`
- 이 채팅 기본 폴더 `C:\Dev\PawTrip4u_Blog`는 홈페이지 저장소와 다릅니다. 해당 폴더의 AGENTS.md에 위 저장소를 안내했습니다.
- 이전 검색·체크박스·My Card 기능은 사용자가 커밋·푸시·운영 배포했습니다. 운영 사이트의 사이트맵 28개 주소와 체크 저장·My Card 연동·원본 Hero 영상 재생을 확인했습니다. 아래 새 주소 변경은 로컬 상태이며 아직 커밋·푸시·배포하지 않았습니다.

## 최신 작업: 메뉴와 실제 주소 일치 — 2026-10-12 / Codex

- 사용자 요청: My Card를 `/mycard/`, 국가 메뉴를 `/countries/`로 연결하고 검색되도록 변경.
- `tools/rule_pages.py`, `mycard/index.html`, `mycard.js`: My Card 독립 페이지 생성. 정적 소개 본문·title·description·canonical을 제공하고 기존 features.js의 wallet 기능을 재사용합니다. 기존 localStorage·IndexedDB의 체크 기록·반려견 정보·서류를 그대로 읽습니다. My Card에 사용자 개인 기록을 정적 파일로 출력하지 않습니다.
- 국가 목록의 기존 카드·거리 필터·난이도/준비일 정렬을 유지했습니다. 국가별 체크리스트 버튼은 `/countries/{id}/#requirements`에 연결합니다.
- `index.html`, `nav.js`, `features.js`, `search.js`, `manifest.webmanifest`, 생성기: My Card·국가 메뉴·검색·홈페이지 버튼을 실제 주소로 연결. 이전 `/#wallet`, `/#countries`, `/#jp` 등 국가 코드 주소는 실제 페이지로 이동합니다. 다국어 카드에서 정보 편집은 `/mycard/?edit=1`로 연결합니다.
- `search-index.json`, `sitemap.xml`: My Card 소개·준비 체크리스트·서류·백업 검색 항목과 실제 주소 추가. 전체 27개 생성 페이지·검색 항목 167개. 사이트 검색에서 정확히 My Card를 입력하면 관리 페이지가 우선 표시됩니다.
- `tools/prepare_site.py`, `sw.js`: My Card HTML·스크립트를 공개 배포 묶음과 오프라인 저장 목록에 포함. 캐시 v27, nav v6·search v5·features v7.
- `tools/test_rule_pages.py`: My Card의 정적 검색 본문·검색 색인·배포 파일 포함 회귀 검증 추가. 생성·자동 검증 6개·공개 파일 준비 성공, git diff --check 통과.
- 브라우저: `/mycard/` 새로고침 유지, 체크→국가 상세 공유→기존 상태 복원, 국가 메뉴 `/countries/` 이동, 단거리 필터 일본·중국 표시, 기존 해시 주소 전환, My Card 검색 결과 1순위, 반려견 정보 편집 확인. 테스트 입력 정보는 저장하지 않았습니다.
- Hero 코드·미디어와 data.json은 변경하지 않았습니다. 이번 새 주소 변경은 로컬 저장 상태이며 사용자 GitHub Desktop 커밋·푸시 후 배포가 필요합니다. 검색 엔진 실제 색인은 아직 확인하지 않았습니다.

## 유지한 변경과 이유

- `tools/rule_pages.py`, `tools/build_pages.py`: data.json에서 국가 12개·항공사 6개 상세, 목록과 My Card 소개를 생성. 기존 안내 페이지를 합쳐 26개 HTML 페이지, 검색 항목 163개입니다. 실제 URL·본문·canonical·검색 색인·사이트맵으로 검색 접근을 확장했습니다.
- `countries/`, `airlines/`, `sos/`, 기존 안내 페이지, `rules.css`, `search-index.json`, `sitemap.xml`: 생성 결과입니다. 국가 카드는 기존 접기 레이아웃과 최소 준비일·난이도·거리, 요건·타임라인·검역·공식 출처를 유지합니다.
- `index.html`, `tools/rule_pages.py`, `base.css`, `rules.css`: 입국 요건을 사용자가 직접 체크할 수 있게 구현. 국가별 `pp3c-{id}` 저장 키를 목록·상세·기존 해시 체크리스트에서 공유합니다.
- `features.js`, `features.css`: My Card에서 국가별 완료 개수·진행률과 체크리스트를 관리합니다. 기존 반려견 정보·서류·백업 기능을 보존하고 백업 JSON에 국가별 체크 상태를 포함합니다. 체크 상태가 없는 이전 백업은 기존 기록을 덮어쓰지 않습니다.
- `index.html`, `nav.js`, `search.js`, `manifest.webmanifest`, 생성기: My Card 명칭과 링크 연결. 진입 버튼은 준비하기 위, 모바일 상단에 표시합니다. `/#wallet`은 관리 화면, `/#sos`는 기존 다국어 진료용 기능입니다. 기존 해시 메뉴·계산기를 유지하고 검색 결과에서 상세 실제 URL로 이동합니다.
- `tools/prepare_site.py`, `.github/workflows/pages.yml`, `.gitignore`, `README.md`: 공개 파일만 _site로 준비하고 main의 생성→검증→Pages 배포, PR의 생성→검증을 구성했습니다.
- `AGENTS.md`, `CLAUDE.md`: Claude와 Codex 공통 작업·인수인계 지침입니다. Higgsfield 생성은 명시적 승인 후에만 진행한다는 사용자 선호는 계속 적용합니다.
- `sw.js`: 캐시 v26, base.css v13으로 갱신해 이전 Hero 스타일의 캐시를 교체합니다.

체크 기록은 현재 브라우저의 localStorage에 자동 저장됩니다. 서버 계정·기기 간 동기화 기능은 없습니다. `data.json`은 변경하지 않았으며 규정 자체를 새로 확인한 작업도 아닙니다.

## 삭제·복원한 Hero 작업

- index.html의 Hero 블록을 Git HEAD 원본과 동일하게 복원했습니다. 추가 커버 상태 코드·풍경 동기화·장식·배치를 제거했고 base.css의 추가 Hero 스타일도 제거했습니다.
- 기존 `media/hero-loop.mp4`, `media/hero-loop.webm`, `media/hero-poster.jpg`, `media/hero.mp4`는 보존했습니다.
- 저장소에 추가했던 Hero 시안 이미지·영상·풍경·포스터 18개와 `tools/correct_hero_video.py`, `tools/finalize_hero_video.py`, `docs/HERO_VIDEO_BRIEF.md`, `docs/HERO_VIDEO_PROMPT.md`를 삭제했습니다. _site도 다시 준비해 배포 묶음에 시안이 남지 않도록 했습니다.
- 이전 Hero 제작 이력·조건을 이 인수인계 문서에서 제거했습니다. 저장소 밖의 임시 검수 자료와 서비스 제작 이력은 프로젝트 배포 대상이 아닙니다.

## 검증 결과

- `python tools/build_pages.py`: 26개 페이지·검색 항목 163개 생성 성공.
- `python -m unittest discover -s tools -p 'test_*.py'`: 5개 테스트 통과.
- `python tools/prepare_site.py`: 공개 배포 묶음 재생성 성공.
- 브라우저: 일본 상세의 체크 해제→새로고침 유지→My Card 5/6 반영→My Card에서 다시 체크→상세 페이지 6/6 복원 확인. 기존 사용자 체크 상태로 되돌렸습니다.
- 브라우저: 기존 Hero 레이아웃·원본 영상 표시 확인.
- 미검증: 실제 운영 배포·검색 엔진 색인, 백업 파일의 실제 가져오기.

## 남은 일

1. 로컬 변경을 검토한 뒤 GitHub에 공유·배포합니다. 앱 프로젝트의 주 폴더 변경은 수행하지 않았습니다.
2. Actions 배포를 사용할 경우 Settings → Pages → Source를 GitHub Actions로 설정해야 합니다. 로컬 workflow만으로 설정이 바뀌지는 않습니다.
3. 월초 공식 규정 확인은 기존 Claude 예약 작업에서 담당합니다. 예약이 data.json을 직접 갱신·푸시하는지, 대화로 보고만 하는지는 확인이 필요합니다. 예약은 중복 생성하지 않습니다.
4. 규정 갱신 후 위 생성·검증·준비 명령을 실행합니다. Actions 설정 후 data.json을 푸시하면 재생성됩니다. branch 배포를 유지한다면 생성 HTML·검색 색인·사이트맵도 함께 공유해야 합니다.
5. 실제 배포 후 신규 URL과 Search Console 사이트맵·색인 상태를 확인합니다.

## 다음 기록 형식

- 날짜 / 담당 AI:
- 변경한 파일 / 이유:
- 검증 결과 / 미검증 항목:
- 로컬 저장 / 커밋 / 푸시 / 운영 배포 상태:
- 남은 일:
