# PawTrip Cloudflare 이전 완료 기록 — 2026-12-14 / Codex

## 최종 인계 요약 (후속 작업 반영)

| 항목 | 2026-12-14 최종 상태 |
|---|---|
| PawTrip 운영 | pawtrip-web Worker / PetPassport 저장소 main / Cloudflare 자동 빌드 켜짐 |
| GoGoGong 운영 | gogogong-web Worker / GoGoGong-web 저장소 main / Cloudflare 자동 빌드 켜짐 |
| PetPassport의 옛 Pages | Branch=None·Disabled, Build and deploy PawTrip 워크플로 수동 Disabled |
| yami | 별도 yami-playground GitHub Pages 유지, 설정·내용·DNS 보존 |
| 메일 | 설정·DNS 보존, 과거 실패20회는 동일 메일1통의 Gmail 일시 제한 후12-11 최종 전달 성공 |
| 이 인계문서 | 로컬 저장만, 커밋·푸시·재배포 없음 |

앞으로는 각 웹 저장소의 **main에 커밋·푸시 → Cloudflare 배포 성공 확인 → 실주소 검수** 순서입니다. GitHub Pages 워크플로를 다시 켜지 않습니다. PawTrip은 아래2절의 생성/테스트/배포를 자동 실행합니다. GoGoGong은 public/를 배포하며 Cloudflare 빌드 명령이 비어 있어 `python tools/check_site.py`는 게시 전 로컬에서 별도로 실행해야 합니다. 두 Worker Settings → Builds에서 Production branch=main, Disable builds=false를 직접 확인했습니다. 자동 트리거 확인용 새 커밋·푸시는 만들지 않았습니다.

Pages 종료 이후 검수 증거: C:\Dev\PetPassport\pages-retired-verification.json / pages-disabled.jpg / pages-workflow-disabled.jpg. 아래 이전 단계별 검증과 구분합니다. 자세한 다음 작업 절차는 같은 폴더 HANDOFF.md의 맨 위 현재 운영 상태 절을 읽습니다.

## 1. 최종 상태
- 사용자 요청과 개별 승인에 따라 T1(여행 사이트 Cloudflare Workers 이전)+G2(기존 게임 주소301) 운영 적용 완료.
- https://pawtrip.us/ 와 https://www.pawtrip.us/ 를 Worker pawtrip-web Production에 연결. www는 기존처럼 루트로301. 게임 경로는 www보다 먼저 평가되어 새 게임 도메인으로 바로301.
- 이전 완료 후 사용자 추가 요청으로2026-12-14 PetPassport Pages Branch None 및 기존 Pages 워크플로 Disabled 처리 완료. 소스 저장소와 _site 게임 폴더는 보존. yami-playground Pages는 계속 켜짐.

## 2. 배포 원본과 설정
- 저장소 Gonggit-0710/PetPassport, main, 배포 소스 커밋 c43795b7fbcef65c9ca77fd18f770394c87078de. fetch 후 HEAD/origin/main 차이0/0 확인.
- 새 소스 커밋·푸시 없음. Cloudflare GitHub 앱은 사용자 승인 후 기존 GoGoGong-web을 유지하고 PetPassport만 추가(선택 저장소2개). 권한은 메타데이터 읽기/관리·검사·코드·배포·PR 읽기·쓰기.
- Worker pawtrip-web, 빌드83ff8f2d-590e-4af6-a0d7-64e1e933bff1, 활성 버전8d06ff81, Ready. 루트 /.
- 빌드 명령: `python3 tools/build_pages.py && python3 -m unittest discover -s tools -p 'test_*.py' && python3 tools/prepare_site.py && python3 tools/check_release.py`
- 배포 명령: `npx wrangler deploy --name pawtrip-web --assets ./_site --compatibility-date 2026-12-01`
- 서버 코드 없이 _site 공개 자산125개만 배포. 로컬 가장 큰 파일2231874바이트로25MiB 이하. 임시주소 https://pawtrip-web.eunjasunggong.workers.dev/ . Preview 빌드는 껐지만 Production Worker URL 활성화 시 Preview URL도 함께 활성화됨.
- 초기 설정에서 기존 관리형 gogogong-web build token이 선택되어 재사용됨. 비밀 값 조회·기록 없음. 새 저장소 업로드나 로컬 미커밋 문서 게시 없음.

