/* S9 포르쉐 정비제원 — 한 페이지 로더 (2026-12-17 · BMW pages/loader.js 와 같은 방식)
   아임웹 페이지 하나(예: s9a.co.kr/porsche_select)에 아래 2줄만 두면, 주소의 ?series= 값으로 차종 번들을 골라 띄웁니다.
     <section id="s9-porsche-page" data-token="(회원 토큰)"></section>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/porsche@main/pages/loader.js"></script>
   · /porsche_select?series=cayenne → pages/cayenne.css + cayenne.js  (?s=911 · ?series=porsche_macan · ?series=taycan_data · #panamera 도 됨)
   · 차종이 없으면 이 페이지 안에 차종 선택 화면(기존 porsche_select 위젯 디자인 · select.css/select.js)을 띄움 → 카드를 누르면 같은 페이지에 ?series= 가 붙어 열림
   · 그래서 /porsche_select 페이지의 코드 위젯을 이 2줄로 바꾸면 선택 화면과 7개 차종 제원이 한 페이지에서 동작
   · 차종 전용 페이지(/911_data 등)에 두려면 <section id="s9-porsche-page" data-series-fixed="911" data-token="…"> 처럼 고정
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/porsche@main/pages/loader.js */
(function(){
  'use strict';
  var CDN = 'https://cdn.jsdelivr.net/gh/s9aauto/porsche@main/pages/';
  var V='20261217b';   // 고칠 때마다 바꾸면 브라우저가 예전 파일을 붙잡지 않음 (?v=)
  var SERIES = [
    { key:'911',      name:'911' },
    { key:'boxster',  name:'박스터 (718)' },
    { key:'cayman',   name:'카이맨 (718)' },
    { key:'panamera', name:'파나메라' },
    { key:'cayenne',  name:'카이엔' },
    { key:'macan',    name:'마칸' },
    { key:'taycan',   name:'타이칸' }
  ];
  // 다른 표기 → 키 (세대 코드는 한 차종에만 쓰이는 것만 · 981/982/986/987 은 박스터·카이맨 공용이라 뺌)
  var ALIAS = { '718boxster':'boxster', 'boxster718':'boxster', '718cayman':'cayman', 'cayman718':'cayman',
                '996':'911', '997':'911', '991':'911', '992':'911',
                '970':'panamera', '971':'panamera', '9pa':'cayenne', '92a':'cayenne', '958':'cayenne', '9ya':'cayenne',
                '95b':'macan', 'y1a':'taycan', 'y1b':'taycan', 'j1':'taycan' };
  var BY = {}; SERIES.forEach(function(s){ BY[s.key]=s; });   // 차종을 추가하면 여기에 한 줄 + pages/<key>.css|js + select.js 의 porscheModels
  // 주소에서 차종 키 찾기: ?series=cayenne · ?s=911 · ?series=porsche_macan · ?series=taycan_data · #panamera
  function norm(v){
    v=String(v||'').toLowerCase().trim().replace(/^porsche[_\-\s]*/,'').replace(/[_\-\s]*data$/,'').replace(/[^a-z0-9]/g,'');
    if(!v) return '';
    if(BY[v]) return v;
    if(ALIAS[v]) return ALIAS[v];
    return '';
  }
  function pick(){
    var q; try{ q=new URLSearchParams(location.search); }catch(e){ q=null; }
    var fixed=document.querySelector('[data-series-fixed]');   // 차종 전용 페이지: <section id="s9-porsche-page" data-series-fixed="cayenne" …>
    var cand=[fixed&&fixed.getAttribute('data-series-fixed'), q&&q.get('series'), q&&q.get('s'), q&&q.get('model'), (location.hash||'').replace(/^#/,'')];
    for(var i=0;i<cand.length;i++){ var k=norm(cand[i]); if(k) return k; }
    return '';
  }
  var cs=document.currentScript;
  var root=document.getElementById('s9-porsche-page');
  if(!root){ root=document.createElement('section'); root.id='s9-porsche-page'; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  var key=pick();

  // ── 차종 없음: 차종 선택 화면 (기존 porsche_select 위젯 디자인 · pages/select.css + select.js) ──
  if(!key){
    var sl=document.createElement('link'); sl.rel='stylesheet'; sl.href=CDN+'select.css?v='+V; document.head.appendChild(sl);
    var ss=document.createElement('script'); ss.src=CDN+'select.js?v='+V; ss.async=false;
    ss.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">차종 선택 화면을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</div>'; };
    (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(ss, cs?cs.nextSibling:null);
    return;
  }

  // ── 차종 번들 불러오기 ──
  root.id='s9-porsche-'+key+'-page';          // 번들이 찾는 루트 id (data-token 은 같은 요소에 그대로 남음)
  root.setAttribute('data-series', key);
  var link=document.createElement('link'); link.rel='stylesheet'; link.href=CDN+key+'.css?v='+V; document.head.appendChild(link);
  var sc=document.createElement('script'); sc.src=CDN+key+'.js?v='+V; sc.async=false;
  sc.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">정비제원 페이지를 불러오지 못했습니다 ('+key+'). 잠시 후 다시 시도해 주세요.</div>'; };
  (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(sc, cs?cs.nextSibling:null);
})();
