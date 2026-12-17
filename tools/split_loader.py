#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
S9 포르쉐 정비제원 페이지 → jsDelivr 로더용 분리 (pages/<key>.css + pages/<key>.js)   — BMW tools/split_loader.py 와 같은 방식

  입력: 빌더(build_html.py)가 만든 단일 HTML (예: porsche_911_supabase_token_261124.html
        — <section id="s9-porsche-911-page"><style>…</style>마크업<script>…</script></section>)
  출력: pages/911.css  (섹션 안의 <style> 내용 그대로)
        pages/911.js   (마크업을 루트에 넣는 래퍼 + 원본 스크립트 · 회원 토큰은 파일에 넣지 않고 루트의 data-token 에서 읽음)

  아임웹 코드 위젯 (시리즈별 페이지로 쓸 때) 3줄:
    <section id="s9-porsche-911-page" data-token="(회원 토큰)"></section>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/s9aauto/porsche@main/pages/911.css">
    <script src="https://cdn.jsdelivr.net/gh/s9aauto/porsche@main/pages/911.js"></script>

  사용: python3 tools/split_loader.py dist/porsche_*_supabase_token_*.html      (출력 폴더 기본 pages/)
        python3 tools/split_loader.py --out pages dist/porsche_911_supabase_token_261124.html