## 3. DNS와 보존 범위
- 기존 A 185.199.108.153/109.153/110.153/111.153 및 www CNAME gonggit-0710.github.io만 선택해 사용자 명시 승인 후 삭제하고 즉시 Worker 사용자 지정 도메인2개로 교체.
- MX3개·루트 TXT(SPF/Search Console 포함)·DKIM TXT·DMARC 상태·yami CNAME 전후 공개 DNS 정확 동일. GitHub 인증 TXT도 UI에서 보존 확인(선택하지 않음). 네임서버 변경 없음.
- yami CNAME gonggit-0710.github.io / DNS only 그대로. yami 실페이지200·96843바이트·MD5 7b4763ce010ad766f29874fe162607f7, 이전 전후 일치. 브라우저 제목 '야미 놀이터' 확인.
- Email Routing Enabled / DNS records Locked, 규칙2개/목적지2개. 메일 전달·주소·계정 변경 및 시험 메일 발송 없음. 실제 수신은 미검증.
- 참고: 후속 조사로 실패20회는 동일 Google Play 안내 메일1통에 대한 재시도로 확인. Gmail 임시421/4.7.28 rate limit,20회 모두 SPF/DKIM/DMARC pass. 12-09 12:11:16 PST부터 실패 후12-11 07:06:12 PST 최종Forwarded 성공. 오늘 사이트 이전 전에 끝난 지연이며 별도 메일20통 유실이 아님. 받은편지함 위치/현재 시점 시험 수신은 미검증.

## 4. HTML 자동 삽입
- 사용자 개별 승인 후 pawtrip.us Email Address Obfuscation과 RUM 비활성화. 두 기능의 스크립트 삽입0 확인. 이는 메일 라우팅 설정 변경이 아님.
- 기존 GA G-6G8CX7W76G는 그대로. 실홈페이지·PawLog의 gtag.js 로드 확인, workers.dev에서는 GA 외부 스크립트 로드 없음. 실제 GA 수신 보고서는 이번에 조회하지 않음.
- gogogong.us의 RUM/난독화 꺼짐 유지, 방침 스크립트0.

## 5. 운영 301 규칙
1. Games to GoGoGong / ID e7736fbf981d46c4ab06937ca1e0d28b / 첫 번째 / Enabled.
   - 조건 `(http.host in {"pawtrip.us" "www.pawtrip.us"} and (http.request.uri.path eq "/games" or starts_with(http.request.uri.path, "/games/")))`
   - Dynamic `concat("https://gogogong.us/", substring(http.request.uri.path, 7))`, 301, Preserve query string 켜짐.
   - /games 및 /games/ → https://gogogong.us/ . /games/not-the-vacuum/ 및 방침/보관판 → /games 접두사만 뺀 새 주소. /games/nonexistent-test/?check=1도 /nonexistent-test/?check=1로301. /gamesXYZ/는 규칙에 걸리지 않고404.
2. WWW to PawTrip / 두 번째 / Enabled.
   - 조건 `(http.host eq "www.pawtrip.us")`, Dynamic `concat("https://pawtrip.us", http.request.uri.path)`,301, Preserve query string 켜짐.
   - yami를 포함한 다른 호스트는 두 규칙에 모두 걸리지 않음.
- pawtrip.us/app-ads.txt는 규칙 제외,200·text/plain·59바이트·리디렉션 없음. www/app-ads.txt는 www 대표주소 규칙으로 pawtrip.us/app-ads.txt에301(루트 광고 파일의 요구조건은 그대로).

