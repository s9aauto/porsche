# s9aauto/porsche — 포르쉐 정비제원 페이지 (아임웹 jsDelivr 로더용)

아임웹 코드 위젯에는 **로더 2줄**만 두고, 실제 화면·동작(CSS·JS)은 이 저장소의 `pages/` 파일이 jsDelivr로 서빙됩니다 (BMW `s9aauto/bmw` 와 같은 방식).
파일을 고쳐 push 한 뒤 퍼지 주소를 한 번 열면 7개 차종 페이지가 한 번에 반영됩니다 (아임웹은 손대지 않음).

| 폴더 | 내용 |
|---|---|
| `pages/<key>.css` · `pages/<key>.js` | 차종별 번들 — 911 · boxster · cayman · panamera · cayenne · macan · taycan (원본 빌드 261124 / 261129) |
| `pages/loader.js` | 한 페이지 로더 — `?series=` 로 차종 번들 선택, 없으면 차종 선택 화면 |
| `pages/select.css` · `pages/select.js` | 포르쉐 차종 선택 화면 (기존 porsche_select 위젯 디자인·검색·탭·세대 코드·이미지 그대로, 링크만 `?series=`) |
| `tools/split_loader.py` | 빌더가 만든 단일 HTML → `pages/` 분리 스크립트 (회원 토큰 리터럴은 런타임 조회로 치환) |
| `tools/test_loader.py` | 로더·선택 화면·번들 연결 검사 (Playwright · 가짜 Edge Function) |

## 권장: 한 페이지 로더 (아임웹 페이지 1개 · 주소의 ?series= 로 차종 선택)
```html
<section id="s9-porsche-page" data-token="여기에_토큰값_입력"></section>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/porsche@main/pages/loader.js"></script>
```
- `s9a.co.kr/porsche_select?series=cayenne` → 카이엔, `?series=911` → 911 (`?s=911` · `?series=porsche_macan` · `?series=taycan_data` · `#panamera` · 세대 코드 `?series=992` 도 인식)
- `?series=` 가 없으면 같은 자리에 **포르쉐 차종 선택** 화면(기존 porsche_select 위젯 그대로 · `select.css/js`)을 띄움 → 카드를 누르면 `?series=` 가 붙어 열림
- 그래서 **`s9a.co.kr/porsche_select` 페이지의 코드 위젯을 이 2줄로 바꾸면 끝** — 선택 화면과 7개 차종 제원이 한 페이지(`/porsche_select?series=cayenne` …)에서 동작. 제원 화면의 "포르쉐 차종 선택" 버튼은 `/porsche_select`(선택 화면)로 돌아옴
- 차종 카드의 이미지·연식 문구는 `select.js` 의 `porscheModels` 에서 고침
- `loader.js` 가 `pages/<key>.css|js` 를 불러오므로 차종 번들을 바꿔도 아임웹은 그대로. 차종을 추가할 때만 `loader.js` 의 SERIES 목록에 한 줄 추가

## (대안) 차종별 페이지 로더 (기존 7개 페이지 `/911_data` … 를 그대로 쓸 때)
같은 로더에 `data-series-fixed` 만 더하면 주소와 상관없이 그 차종만 띄웁니다.
```html
<section id="s9-porsche-page" data-series-fixed="911" data-token="여기에_토큰값_입력"></section>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/porsche@main/pages/loader.js"></script>
```
또는 로더 없이 번들을 직접(3줄):
```html
<section id="s9-porsche-911-page" data-token="여기에_토큰값_입력"></section>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/s9aauto/porsche@main/pages/911.css">
<script src="https://cdn.jsdelivr.net/gh/s9aauto/porsche@main/pages/911.js"></script>
```
| key | 루트 id | 아임웹 페이지 |
|---|---|---|
| 911 · boxster · cayman · panamera · cayenne · macan · taycan | `s9-porsche-911-page` … `s9-porsche-taycan-page` | `/911_data` · `/boxster_data` · `/cayman_data` · `/panamera_data` · `/cayenne_data` · `/macan_data` · `/taycan_data` |

- **회원 토큰은 저장소에 없습니다.** 루트 `<section>` 의 `data-token` 으로 넣습니다 — `여기에_토큰값_입력` 자리를 **통째로** 실제 토큰(기존 포르쉐 페이지 HTML 의 `S9test-…` 값)으로 바꾸세요.
  자리표시 글귀·괄호·공백·한글이 든 값이나 빈 값은 토큰으로 보지 않고, 페이지 맨 위에 "회원 토큰이 아직 설정되지 않았습니다 (지금 값: …)" 안내를 띄우며 서버를 부르지 않습니다 (2026-12-17 — 처음 전환 때 자리표시 글귀를 그대로 붙여 "접근 권한 오류"가 난 사례 때문).
- 루트 `<section>` 을 빼먹으면 스크립트가 제자리에 만들지만, 토큰을 넣으려면 직접 두는 쪽이 맞습니다.
- 33,000원 이용권(회원 로그인·열기 카드 · BMW 5시리즈 베타)은 **이 저장소에 넣지 않았습니다** — 포르쉐는 일단 공개 번들만 (2026-12-17 결정).

## 수정 → 반영 순서
1. 원본 빌더(`s9p/` — build_data.py · build_html.py · cfg_<차종>.py, 비공개 보관)에서 고치고 HTML 재빌드 → `s9p/out/porsche_<key>_supabase_token_<날짜>.html`
2. 이 저장소의 `dist/` 에 복사(커밋하지 않음 — 토큰이 들어 있음) → `python3 tools/split_loader.py --out pages dist/porsche_*_supabase_token_*.html`
3. `python3 tools/test_loader.py ../s9p/out` 로 연결 검사 → `git add pages && git commit && git push`
4. 퍼지(캐시 비우기) — 브라우저에서 한 번씩 열기. 안 열면 최대 12시간 뒤 반영
   - `https://purge.jsdelivr.net/gh/s9aauto/porsche@main/pages/cayenne.js`
   - `https://purge.jsdelivr.net/gh/s9aauto/porsche@main/pages/cayenne.css`
   - (바꾼 차종마다 .js/.css 둘 다 · `loader.js` 를 고쳤으면 `…/pages/loader.js` 도 · `loader.js` 의 `V` 값을 올리면 브라우저 캐시도 새로 받음)
5. 되돌리기: GitHub 에서 이전 커밋으로 revert 후 다시 퍼지

## 데이터·서버
- Supabase 프로젝트 Edge Function: `catalog`(제원·소모품·오일·작업시간) · `labor-search` · `method-docs`(작업 매뉴얼·작업영상) · `known-issues`(트러블노트) · `ai-search` · `labor-request`(수정요청)
- 데이터 수정은 Supabase 표에서 직접 → 페이지 즉시 반영 (페이지 파일 수정 불필요). 포르쉐 데이터 변경 이력은 비공개 `s9p/README_tools.md` 참고