"""
import sys, os, re, json, datetime

BRAND = 'porsche'
REPO = 's9aauto/porsche'
TOKEN_RE = re.compile(r'''(['"])S9test-[A-Za-z0-9_-]+\1''')   # 회원 토큰 리터럴("S9test-…" · 'S9test-…') → 런타임 조회로 치환
NAME_RE = re.compile(r'^porsche_([a-z0-9]+)_supabase_token_(\d{6}(?:_v\d+)?)\.html$', re.I)
ROOT_RE = re.compile(r'<section id="(s9-%s-([a-z0-9]+)-page)">' % BRAND)


def split(html_path, out_dir):
    t = open(html_path, encoding='utf-8').read().replace('\r\n', '\n')
    m = ROOT_RE.search(t)
    if not m:
        raise SystemExit('루트 <section id="s9-%s-…-page"> 를 찾지 못함: %s' % (BRAND, html_path))
    root_id = m.group(1); sec_start = m.end()
    sec_end = t.rfind('</section>')
    body = t[sec_start:sec_end]
    sm = re.search(r'<style>(.*?)</style>', body, flags=re.S)
    if not sm:
        raise SystemExit('<style> 없음: ' + html_path)
    css = sm.group(1).strip('\n')
    rest = body[sm.end():]
    js_start = rest.find('<script>'); js_end = rest.rfind('</script>')
    if js_start < 0 or js_end < 0:
        raise SystemExit('<script> 없음: ' + html_path)
    markup = rest[:js_start].strip()
    script = rest[js_start + len('<script>'):js_end]
    if '<script' in rest[js_end:] or rest[:js_start].count('<script') or markup.count('<script'):
        raise SystemExit('스크립트 블록이 하나가 아님: ' + html_path)
    if '<style' in markup or '<style' in script:
        raise SystemExit('<style> 블록이 하나가 아님: ' + html_path)
    n_tok = len(TOKEN_RE.findall(script))
    script = TOKEN_RE.sub('(window.__s9Token ? window.__s9Token() : "")', script)
    if TOKEN_RE.search(css) or TOKEN_RE.search(markup) or 'S9test-' in script:
        raise SystemExit('토큰 리터럴이 남아 있음: ' + html_path)
    base = os.path.basename(html_path)
    nm = NAME_RE.match(base)
    key = nm.group(1).lower() if nm else m.group(2)       # 911 · cayenne · taycan …
    if key != m.group(2):
        raise SystemExit('파일 이름의 키(%s)와 루트 id 의 키(%s)가 다름: %s' % (key, m.group(2), html_path))
    build = nm.group(2) if nm else ''
    today = datetime.date.today().strftime('%Y-%m-%d')
    head = ('/* S9 포르쉐 정비제원 페이지 — %s (jsDelivr 로더용 · 원본 %s · 분리 %s)\n'
            '   아임웹 코드 위젯: <section id="%s" data-token="(회원 토큰)"></section> + 같은 이름의 .css 링크 + 이 파일 (또는 pages/loader.js 한 줄)\n'
            '   회원 토큰은 이 파일에 없음 — 루트 요소의 data-token(또는 window.S9_MEMBER_TOKEN)에서 읽는다 (토큰 리터럴 %d곳 치환)\n'
            '   수정은 원본 빌더(s9p/build_html.py · 비공개)에서 → 재빌드 → tools/split_loader.py → push → https://purge.jsdelivr.net/gh/%s@main/pages/%s.js */\n'
            % (key, base, today, root_id, n_tok, REPO, key))
    wrapper = ('(function(){\n'
               "  var ID=%s; var root=document.getElementById(ID);\n"
               "  if(!root){ root=document.createElement('section'); root.id=ID; var cs=document.currentScript; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }\n"
               "  root.classList.add('s9-%s-page');\n"
               "  if(!root.getAttribute('data-s9-ready')){ root.innerHTML=%s; root.setAttribute('data-s9-ready','1'); }\n"
               "  // 토큰: 루트의 data-token (없으면 window.S9_MEMBER_TOKEN). 자리표시 글귀('(회원 토큰)'·'여기에_토큰값_입력'·공백·괄호·한글이 든 값)는 토큰으로 보지 않는다 (2026-12-17)\n"
               "  var rawTok=(root.getAttribute('data-token')||window.S9_MEMBER_TOKEN||'').trim();\n"
               "  var badTok=!rawTok || /[\\s()\"'<>]/.test(rawTok) || /[^\\x21-\\x7e]/.test(rawTok) || /^여기에/.test(rawTok) || rawTok.length<12;\n"
               "  window.__s9Token=function(){ return badTok ? '' : rawTok; };\n"
               "  if(badTok){\n"
               "    var WID=(root.hasAttribute('data-series')||root.hasAttribute('data-series-fixed'))?'s9-%s-page':ID;   // 로더로 열렸으면 위젯에 적힌 id 는 공용 루트 id\n"
               "    console.warn('[S9] 회원 토큰이 설정되지 않았습니다 — <section id=\"'+WID+'\" data-token=\"…\"> 의 값을 실제 토큰으로 바꿔 주세요' + (rawTok ? ' (지금 값: '+rawTok+')' : ''));\n"
               "    var nb=document.createElement('div'); nb.className='s9-token-notice'; nb.setAttribute('role','alert');\n"
               "    nb.style.cssText='margin:12px 16px;padding:12px 14px;border:1px solid #f59e0b;background:#fffbeb;color:#7c2d12;border-radius:10px;font:14px/1.55 Pretendard,\"Noto Sans KR\",system-ui,sans-serif';\n"
               "    nb.innerHTML='<b>페이지 설정 오류 — 회원 토큰이 아직 설정되지 않았습니다.</b><br>아임웹 코드 위젯의 <code>&lt;section id=\"'+WID+'\" data-token=\"…\"&gt;</code> 에서 따옴표 안의 값을 <b>괄호까지 통째로</b> 실제 회원 토큰으로 바꿔 주세요'+(rawTok?' (지금 값: <code>'+rawTok.replace(/[&<>\"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c];})+'</code>)':' (값이 비어 있음)')+'.';\n"
               "    root.insertBefore(nb, root.firstChild);\n"
               "  }\n"
               '})();\n' % (json.dumps(root_id), BRAND, json.dumps(markup, ensure_ascii=False), BRAND))
    os.makedirs(out_dir, exist_ok=True)
    css_path = os.path.join(out_dir, key + '.css'); js_path = os.path.join(out_dir, key + '.js')
    open(css_path, 'w', encoding='utf-8', newline='\n').write('/* S9 포르쉐 정비제원 페이지 — %s (원본 %s · 분리 %s) */\n' % (key, base, today) + css + '\n')
    open(js_path, 'w', encoding='utf-8', newline='\n').write(head + wrapper + script.strip('\n') + '\n')
    return key, root_id, build, len(css), len(script), n_tok


def main(argv):
    out = 'pages'; files = []
    i = 0
    while i < len(argv):
        if argv[i] == '--out': out = argv[i + 1]; i += 2
        else: files.append(argv[i]); i += 1
    if not files:
        print(__doc__); return 1
    rows = []
    for f in sorted(files):
        rows.append(split(f, out))
    for key, rid, build, c, j, n in rows:
        print('%-10s %-26s %-12s css %6d  js %7d  token %d' % (key, rid, build, c, j, n))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