## 6. 운영 검증
- 로컬 생성/자동테스트22개/prepare_site/check_release125개 통과. Cloudflare 빌드에서도 동일 검사 통과.
- 임시주소에서 홈페이지·PawLog·My Dog·국가·data.json·sw.js·app-ads 정상. /mycard/?migration_check=1#trips → /mydog/?migration_check=1#trips, /blog/.../?migration_check=1#main → /pawlog/.../?migration_check=1#main 브라우저 확인.
- 실주소 HTTP59개 검사:45개200,12개301,1개307,1개404. /games(슬래시 없음)는 파일 비교 코드가 폴더를 읽으려다 첫 검수표에서 누락되어 별도 재검증301 완료. 정상200 로컬 대조 대상 내용(LF 정규화) 일치, Cloudflare 분석/난독화 삽입0.
- 호스팅 기본 HTML 정규화 차이: /privacy.html은307 /privacy →200(14814바이트), 없는 경로는본문 없는404. 기존 여행 방침 내용과 링크는 정상 열림. 소스 URL·canonical 문장은 변경하지 않음.
- 루트119154바이트/MD5 fc6a4c78623a94bb71ac10db26c2a072로 이전 전과 동일. Hero readyState4/error없음, 로고/PawLog 이미지 정상. 모바일375/1440 별도 운영 재검수는 이번에 하지 않음(기존 로컬 검수 기록과 구분).
- 옛 방침#ko→새#ko(약-0.39px), #en→새#en(약-2.31px) 직접 이동, 두 보관판의 옛주소/앵커도 새주소로 이동. 방침 스크립트0.
- 방침 MD5 현재287567f94ef06eced90468f614aa1ddd /10-21 1d0ba5360df42d78953e0afc04c2aa21 /10-12 4b9add50e8a8f96b98bd590927b74b11, 각각 원본과 동일. app-ads 양쪽 도메인 MD5 d362ad8553fff731fac93f6c6e8b857a/200/text/plain/59바이트.
- sw.js v61 원본 유지, /games·/games/*·/app-ads.txt 네트워크 우회 유지하여 옛 게임 캐시로301을 가리지 않음. 실제 개인 저장 정보 쓰기/변경 없음.
- 전환 직후 Python urllib 경로에서403을 받아 .NET HTTP 클라이언트와 Chrome으로 재검증 정상. Chrome의 일시적 ERR_NAME_NOT_RESOLVED도 DNS 전파 후 같은 URL 재시도로 해소. Cloudflare/Google 공개 DNS가 모두 새 Cloudflare A를 반환함.

## 7. 증거
- C:\Dev\PetPassport\pawtrip-workers-http.json (임시주소)
- C:\Dev\PetPassport\pawtrip-migration-http.json / pawtrip-migration-targets.json (운영응답)
- C:\Dev\PetPassport\pawtrip-protected-dns-before.json / pawtrip-protected-dns-after.json
- C:\Dev\PetPassport\pawtrip-yami-before.json / pawtrip-yami-after.json
- C:\Dev\PetPassport\pawtrip-cloudflare-live.jpg / pawtrip-cloudflare-domains.jpg
- 검수 스크립트 C:\Dev\PetPassport\verify-pawtrip-migration.py는 저장소 밖이며 배포하지 않음. Python 경로의 실패 결과 대신 최종 .NET 재검증 결과가 JSON에 저장됨.

## 8. 로컬 변경 상태
- 이 보고서와 docs/HANDOFF.md 및 GoGoGong-web/docs/HANDOFF.md에 완료 기록. 기존 미커밋 기준 문서와 DNS 내보내기 보존.
- 페이지 생성 결과의 내용 차이는 없었고, 생성 과정의 줄바꿈 변경을 원래 CRLF로 정리하여 최종 git status에는 소스 HTML·sitemap 변경이 없음. 규정 확인일/문장/게임 원본/방침/광고 파일 변경 없음. 커밋·푸시 없음.

## 9. 되돌리기
- G2: Games to GoGoGong 규칙을 끄면 보존된 옛 games 자산이 Worker에서 다시 열림.
- T1: 사용자 지정 도메인 pawtrip.us/www.pawtrip.us를 해제하고 docs/baseline/dns-pawtrip.us-2026-12-14.txt의 A4개 및 www CNAME을 DNS only로 복원. 기존 Pages는 후속 요청으로 종료됨. 되돌릴 때 Pages main/root와 pawtrip.us 사용자 지정 도메인 및 필요한 워크플로를 다시 활성화하고 게시 성공을 확인한 뒤 DNS를 복원해야 함. 메일/TXT/yami는 복원 대상이 아님(변경하지 않았음).
- RUM·HTML 난독화는 자동 스크립트와 방침 변조 방지를 위해 꺼짐 유지 권장. GitHub Pages 해제는 후속 사용자 명시 요청으로 완료했고 yami Pages는 유지.

## 10. 남은 일
- 현재 시점 실제 수신을 추가 검증하려면 사용자의 기존 메일 주소로 시험 수신 확인. 과거 실패20회의 원인은 위 후속 조사로 확인 완료.
- 원하면 소스 저장소에 Cloudflare 설정 파일을 추가해 대시보드 빌드/배포 명령을 코드로 관리(이번에는 기존 저장소 코드 변경 없이 대시보드 설정으로 배포).
- 게임 스토어/AdMob 주소 변경은 게임 기획 창 담당이며 여기서 하지 않음. 영상의 App Store 미언급 및 스크린샷 대체텍스트 등 G1 콘텐츠 기록은 GoGoGong-web/docs/HANDOFF.md 기존 기록 유지.
