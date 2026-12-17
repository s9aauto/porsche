# -*- coding: utf-8 -*-
"""로더·선택 화면·번들 연결 검사 (Playwright · Chromium) — jsDelivr 주소를 이 저장소의 pages/ 파일로, Edge Function 을 가짜 응답으로 돌려 시험한다.
   사용: python3 tools/test_loader.py [가짜 catalog JSON 폴더]   (기본: ../s9p/out — porsche_<key>_fake_catalog.json)
   검사: ① ?series= 없음 → 선택 화면 7장·링크 ?series=<key>·탭·검색  ② 카드 클릭 → 번들 로드·루트 id·토큰이 data-token 값으로 전송·세대 버튼
         ③ 주소 표기 변형(?s=911 · #taycan · ?series=porsche_macan · ?series=boxster_data · ?series=992)  ④ data-series-fixed  ⑤ 토큰 없음 경고  ⑥ 차종 선택 버튼 주소"""
import json, os, re, sys
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
PAGES = os.path.join(HERE, '..', 'pages')
FAKE_DIR = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', '..', 's9p', 'out')
CDN = 'https://cdn.jsdelivr.net/gh/s9aauto/porsche@main/pages/'
SITE = 'https://s9a.co.kr'
TOKEN = 'S9test-LOCAL-TEST-TOKEN-0001'
KEYS = ['911', 'boxster', 'cayman', 'panamera', 'cayenne', 'macan', 'taycan']
CORS = {'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS'}
results = []
calls = []       # (series, token) — catalog 호출 기록


def check(name, ok, info=''):
    results.append((name, bool(ok), info))
    print(('  OK  ' if ok else ' FAIL ') + name + ('' if ok else ' — ' + str(info)[:300]))


def widget(token=TOKEN, fixed=None, with_token=True):
    attrs = ' id="s9-porsche-page"' + ((' data-token="%s"' % token) if with_token else '') + ((' data-series-fixed="%s"' % fixed) if fixed else '')
    return ('<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>test</title></head><body>'
            '<div class="imweb-dummy">상단 메뉴</div><section%s></section>'
            '<script src="%sloader.js"></script><div>하단</div></body></html>' % (attrs, CDN))


def make_handler(page_html_by_path):
    def handle(route, request):
        url = request.url
        path = url.split('#')[0]
        if path.startswith(SITE):
            p = path[len(SITE):].split('?')[0]
            html = page_html_by_path.get(p)
            if html is not None:
                return route.fulfill(status=200, content_type='text/html; charset=utf-8', body=html)
            return route.fulfill(status=404, body='no page ' + p)
        if path.startswith(CDN):
            f = path[len(CDN):].split('?')[0]
            fp = os.path.join(PAGES, f)
            if os.path.exists(fp):
                ct = 'text/css' if f.endswith('.css') else 'application/javascript'
                return route.fulfill(status=200, content_type=ct + '; charset=utf-8', body=open(fp, encoding='utf-8').read())
            return route.fulfill(status=404, body='no file ' + f)
        if request.method == 'OPTIONS':
            return route.fulfill(status=200, headers=CORS, body='ok')
        def js(obj):
            return route.fulfill(status=200, headers=dict(CORS, **{'Content-Type': 'application/json; charset=utf-8'}), body=json.dumps(obj, ensure_ascii=False))
        if '/functions/v1/catalog' in url:
            body = json.loads(request.post_data or '{}')
            calls.append((body.get('series'), body.get('token')))
            key = (body.get('series') or '').replace('porsche_', '')
            if body.get('token') != TOKEN:
                return route.fulfill(status=401, headers=dict(CORS, **{'Content-Type': 'application/json'}), body='{"error":"unauthorized"}')
            fp = os.path.join(FAKE_DIR, 'porsche_%s_fake_catalog.json' % key)
            return js(json.load(open(fp, encoding='utf-8')))
        if '/functions/v1/known-issues' in url: return js({'items': [], 'count': 0})
        if '/functions/v1/method-docs' in url: return js({'items': [], 'synonyms': [], 'count': 0})
        if '/functions/v1/' in url: return js({'items': [], 'count': 0})
        return route.abort()
    return handle


def main():
    pages = {'/porsche_select': widget(), '/cayenne_data': widget(fixed='cayenne'), '/no_token': widget(with_token=False),
             '/placeholder': widget(token='(S9test 토큰)'), '/placeholder2': widget(token='여기에_토큰값_입력')}
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={'width': 1150, 'height': 900})
        pg = ctx.new_page()
        warns = []
        pg.on('console', lambda m: warns.append(m.text) if m.type in ('warning', 'error') else None)
        pg.route('**/*', make_handler(pages))

        # ① 선택 화면
        pg.goto(SITE + '/porsche_select'); pg.wait_for_selector('#s9-porsche-model-selector .s9-card', timeout=15000)
        cards = pg.eval_on_selector_all('#s9PorscheGrid .s9-card', 'els => els.map(e => [e.getAttribute("href"), e.querySelector(".s9-name") ? e.querySelector(".s9-name").textContent.trim() : e.textContent.trim().slice(0,30)])')
        check('선택 화면: 카드 7장', len(cards) == 7, cards)
        hrefs = [c[0] for c in cards]
        check('카드 링크 = /porsche_select?series=<key>', sorted(hrefs) == sorted('/porsche_select?series=%s' % k for k in KEYS), hrefs)
        check('루트 id 유지(s9-porsche-page) · 선택 화면이 그 안에', pg.eval_on_selector('#s9-porsche-page', 'e => !!e.querySelector("#s9-porsche-model-selector")'))
        tabs = pg.eval_on_selector_all('#s9PorscheTabs .s9-tab', 'els => els.map(e => e.textContent.trim().split(" ")[0])')
        check('탭 5개(전체·스포츠카·세단·SUV·전기)', tabs == ['전체', '스포츠카', '세단', 'SUV', '전기'], tabs)
        pg.click('#s9PorscheTabs .s9-tab[data-filter="suv"]'); pg.wait_for_timeout(150)
        n_suv = pg.eval_on_selector_all('#s9PorscheGrid .s9-card', 'els => els.length')
        check('SUV 탭 → 카이엔·마칸 2장', n_suv == 2, n_suv)
        pg.click('#s9PorscheTabs .s9-tab[data-filter="all"]'); pg.fill('#s9PorscheSearch', '2015'); pg.wait_for_timeout(200)
        strong = pg.eval_on_selector_all('#s9PorscheGrid .s9-card', 'els => els.map(e => e.textContent.replace(/\\s+/g," ").trim().slice(0,40))')
        n_2015 = pg.eval_on_selector_all('#s9PorscheGrid .s9-card', 'els => els.length')
        check('연식 검색 2015 → 해당 세대가 있는 차종(911·박스터·카이맨·파나메라·카이엔·마칸)', n_2015 == 6, (n_2015, strong))
        pg.fill('#s9PorscheSearch', '997'); pg.wait_for_timeout(200)
        n_997 = pg.eval_on_selector_all('#s9PorscheGrid .s9-card', 'els => els.length')
        check('세대 코드 검색 997 → 911 만', n_997 == 1, n_997)
        pg.click('#s9PorscheClear')

        # ② 카드 클릭 → 번들
        pg.click('#s9PorscheGrid .s9-card[href$="series=cayenne"]')
        pg.wait_for_selector('#s9-porsche-cayenne-page #s9GenList .s9-gen-btn', timeout=20000)
        check('카드 클릭 → ?series=cayenne 로 이동', pg.url.endswith('/porsche_select?series=cayenne'), pg.url)
        check('루트 id → s9-porsche-cayenne-page · data-token 유지', pg.eval_on_selector('#s9-porsche-cayenne-page', 'e => e.getAttribute("data-token")') == TOKEN)
        check('catalog 호출에 data-token 의 토큰이 실림', ('porsche_cayenne', TOKEN) in calls, calls)
        fake = json.load(open(os.path.join(FAKE_DIR, 'porsche_cayenne_fake_catalog.json'), encoding='utf-8'))
        n_gen = pg.eval_on_selector_all('#s9GenList .s9-gen-btn', 'els => els.length')
        check('세대 버튼 수 = 가짜 catalog 세대 수', n_gen == len(fake['data']['generations']), (n_gen, len(fake['data']['generations'])))
        title = pg.inner_text('#s9Title')
        check('제목 Porsche Cayenne', 'Cayenne' in title, title)
        sel_link = pg.eval_on_selector('#s9Actions a.s9-action-btn', 'e => [e.textContent.trim(), e.getAttribute("href")]')
        check('"포르쉐 차종 선택" 버튼 → https://s9a.co.kr/porsche_select (선택 화면)', sel_link == ['포르쉐 차종 선택', 'https://s9a.co.kr/porsche_select'], sel_link)
        css_loaded = pg.evaluate('() => Array.from(document.styleSheets).some(s => (s.href||"").indexOf("pages/cayenne.css") > 0)')
        check('cayenne.css 로드', css_loaded)
        bg = pg.eval_on_selector('#s9-porsche-cayenne-page .s9-sidebar', 'e => getComputedStyle(e).display')
        check('번들 CSS 적용(사이드바 표시)', bg not in ('', 'inline'), bg)
        check('페이지 안에 토큰 리터럴 없음(번들 파일)', all('S9test-' not in open(os.path.join(PAGES, f), encoding='utf-8').read() for f in os.listdir(PAGES)))

        # ③ 주소 표기 변형
        for q, key in [('?s=911', '911'), ('#taycan', 'taycan'), ('?series=porsche_macan', 'macan'), ('?series=boxster_data', 'boxster'), ('?series=992', '911'), ('?model=Cayman', 'cayman'), ('?series=PANAMERA', 'panamera')]:
            calls.clear()
            pg.goto(SITE + '/porsche_select' + q)
            try:
                pg.wait_for_selector('#s9-porsche-%s-page #s9GenList .s9-gen-btn' % key, timeout=20000); ok = True
            except Exception as e:
                ok = False
            check('주소 %s → %s 번들' % (q, key), ok and ('porsche_' + key, TOKEN) in calls, calls)

        # ④ 차종 전용 페이지(data-series-fixed)
        calls.clear(); pg.goto(SITE + '/cayenne_data')
        pg.wait_for_selector('#s9-porsche-cayenne-page #s9GenList .s9-gen-btn', timeout=20000)
        check('/cayenne_data (data-series-fixed=cayenne) → 카이엔 번들', ('porsche_cayenne', TOKEN) in calls)

        # ⑤ 토큰 없음
        warns.clear(); calls.clear(); pg.goto(SITE + '/no_token?series=911'); pg.wait_for_timeout(1500)
        check('토큰 없으면 콘솔 경고 + 설정 오류 안내', any('회원 토큰이 설정되지 않았습니다' in w for w in warns) and '토큰' in pg.inner_text('#s9-porsche-911-page'), (warns[:3], pg.inner_text('#s9-porsche-911-page')[:120]))
        check('토큰 없으면 서버에 빈 토큰으로 요청하지 않음', not calls, calls)

        # ⑤-2 자리표시 토큰 (2026-12-17 실제 사례: 위젯에 "(S9test 토큰)" 을 그대로 붙임 → 예전엔 401 '접근 권한 오류')
        for path, ph in [('/placeholder', '(S9test 토큰)'), ('/placeholder2', '여기에_토큰값_입력')]:
            warns.clear(); calls.clear(); pg.goto(SITE + path + '?series=cayman'); pg.wait_for_timeout(1500)
            txt = pg.inner_text('#s9-porsche-cayman-page')
            notice = pg.query_selector('#s9-porsche-cayman-page .s9-token-notice')
            check('자리표시 토큰 %s → 상단 안내(실제 토큰으로 바꾸라는 글 · 위젯 id s9-porsche-page · 지금 값 표시)' % ph,
                  notice is not None and '회원 토큰이 아직 설정되지 않았습니다' in txt and 's9-porsche-page' in notice.inner_text() and ph in notice.inner_text(), txt[:200])
            check('자리표시 토큰 %s → 서버 호출 없음(401 대신 토큰 미설정 안내)' % ph, not calls and '토큰 미설정' in txt, (calls, txt[:160]))
        pg.goto(SITE + '/porsche_select?series=cayenne'); pg.wait_for_selector('#s9-porsche-cayenne-page #s9GenList .s9-gen-btn', timeout=20000)
        check('정상 토큰이면 안내 상자 없음', pg.query_selector('.s9-token-notice') is None)
        pg.goto(SITE + '/placeholder?series=cayman'); pg.wait_for_timeout(1200)
        pg.screenshot(path=os.path.join(HERE, '..', 'dist', 'shot_placeholder.png'))

        # ⑥ 모바일 폭에서 선택 화면
        pg.set_viewport_size({'width': 390, 'height': 800}); pg.goto(SITE + '/porsche_select'); pg.wait_for_selector('#s9PorscheGrid .s9-card', timeout=15000)
        sw = pg.evaluate('() => document.documentElement.scrollWidth')
        check('모바일(390px) 선택 화면 가로 넘침 없음', sw <= 390, sw)
        pg.screenshot(path=os.path.join(HERE, '..', 'dist', 'shot_select_mobile.png'), full_page=True)
        pg.set_viewport_size({'width': 1150, 'height': 900}); pg.goto(SITE + '/porsche_select'); pg.wait_for_selector('#s9PorscheGrid .s9-card', timeout=15000); pg.wait_for_timeout(400)
        pg.screenshot(path=os.path.join(HERE, '..', 'dist', 'shot_select.png'), full_page=True)
        pg.goto(SITE + '/porsche_select?series=cayenne'); pg.wait_for_selector('#s9-porsche-cayenne-page #s9GenList .s9-gen-btn', timeout=20000); pg.wait_for_timeout(400)
        pg.screenshot(path=os.path.join(HERE, '..', 'dist', 'shot_cayenne.png'))
        b.close()
    n_ok = sum(1 for r in results if r[1]); n_fail = len(results) - n_ok
    print('합계: %d개 통과 / %d개 실패' % (n_ok, n_fail))
    return 1 if n_fail else 0


if __name__ == '__main__':
    sys.exit(main())
