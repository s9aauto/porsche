/* S9 포르쉐 정비제원 페이지 — 911 (jsDelivr 로더용 · 원본 porsche_911_supabase_token_261124.html · 분리 2026-12-17)
   아임웹 코드 위젯: <section id="s9-porsche-911-page" data-token="(회원 토큰)"></section> + 같은 이름의 .css 링크 + 이 파일 (또는 pages/loader.js 한 줄)
   회원 토큰은 이 파일에 없음 — 루트 요소의 data-token(또는 window.S9_MEMBER_TOKEN)에서 읽는다 (토큰 리터럴 3곳 치환)
   수정은 원본 빌더(s9p/build_html.py · 비공개)에서 → 재빌드 → tools/split_loader.py → push → https://purge.jsdelivr.net/gh/s9aauto/porsche@main/pages/911.js */
(function(){
  var ID="s9-porsche-911-page"; var root=document.getElementById(ID);
  if(!root){ root=document.createElement('section'); root.id=ID; var cs=document.currentScript; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  root.classList.add('s9-porsche-page');
  if(!root.getAttribute('data-s9-ready')){ root.innerHTML="<div class=\"s9-layout\">\n    <aside class=\"s9-sidebar\">\n      <div class=\"s9-side-title\">모델 선택</div>\n      <div class=\"s9-gen-list\" id=\"s9GenList\"></div>\n    </aside>\n\n    <main class=\"s9-main\">\n      <section class=\"s9-hero\">\n        <div>\n          <div class=\"s9-eyebrow\" id=\"s9Eyebrow\">PORSCHE · 911 · KR</div>\n          <h1 class=\"s9-title\" id=\"s9Title\">Porsche 911</h1>\n          <div class=\"s9-year\" id=\"s9Year\"></div>\n          <div class=\"s9-action-row\" id=\"s9Actions\"></div>\n        </div>\n        <div>\n          <div class=\"s9-car-art\"><img id=\"s9HeroImage\" alt=\"Porsche 911\"></div>\n          <div class=\"s9-car-cap\" id=\"s9CarCode\">992</div>\n          <div class=\"s9-car-cap\" id=\"s9CarSeries\" style=\"letter-spacing:.12em\">911</div>\n        </div>\n        <div class=\"s9-hero-search\">\n          <h4>통합 검색</h4>\n          <input id=\"s9Keyword\" class=\"s9-hero-input\" type=\"text\" placeholder=\"부품번호 · 부품명 · 작업 · 오일\">\n          <div class=\"s9-hero-flabel\">연료</div>\n          <div class=\"s9-fuel-grid\" id=\"s9FuelGrid\">\n            <button class=\"s9-fuel-btn active\" type=\"button\" data-fuel=\"all\">전체</button>\n          </div>\n          <div class=\"s9-hero-hint\">모델을 선택하면 기본제원·소모품·오일·작업시간·클리닝 정보를 볼 수 있습니다. 품번을 누르면 복사됩니다.</div>\n        </div>\n      </section>\n\n      <section class=\"s9-summary\" id=\"s9Summary\"></section>\n      <div class=\"s9-bar\" id=\"s9Bar\"></div>\n\n      <div class=\"s9-ki-strip s9-hide\" id=\"s9IssueStrip\"></div>\n      <div id=\"s9Browse\" class=\"s9-table-wrap\">\n        <table>\n          <thead><tr>\n            <th>모델</th><th>엔진코드</th><th>배기량</th><th>출력</th><th>연식</th><th>연료</th><th>데이터</th>\n          </tr></thead>\n          <tbody id=\"s9TableBody\"></tbody>\n        </table>\n      </div>\n\n      <div id=\"s9Detail\" class=\"s9-hide\">\n        <div class=\"s9-tabs\" id=\"s9Tabs\"></div>\n        <div id=\"s9Panels\"></div>\n      </div>\n\n      <div id=\"s9Search\" class=\"s9-hits s9-hide\"></div>\n    </main>\n  </div>\n\n  <!-- [v2] 데이터는 Supabase Edge Function(catalog)에서 로드합니다. 외부 JS/jsDelivr 의존 제거 -->"; root.setAttribute('data-s9-ready','1'); }
  // 토큰: 루트의 data-token (없으면 window.S9_MEMBER_TOKEN). 자리표시 글귀('(회원 토큰)'·'여기에_토큰값_입력'·공백·괄호·한글이 든 값)는 토큰으로 보지 않는다 (2026-12-17)
  var rawTok=(root.getAttribute('data-token')||window.S9_MEMBER_TOKEN||'').trim();
  var badTok=!rawTok || /[\s()"'<>]/.test(rawTok) || /[^\x21-\x7e]/.test(rawTok) || /^여기에/.test(rawTok) || rawTok.length<12;
  window.__s9Token=function(){ return badTok ? '' : rawTok; };
  if(badTok){
    var WID=(root.hasAttribute('data-series')||root.hasAttribute('data-series-fixed'))?'s9-porsche-page':ID;   // 로더로 열렸으면 위젯에 적힌 id 는 공용 루트 id
    console.warn('[S9] 회원 토큰이 설정되지 않았습니다 — <section id="'+WID+'" data-token="…"> 의 값을 실제 토큰으로 바꿔 주세요' + (rawTok ? ' (지금 값: '+rawTok+')' : ''));
    var nb=document.createElement('div'); nb.className='s9-token-notice'; nb.setAttribute('role','alert');
    nb.style.cssText='margin:12px 16px;padding:12px 14px;border:1px solid #f59e0b;background:#fffbeb;color:#7c2d12;border-radius:10px;font:14px/1.55 Pretendard,"Noto Sans KR",system-ui,sans-serif';
    nb.innerHTML='<b>페이지 설정 오류 — 회원 토큰이 아직 설정되지 않았습니다.</b><br>아임웹 코드 위젯의 <code>&lt;section id="'+WID+'" data-token="…"&gt;</code> 에서 따옴표 안의 값을 <b>괄호까지 통째로</b> 실제 회원 토큰으로 바꿔 주세요'+(rawTok?' (지금 값: <code>'+rawTok.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];})+'</code>)':' (값이 비어 있음)')+'.';
    root.insertBefore(nb, root.firstChild);
  }
})();
  (function(){
    // [v2] 데이터는 Supabase에서 로드 (내장 DATA/EMBED 제거)
    let DATA = { generations: [], variants: {} };
    // ★ 차종별 설정 — 다른 포르쉐 차종으로 재사용할 때는 이 블록 · S9_CATALOG.series · GEN_IMG 만 바꾸면 됩니다.
    const S9_PAGE = {
      brandShort: 'Porsche',              // 제목 · 수정요청 메일에 붙는 브랜드 표기
      brandKr: '포르쉐',
      eyebrowBrand: 'PORSCHE',
      seriesName: '911',              // 사이드바 · 요약 · 제목
      seriesKr: '911',
      selectLabel: '포르쉐 차종 선택',
      selectUrl: 'https://s9a.co.kr/porsche_select',   // 포르쉐 차종 선택 페이지 주소 (2026-09-20 확정)
      awd: 'auto',                         // 구동방식 판별: 'all' 전 모델 사륜(카이엔·마칸) / 'none' 전 모델 후륜(박스터·카이맨) / 'auto' 오일·용량 데이터로 판별(911·파나메라)
      driveAwd: '사륜구동 (AWD)',
      driveDefault: '후륜구동 (RR)',       // 사륜이 아닌 모델의 구동방식
      mixedDrive: {'porsche_911_992_30carrera_s_4s':1, 'porsche_911_991_30carrera_gts_4gts':1, 'porsche_911_991_30carrera_s_4s':1},   // 엑셀 한 줄에 후륜·사륜이 함께 적힌 모델(예: S · 4S) → '후륜구동 · 사륜구동' 으로 표기
      awdModels: {},   // 사륜 모델 키 목록 — 트랜스퍼·디퍼런셜 행이 없는 전기차는 여기에 있어야 사륜으로 표기된다
      hydPS: {}                           // 유압식 파워스티어링 세대 (예: {porsche_911_xxx:1}) → 소모품에 PS 오일 표시
    };
    window.S9_SRC_LABEL = 's9a.co.kr ' + S9_PAGE.brandKr + ' ' + S9_PAGE.seriesKr + ' 정비제원';   // 수정요청 폼 '출처'
    const S9_CATALOG = {
      functionUrl: "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/catalog",
      series: "porsche_911",
      // 회원 전용 페이지(아임웹 구독자 제한)에만 노출되는 접근 토큰.
      // 배포 전 아래 값을 S9_AI_TEST_TOKEN 시크릿과 동일한 값으로 교체하세요.
      token: (window.__s9Token ? window.__s9Token() : "")
    };
    var S9_LABOR_SEARCH_URL = "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/labor-search"; // 고장수리 서버 검색
    var S9_METHOD_DOCS_URL = "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/method-docs"; // 작업 매뉴얼(PDF) 조회
    var S9_MD={};   // variant_key → {loading, items, at}
    var S9_LABOR_OK=false;
    function s9ApplyLabor(L){
      try{
        if(!L) return false;
        function mapItem(it){ return {job_category:it.category, code:it.code, op_code:it.code, job_name:it.name,
          wt:it.wt, minutes:it.minutes, hours:it.hours, labor_time_h:it.hours,
          related_part_no:'', related_part_category:'', method_url:''}; }
        if(L.common && Array.isArray(L.engines)){
          var gk=(L.generation_key||'');
          var common=(L.common||[]).map(mapItem), n=0;
          function s9MatchEng(v){
            var ec=(v.engine_code||'').toUpperCase();
            var mt=(v.model_type||'').toLowerCase();
            var base=mt.replace(/\([^)]*\)/g,'').replace(/해치백|세단|쿠페|카브리올레|f\/l/g,'').replace(/\s+/g,' ').trim();
            var eng=null;
            L.engines.forEach(function(e){ if(eng||!e.special)return; if(mt.indexOf(String(e.special).toLowerCase())>=0) eng=e; });
            if(!eng) L.engines.forEach(function(e){ if(!eng&&e.model&&(e.model||'').toLowerCase().replace(/\s+/g,' ').trim()===base) eng=e; });
            if(!eng) L.engines.forEach(function(e){ if(eng||e.special)return; var ek=(e.engine||e.key||'').toUpperCase(); if(ek&&ek.indexOf('_')<0&&ec.indexOf(ek)===0) eng=e; });
            return eng;
          }
          for(var k in DATA.variants){ var v=DATA.variants[k]; if(v.generation_key!==gk) continue;
            if(v._wt) continue;
            var eng=s9MatchEng(v);
            v.labor=(v.labor||[]).concat(eng?(eng.items||[]).map(mapItem):[], common); v._wt=1; n++;
          }
          console.log('[S9] 작업시간 동기화 OK ('+gk+' '+n+'종 · 공통 '+L.common.length+'건)'); return n>0;
        }
        var applied=0;
        for(var k2 in DATA.variants){ if(Array.isArray(L[k2])&&!DATA.variants[k2]._wt){ DATA.variants[k2].labor=(DATA.variants[k2].labor||[]).concat(L[k2]); DATA.variants[k2]._wt=1; applied++; } }
        if(applied){ console.log('[S9] 작업시간 동기화 OK (variant '+applied+'종)'); return true; }
        return false;
      }catch(e){ console.warn('[S9] 작업시간 병합 실패', e); return false; }
    }
    function s9MergeOilLabor(){
      try{
        var re=/에어크리너|에어필터|오일필터/;
        for(var k in DATA.variants){ var v=DATA.variants[k]; var L=v.labor||[]; if(!L.length) continue;
          var out=[], merged=false;
          for(var i=0;i<L.length;i++){ var l=L[i];
            var hit=(l.job_category==='엔진오일') && re.test(l.job_name||'');
            if(hit){ if(!merged){ merged=true;
              out.push({job_category:'엔진오일', code:'', op_code:'', job_name:'엔진오일 교환',
                wt:null, minutes:null, hours:1, labor_time_h:1,
                related_part_category:'엔진오일', related_part_no:'', method_url:''}); } }
            else out.push(l);
          }
          if(merged) v.labor=out;
        }
      }catch(e){ console.warn('[S9] 엔진오일 병합 실패', e); }
    }
    // 구동방식 판별 — 모델명 키워드 대신 설정값 또는 오일·용량 데이터(트랜스퍼·앞 디퍼런셜 행은 사륜 모델에만 있다)
    function s9IsAwd(v){ var m=S9_PAGE.awd||'auto'; if((S9_PAGE.awdModels||{})[(v&&v.variant_key)||'']) return true;
      if(m==='map' && /앞·뒤 모터|앞뒤 모터|듀얼 모터|사륜/.test((v&&v.engine_type)||'')) return true;   // 2026-11-12: 전기차는 엔진형식 칸('앞·뒤 모터')으로도 판별 → DB 에 모델만 추가해도 사륜 표기
      if(m==='all') return true; if(m==='none') return false;   // 'map' 은 목록·엔진형식에 없으면 아래 오일·용량 행(앞 디퍼런셜)으로 한 번 더 본다
      var fl=(v&&v.fluids)||[]; for(var i=0;i<fl.length;i++){ if(/트랜스퍼|디퍼런셜 오일 \(앞\)/.test(fl[i].system||'')) return true; } return false; }
    function s9DriveLabel(v){ if((S9_PAGE.mixedDrive||{})[(v&&v.variant_key)||'']) return S9_PAGE.driveDefault+' · '+S9_PAGE.driveAwd;
      return s9IsAwd(v)?S9_PAGE.driveAwd:S9_PAGE.driveDefault; }
    // 오일·용량 탭의 '변속기' 행(spec)에서 포르쉐 변속기 계열을 뽑는다 → 작업명 보정 · 가격표 매칭 공용
    function s9TransSpec(v){ var fl=(v&&v.fluids)||[];
      for(var i=0;i<fl.length;i++){ if(/변속기/.test(fl[i].system||'')) return (fl[i].spec||''); } return ''; }
    function s9TransFamily(v){ var t=s9TransSpec(v); if(!t) return '';
      var n=(t.match(/(\d)\s*단/)||[])[1]||'';            // 'A48.20 (6단 자동)' → 6
      if(/PDK|DKG|듀얼\s?클러치|Dual-?\s?clutch/i.test(t)) return 'PDK'+(n?('-'+n):'');
      if(/수동|Manual/i.test(t)) return 'MANUAL'+(n?('-'+n):'');
      if(/자동|Tiptronic|팁트로닉/i.test(t)) return 'TIPTRONIC'+(n?('-'+n):'');
      return ''; }
    var S9_TRANS_LABEL={'PDK':'PDK','PDK-7':'PDK 7단','PDK-8':'PDK 8단','TIPTRONIC':'팁트로닉 S','TIPTRONIC-5':'팁트로닉 S 5단','TIPTRONIC-6':'팁트로닉 S 6단','TIPTRONIC-8':'팁트로닉 S 8단','MANUAL':'수동변속기','MANUAL-6':'6단 수동','MANUAL-7':'7단 수동'};   // 화면 표기용
    function s9FixAutoTrans(){
      try{
        for(var k in DATA.variants){ var v=DATA.variants[k]; var L=v.labor||[]; var fam=s9TransFamily(v); if(!fam) continue;
          for(var i=0;i<L.length;i++){ var l=L[i];
            if(l.job_category!=='자동변속기' && l.job_category!=='AT') continue;
            var nm=(l.job_name||'');
            if(/PDK|Tiptronic|팁트로닉|수동/i.test(nm)) continue;   // 작업명에 이미 변속기 형식이 있으면 그대로 둔다
            l.job_name_full=nm; var mb_=(nm.match(/MB\s*\d{3}\.\d+/)||[''])[0]; l.job_name='자동변속기 오일 교환'; l.job_tag=(S9_TRANS_LABEL[fam]||fam)+(mb_?' · '+mb_:'');   // 짧은 작업명 + 배지(계열·규격), 표준시간은 DB 값 그대로
          }
        }
      }catch(e){ console.warn('[S9] 자동변속기 보정 실패', e); }
    }
    function s9AddFluidConsumables(){
      try{
        function pno(s){ var m=(s||'').match(/부품번호\s*([0-9A-Z][0-9A-Z ]{6,}[0-9A-Z])/); return m?m[1].trim():''; }
        function grade(f){ return (f.spec||'').trim(); }   // 포르쉐: 엑셀에 적힌 규격을 그대로 표기
        var HYD_PS=S9_PAGE.hydPS||{}; // 유압식 PS 세대만 파워스티어링 오일 포함 (필요 시 S9_PAGE.hydPS 에 세대 키 추가)
        for(var k in DATA.variants){ var v=DATA.variants[k]; var fl=v.fluids||[]; var add=[];
          function find(re){ for(var i=0;i<fl.length;i++){ if(re.test(fl[i].system||'')) return fl[i]; } return null; }
          var eo=find(/엔진오일/);
          if(eo && eo.spec){ add.push({part_category:'엔진오일', part_name:'권장규격 ('+eo.spec+(eo.viscosity?(' '+eo.viscosity):'')+')', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          fl.forEach(function(f){ if(!/디퍼런셜/.test(f.system||'')) return; if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보/.test(f.service_note||'')) return;
            var rear=/뒤|리어|rear/i.test(f.system||''); var g=grade(f);
            add.push({part_category:'디퍼런셜', part_name:(rear?'리어':'프론트')+' 디퍼런셜 오일'+(g?(' ('+g+')'):''), position:null, oem_part_no:pno(f.service_note), aftermarket_part_no:'', buy_url:''}); });
          var at=find(/자동변속기/);
          if(at && at.fluid_name && at.fluid_name!=='-'){ add.push({part_category:'자동변속기오일', part_name:at.fluid_name+(at.spec?(' · '+at.spec):''), position:null, oem_part_no:pno(at.service_note), aftermarket_part_no:'', buy_url:''}); }
          var tc=find(/트랜스퍼/);
          if(tc && tc.fluid_name && tc.fluid_name!=='-' && !/미적용|미확보/.test(tc.service_note||'')){
            add.push({part_category:'트랜스퍼케이스 오일', part_name:tc.fluid_name, position:null, oem_part_no:pno(tc.service_note), aftermarket_part_no:'', buy_url:''}); }
          add.push({part_category:'브레이크액', part_name:'브레이크액 DOT 4', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''});
          if(HYD_PS[v.generation_key]){ add.push({part_category:'파워스티어링 오일', part_name:'파워스티어링 오일', position:null, oem_part_no:'', aftermarket_part_no:'', buy_url:''}); }
          var cl=find(/냉각수/);
          if(cl){ var cnm=(cl.spec||'')||((cl.fluid_name&&cl.fluid_name!=='-')?cl.fluid_name:''); 
            add.push({part_category:'냉각수', part_name:'냉각수'+(cnm?(' ('+cnm+')'):''), position:null, oem_part_no:pno(cl.service_note), aftermarket_part_no:'', buy_url:''}); }
          if(add.length){ var merged=(v.consumables||[]).concat(add);
            var ORD={'엔진오일':0,'에어컨,히터 필터':1,'에어컨, 히터 필터':1,'연료필터':2,'프론트 브레이크':3,'리어 브레이크':4,'디퍼런셜':5,'자동변속기오일':6,'트랜스퍼케이스 오일':7,'브레이크액':8,'파워스티어링 오일':9,'냉각수':10};
            v.consumables = merged.map(function(c,idx){var o=ORD[c.part_category]; return {c:c,i:idx,o:(o==null?11:o)};}).sort(function(a,b){return (a.o-b.o)||(a.i-b.i);}).map(function(x){return x.c;}); }
        }
      }catch(e){ console.warn('[S9] 소모품 추가 실패', e); }
    }
    // [v2] Supabase에서 받은 고장수리 작업시간 페이로드를 병합 후 후처리
    function s9PostProcess(repairList){
      (repairList||[]).forEach(function(L){ if(s9ApplyLabor(L)) S9_LABOR_OK=true; });
      s9MergeOilLabor();
      s9FixAutoTrans();
      s9AddFluidConsumables();
    }
    const FUELKR = {Diesel:'디젤', Petrol:'가솔린', Hybrid:'하이브리드', PHEV:'PHEV', Electric:'전기'};
    // 세대별 히어로 이미지 — 아임웹 CDN 주소를 넣으면 교체됩니다. 비워두면 기본 실루엣이 표시됩니다.
    const GEN_IMG = {
      'porsche_911_992': 'https://cdn.imweb.me/upload/S2021110253d18bba1286f/c77c0cef72cda.png',   // 992 (2019 ~ 현재)
      'porsche_911_991': 'https://cdn.imweb.me/upload/S2021110253d18bba1286f/94d35b5683b8f.png',   // 991 (2012 ~ 2019)
      'porsche_911_997': 'https://cdn.imweb.me/upload/S2021110253d18bba1286f/6ad33aabde18c.png',   // 997 (2005 ~ 2012)
      'porsche_911_996': 'https://cdn.imweb.me/upload/S2021110253d18bba1286f/ab767e441c1ce.png'    // 996 (1998 ~ 2005)
    };
    const S9_PLACEHOLDER_IMG = "data:image/svg+xml;utf8,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%2250%2034%20366%20152%22%20role=%22img%22%20aria-label=%22Hatchback%20silhouette%22%3E%3Cellipse%20cx=%22232%22%20cy=%22174%22%20rx=%22180%22%20ry=%227%22%20fill=%22%230b5d3b%22%20opacity=%22.10%22/%3E%3Cpath%20d=%22M62%20146%20L60%20128%20C60%20116%2068%20110%2082%20106%20L146%2092%20C166%2066%20192%2048%20224%2046%20L308%2044%20C338%2046%20360%2056%20378%2082%20L394%20100%20C402%20106%20406%20114%20406%20126%20L404%20146%20L376%20146%20A33%2033%200%200%200%20310%20146%20L160%20146%20A33%2033%200%200%200%2094%20146%20Z%22%20fill=%22%23f3faf6%22%20stroke=%22%23073f2a%22%20stroke-width=%223%22%20stroke-linejoin=%22round%22/%3E%3Cpath%20d=%22M160%2094%20C176%2072%20198%2056%20226%2054%20L258%2053%20L258%2094%20Z%22%20fill=%22%23dfeee6%22%20stroke=%22%23073f2a%22%20stroke-width=%222%22%20stroke-linejoin=%22round%22/%3E%3Cpath%20d=%22M266%2053%20L306%2052%20C332%2054%20350%2064%20364%2090%20L266%2094%20Z%22%20fill=%22%23dfeee6%22%20stroke=%22%23073f2a%22%20stroke-width=%222%22%20stroke-linejoin=%22round%22/%3E%3Cpath%20d=%22M262%2096%20L262%20142%20M168%2098%20L164%20110%20M90%20118%20L398%20110%22%20fill=%22none%22%20stroke=%22%23073f2a%22%20stroke-width=%221.5%22%20opacity=%22.4%22%20stroke-linecap=%22round%22/%3E%3Cpath%20d=%22M64%20116%20L90%20108%20L86%20118%20L64%20122%20Z%22%20fill=%22%23c7a54b%22/%3E%3Cpath%20d=%22M392%20102%20L404%20110%20L405%20122%20L394%20116%20Z%22%20fill=%22%23c7a54b%22/%3E%3Cg%3E%3Ccircle%20cx=%22127%22%20cy=%22146%22%20r=%2227%22%20fill=%22%23073f2a%22/%3E%3Ccircle%20cx=%22127%22%20cy=%22146%22%20r=%2215%22%20fill=%22%23f3faf6%22%20stroke=%22%23c7a54b%22%20stroke-width=%223%22/%3E%3Ccircle%20cx=%22127%22%20cy=%22146%22%20r=%224%22%20fill=%22%23073f2a%22/%3E%3C/g%3E%3Cg%3E%3Ccircle%20cx=%22343%22%20cy=%22146%22%20r=%2227%22%20fill=%22%23073f2a%22/%3E%3Ccircle%20cx=%22343%22%20cy=%22146%22%20r=%2215%22%20fill=%22%23f3faf6%22%20stroke=%22%23c7a54b%22%20stroke-width=%223%22/%3E%3Ccircle%20cx=%22343%22%20cy=%22146%22%20r=%224%22%20fill=%22%23073f2a%22/%3E%3C/g%3E%3C/svg%3E";
    const TABS = [
      {key:'spec',label:'기본제원'},{key:'issues',label:'트러블노트'},{key:'consumables',label:'소모품'},
      {key:'fluids',label:'오일·용량'},{key:'labor',label:'작업시간·매뉴얼'},{key:'cleaning',label:'클리닝'}
    ];
    const root = document.getElementById('s9-porsche-911-page');
    const S9_VEHICLE_SELECT_URL = S9_PAGE.selectUrl;
    const $ = id => document.getElementById(id);
    const esc = s => (s==null?'':String(s)).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const SHOP_SEARCH_URL = "/search?q=";
    const METHOD_URL = "/search?q=";
    // ── 오일·용량 "수정요청" 수신 설정 ──  URL이 있으면 URL 우선(쿼리로 차량/항목 전달), 없으면 이메일(mailto)
    const S9_FIX_URL   = "";                 // 예: "https://s9academy.imweb.me/inquiry"
    const S9_FIX_EMAIL = "bae6461@naver.com";   // 수신 이메일
    // ── 오일·용량 "수정요청" → 구글폼 연동 ──  폼 제작 후 "미리채우기 링크"에서 주소·entry ID 입력
    const S9_GFORM_URL = "";        // 예: https://docs.google.com/forms/d/e/1FAIpQLSxxxx/viewform
    const S9_GFORM_ENTRY = {        // 자동입력 4개 질문의 entry ID (예: "entry.123456")
      car:    "",   // Q1 차량(자동입력)
      vkey:   "",   // Q2 차량 코드(자동입력)
      system: "",   // Q3 수정 대상 항목(자동입력)
      current:""    // Q4 현재 등록된 값(자동입력)
    };
    // ── 오일·케미컬 가격표 (광명점/광주점), 2026-06-16 기준 ──
    var S9_PRICE = {
      engine:{ grades:['프리미엄 합성유','권장 규격 합성유','합성유','기본'],
        gm:{3:[176000,139000,108000,86000],4:[219000,169000,127000,98000],5:[261000,198000,147000,110000],6:[303000,228000,167000,123000],7:[346000,258000,186000,135000],8:[388000,288000,206000,147000],9:[431000,318000,226000,160000],10:[473000,348000,245000,172000],11:[515000,378000,265000,184000],12:[558000,408000,285000,197000]},
        gj:{3:[152000,123000,95000,84000],4:[188000,149000,112000,97000],5:[224000,175000,129000,110000],6:[260000,202000,146000,124000],7:[296000,228000,163000,137000],8:[332000,254000,180000,150000],9:[368000,280000,197000,163000],10:[404000,306000,214000,176000],11:[440000,332000,231000,190000],12:[476000,359000,248000,203000]} },
      coolant:{ items:[['진공순환식 냉각수 교환작업',55000],['프리미엄 냉각수 8L',96000]], total:166100 },
      // 포르쉐 변속기 오일 가격 — 확정되면 아래 형식으로 추가하세요. 추가 즉시 오일·용량 탭의 '가격표 ▸' 버튼이 켜집니다.
      //   key : 'TIPTRONIC-6' | 'TIPTRONIC-8' | 'PDK-7' | 'PDK-8' | 'MANUAL-6'  (s9TransFamily 가 돌려주는 값)
      //   예) {key:'TIPTRONIC-8',label:'팁트로닉 S 8단',price:0,note:'ATF · 필터 · 교환/레벨링',time:0,method:''}
      trans:[],
      diff:null,       // 리어 디퍼런셜 — 가격 미정(준비중).  예) {oil:0, labor:0, vat:1.1}
      transfer:null,   // 트랜스퍼 케이스 — 가격 미정(준비중).   예) {oil:0, labor:0, total:0}
      ac:{ '1234yf':35000, 'R134a':10000, equip:30000 },
      battery:{ all:[
        ['AGM60',190000,200000],['AGM70',205000,219000],['AGM80',225000,242000],['AGM95',266000,290000],['AGM105',320000,351000],
        ['GB450LS',74000,115000],['54459',77000,118000],['56219',93000,138000],['57820',100000,146000],['59042',120000,170000],
        ['60044',142000,197000],['95R',126000,178000],['64-114',132000,185000],['GB40AL',66000,105000],['GB40R',66000,105000],
        ['GB50L',78000,119000],['GB60R',93000,138000],['GB60AL',93000,138000],['GB80 L/R',100000,146000],['GB90 L/R',107000,155000],
        ['GB100 L/R',120000,170000],['GB120 L/R',157000,215000],['GB150 L',167000,227000],['GB170 L',187000,251000],['GB200 L',216000,286000] ] }
    };

    let state = {gen:null, vk:null, tab:'spec', fuel:'all', view:'browse'};  // gen은 데이터 로드 후 설정
    let index = null;

    const genOf = k => DATA.generations.find(g=>g.generation_key===k) || DATA.generations[0];
    const variantsOf = k => Object.values(DATA.variants).filter(v=>v.generation_key===k)
        .sort((a,b)=>(a.fuel||'').localeCompare(b.fuel||'') || (a.model_type||'').localeCompare(b.model_type||''));
    const heroImgFor = k => GEN_IMG[k] || S9_PLACEHOLDER_IMG;

    function renderGens(){
      $('s9GenList').innerHTML = DATA.generations.map(g=>{
        const yr = (g.title.match(/\((.*)\)/)||[])[1] ? g.year_label : g.year_label;
        return `<button class="s9-gen-btn ${g.generation_key===state.gen?'active':''}" data-g="${g.generation_key}">
          <span class="s9-gen-code">${esc(g.codes)}</span>
          <span class="s9-gen-name">${esc(S9_PAGE.seriesName)} <span class="yr">(${esc(g.year_label)})</span></span>
          <span class="s9-gen-body">${esc(g.body_type)}</span>
        </button>`;}).join('');
      $('s9GenList').querySelectorAll('.s9-gen-btn').forEach(b=>b.onclick=()=>{
        state.gen=b.dataset.g; state.vk=null; state.view='browse';
        $('s9Keyword').value=''; render();
      });
    }

    function renderHero(){
      const g = genOf(state.gen);
      let imgGen = state.gen;
      if(state.view==='detail' && state.vk){ imgGen = DATA.variants[state.vk].generation_key; }
      $('s9HeroImage').src = heroImgFor(imgGen);
      $('s9Title').classList.toggle('s9-long', state.view==='detail' && !!state.vk && (DATA.variants[state.vk].model_type||'').length>14);
      const codeEl=$('s9CarCode'); if(codeEl) codeEl.textContent = (genOf(imgGen).codes.split(' / ')[0]||'');
      if(state.view==='detail' && state.vk){
        const v = DATA.variants[state.vk];
        $('s9Eyebrow').textContent = `${S9_PAGE.eyebrowBrand} · ${S9_PAGE.seriesName.toUpperCase()} ${g.codes} · KR`;
        $('s9Title').textContent = `${S9_PAGE.brandShort} ${v.model_type}`;
        $('s9Year').textContent = `${esc(v.engine_code)} · ${esc(v.model_year)||g.year_label}`;
        $('s9Actions').innerHTML = '<button type="button" class="s9-action-btn s9-back" id="s9BackBtn">← 목록으로</button>' + ' <a class="s9-action-btn" href="' + esc(S9_VEHICLE_SELECT_URL) + '">' + esc(S9_PAGE.selectLabel) + '</a>';
        $('s9BackBtn').onclick=()=>{state.view='browse';state.vk=null;render();};
      } else {
        $('s9Eyebrow').textContent = `${S9_PAGE.eyebrowBrand} · ${S9_PAGE.seriesName.toUpperCase()} · KR`;
        $('s9Title').textContent = state.view==='search' ? `${S9_PAGE.brandShort} ${S9_PAGE.seriesName} 통합검색` : `${S9_PAGE.brandShort} ${g.title}`;
        $('s9Year').textContent = state.view==='search' ? '' : `${esc(g.year_label)}`;
        $('s9Actions').innerHTML = '<a class="s9-action-btn" href="' + esc(S9_VEHICLE_SELECT_URL) + '">' + esc(S9_PAGE.selectLabel) + '</a>';
      }
    }
    function summaryItem(label,val){return `<div class="s9-summary-item"><span class="s9-summary-label">${label}</span><span class="s9-summary-value">${esc(val)||'-'}</span></div>`;}
    function renderSummary(){
      const g = genOf(state.gen);
      let html;
      if(state.view==='detail' && state.vk){
        const v=DATA.variants[state.vk];
        html = summaryItem('엔진코드',v.engine_code)+summaryItem('연료',FUELKR[v.fuel]||v.fuel)
             + summaryItem('배기량',v.capacity_cc?Number(v.capacity_cc).toLocaleString()+' cc':'');
      } else {
        html = summaryItem('차종',S9_PAGE.seriesName)+summaryItem('세대',g.codes)+summaryItem('바디',g.body_type);
      }
      $('s9Summary').innerHTML = html;
    }

    function filteredVariants(){
      let rows = variantsOf(state.gen);
      if(state.fuel!=='all'){
        rows = rows.filter(v=> state.fuel==='Hybrid' ? (v.fuel==='Hybrid'||v.fuel==='PHEV') : (v.fuel||'')===state.fuel);
      }
      return rows;
    }
    function dataPills(v){
      const p=(label,n)=>`<span class="s9-pill ${n?'has':'no'}">${label} ${n||0}</span>`;
      return p('소모품',v.consumables.length)+p('오일',v.fluids.length)+p('작업',v.labor.length)+p('클리닝',v.cleaning.length);
    }
    // 출력 칸: '530마력 (오버부스트 · …)' 처럼 괄호 설명이 길면 숫자는 한 줄, 설명은 아래 작은 글씨로 (2026-10-14 수정요청)
    function s9PowerCell(p){ p=String(p||'').trim(); if(!p) return '-';
      var m=p.match(/^([^(]+?)\s*(\(.+\))$/); if(m&&m[1]) return esc(m[1])+'<span class="s9-pw-note">'+esc(m[2])+'</span>';
      return esc(p); }
    function renderBrowse(){
      const rows = filteredVariants();
      s9RenderIssueStrip();
      $('s9Bar').innerHTML = `<b>${genOf(state.gen).codes}</b> · ${rows.length}개 모델 — 행을 누르면 상세 정보가 열립니다`;
      const tb=$('s9TableBody');
      if(!rows.length){tb.innerHTML=`<tr class="s9-empty-row"><td colspan="7">해당 조건의 모델이 없습니다.</td></tr>`;return;}
      tb.innerHTML = rows.map(v=>`
        <tr class="s9-clickable" data-v="${v.variant_key}">
          <td>${esc(v.model_type)}</td><td>${esc(v.engine_code)||'-'}</td>
          <td>${v.capacity_cc?Number(v.capacity_cc).toLocaleString():'-'}</td>
          <td>${s9PowerCell(v.power)}</td><td>${esc(v.model_year)||'-'}</td>
          <td><span class="s9-fuel-tag s9-fuel-${esc(v.fuel)}">${FUELKR[v.fuel]||esc(v.fuel)||'-'}</span></td>
          <td>${dataPills(v)}</td>
        </tr>`).join('');
      tb.querySelectorAll('tr.s9-clickable').forEach(tr=>tr.onclick=()=>{
        state.vk=tr.dataset.v; state.tab='spec'; state.view='detail'; render();
        root.scrollIntoView({behavior:'smooth',block:'start'});
      });
    }

    function pn(no){return no?`<span class="s9-pn" data-pn="${esc(no)}">${esc(no)}</span>`:'<span class="s9-muted">-</span>';}
    function buyBtn(c){
      if(c.buy_url) return `<a class="s9-buy" href="${esc(c.buy_url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">구매하기</a>`;
      return `<span class="s9-soon" title="구매 링크 준비중" onclick="event.stopPropagation()">준비중</span>`;
    }
    function methodLink(term,url){
      const href = url || (term ? METHOD_URL+encodeURIComponent(term) : '');
      if(!href) return '<span class="s9-muted">-</span>';
      return `<a class="s9-method" href="${esc(href)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">작업방법 ▸</a>`;
    }
    var S9_LB={major:'somo',q:'',open:{},rq:'',remote:[],loading:false,rerr:'',timer:null,seq:0};
    function laborSubOf(l){var c=(l.job_category||'');if(/^\s*\d/.test(c))return null;
      if(c.indexOf('엔진오일')>=0||c.indexOf('오일필터')>=0||c.indexOf('에어크리너')>=0||c.indexOf('에어필터')>=0)return '엔진오일';
      if(c.indexOf('에어컨')>=0||c.indexOf('히터')>=0)return '에어컨필터';
      if(c.indexOf('연료')>=0)return '연료필터';
      if(c.indexOf('브레이크')>=0)return '브레이크';
      if(c.indexOf('변속기')>=0||c.indexOf('디퍼런')>=0||c.indexOf('디퍼렌')>=0||c.indexOf('트랜스퍼')>=0||c.indexOf('기어')>=0)return '기어오일';
      return '기타';}
    function laborMajorOf(l){return laborSubOf(l)?'somo':'gojang';}
    var SOMO_ORDER=['엔진오일','에어컨필터','연료필터','브레이크','기어오일','기타'];
    function laborCounts(v){var s=0,g=0;(v.labor||[]).forEach(function(l){if(laborMajorOf(l)==='somo')s++;else g++;});return {somo:s,gojang:g};}
    function methodSoon(url){return url?('<a class="s9-method" href="'+esc(url)+'" target="_blank" rel="noopener" onclick="event.stopPropagation()">작업방법 ▸</a>'):'<span class="s9-buy-soon">준비중</span>';}
    function s9FixTemplate(v,f){
      var gen=(v&&v.generation_key)?String(v.generation_key).replace(S9_CATALOG.series+'_','').toUpperCase():'';
      var car=S9_PAGE.brandShort+' '+S9_PAGE.seriesName+' '+(gen?gen+' ':'')+((v&&v.model_type)||'')+' '+((v&&v.engine_code)||'');
      var L='\n', BAR='────────────────────';
      var subject='[수정요청] '+car+' - '+(f.system||'');
      var body=''
        +'■ 차량 정보 (자동입력 · 수정하지 마세요)'+L
        +'· 바디: '+(gen||'-')+L
        +'· 모델: '+((v&&v.model_type)||'-')+L
        +'· 엔진: '+((v&&v.engine_code)||'-')+L
        +'· 차량코드: '+((v&&v.variant_key)||'-')+L+L
        +'■ 수정 대상 항목: '+(f.system||'-')+L
        +'■ 현재 등록된 값'+L
        +'· 유종: '+(f.fluid_name||'-')+L
        +'· 스펙·점도: '+([f.spec,f.viscosity].filter(Boolean).join(' ')||'-')+L
        +'· 용량: '+((f.capacity!=null)?(f.capacity+' '+(f.unit||'')):'-')+L
        +'· 비고: '+(f.service_note||'-')+L+L
        +BAR+L
        +'■ 수정 요청 내용 (아래에 작성해 주세요)'+L
        +'· 수정할 항목 (유종 / 스펙·점도 / 용량 / 비고 / 부품번호 중 택): '+L
        +'· 변경할 값: '+L
        +'· 추가 설명: '+L+L
        +'■ 요청자 (선택)'+L
        +'· 이름/연락처: '+L
        +BAR;
      return {subject:subject, body:body, car:car};
    }
    function fixReqBtn(v,f,fi){
      return '<button class="s9-fix" data-fxvk="'+esc((v&&v.variant_key)||'')+'" data-fxfi="'+fi+'" title="수정요청" aria-label="수정요청"></button>';
    }
    function s9won(n){return (n==null||isNaN(n))?'-':Number(n).toLocaleString('ko-KR')+'원';}
    function s9PriceMatch(v,f){
      var sys=(f.system||'');
      if(/엔진오일/.test(sys)){ var cap=parseFloat(f.capacity); if(!cap) return null;
        return {type:'engine', cap:cap, liter:Math.max(3,Math.min(12,Math.ceil(cap)))}; }
      if(/냉각수/.test(sys)) return {type:'coolant'};
      if(/자동변속기/.test(sys)){ var key=s9TransFamily(v);
        if(!key) return null; var it=null;
        for(var i=0;i<S9_PRICE.trans.length;i++){ if(S9_PRICE.trans[i].key===key){it=S9_PRICE.trans[i];break;} }
        return it?{type:'trans', item:it}:null; }
      if(/트랜스퍼/.test(sys)){ if(!S9_PRICE.transfer) return null; if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보/.test(f.service_note||'')) return null; return {type:'transfer'}; }
      if(/디퍼런셜/.test(sys)){ if(!S9_PRICE.diff) return null;
        if(!f.fluid_name||f.fluid_name==='-'||/미적용|미확보|미기재/.test(f.service_note||'')) return null;
        return {type:'diff', grade:(f.spec||''), rear:/뒤|리어/.test(sys)}; }
      if(/에어컨|냉매/.test(sys)){ if(!f.fluid_name && !f.capacity) return null; var gas=/134a/i.test(f.fluid_name||'')?'R134a':'1234yf'; return {type:'ac', gas:gas, cap:parseFloat(f.capacity)||0}; }
      if(/배터리/.test(sys)) return {type:'battery', cap:(/kWh/i.test(f.unit||'')?0:(parseFloat(f.capacity)||0))};   // 고전압 배터리(kWh)를 12V 배터리 Ah 로 읽지 않게
      return null;
    }
    function s9AgmFor(cap){ if(!cap) return null; var ge=null,geN=1e9,mx=null,mxN=-1;
      S9_PRICE.battery.all.forEach(function(r){ var mm=/^AGM(\d+)/i.exec(r[0]); if(!mm) return; var n=+mm[1];
        if(n>=cap && n<geN){geN=n;ge=r[0];} if(n>mxN){mxN=n;mx=r[0];} });
      return ge||mx; }
    function priceCellFluid(v,f,fi){
      if(!s9PriceMatch(v,f)) return '<span class="s9-buy-soon">준비중</span>';
      return '<button class="s9-price" data-vk="'+esc(v.variant_key)+'" data-fi="'+fi+'">가격표 ▸</button>';
    }
    function s9DocEmbed(url){ if(!url) return '';
      var m=url.match(/drive\.google\.com\/file\/d\/([^\/?#]+)/); if(m) return 'https://drive.google.com/file/d/'+m[1]+'/preview';
      m=url.match(/docs\.google\.com\/(presentation|document|spreadsheets)\/d\/([^\/?#]+)/); if(m) return 'https://docs.google.com/'+m[1]+'/d/'+m[2]+'/preview';
      m=url.match(/[?&]id=([^&]+)/); if(m) return 'https://drive.google.com/file/d/'+m[1]+'/preview';
      return url; }
    function s9MethodRow(url){
      if(url && /^https?:/i.test(url)) return '<a class="s9-pm-mlink" href="#" data-doc="'+esc(s9DocEmbed(url))+'">작업방법 보기 \u25b8</a>';
      return '<span class="s9-pm-soon">준비중</span>';
    }
    function s9PriceCard(v,f){
      var mt=s9PriceMatch(v,f); if(!mt) return ''; var P=S9_PRICE, head='', sub='', method=s9MethodRow(((s9MethodFor(v,S9_JOBKEY_BY_CAT[f.system]||'')||{}).url)||''), dual=false, pane;
      function tbl(rows,tot){ return '<table class="s9-ptbl"><tbody>'+rows.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td'+(r[2]?' class="s9-pl"':'')+'>'+(typeof r[1]==='number'?s9won(r[1]):r[1])+'</td></tr>';}).join('')+(tot?('<tr class="s9-ptot"><td>'+esc(tot[0])+'</td><td>'+s9won(tot[1])+'</td></tr>'):'')+'</tbody></table>'; }
      function brNote(br){ return br==='gm' ? '<div class="s9-pm-brnote sep">작업비 · VAT 별도 (제품가 기준)</div>' : '<div class="s9-pm-brnote inc">작업비 포함</div>'; }
      if(mt.type==='engine'){ dual=true; var L=mt.liter; head='엔진오일'; sub='필요 용량 '+mt.cap+'L · '+L+'L 기준가';
        pane=function(br){ var arr=P.engine[br]; return '<table class="s9-ptbl"><thead><tr><th>등급</th><th>가격</th></tr></thead><tbody>'+
          P.engine.grades.map(function(g,i){return '<tr><td>'+esc(g)+'</td><td>'+s9won(arr[L][i])+'</td></tr>';}).join('')+'</tbody></table>'+brNote(br); };
      } else if(mt.type==='coolant'){ head='냉각수'; sub='VAT 포함';
        pane=function(){ return tbl(P.coolant.items.map(function(it){return [it[0],it[1]];}), ['합계',P.coolant.total]); };
      } else if(mt.type==='trans'){ var t=mt.item; head='자동변속기 오일'; sub=t.label+(t.time?(' · '+t.time+'h'):'')+' · 공임 포함'; method=s9MethodRow(t.method||((s9MethodFor(v,'atf')||{}).url||''));
        pane=function(){ var rows=[['공임 포함 가격',t.price]]; if(t.note) rows.push(['구성',esc(t.note),true]); return tbl(rows,null); };
      } else if(mt.type==='diff'){ var oil=P.diff.oil||0, lab=P.diff.labor||0, tot=Math.round((oil+lab)*(P.diff.vat||1));
        head=(mt.rear?'리어':'프론트')+' 디퍼런셜 오일'; sub=(mt.grade?('규격 '+esc(mt.grade)+' · '):'')+'VAT 포함';
        pane=function(){ return tbl([['오일',oil],['작업비용',lab]], ['합계',tot]); };
      } else if(mt.type==='transfer'){ head='트랜스퍼 케이스 오일'; sub='VAT 포함';
        pane=function(){ return tbl([['오일',P.transfer.oil],['작업비용',P.transfer.labor]], ['합계',P.transfer.total]); };
      } else if(mt.type==='ac'){ var rate=P.ac[mt.gas], est=mt.cap?Math.round(rate*mt.cap/100):null; head='에어컨 냉매'; sub=mt.gas+' · '+s9won(rate)+'/100g';
        pane=function(){ var rows=[]; if(mt.cap) rows.push(['충전량 '+mt.cap+'g 기준',est]); rows.push(['장비 사용',P.ac.equip]); return tbl(rows,null); };
      } else if(mt.type==='battery'){ dual=true; head='배터리'; var mName=s9AgmFor(mt.cap);
        sub = mName ? ('차량 사양 '+mt.cap+'Ah → '+mName+' 적용') : '전체 가격 (광명점/광주점)';
        pane=function(br){ var bi=(br==='gm')?1:2; var all=P.battery.all;
          function tb(rows){ return '<table class="s9-ptbl"><thead><tr><th>품명</th><th>가격</th></tr></thead><tbody>'+
            rows.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+s9won(r[bi])+'</td></tr>';}).join('')+'</tbody></table>'; }
          var matched = mName ? all.filter(function(r){return r[0]===mName;}) : [];
          var full = tb(all);
          if(matched.length){ return tb(matched)+
            '<button class="s9-pm-more" data-pmexpand="1"><span class="s9-mc">전체 가격 보기 \u25be</span><span class="s9-me">접기 \u25b4</span></button>'+
            '<div class="s9-pm-full">'+full+'</div>'+brNote(br); }
          return full+brNote(br); };
      }
      var gmPane=pane('gm'), gjPane=(dual?pane('gj'):gmPane);
      var seg='<div class="s9-seg-wrap"><button class="s9-seg on" data-pmtab="gm">광명점</button><button class="s9-seg" data-pmtab="gj">광주점</button></div>';
      var flag=dual?'':'<div class="s9-pm-flag">광명점·광주점 공통 가격입니다.</div>';
      return '<div class="s9-pm-hd"><div class="s9-pm-eyebrow">가격 안내</div><div class="s9-pm-ttl">'+esc(head)+'</div><div class="s9-pm-sub">'+sub+'</div><button class="s9-pm-x" data-pmx="1">\u00d7</button></div>'+
        seg+'<div class="s9-pm-bd">'+flag+
        '<div class="s9-pm-pane on" data-pane="gm">'+gmPane+'</div>'+
        '<div class="s9-pm-pane" data-pane="gj">'+gjPane+'</div>'+
        
        '<div class="s9-pm-note">※ 차량 상태·옵션에 따라 실제 금액은 달라질 수 있습니다. 정확한 견적은 매장에 문의해 주세요.</div></div>';
    }
    var s9pmEl=null;
    function s9EnsurePModal(){ if(s9pmEl) return s9pmEl;
      s9pmEl=document.createElement('div'); s9pmEl.className='s9-pm-ov'; s9pmEl.innerHTML='<div class="s9-pm-card"></div>';
      s9pmEl.addEventListener('click',function(e){ var t=e.target;
        if(t===s9pmEl||(t.getAttribute&&t.getAttribute('data-pmx'))){ s9pmEl.classList.remove('on'); document.body.classList.remove('s9-pm-open'); return; }
        var dl=t.closest&&t.closest('[data-doc]');
        if(dl){ if(e.preventDefault) e.preventDefault(); s9OpenDoc(dl.getAttribute('data-doc'), s9MethodTitleByUrl(dl.getAttribute('data-doc'))); return; }
        var expBtn=t.closest&&t.closest('[data-pmexpand]');
        if(expBtn){ var ec=s9pmEl.querySelector('.s9-pm-card'); if(ec) ec.classList.toggle('s9-exp'); return; }
        var tab=t.getAttribute&&t.getAttribute('data-pmtab');
        if(tab){ var card=s9pmEl.querySelector('.s9-pm-card');
          card.querySelectorAll('[data-pmtab]').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-pmtab')===tab); });
          card.querySelectorAll('[data-pane]').forEach(function(p){ p.classList.toggle('on', p.getAttribute('data-pane')===tab); }); }
      });
      document.body.appendChild(s9pmEl); return s9pmEl; }
    function s9ShowPrice(vk,fi){ var v=DATA.variants[vk]; if(!v) return; var f=v.fluids[fi]; if(!f) return;
      var card=s9PriceCard(v,f); if(!card) return; var el=s9EnsurePModal(); var pc=el.querySelector('.s9-pm-card'); pc.innerHTML=card; pc.classList.remove('s9-exp'); el.classList.add('on'); document.body.classList.add('s9-pm-open'); }
    var s9dvEl=null;
    var S9_PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', S9_PDFJS_WORKER='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    function s9PdfLib(){ if(window.pdfjsLib) return Promise.resolve(window.pdfjsLib); if(window.__s9PdfP) return window.__s9PdfP;
      window.__s9PdfP=new Promise(function(res,rej){ var s=document.createElement('script'); s.src=S9_PDFJS;
        s.onload=function(){ if(window.pdfjsLib){ window.pdfjsLib.GlobalWorkerOptions.workerSrc=S9_PDFJS_WORKER; res(window.pdfjsLib); } else rej(new Error('pdfjs')); };
        s.onerror=function(){ window.__s9PdfP=null; rej(new Error('pdfjs load')); }; document.head.appendChild(s); });
      return window.__s9PdfP; }
    function s9IsPdf(url){ return /\.pdf(\?|#|$)/i.test(url) || /\/storage\/v1\/object\/(sign|public)\//.test(url); }
    function s9EnsureDocViewer(){ if(s9dvEl) return s9dvEl;
      s9dvEl=document.createElement('div'); s9dvEl.className='s9-dv-ov';
      s9dvEl.innerHTML='<div class="s9-dv-box"><div class="s9-dv-bar"><span class="s9-dv-ttl">작업방법</span><span class="s9-dv-r"><a class="s9-dv-open" href="#" target="_blank" rel="noopener">새 창</a><button class="s9-dv-x" data-dvx="1">\u00d7</button></span></div><iframe class="s9-dv-frame" referrerpolicy="no-referrer" allowfullscreen></iframe><div class="s9-dv-pdf" style="display:none"></div></div>';
      s9dvEl.addEventListener('click',function(e){ var t=e.target; if(t.tagName==='IMG'&&t.closest('.s9-dv-step, .s9-dv-srcs')){ e.preventDefault(); e.stopPropagation(); s9OpenLightbox(t.getAttribute('src')); return; } if(t===s9dvEl||(t.getAttribute&&t.getAttribute('data-dvx'))){ s9dvEl.classList.remove('on'); s9dvEl._seq=(s9dvEl._seq||0)+1; var fr=s9dvEl.querySelector('iframe'); if(fr) fr.src='about:blank'; var pv=s9dvEl.querySelector('.s9-dv-pdf'); if(pv) pv.innerHTML=''; } });
      document.body.appendChild(s9dvEl); return s9dvEl; }
    // 문서 뷰어: 구글 문서·일반 주소는 iframe, PDF(Storage 매뉴얼)는 pdf.js 로 페이지 안에 그림 (휴대폰 iframe PDF 문제 회피)
    function s9OpenDoc(url,title){ if(!url) return; var el=s9EnsureDocViewer(); var fr=el.querySelector('iframe'), pv=el.querySelector('.s9-dv-pdf'), ttl=el.querySelector('.s9-dv-ttl'), op=el.querySelector('.s9-dv-open');
      ttl.textContent=title||'작업방법'; op.href=url; op.style.display=''; el.classList.add('on'); var seq=(el._seq=(el._seq||0)+1);
      if(/^structured:/.test(url)){ var it=s9MethodByRef(url); op.style.display='none'; fr.style.display='none'; fr.src='about:blank'; pv.style.display=''; pv.innerHTML=it?s9DocHTML(it):'<div class="s9-dv-msg">내용을 찾지 못했습니다.</div>'; pv.scrollTop=0; return; }
      if(!s9IsPdf(url)){ pv.style.display='none'; pv.innerHTML=''; fr.style.display=''; fr.src=url; return; }
      fr.style.display='none'; fr.src='about:blank'; pv.style.display=''; pv.innerHTML='<div class="s9-dv-msg">매뉴얼을 불러오는 중…</div>';
      s9PdfLib().then(function(lib){ return lib.getDocument({url:url}).promise; }).then(function(pdf){ if(seq!==el._seq) return; pv.innerHTML='';
        var w=Math.max(300, pv.clientWidth-12), dpr=Math.min(window.devicePixelRatio||1, 2), chain=Promise.resolve();
        for(var i=1;i<=pdf.numPages;i++){ (function(n){ chain=chain.then(function(){ if(seq!==el._seq) return; return pdf.getPage(n).then(function(page){ if(seq!==el._seq) return;
          var vp0=page.getViewport({scale:1}), sc=w/vp0.width, vp=page.getViewport({scale:sc*dpr}); var c=document.createElement('canvas'); c.className='s9-dv-page'; c.setAttribute('data-page',n);
          c.width=Math.floor(vp.width); c.height=Math.floor(vp.height); c.style.width=Math.floor(w)+'px'; pv.appendChild(c);
          return page.render({canvasContext:c.getContext('2d'), viewport:vp}).promise; }); }); })(i); }
        return chain; })
      .catch(function(){ if(seq!==el._seq) return; pv.innerHTML='<div class="s9-dv-msg">페이지 안에서 표시할 수 없습니다.<br>오른쪽 위 <b>새 창</b> 버튼으로 열어 주세요.</div>'; });
    }
    var s9fxEl=null;
    function s9EnsureFixModal(){ if(s9fxEl) return s9fxEl;
      s9fxEl=document.createElement('div'); s9fxEl.className='s9-pm-ov s9-fx-ov';
      s9fxEl.innerHTML='<div class="s9-pm-card s9-fx-card"></div>';
      s9fxEl.addEventListener('click',function(e){ var t=e.target;
        if(t===s9fxEl||(t.getAttribute&&t.getAttribute('data-pmx'))){ s9fxEl.classList.remove('on'); document.body.classList.remove('s9-pm-open'); return; }
        if(t.closest&&t.closest('[data-fxcopy]')){ s9FixCopy(); return; }
        if(t.closest&&t.closest('[data-fxsend]')){ s9FixSend(); return; } });
      document.body.appendChild(s9fxEl); return s9fxEl; }
    function s9FixCopyFallback(txt,done){ try{ var t=document.createElement('textarea'); t.value=txt; t.style.position='fixed'; t.style.opacity='0'; document.body.appendChild(t); t.focus(); t.select(); document.execCommand('copy'); document.body.removeChild(t); done&&done(); }catch(e){} }
    function s9FixCopy(){ var ta=s9fxEl&&s9fxEl.querySelector('.s9-fx-ta'); if(!ta) return; var txt='받는사람: '+S9_FIX_EMAIL+'\n\n'+ta.value;
      var done=function(){ var b=s9fxEl.querySelector('[data-fxcopy]'); if(b){ var o=b.textContent; b.textContent='복사됨 ✓'; setTimeout(function(){b.textContent=o;},1500); } };
      try{ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(done,function(){s9FixCopyFallback(txt,done);}); } else s9FixCopyFallback(txt,done); }catch(e){ s9FixCopyFallback(txt,done); } }
    function s9FixSend(){ var ta=s9fxEl&&s9fxEl.querySelector('.s9-fx-ta'); var sub=(s9fxEl&&s9fxEl.getAttribute('data-subject'))||'[수정요청]'; if(!ta) return;
      var href='mailto:'+S9_FIX_EMAIL+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(ta.value);
      try{ window.location.href=href; }catch(e){ try{ window.open(href,'_blank'); }catch(_){} } }
    function s9OpenFix(vk,fi){ var v=DATA.variants[vk]; if(!v) return; var f=v.fluids[fi]; if(!f) return; var tp=s9FixTemplate(v,f);
      var el=s9EnsureFixModal(); el.setAttribute('data-subject', tp.subject);
      var html='<div class="s9-pm-hd"><div class="s9-pm-eyebrow">수정 요청 · 이메일</div><div class="s9-pm-ttl">'+esc(f.system||'')+'</div><div class="s9-pm-sub">'+esc(tp.car)+'</div><button class="s9-pm-x" data-pmx="1">\u00d7</button></div>'
        +'<div class="s9-pm-bd">'
        +'<div class="s9-fx-to">받는사람 · <b>'+esc(S9_FIX_EMAIL)+'</b></div>'
        +'<textarea class="s9-fx-ta" spellcheck="false">'+esc(tp.body)+'</textarea>'
        +'<div class="s9-fx-btns"><button class="s9-fx-b2" data-fxcopy="1">내용 복사</button><button class="s9-fx-b1" data-fxsend="1">메일 앱 열기</button></div>'
        +'<div class="s9-pm-note">메일 앱이 안 열리면 [내용 복사] 후 네이버 메일에 붙여넣어 '+esc(S9_FIX_EMAIL)+' 으로 보내주세요.</div>'
        +'</div>';
      el.querySelector('.s9-fx-card').innerHTML=html; el.classList.add('on'); document.body.classList.add('s9-pm-open'); }
    function bindPrice(){ root.querySelectorAll('.s9-price[data-vk]').forEach(function(b){ if(b.dataset.bound) return; b.dataset.bound='1';
      b.onclick=function(e){ e.stopPropagation(); s9ShowPrice(b.dataset.vk, +b.dataset.fi); }; }); }
    function bindFix(){ root.querySelectorAll('button.s9-fix').forEach(function(b){ if(b.dataset.fbound) return; b.dataset.fbound='1';
      b.addEventListener('click',function(e){ e.preventDefault(); e.stopPropagation(); s9OpenFix(b.getAttribute('data-fxvk'), +b.getAttribute('data-fxfi')); }); }); }
    function laborGroupOrder(v,major){var seen={},list=[];
      (v.labor||[]).forEach(function(l){if(laborMajorOf(l)!==major)return;var g=l.job_category||'기타';if(!seen[g]){seen[g]=1;list.push(g);}});
      if(major==='somo'){list.sort(function(a,b){var la=SOMO_ORDER.indexOf(laborSubOf({job_category:a})||'기타'),lb=SOMO_ORDER.indexOf(laborSubOf({job_category:b})||'기타');if(la!==lb)return la-lb;return a.localeCompare(b,'ko');});}
      else{list.sort(function(a,b){var na=parseInt((a.match(/\d+/)||[999])[0],10),nb=parseInt((b.match(/\d+/)||[999])[0],10);if(na!==nb)return na-nb;return a.localeCompare(b,'ko');});}
      return list;}
    function s9GojangSearch(v,q){
      var my=++S9_LB.seq;
      fetch(S9_LABOR_SEARCH_URL,{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({token:S9_CATALOG.token,series:S9_CATALOG.series,generation_key:v.generation_key,engine_code:v.engine_code,q:q})})
      .then(function(r){return r.json().then(function(d){return {ok:r.ok,st:r.status,d:d};});})
      .then(function(x){ if(my!==S9_LB.seq) return;
        S9_LB.loading=false;
        if(!x.ok||!x.d||x.d.error){ S9_LB.remote=[]; S9_LB.rerr=(x.st===429?'요청이 너무 많습니다. 잠시 후 다시 시도해주세요.':(x.d&&x.d.error)||('오류 '+x.st)); }
        else { S9_LB.remote=x.d.items||[]; S9_LB.rq=q; S9_LB.rerr=''; S9_LB.rcount=x.d.count||S9_LB.remote.length; S9_LB.rtrunc=!!x.d.truncated; }
        laborRefresh(v); })
      .catch(function(e){ if(my!==S9_LB.seq) return; S9_LB.loading=false; S9_LB.remote=[]; S9_LB.rerr='검색 실패: '+(e&&e.message?e.message:e); laborRefresh(v); });
    }
    function gojangAiRow(){
      return '<tr><td colspan="5" style="padding:13px 18px;background:#fafcfb"><button type="button" id="s9LaborAiBtn" class="s9-mini-btn">\uD83E\uDD16 AI 어시스턴트에게 물어보기</button><span class="s9-muted" style="font-size:12px;margin-left:10px">원하는 작업이 안 보이면 AI에게 질문해 보세요</span></td></tr>';
    }
    function gojangTbody(v){
      var q=(S9_LB.q||'').trim();
      if(q.length<2) return '<tr class="s9-empty-row"><td colspan="5">작업명을 2자 이상 입력하면 해당 작업의 표준시간과 매뉴얼이 표시됩니다.<br><span class="s9-muted" style="font-size:12.5px">예: 마운트, 미미, 출력축, 워터펌프, 인젝터</span></td></tr>'+gojangAiRow();
      var MR=s9ManualRows(v,q);
      if(S9_LB.loading) return MR+'<tr class="s9-empty-row"><td colspan="5">검색 중...</td></tr>';
      if(S9_LB.rerr) return '<tr class="s9-empty-row"><td colspan="5">'+esc(S9_LB.rerr)+'</td></tr>'+gojangAiRow();
      var R=S9_LB.remote||[];
      if(!R.length) return MR+(MR?'':'<tr class="s9-empty-row"><td colspan="5">"'+esc(q)+'" 검색 결과가 없습니다.</td></tr>')+gojangAiRow();
      var h=MR,byc={},order=[];
      R.forEach(function(it){var c=it.category||'기타';if(!byc[c]){byc[c]=[];order.push(c);}byc[c].push(it);});
      order.forEach(function(c){
        h+='<tr class="s9-cgrp"><td colspan="5">'+esc(c)+'<span class="s9-grp-cnt">'+byc[c].length+'건</span></td></tr>';
        byc[c].forEach(function(it){
          h+='<tr class="s9-lrow"><td>'+esc(it.name)+(it.code?'<span class="s9-opcode">'+esc(it.code)+'</span>':'')+'</td>'
            +'<td class="s9-time">'+(it.hours!=null?esc(it.hours)+'h':'-')+'</td>'
            +'<td>'+s9GojangMethodCell(v,it)+'</td><td><span class="s9-buy-soon">준비중</span></td>'
            +'<td class="s9-fixcell">'+window.s9TimeBtn(S9_PAGE.brandShort+' '+((v&&v.model_type)||''),((v&&v.engine_code)||''),((v&&v.generation_key)||''),(it.category||''),(it.name||''),(it.hours!=null?it.hours:''))+'</td></tr>';
        });
      });
      if(S9_LB.rtrunc) h+='<tr><td colspan="5" class="s9-muted" style="padding:8px 18px;font-size:12px">총 '+(S9_LB.rcount||R.length)+'건 중 상위 '+R.length+'건 표시 — 검색어를 더 구체적으로 입력하세요</td></tr>';
      return h+gojangAiRow();
    }
    function bindLaborAi(){var ab=$('s9LaborAiBtn');if(ab)ab.onclick=function(){
      window.S9_AI_EXTRA_LABOR=(S9_LB.remote||[]).slice(0,12);
      var q=(S9_LB.q||'').trim();
      window.S9_AI_ASK&&window.S9_AI_ASK(q?('"'+q+'" 작업의 표준 작업시간 알려줘'):'');
    };}
    // ── [작업 매뉴얼] Storage PDF 목록 (Edge Function method-docs · 엔진코드+차대로 자동 매칭) ──
    function s9MethodItems(v){ var m=v&&S9_MD[v.variant_key]; return (m&&m.items)||[]; }
    function s9MethodOk(x){ return !!(x&&(x.url||x.doc)); }
    function s9MethodFor(v,jobKey){ var it=s9MethodItems(v).filter(function(x){ return (!jobKey||x.job_key===jobKey) && s9MethodOk(x); }); return it[0]||null; }
    function s9MethodBtn(it){ if(!s9MethodOk(it)) return ''; return '<a class="s9-method" href="#" data-doc="'+esc(it.url||('structured:'+it.id))+'" data-doc-ttl="'+esc(it.title||'작업방법')+'">작업방법 \u25b8</a>'; }
    function s9JobDisp(l){ var nm=l.job_name||''; var cat=l.job_category||''; var tag=l.job_tag||'';
      if(!l.job_tag){ var mb_=(nm.match(/MB\s*\d{3}(?:\.\d+)+(?:\s*\/\s*\d{3}(?:\.\d+)+)?/)||[''])[0];
        if(/트랜스퍼/.test(cat)&&/교환/.test(nm)){ tag=mb_; nm='트랜스퍼 케이스 오일 교환'; }
        else if(/리어 디퍼런셜|뒤/.test(cat)&&/교환/.test(nm)){ tag=mb_; nm='뒤 디퍼런셜 오일 교환'; }
        else if(/프론트 디퍼런셜|앞/.test(cat)&&/교환/.test(nm)){ tag=mb_; nm='앞 디퍼런셜 오일 교환'; } }
      return esc(nm)+(tag?'<span class="s9-opcode" title="'+esc(l.job_name_full||l.job_name||'')+'">'+esc(tag)+'</span>':''); }
    function s9LaborExtrasCell(v,l){
      var k=S9_JOBKEY_BY_CAT[l.job_category||'']; var it=k?s9MethodFor(v,k):s9MethodByJob(v,(l.job_category||'')+' '+(l.job_name||'')); if(!it) return '<span class="s9-buy-soon">준비중</span>';
      var ref=it.url||('structured:'+it.id); var ex=it.extras&&it.extras.has; var parts=(it.doc&&it.doc.parts)||[];
      if(!ex&&!parts.length) return '<span class="s9-buy-soon">준비중</span>';
      return '<div class="s9-mbtns">'+(ex?'<a class="s9-method" href="#" data-extras="'+esc(ref)+'">특이사항 \u25b8</a>':'')+(parts.length?'<a class="s9-method" href="#" data-parts="'+esc(ref)+'">부품 '+parts.length+' \u25b8</a>':'')+'</div>';
    }
    function s9LaborMethodCell(v,l){
      if(l.method_url) return methodSoon(l.method_url);
      var k=S9_JOBKEY_BY_CAT[l.job_category||'']; var it=k?s9MethodFor(v,k):s9MethodByJob(v,(l.job_category||'')+' '+(l.job_name||''));
      return it?s9MethodBtn(it):'<span class="s9-buy-soon">준비중</span>';
    }
    var S9_MKIND={fluid:'오일류',repair:'고장수리',inspection:'점검·조정'};
    // 오일·용량 탭 시스템명 / 작업시간 분류 → 매뉴얼 job_key (catalog_methods.job_key 와 같은 값이면 그 행에 링크가 붙음)
    var S9_JOBKEY_BY_CAT={'엔진오일':'engine_oil','자동변속기':'atf','자동변속기 오일':'atf','트랜스퍼 케이스':'transfer','디퍼런셜 오일 (앞)':'front_diff','프론트 디퍼런셜':'front_diff','앞 차축 디퍼런셜':'front_diff',
      '디퍼런셜 오일 (뒤)':'rear_diff','리어 디퍼런셜':'rear_diff','냉각수':'coolant','에어컨 냉매':'refrigerant','배터리 용량':'battery','브레이크액':'brake_fluid',
      '프론트 브레이크':'front_brake','리어 브레이크':'rear_brake','에어컨,히터 필터':'cabin_filter','연료필터':'fuel_filter'};
    function s9TransText(v){ return (v&&v.fluids||[]).filter(function(f){ return /자동변속기/.test(f.system||''); }).map(function(f){ return [f.spec,f.fluid_name,f.service_note].filter(Boolean).join(' '); }).join(' '); }
    function s9MethodByJob(v,text){ text=String(text||''); if(!text) return null;
      var it=s9MethodItems(v).filter(function(x){ if(!s9MethodOk(x)||!x.job_match) return false; try{ return new RegExp(x.job_match,'i').test(text); }catch(e){ return false; } }); return it[0]||null; }
    function s9MethodByRef(ref){ var vk=state.vk, m=vk&&S9_MD[vk]; return ((m&&m.items)||[]).filter(function(x){ return x.url===ref || ('structured:'+x.id)===ref; })[0]||null; }
    function s9MethodTitleByUrl(url){ var it=s9MethodByRef(url); return it?it.title:''; }
    function s9FluidSlot(v,f){ return ''; }   // 작업방법은 작업시간·매뉴얼 탭에 모음 (오일·용량 탭·가격표에는 표시하지 않음)
    function s9GojangMethodCell(v,it){ var m=s9MethodByJob(v,(it.category||'')+' '+(it.name||'')); return m?s9MethodBtn(m):'<span class="s9-buy-soon">준비중</span>'; }
        function s9DocHTML(it){ var d=it.doc||{}; var esc_=esc; var h='<div class="s9-dv-doc">';
      if(d.summary) h+='<div>'+esc_(d.summary)+'</div>';
      if((d.warnings||[]).length) h+=d.warnings.map(function(w){ return '<div class="s9-dv-warn">\u26a0 '+esc_(w)+'</div>'; }).join('');
      if((d.specs||[]).length) h+='<h4>규정값</h4><table>'+d.specs.map(function(s){ return '<tr><td>'+esc_(s.name)+'</td><td><b>'+esc_(s.value)+'</b> '+esc_(s.unit||'')+(s.verified?'':' <span class="sm">(미확인)</span>')+'</td></tr>'; }).join('')+'</table>';
      if((d.parts||[]).length) h+='<h4>부품</h4><table>'+d.parts.map(function(p){ return '<tr><td>'+esc_(p.name)+'</td><td>'+esc_(p.part_no||'')+'</td><td>'+esc_(p.qty||'')+'</td></tr>'; }).join('')+'</table>';
      if((d.tools||[]).length) h+='<h4>전용공구</h4><table>'+d.tools.map(function(t){ return '<tr><td>'+esc_(t.name)+'</td><td>'+esc_(t.tool_no||'')+'</td></tr>'; }).join('')+'</table>';
      h+='<h4>작업 단계 ('+(d.steps||[]).length+')</h4>'+(d.steps||[]).map(function(s,i){ return '<div class="s9-dv-step"><b>'+(i+1)+'</b><div style="flex:1;min-width:0">'+esc_(s.text)+(s.caution?'<div class="c">\u26a0 '+esc_(s.caution)+'</div>':'')+(s.photo_url?'<img src="'+esc_(s.photo_url)+'" alt="" loading="lazy">':'')+'</div></div>'; }).join('');
      if((d.source_files||[]).length){ var n0=(d.steps||[]).length; h+='<h4>참고 자료 ('+d.source_files.length+')</h4>'+d.source_files.map(function(f,i){ return '<div class="s9-dv-step"><b>'+(n0+i+1)+'</b><div style="flex:1;min-width:0">'+esc_(f.note||f.name||'')+(f.url?'<img src="'+esc_(f.url)+'" alt="" loading="lazy">':'')+'</div></div>'; }).join(''); }
      h+='<div class="sm" style="margin-top:12px">'+(d.author_name?'작성 '+esc_(d.author_name)+' · ':'')+'구독자 전용 자료 · 외부 공유 금지</div></div>'; return h; }
    function s9MethodListHTML(v){ var items=s9MethodItems(v).filter(s9MethodOk); if(!items.length) return '';
      return '<div class="s9-mlist-hd">작업 매뉴얼<span class="c">'+items.length+'</span></div>'+items.map(function(x){
        var sub=[x.job_label, x.source_doc, (x.pages?x.pages+'쪽':''), x.exclude_note, (x.tools_note?('전용공구: '+x.tools_note):'')].filter(Boolean).join(' · ');
        return '<div class="s9-mlist-row"><span class="s9-mkind s9-mkind-'+esc(x.kind||'fluid')+'">'+esc(S9_MKIND[x.kind]||'매뉴얼')+(x.doc_type==='structured'?' · 자체':'')+'</span><div class="s9-mlist-tx"><b>'+esc(x.title)+'</b>'+(sub?'<div class="s9-mlist-sub">'+esc(sub)+'</div>':'')+'</div>'+s9MethodBtn(x)+'</div>'; }).join(''); }
    function s9MethodRefresh(v){
      root.querySelectorAll('[data-mslot]').forEach(function(el){ el.innerHTML=s9MethodBtn(s9MethodFor(v,el.getAttribute('data-mslot'))); });
      root.querySelectorAll('[data-mlist]').forEach(function(el){ el.innerHTML=s9MethodListHTML(v); });
      laborRefresh(v);
    }
    function s9LoadMethods(v){
      if(!v || v.fuel==='Electric') return; var vk=v.variant_key, m=S9_MD[vk];
      if(m && (m.loading || (m.items && Date.now()-m.at<50*60*1000))) return;   // 50분 캐시 (열람 주소는 1시간 유효)
      S9_MD[vk]={loading:true, items:null, at:Date.now()};
      var g=genOf(v.generation_key)||{};
      fetch(S9_METHOD_DOCS_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:S9_CATALOG.token, series:S9_CATALOG.series, engine_code:v.engine_code||'', codes:g.codes||'', model_type:v.model_type||'', trans:s9TransText(v)})})
        .then(function(r){ return r.ok?r.json():{items:[]}; })
        .then(function(d){ S9_MD[vk]={loading:false, items:(d&&d.items)||[], synonyms:(d&&d.synonyms)||[], at:Date.now()}; if(state.view==='detail'&&state.vk===vk) s9MethodRefresh(v); })
        .catch(function(){ S9_MD[vk]={loading:false, items:[], at:0}; });
    }
    // ── [매뉴얼] 고장수리 화면 — 매뉴얼 작업 행 (작업시간·작업방법·특이사항·수정요청), 동의어 표로 검색어 맞춤 ──
    function s9Norm(s){ return String(s||'').toLowerCase().replace(/[\s\-_·,./()]/g,''); }
    function s9SynTokens(v,q){ var m=v&&S9_MD[v.variant_key]; var syn=(m&&m.synonyms)||[]; var nq=s9Norm(q); var out={}; out[nq]=1;
      syn.forEach(function(r){ var sl=s9Norm(r.slang), sts=String(r.standards||'').split(',').map(s9Norm).filter(Boolean);
        if(sl && nq.indexOf(sl)>=0){ sts.forEach(function(t){ out[t]=1; out[nq.replace(sl,t)]=1; }); }
        sts.forEach(function(t){ if(t && nq.indexOf(t)>=0){ out[sl]=1; } }); });
      return Object.keys(out).filter(function(t){ return t.length>=2; }); }
    function s9ManualMatch(v,it,q){ if(!q) return true; var toks=s9SynTokens(v,q); var hay=s9Norm([it.title,it.keywords,it.job_label,it.job_key].join(' '));
      var re_=null; try{ re_=it.job_match?new RegExp(it.job_match,'i'):null; }catch(e){}
      return toks.some(function(t){ return hay.indexOf(t)>=0 || (re_&&re_.test(t)); }); }
    function s9ExtrasHTML(it){ var x=it.extras||{}; var h='<div class="s9-dv-doc s9-dv-ex">';
      if((x.warnings||[]).length) h+='<h4>주의사항</h4>'+x.warnings.map(function(w){ return '<div class="s9-dv-warn">\u26a0 '+esc(w)+'</div>'; }).join('');
      if((x.specs||[]).length) h+='<h4>규정값</h4><table>'+x.specs.map(function(s){ return '<tr><td>'+esc(s.name)+'</td><td><b>'+esc(s.value)+'</b> '+esc(s.unit||'')+(s.verified===false?' <span class="sm">(미확인)</span>':'')+'</td></tr>'; }).join('')+'</table>';
      if((x.tools||[]).length) h+='<h4>전용공구</h4><table>'+x.tools.map(function(t){ return '<tr><td>'+esc(t.name)+'</td><td>'+esc(t.tool_no||'')+'</td></tr>'; }).join('')+'</table>';
      if(x.exclude_note) h+='<h4>적용 예외</h4><div>'+esc(x.exclude_note)+'</div>';
      if(x.labor_note) h+='<h4>작업시간 비고</h4><div>'+esc(x.labor_note)+'</div>';
      return h+'</div>'; }
    // ── 사진 확대 보기 (작업방법·원본 자료의 사진을 누르면 전체 화면, 한 번 더 누르면 실제 크기) ──
    var s9lbEl=null;
    function s9EnsureLightbox(){ if(s9lbEl) return s9lbEl; s9lbEl=document.createElement('div'); s9lbEl.className='s9-lb-ov';
      s9lbEl.innerHTML='<div class="s9-lb-bar"><a class="s9-lb-open" href="#" target="_blank" rel="noopener">새 창</a><button type="button" class="s9-lb-x">닫기 \u00d7</button></div><div class="s9-lb-body"><img alt=""></div>';
      s9lbEl.addEventListener('click',function(e){ var t=e.target; if(t.classList.contains('s9-lb-x')||t===s9lbEl||t.classList.contains('s9-lb-body')){ s9lbEl.classList.remove('on','zoom'); s9lbEl.querySelector('img').src=''; return; } if(t.tagName==='IMG'){ s9lbEl.classList.toggle('zoom'); } });
      document.body.appendChild(s9lbEl); return s9lbEl; }
    function s9OpenLightbox(src){ if(!src) return; var el=s9EnsureLightbox(); el.querySelector('img').src=src; el.querySelector('.s9-lb-open').href=src; el.classList.remove('zoom'); el.classList.add('on'); el.scrollTop=0; }
    function s9OpenParts(ref){ var it=s9MethodByRef(ref); if(!it) return; var ps=(it.doc&&it.doc.parts)||[]; var el=s9EnsureDocViewer(); var fr=el.querySelector('iframe'), pv=el.querySelector('.s9-dv-pdf'), ttl=el.querySelector('.s9-dv-ttl'), op=el.querySelector('.s9-dv-open');
      ttl.textContent=(it.title||'')+' · 부품'; op.style.display='none'; fr.style.display='none'; fr.src='about:blank'; pv.style.display='';
      pv.innerHTML='<div class="s9-dv-doc"><table><thead><tr><th>부품명</th><th>품번</th><th>수량</th></tr></thead><tbody>'+ps.map(function(p){ return '<tr><td>'+esc(p.name||'')+'</td><td>'+esc(p.part_no||'')+'</td><td>'+esc(p.qty||'')+'</td></tr>'; }).join('')+'</tbody></table><div class="sm" style="margin-top:10px">품번은 매뉴얼 작성자가 적은 값입니다. 구매는 소모품 탭의 구매 링크를 이용하세요.</div></div>'; pv.scrollTop=0; el.classList.add('on'); el._seq=(el._seq||0)+1; }
    function s9OpenExtras(ref){ var it=s9MethodByRef(ref); if(!it) return; var el=s9EnsureDocViewer(); var fr=el.querySelector('iframe'), pv=el.querySelector('.s9-dv-pdf'), ttl=el.querySelector('.s9-dv-ttl'), op=el.querySelector('.s9-dv-open');
      ttl.textContent=(it.title||'')+' · 특이사항'; op.style.display='none'; fr.style.display='none'; fr.src='about:blank'; pv.style.display=''; pv.innerHTML=s9ExtrasHTML(it); pv.scrollTop=0; el.classList.add('on'); el._seq=(el._seq||0)+1; }
    function s9ManualRow(v,it){ var ref=it.url||('structured:'+it.id); var ex=it.extras&&it.extras.has;
      var mBtn=(s9MethodOk(it)?'<a class="s9-method" href="#" data-doc="'+esc(ref)+'" data-doc-ttl="'+esc(it.title||'')+'">작업방법 \u25b8</a>':'<span class="s9-buy-soon">준비중</span>');
      var parts=(it.doc&&it.doc.parts)||[]; var xBtn='<div class="s9-mbtns">'+(ex?'<a class="s9-method" href="#" data-extras="'+esc(ref)+'">특이사항 \u25b8</a>':'<span class="s9-buy-soon">준비중</span>')+(parts.length?'<a class="s9-method" href="#" data-parts="'+esc(ref)+'">부품 '+parts.length+' \u25b8</a>':'')+'</div>';
      var ap=(it.doc&&it.doc.applies)||[]; var tgt=ap.length?ap.slice(0,4).map(function(a){ return [a.engine,a.chassis].filter(Boolean).join(' · '); }).filter(Boolean).join(', ')+(ap.length>4?' 외':''):(it.job_label||'-');
      var upd=(it.doc&&it.doc.reviewed_at)?String(it.doc.reviewed_at).slice(0,10):'';
      var lt=it.labor_time_h; if(lt==null||lt===''){ var sp=((it.extras&&it.extras.specs)||[]).filter(function(x){ return /^작업\s*시간$/.test(String(x.name||'').trim()); })[0]; if(sp&&isFinite(parseFloat(sp.value))) lt=parseFloat(sp.value); }
      var hrs=(lt!=null&&lt!=='')?(esc(lt)+'h'):'-';
      return '<tr class="s9-lrow s9-mrow"><td>'+esc(it.title)+'<span class="s9-mbadge">'+esc((S9_MKIND[it.kind]||'매뉴얼')+(it.doc_type==='structured'?' · 자체':' · 캡처'))+'</span></td>'
        +'<td class="s9-time">'+hrs+'</td><td>'+mBtn+'</td><td>'+xBtn+'</td>'
        +'<td class="s9-fixcell">'+window.s9TimeBtn(S9_PAGE.brandShort+' '+((v&&v.model_type)||''),((v&&v.engine_code)||''),((v&&v.generation_key)||''),(it.job_label||'매뉴얼'),(it.title||''),(lt!=null?lt:''))+'</td></tr>'; }
    function s9ManualRows(v,q){ var items=s9MethodItems(v).filter(function(x){ return s9MethodOk(x) && s9ManualMatch(v,x,q); }); if(!items.length) return '';
      return '<tr class="s9-mhead"><td colspan="5">'+(q?'매뉴얼 작업':'이 차량 매뉴얼 작업')+' <span class="s9-grp-cnt">'+items.length+'건</span></td></tr>'+items.map(function(x){ return s9ManualRow(v,x); }).join(''); }
    function laborTbody(v){
      if(S9_LB.major==='gojang') return gojangTbody(v);
      var nq=(S9_LB.q||'').toLowerCase().replace(/\s+/g,'');
      var groups=laborGroupOrder(v,S9_LB.major), byg={};
      (v.labor||[]).forEach(function(l){if(laborMajorOf(l)!==S9_LB.major)return;var g=l.job_category||'기타';(byg[g]=byg[g]||[]).push(l);});
      function match(l){return !nq||[l.job_category,l.job_name,l.related_part_category,l.related_part_no,l.code,l.op_code].filter(Boolean).join(' ').toLowerCase().replace(/\s+/g,'').indexOf(nq)>=0;}
      var any=false,h='';
      groups.forEach(function(g){
        var items=(byg[g]||[]).filter(match); if(!items.length)return; any=true;
        var open=nq?true:((g in S9_LB.open)?S9_LB.open[g]:(S9_LB.major==='somo'));
        h+='<tr class="s9-grp" data-grp="'+esc(g)+'"><td colspan="5"><span class="s9-grp-ar">'+(open?'▾':'▸')+'</span>'+esc(g)+'<span class="s9-grp-cnt">'+items.length+'건</span></td></tr>';
        if(open){items.forEach(function(l){
          var mk=S9_JOBKEY_BY_CAT[l.job_category||'']; var mit=mk?s9MethodFor(v,mk):s9MethodByJob(v,(l.job_category||'')+' '+(l.job_name||'')); var mh=(mit&&mit.labor_time_h!=null&&mit.labor_time_h!=='')?mit.labor_time_h:null;
          var showH=(mh!=null)?mh:l.labor_time_h;   // 매뉴얼에 작업시간이 있으면 매뉴얼 값이 우선
          h+='<tr class="s9-lrow"><td>'+s9JobDisp(l)+(l.related_part_no?'<span class="s9-opcode">'+esc(l.related_part_no)+'</span>':'')+'</td>'
            +'<td class="s9-time">'+(showH!=null?esc(showH)+'h':'-')+(mh!=null?'<span class="s9-mbadge" title="매뉴얼에 적힌 작업시간'+(l.labor_time_h!=null&&String(l.labor_time_h)!==String(mh)?' (표준 '+esc(l.labor_time_h)+'h)':'')+'">매뉴얼</span>':'')+'</td>'
            +'<td>'+s9LaborMethodCell(v,l)+'</td><td>'+s9LaborExtrasCell(v,l)+'</td>'+'<td class="s9-fixcell">'+window.s9TimeBtn(S9_PAGE.brandShort+' '+((v&&v.model_type)||''), ((v&&v.engine_code)||''), ((v&&v.generation_key)||''), (l.job_category||''), (mh!=null?(mit.title||l.job_name||''):(l.job_name||'')), (showH!=null?showH:''))+'</td></tr>';
        });}
      });
      if(!any)return '<tr class="s9-empty-row"><td colspan="5">'+((S9_LB.major==='gojang'&&!S9_LABOR_OK&&!nq)?'작업시간(고장수리) 데이터를 불러오지 못했습니다. 잠시 후 새로고침(Ctrl+F5) 해주세요.':'검색 결과가 없습니다.')+'</td></tr>';
      return h;
    }
    function bindLaborGrp(v){var p=$('s9Panels');if(!p)return;
      p.querySelectorAll('.s9-grp[data-grp]').forEach(function(tr){tr.onclick=function(){var g=tr.getAttribute('data-grp');var cur=(g in S9_LB.open)?S9_LB.open[g]:(S9_LB.major==='somo');S9_LB.open[g]=!cur;laborRefresh(v);};});}
    function laborHead(){ return '<tr><th>작업명</th><th>표준시간</th><th>작업방법</th><th>특이사항</th><th>수정요청</th></tr>'; }
    function laborRefresh(v){var h=$('s9LaborHead');if(h)h.innerHTML=laborHead();var b=$('s9LaborBody');if(b){b.innerHTML=laborTbody(v);bindLaborGrp(v);bindPN();bindLaborAi();}}
    function nod(m){return `<table><tbody><tr class="s9-empty-row"><td colspan="7">${m}</td></tr></tbody></table>`;}
    // ── S9 트러블노트(이 세대의 알려진 문제·해결) — known-issues Edge Function (catalog_known_issues 테이블) ──
    var S9_ISSUES_URL = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/known-issues';
    var S9_ISSUES = [];          // 이 시리즈의 published 항목
    var S9_KI_OPEN = false;      // 목록 화면 띠 펼침 상태
    function s9IssueApplies(it, v){
      if(!v) return true;
      if(it.generation_key && it.generation_key!==v.generation_key) return false;
      if(it.fuel && it.fuel!==v.fuel) return false;
      var ec=it.engine_codes||[];
      if(ec.length){
        var mine=String(v.engine_code||'').toUpperCase().split(/[\s,\/]+/).filter(Boolean);
        if(!ec.some(function(c){ c=String(c).toUpperCase(); return mine.some(function(m){ return m===c||m.indexOf(c)===0; }); })) return false;
      }
      return true;
    }
    var S9_ITEM_BASE = 'https://s9a.co.kr/porsche_item/?idx=';   // 포르쉐 상품 페이지. product_url 에 숫자(idx)만 적어도 주소가 됨
    function s9IssueUrl(it){ var u=String(it.product_url||'').trim(); if(!u) return ''; if(/^\d+$/.test(u)) return S9_ITEM_BASE+u; if(/^idx=\d+$/i.test(u)) return S9_ITEM_BASE+u.replace(/^idx=/i,''); if(/^\/?porsche_item/i.test(u)) return 'https://s9a.co.kr/'+u.replace(/^\//,''); return u; }      // 상품 버튼: 상품 주소가 있을 때만
    function s9IssuesForGen(gk){ return S9_ISSUES.filter(function(it){ return !it.generation_key||it.generation_key===gk; }); }
    function s9IssuesForModel(v){ return v?S9_ISSUES.filter(function(it){ return s9IssueApplies(it,v); }):[]; }
    function s9IssueCard(it, v){
      var codes=(it.fault_codes||[]).map(function(c){ return '<span class="s9-ki-code">'+esc(c)+'</span>'; }).join('');
      var tags='';
      if(it.coding_required) tags+='<span class="s9-ki-tag cod">코딩 필요</span>';
      if(it.level) tags+='<span class="s9-ki-tag lv-'+esc(it.level)+'">'+esc(it.level)+'</span>';
      if(it.source) tags+='<span class="s9-ki-tag'+(/S9/i.test(it.source)?' s9':'')+'">'+esc(it.source)+'</span>';
      var scope=[]; if((it.engine_codes||[]).length) scope.push('엔진 '+it.engine_codes.join(', ')); if(it.fuel) scope.push(FUELKR[it.fuel]||it.fuel);
      if(scope.length) tags+='<span class="s9-ki-tag">'+esc(scope.join(' · '))+'</span>';
      var rows=[['증상',it.symptoms],['원인',it.cause],['해결',it.solution],['코딩',it.coding_required?it.coding_note:''],['비고',it.note]].filter(function(r){ return r[1]; });
      var foot='';
      var url=s9IssueUrl(it);
      if(url) foot+='<a class="s9-buy" href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(it.product_name||'해결 상품 보기')+' ▸</a>';
      else if(it.product_name) foot+='<span class="s9-soon" title="상품 준비중">'+esc(it.product_name)+' 준비중</span>';
      if(it.case_url) foot+='<a class="s9-ki-more" href="'+esc(it.case_url)+'" target="_blank" rel="noopener">자세히 보기</a>';   // 정비사례(입고 기록) 글
      if(it.labor_hours!=null) foot+='<span class="s9-time">작업 '+esc(it.labor_hours)+'h</span>';
      return '<div class="s9-ki-card'+(v&&s9IssueApplies(it,v)?' hit':'')+'" data-ki="'+esc(it.id)+'"><div class="s9-ki-head"><span class="s9-ki-title">'+esc(it.title)+'</span>'+codes+tags+'</div>'
        +'<dl class="s9-ki-body">'+rows.map(function(r){ return '<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>'; }).join('')+'</dl>'
        +(foot?'<div class="s9-ki-foot">'+foot+'</div>':'')+'</div>';
    }
    function s9IssuesPanel(v){
      var list=s9IssuesForModel(v);
      if(!list.length) return '<div class="s9-ki-empty">이 모델에 등록된 트러블노트가 없습니다.</div>';
      return '<div class="s9-ki-panel">'+list.map(function(it){ return s9IssueCard(it,v); }).join('')+'</div>';
    }
    function s9RenderIssueStrip(){
      var el=$('s9IssueStrip'); if(!el) return;
      var list=s9IssuesForGen(state.gen);
      if(!list.length){ el.innerHTML=''; el.classList.add('s9-hide'); return; }
      el.classList.remove('s9-hide'); el.classList.toggle('open', S9_KI_OPEN);
      var g=(DATA.generations||[]).find(function(x){ return x.generation_key===state.gen; }); var code=g?String(g.codes||'').split(' / ')[0]:'';
      el.innerHTML='<button type="button">⚠ '+(code?esc(code)+' 트러블노트':'이 세대의 트러블노트')+' <span class="n">'+list.length+'</span><span class="ar">'+(S9_KI_OPEN?'접기 ▴':'펼치기 ▾')+'</span></button>'
        +'<div class="s9-ki-list">'+list.map(function(it){ return s9IssueCard(it,null); }).join('')+'</div>';
      el.querySelector('button').onclick=function(){ S9_KI_OPEN=!S9_KI_OPEN; s9RenderIssueStrip(); };
    }
    async function s9LoadIssues(){
      try{
        var res=await fetch(S9_ISSUES_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:s9GetToken(),series:S9_CATALOG.series})});
        var payload=await res.json();
        if(!res.ok||payload.error) throw new Error(payload.error||('HTTP '+res.status));
        S9_ISSUES=Array.isArray(payload.items)?payload.items:[];
      }catch(err){ console.warn('[S9] 알려진 문제 로드 실패', err); S9_ISSUES=[]; }
      index=null;            // 통합 검색 색인에 알려진 문제 포함
      if(state.view==='browse') s9RenderIssueStrip(); else if(state.view==='detail') renderDetail();
    }
    function panelHTML(key,v){
      if(key==='issues') return s9IssuesPanel(v);
      if(key==='spec'){
        const rows=[['모델',v.model_type],['엔진코드',v.engine_code],['연료',FUELKR[v.fuel]||v.fuel],
          ['배기량',v.capacity_cc?Number(v.capacity_cc).toLocaleString()+' cc':null],
          [(v.fuel==='Electric'?'배터리·모터':'엔진형식'),v.engine_type],['기통',v.cylinders],['최고출력',v.power],
          ['변속기',s9TransSpec(v)],['구동방식',s9DriveLabel(v)],
          ['연식',v.model_year]].filter(r=>r[1]);
        return `<div class="s9-table-wrap"><table><tbody>${rows.map(r=>`<tr><td class="s9-spec-th">${r[0]}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table></div><div class="s9-mlist" data-mlist>${s9MethodListHTML(v)}</div>`;
      }
      if(key==='consumables'){
        if(!v.consumables.length) return nod('등록된 소모품 정보가 없습니다.');
        return `<div class="s9-table-wrap"><table><thead><tr><th>분류</th><th>부품명</th><th>OEM 품번</th><th>구매</th></tr></thead><tbody>${
          v.consumables.map(c=>`<tr><td>${esc(c.part_category)}</td><td>${esc(c.part_name)}</td><td>${pn(c.oem_part_no)}</td><td>${buyBtn(c)}</td></tr>`).join('')}</tbody></table></div>`;
      }
      if(key==='fluids'){
        if(!v.fluids.length) return nod('등록된 오일·용량 정보가 없습니다.');
        return `<div class="s9-table-wrap"><table><thead><tr><th>시스템</th><th>유종</th><th>스펙/점도</th><th>용량</th><th>가격</th><th>비고</th><th>수정요청</th></tr></thead><tbody>${
          v.fluids.map((f,fi)=>`<tr><td>${esc(f.system)}</td><td>${esc(f.fluid_name)||'-'}</td>
          <td>${[f.spec,f.viscosity].filter(Boolean).map(esc).join(' / ')||'-'}</td>
          <td>${f.capacity!=null?`<span class="s9-time">${esc(f.capacity)} ${esc(f.unit)||''}</span>`:'<span class="s9-muted">-</span>'}</td>
          <td style="text-align:center">${priceCellFluid(v,f,fi)}${s9FluidSlot(v,f)}</td>
          <td class="s9-muted">${esc(f.service_note)||'-'}</td>
          <td class="s9-fixcell">${window.s9FixBtn(v.variant_key, (S9_PAGE.brandShort+" "+v.model_type+" ("+(v.engine_code||'')+")"), f.system, (f.fluid_name||''), ([f.spec,f.viscosity].filter(Boolean).join(" / ")), (f.capacity!=null?((f.capacity+" "+(f.unit||'')).trim()):''))}</td></tr>`).join('')}</tbody></table></div>`;
      }
      if(key==='labor'){
        const cc=laborCounts(v);
        return `<div class="s9-lb-top">
            <div class="s9-lb-tog">
              <button type="button" class="s9-lb-major ${S9_LB.major==='somo'?'on':''}" data-major="somo">소모품 <span class="c">${cc.somo}</span></button>
              <button type="button" class="s9-lb-major ${S9_LB.major==='gojang'?'on':''}" data-major="gojang">고장수리 <span class="c">검색</span></button>
            </div>
            <input id="s9LaborSearch" class="s9-inline-search" type="text" placeholder="${S9_LB.major==='gojang'?'작업명을 검색하면 해당 작업시간만 표시됩니다':'작업그룹·작업명·작업코드로 검색'}" value="${esc(S9_LB.q)}">
            ${S9_LB.major==='gojang'?'':'<div class="s9-lb-exp"><button type="button" class="s9-lb-xp" data-xp="open">전체 펼치기</button><button type="button" class="s9-lb-xp" data-xp="close">전체 접기</button></div>'}
          </div>
          <div class="s9-table-wrap"><table class="s9-labor-tbl"><colgroup><col style="width:44%"><col style="width:12%"><col style="width:14%"><col style="width:18%"><col style="width:12%"></colgroup><thead id="s9LaborHead">${laborHead()}</thead>
          <tbody id="s9LaborBody">${laborTbody(v)}</tbody></table></div>`;
      }
      if(key==='cleaning'){
        const rows=v.cleaning||[];
        const body = rows.length ? rows.map(c=>`<tr>
            <td>${esc(c.content)}</td>
            <td class="s9-time">${c.labor_time_h!=null&&c.labor_time_h!==''?esc(c.labor_time_h)+'h':'-'}</td>
            <td>${c.cost!=null&&c.cost!==''?esc(c.cost):'<span class="s9-muted">-</span>'}</td>
            <td>${methodLink(c.content,c.method_url)}</td><td class="s9-fixcell">${window.s9TimeBtn(S9_PAGE.brandShort+" "+v.model_type, (v.engine_code||''), "", "클리닝", (c.content||''), (c.labor_time_h!=null?c.labor_time_h:''))}</td></tr>`).join('')
          : `<tr class="s9-empty-row"><td colspan="5">클리닝 작업 데이터는 준비 중입니다.</td></tr>`;
        return `<div class="s9-table-wrap"><table><thead><tr><th>작업내용</th><th>작업시간</th><th>작업비용</th><th>작업방법</th><th>수정요청</th></tr></thead><tbody>${body}</tbody></table></div>`;
      }
    }
    function renderDetail(){
      const v=DATA.variants[state.vk];
      const counts={spec:'',issues:s9IssuesForModel(v).length,consumables:v.consumables.length,fluids:v.fluids.length,labor:v.labor.length,cleaning:v.cleaning.length};
      $('s9Bar').innerHTML = `<b>${esc(S9_PAGE.brandShort)} ${esc(v.model_type)}</b> · ${esc(v.engine_code)} · ${FUELKR[v.fuel]||esc(v.fuel)}`;
      $('s9Tabs').innerHTML = TABS.map(t=>`<button class="s9-tab ${state.tab===t.key?'on':''}" data-t="${t.key}">${t.label}${counts[t.key]!==''?`<span class="c">${counts[t.key]}</span>`:''}</button>`).join('');
      $('s9Panels').innerHTML = TABS.map(t=>`<div class="s9-panel ${state.tab===t.key?'on':''}" data-p="${t.key}">${panelHTML(t.key,v)}</div>`).join('');
      $('s9Tabs').querySelectorAll('.s9-tab').forEach(b=>b.onclick=()=>{
        state.tab=b.dataset.t;
        $('s9Tabs').querySelectorAll('.s9-tab').forEach(x=>x.classList.toggle('on',x.dataset.t===state.tab));
        $('s9Panels').querySelectorAll('.s9-panel').forEach(x=>x.classList.toggle('on',x.dataset.p===state.tab));
        bindPN();
      });
      const ls=$('s9LaborSearch');
      if(ls) ls.addEventListener('input',()=>{ S9_LB.q=ls.value;
        if(S9_LB.major==='gojang'){
          clearTimeout(S9_LB.timer); var q=ls.value.trim(); S9_LB.seq++;
          if(q.length<2){ S9_LB.remote=[]; S9_LB.rq=''; S9_LB.loading=false; S9_LB.rerr=''; laborRefresh(v); return; }
          S9_LB.loading=true; S9_LB.rerr=''; laborRefresh(v);
          S9_LB.timer=setTimeout(function(){ s9GojangSearch(v,q); },350);
        } else laborRefresh(v); });
      $('s9Panels').querySelectorAll('.s9-lb-major').forEach(b=>b.onclick=()=>{ if(S9_LB.major!==b.dataset.major){ S9_LB.major=b.dataset.major; S9_LB.q=''; S9_LB.open={}; renderDetail(); } });
      $('s9Panels').querySelectorAll('.s9-lb-xp').forEach(b=>b.onclick=()=>{ laborGroupOrder(v,S9_LB.major).forEach(g=>S9_LB.open[g]=(b.dataset.xp==='open')); laborRefresh(v); });
      bindLaborGrp(v);
      bindLaborAi();
      bindPN();
      bindPrice();
      bindFix();
      s9LoadMethods(v);
    }
    function bindPN(){
      root.querySelectorAll('.s9-pn[data-pn]').forEach(el=>{
        if(el.dataset.bound) return; el.dataset.bound='1';
        el.onclick=(e)=>{
          e.stopPropagation();
          if(navigator.clipboard) navigator.clipboard.writeText(el.dataset.pn);
          const t=el.textContent; el.classList.add('copied'); el.textContent='복사됨';
          setTimeout(()=>{el.classList.remove('copied');el.textContent=t;},900);
        };
      });
    }

    function buildIndex(){
      index=[];
      Object.values(DATA.variants).forEach(v=>{
        const base={vk:v.variant_key,gen:v.generation_key,model:v.model_type,engine:v.engine_code,fuel:v.fuel};
        v.consumables.forEach(c=>index.push({...base,kind:'소모품',tab:'consumables',
          text:[c.part_category,c.part_name,c.position,c.oem_part_no,c.aftermarket_part_no].filter(Boolean).join(' '),
          render:`${esc(c.part_category)} · ${esc(c.part_name)} ${pn(c.oem_part_no)} ${buyBtn(c)}`}));
        v.fluids.forEach(f=>index.push({...base,kind:'오일',tab:'fluids',
          text:[f.system,f.fluid_name,f.spec,f.viscosity].filter(Boolean).join(' '),
          render:`${esc(f.system)} · ${esc(f.fluid_name)||''} ${[f.spec,f.viscosity].filter(Boolean).map(esc).join(' / ')} ${f.capacity!=null?'· <span class="s9-time">'+esc(f.capacity)+esc(f.unit||'')+'</span>':''}`}));
        v.labor.forEach(l=>index.push({...base,kind:'작업',tab:'labor',
          text:[l.job_category,l.job_name,l.related_part_category,l.related_part_no].filter(Boolean).join(' '),
          render:`[${esc(l.job_category)}] ${esc(l.job_name)} ${l.related_part_no?pn(l.related_part_no):''} · <span class="s9-time">${esc(l.labor_time_h)}h</span>`}));
        s9IssuesForModel(v).forEach(it=>index.push({...base,kind:'트러블노트',tab:'issues',
          text:[it.title,(it.fault_codes||[]).join(' '),it.symptoms,it.product_name].filter(Boolean).join(' '),
          render:`${esc(it.title)} ${(it.fault_codes||[]).map(c=>'<span class="s9-ki-code">'+esc(c)+'</span>').join('')}${s9IssueUrl(it)?' <a class="s9-buy" href="'+esc(s9IssueUrl(it))+'" target="_blank" rel="noopener" onclick="event.stopPropagation()">해결 상품 ▸</a>':''}`}));
        (v.cleaning||[]).forEach(c=>index.push({...base,kind:'클리닝',tab:'cleaning',
          text:[c.content,c.cost].filter(Boolean).join(' '),
          render:`${esc(c.content)} · <span class="s9-time">${esc(c.labor_time_h)}h</span> · ${esc(c.cost)||''}`}));
      });
    }
    const norm = s => (s||'').toLowerCase().replace(/\s+/g,'');
    function hl(html,q){
      const nq=norm(q); if(!nq) return html;
      return html.replace(/>([^<]+)</g,(m,txt)=>{
        if(norm(txt).includes(nq)){
          const re=new RegExp('('+q.trim().replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s*')+')','ig');
          return '>'+txt.replace(re,'<mark>$1</mark>')+'<';
        } return m;
      });
    }
    function renderSearch(q){
      if(!index) buildIndex();
      const nq=norm(q);
      const hits=index.filter(it=>norm(it.text).includes(nq)||norm(it.model).includes(nq)||norm(it.engine).includes(nq));
      const sv=$('s9Search');
      const models=new Set(hits.map(h=>h.vk));
      $('s9Bar').innerHTML = `<b>통합 검색</b> · "${esc(q)}" — ${hits.length}건 · ${models.size}개 모델`;
      if(!hits.length){sv.innerHTML=`<div class="s9-hit-line s9-muted" style="padding:30px 0;text-align:center">"${esc(q)}" 검색 결과가 없습니다.</div>`;return;}
      sv.innerHTML = hits.slice(0,300).map((h,i)=>`
        <div class="s9-hit" data-i="${i}">
          <div class="s9-hit-top"><span class="s9-hit-model">${esc(h.model)}</span>
            <span class="s9-hit-gen">${esc(h.engine)} · ${esc(genOf(h.gen).codes)}</span>
            <span class="s9-hit-kind">${h.kind}</span></div>
          <div class="s9-hit-line">${hl(h.render,q)}</div>
        </div>`).join('') + (hits.length>300?`<div class="s9-hit-line s9-muted" style="padding:12px 0">상위 300건만 표시됩니다. 검색어를 더 구체적으로 입력하세요.</div>`:'');
      sv.querySelectorAll('.s9-hit').forEach((el,i)=>el.onclick=()=>{
        const h=hits[i]; state.gen=h.gen; state.vk=h.vk; state.tab=h.tab; state.view='detail';
        $('s9Keyword').value=''; render(); root.scrollIntoView({behavior:'smooth',block:'start'});
      });
      bindPN();
    }

    function render(){
      renderGens(); renderHero(); renderSummary();
      $('s9Browse').classList.toggle('s9-hide', state.view!=='browse');
      $('s9Detail').classList.toggle('s9-hide', state.view!=='detail');
      $('s9Search').classList.toggle('s9-hide', state.view!=='search');
      if(state.view!=='browse'){ var ks=$('s9IssueStrip'); if(ks) ks.classList.add('s9-hide'); }
      if(state.view==='browse') renderBrowse();
      else if(state.view==='detail') renderDetail();
    }

    let timer;
    $('s9Keyword').addEventListener('input',e=>{
      const val=e.target.value;
      clearTimeout(timer);
      timer=setTimeout(()=>{
        if(val.trim()){ state.view='search'; render(); renderSearch(val); }
        else { state.view='browse'; render(); }
      },140);
    });
    function renderFuelButtons(){
      const have = new Set(Object.values(DATA.variants).map(v=>(v.fuel==='PHEV'?'Hybrid':v.fuel)).filter(Boolean));
      const list = [['all','전체']].concat([['Petrol','가솔린'],['Diesel','디젤'],['Hybrid','하이브리드'],['Electric','전기']].filter(f=>have.has(f[0])));
      if(!list.some(f=>f[0]===state.fuel)) state.fuel='all';
      const grid = $('s9FuelGrid');
      grid.classList.toggle('s9-odd', list.length%2===1);
      grid.innerHTML = list.map(f=>`<button class="s9-fuel-btn ${state.fuel===f[0]?'active':''}" type="button" data-fuel="${f[0]}">${f[1]}</button>`).join('');
      grid.querySelectorAll('.s9-fuel-btn').forEach(b=>b.onclick=()=>{
        grid.querySelectorAll('.s9-fuel-btn').forEach(x=>x.classList.remove('active'));
        b.classList.add('active'); state.fuel=b.dataset.fuel;
        if(state.view==='browse') renderBrowse();
      });
    }
    renderFuelButtons();
    $('s9HeroImage').src = S9_PLACEHOLDER_IMG;

    // ── [v2] Supabase 카탈로그 로드 → 병합 → 최초 렌더 ──
    function s9GetToken(){
      // [v2.1] 입력창 제거: 회원 전용 페이지에 내장된 토큰 사용
      return (S9_CATALOG.token || '').trim();
    }
    function s9BootMsg(msg){
      var el = $('s9GenList');
      if(el) el.innerHTML = '<div style="padding:22px 26px;font-size:13px;color:#f7dfa0;line-height:1.6">'+esc(msg)+'</div>';
    }
    async function s9Boot(retry){
      var token = s9GetToken();
      if(!token || token==='여기에_토큰값_입력'){ s9BootMsg('페이지 설정 오류: 관리자에게 문의하세요. (토큰 미설정)'); return; }
      s9BootMsg('정비제원 데이터를 불러오는 중...');
      try{
        var res = await fetch(S9_CATALOG.functionUrl, {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify({ token: token, series: S9_CATALOG.series })
        });
        var payload = await res.json();
        if(!res.ok || payload.error){
          if(res.status === 401){
            throw new Error('접근 권한 오류 — 페이지 내 토큰 설정을 확인하세요.');
          }
          throw new Error(payload.error || ('HTTP '+res.status));
        }
        DATA = payload.data || { generations:[], variants:{} };
        if(!DATA.generations.length){ s9BootMsg('등록된 차량 데이터가 없습니다.'); return; }
        s9PostProcess(payload.repair_labor);
        state.gen = DATA.generations[0].generation_key;
        index = null;           // 검색 인덱스 재생성 유도
        renderFuelButtons();
        render();
        s9LoadIssues();
        console.log('[S9] Supabase 카탈로그 로드 OK — 모델 '+Object.keys(DATA.variants).length+'종');
      }catch(err){
        console.warn('[S9] 카탈로그 로드 실패', err);
        s9BootMsg('데이터 로드 실패: '+(err && err.message ? err.message : err)+' — 새로고침 후 다시 시도하세요.');
      }
    }
    // ── [AI] 현재 화면 컨텍스트를 AI 모듈에 제공 (선택 차량의 오일/소모품/작업시간 원본 포함) ──
    root.addEventListener('click',function(e){ var pp=e.target&&e.target.closest&&e.target.closest('a.s9-method[data-parts]'); if(pp){ e.preventDefault(); e.stopPropagation(); s9OpenParts(pp.getAttribute('data-parts')); return; } var x=e.target&&e.target.closest&&e.target.closest('a.s9-method[data-extras]'); if(x){ e.preventDefault(); e.stopPropagation(); s9OpenExtras(x.getAttribute('data-extras')); return; } var a=e.target&&e.target.closest&&e.target.closest('a.s9-method[data-doc]'); if(a){ e.preventDefault(); e.stopPropagation(); s9OpenDoc(a.getAttribute('data-doc'), a.getAttribute('data-doc-ttl')||''); } }, true);   // 캡처 단계: 행 클릭 처리보다 먼저
    window.S9_AI_GET_CTX = function(){
      var SER=S9_PAGE.brandKr+' '+S9_PAGE.seriesKr;
      try{
        var c = { series:SER };
        if(state.gen){ var g=(DATA.generations||[]).filter(function(x){return x.generation_key===state.gen;})[0]; if(g) c.generation=(g.codes||'')+(g.year_label?(' ('+g.year_label+')'):''); }
        if(state.view==='detail' && state.vk && DATA.variants[state.vk]){
          var v=DATA.variants[state.vk];
          c.model=S9_PAGE.brandShort+' '+(v.model_type||''); c.engine_code=v.engine_code||''; c.fuel=v.fuel||''; c.model_year=v.model_year||'';
          c.fluids=(v.fluids||[]).map(function(f){ return { system:f.system||'', name:f.fluid_name||'',
            spec:[f.spec,f.viscosity].filter(Boolean).join(' / '),
            capacity:(f.capacity!=null?(f.capacity+' '+(f.unit||'')).trim():''), note:f.service_note||'' }; });
          c.consumables=(v.consumables||[]).slice(0,60).map(function(x){ return { category:x.part_category||'', name:x.part_name||'', part_no:x.oem_part_no||'' }; });
          c._labor=v.labor||[];
        }
        return c;
      }catch(e){ return { series:SER }; }
    };
    s9Boot();
  })();

  /* ============================================================
   * 7시리즈 공통 수정요청 모듈 (Formspree → mailto 폴백)
   *  · s9FixBtn : 오일·용량 탭 (연필 아이콘) — 용량/유종·스펙/기타
   *  · s9TimeBtn: 작업시간·클리닝 탭 (시계 아이콘) — 정확함/너무 김/너무 짧음
   * ============================================================ */
  (function(){
    function esc0(s){ return (''+s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
    var GOLD='#8a6d2f';
    var EVOFF='flex:1;padding:9px 0;border:1px solid #d7dee2;border-radius:7px;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var EVON='flex:1;padding:9px 0;border:1px solid '+GOLD+';border-radius:7px;background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var SENDST='padding:9px 18px;border-radius:7px;border:1px solid '+GOLD+';background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var CANCELST='padding:9px 18px;border-radius:7px;border:1px solid #d7dee2;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var S9_REQ_EMAIL='bae6461@naver.com';
    var S9_FORMSPREE='https://formspree.io/f/xjgqrvln';
    var freq={model:'',sys:'',fl:'',spec:'',cap:'',typeSel:null}, fov, fSendOk=false;
    function fToast(){
      var t=document.getElementById('s9treqtoast');
      if(!t){ t=document.createElement('div'); t.id='s9treqtoast'; t.className='s9-treq-toast'; document.body.appendChild(t); }
      t.textContent='\u2713 \uc218\uc815\uc694\uccad\uc774 \uc811\uc218\ub418\uc5c8\uc2b5\ub2c8\ub2e4. \uac10\uc0ac\ud569\ub2c8\ub2e4.';
      t.classList.add('show'); clearTimeout(t._tm); t._tm=setTimeout(function(){t.classList.remove('show');},2600);
    }
    function buildModal(){
      fov=document.createElement('div'); fov.className='s9-treq-ov';
      fov.innerHTML='<div class="s9-treq-modal"><div class="h">\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad</div>'
        +'<div class="sub" id="s9fctx"></div><div class="bd">'
        +'<label>\uc5b4\ub5a4 \uc815\ubcf4\uac00 \uc798\ubabb\ub410\ub098\uc694?</label>'
        +'<div class="s9-treq-eval" id="s9ftype">'
        +'<button type="button" data-v="\uc6a9\ub7c9 \uc624\ub958" style="'+EVOFF+'">\uc6a9\ub7c9 \uc624\ub958</button>'
        +'<button type="button" data-v="\uc720\uc885\u00b7\uc2a4\ud399 \uc624\ub958" style="'+EVOFF+'">\uc720\uc885\u00b7\uc2a4\ud399 \uc624\ub958</button>'
        +'<button type="button" data-v="\uae30\ud0c0" style="'+EVOFF+'">\uae30\ud0c0</button></div>'
        +'<label>\uc62c\ubc14\ub978 \uac12 (\uc120\ud0dd)</label>'
        +'<input id="s9fval" type="text" placeholder="\uc608: 8.5L \ub610\ub294 Porsche A40" style="width:100%;box-sizing:border-box;padding:9px 11px;border:1px solid #d7dee2;border-radius:7px;font-family:inherit;font-size:14px;outline:none;margin-bottom:16px">'
        +'<label>\ucf54\uba58\ud2b8 (\uc120\ud0dd)</label><textarea id="s9fcmt" placeholder="\ucd94\uac00\ub85c \uc804\ub2ec\ud560 \ub0b4\uc6a9\uc774 \uc788\uc73c\uba74 \uc801\uc5b4\uc8fc\uc138\uc694"></textarea>'
        +'</div><div class="s9-treq-f">'
        +'<button type="button" id="s9fsend" style="'+SENDST+';opacity:.5;cursor:not-allowed">\uc804\uc1a1</button>'
        +'<button type="button" id="s9fcancel" style="'+CANCELST+'">\ucde8\uc18c</button></div></div>';
      document.body.appendChild(fov);
      var close=function(){ fov.classList.remove('on'); };
      fov.addEventListener('click',function(e){ if(e.target===fov) close(); });
      fov.querySelector('#s9fcancel').onclick=close;
      var val=fov.querySelector('#s9fval'), send=fov.querySelector('#s9fsend');
      function setSend(ok){ fSendOk=ok; send.setAttribute('style', SENDST+';opacity:'+(ok?'1':'.5')+';cursor:'+(ok?'pointer':'not-allowed')); }
      function upd(){ setSend(!!(freq.typeSel || val.value.trim())); }
      var tb=fov.querySelectorAll('#s9ftype button');
      tb.forEach(function(b){ b.onclick=function(){ var on=freq.typeSel===b.dataset.v; tb.forEach(function(x){x.setAttribute('style',EVOFF);}); if(!on){ b.setAttribute('style',EVON); freq.typeSel=b.dataset.v; } else freq.typeSel=null; upd(); }; });
      val.addEventListener('input',upd);
      send.onclick=function(){
        if(!fSendOk) return;
        var cmt=fov.querySelector('#s9fcmt').value.trim();
        var subj='[\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad] '+freq.model+' - '+freq.sys;
        var body='\u25a0 \uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad\n\n\ubaa8\ub378: '+freq.model+'\n\uc2dc\uc2a4\ud15c: '+freq.sys+'\n\uc720\uc885: '+(freq.fl||'-')+'\n\ud604\uc7ac \uac12: '+(freq.spec||'-')+(freq.cap?(' / '+freq.cap):'')+'\n\uc624\ub958 \uc720\ud615: '+(freq.typeSel||'-')+'\n\uc62c\ubc14\ub978 \uac12: '+(val.value.trim()||'-')+'\n\ucf54\uba58\ud2b8: '+(cmt||'-')+'\n\n\u2014 s9a.co.kr \uc815\ube44\uc81c\uc6d0 \ud398\uc774\uc9c0\uc5d0\uc11c \uc790\ub3d9 \uc791\uc131\ub428';
        fetch(S9_FORMSPREE,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
          _subject:subj, '\uc720\ud615':'\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad', '\ubaa8\ub378':freq.model, '\uc2dc\uc2a4\ud15c':freq.sys, '\uc720\uc885':(freq.fl||'-'),
          '\ud604\uc7ac\uac12':((freq.spec||'-')+(freq.cap?(' / '+freq.cap):'')), '\uc624\ub958\uc720\ud615':(freq.typeSel||'-'),
          '\uc62c\ubc14\ub978\uac12':(val.value.trim()||'-'), '\ucf54\uba58\ud2b8':(cmt||'-'), '\ucd9c\ucc98':(window.S9_SRC_LABEL||'s9a.co.kr \uc815\ube44\uc81c\uc6d0')
        })}).then(function(r){ if(r.ok){ close(); fToast(); } else { throw 0; } })
          .catch(function(){ window.location.href='mailto:'+S9_REQ_EMAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body); close(); });
      };
      fov._reset=function(){ tb.forEach(function(x){x.setAttribute('style',EVOFF);}); val.value=''; fov.querySelector('#s9fcmt').value=''; setSend(false); };
    }
    function openFreq(b){
      if(!fov) buildModal();
      freq.model=b.getAttribute('data-model')||''; freq.sys=b.getAttribute('data-sys')||'';
      freq.fl=b.getAttribute('data-fl')||''; freq.spec=b.getAttribute('data-spec')||'';
      freq.cap=b.getAttribute('data-cap')||''; freq.typeSel=null;
      fov.querySelector('#s9fctx').innerHTML='<b>'+esc0(freq.model)+'</b><br><b>'+esc0(freq.sys)+'</b>'+(freq.fl?(' \u00b7 '+esc0(freq.fl)):'')+(freq.spec?('<br>\ud604\uc7ac: '+esc0(freq.spec)):'')+(freq.cap?(' \u00b7 '+esc0(freq.cap)):'');
      fov._reset();
      fov.classList.add('on');
    }
    var PEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
    window.s9FixBtn=function(vk,model,sys,fl,spec,cap){
      return '<button type="button" class="s9-freq" title="\uc624\uc77c\u00b7\uc6a9\ub7c9 \uc218\uc815\uc694\uccad"'
        +' data-model="'+esc0(model)+'" data-sys="'+esc0(sys)+'" data-fl="'+esc0(fl)+'" data-spec="'+esc0(spec)+'" data-cap="'+esc0(cap)+'">'+PEN+'</button>';
    };
    document.addEventListener('click', function(e){
      var b=e.target&&e.target.closest?e.target.closest('.s9-freq'):null;
      if(b){ e.stopPropagation(); openFreq(b); }
    });
  })();

  (function(){
    var S9_REQ_EMAIL = 'bae6461@naver.com';
    var S9_FORMSPREE = 'https://formspree.io/f/xjgqrvln';
    var S9_REQ_FN = 'https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/labor-request'; // Supabase 접수(승인 대시보드 연동)
    var S9_REQ_TOKEN = (window.__s9Token ? window.__s9Token() : "");
    var S9_REQ_SERIES = 'porsche_911';
    function esc(s){return (s==null?'':String(s)).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
    var GOLD='#8a6d2f';
    var EVOFF='flex:1;padding:9px 0;border:1px solid #d7dee2;border-radius:7px;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var EVON ='flex:1;padding:9px 0;border:1px solid '+GOLD+';border-radius:7px;background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:block;visibility:visible;opacity:1';
    var SENDST='padding:9px 18px;border-radius:7px;border:1px solid '+GOLD+';background:'+GOLD+';color:#fff;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var CANCELST='padding:9px 18px;border-radius:7px;border:1px solid #d7dee2;background:#fff;color:#374151;font-family:inherit;font-size:13px;cursor:pointer;display:inline-block;visibility:visible';
    var CLK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    window.s9TimeBtn=function(model,engine,gen,cat,job,time){
      return '<button type="button" class="s9-treq" title="\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad"'
        +' data-model="'+esc(model)+'" data-engine="'+esc(engine)+'" data-gen="'+esc(gen)+'"'
        +' data-cat="'+esc(cat)+'" data-job="'+esc(job)+'" data-time="'+esc(time)+'">'+CLK+'</button>';
    };
    var ov, sendOk=false, cur={};
    function toast(msg){
      var t=document.getElementById('s9treqtoast');
      if(!t){ t=document.createElement('div'); t.id='s9treqtoast'; t.className='s9-treq-toast'; document.body.appendChild(t); }
      t.textContent=msg; t.classList.add('show'); clearTimeout(t._tm); t._tm=setTimeout(function(){t.classList.remove('show');},2600);
    }
    function build(){
      ov=document.createElement('div'); ov.className='s9-treq-ov'; ov.style.display='none';
      ov.innerHTML='<div class="s9-treq-modal"><div class="h">\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad</div>'
        +'<div class="sub" id="s9tctx"></div><div class="bd">'
        +'<label>\ud45c\uc2dc\ub41c \uc2dc\uac04\uc740\u2026</label>'
        +'<div class="s9-treq-eval" id="s9teval">'
        +'<button type="button" data-v="\uc815\ud655\ud568" style="'+EVOFF+'">\uc815\ud655\ud568</button>'
        +'<button type="button" data-v="\ub108\ubb34 \uae40" style="'+EVOFF+'">\ub108\ubb34 \uae40</button>'
        +'<button type="button" data-v="\ub108\ubb34 \uc9e7\uc74c" style="'+EVOFF+'">\ub108\ubb34 \uc9e7\uc74c</button></div>'
        +'<label>\uc815\ud655\ud55c \uc2dc\uac04 (\uc120\ud0dd)</label>'
        +'<div class="s9-treq-hr"><input type="number" id="s9thr" step="0.1" min="0" placeholder="#"><span>\uc2dc\uac04(h)</span></div>'
        +'<label>\ucf54\uba58\ud2b8 (\uc120\ud0dd)</label><textarea id="s9tcmt" placeholder="\ucd94\uac00\ub85c \uc804\ub2ec\ud560 \ub0b4\uc6a9\uc774 \uc788\uc73c\uba74 \uc801\uc5b4\uc8fc\uc138\uc694"></textarea>'
        +'</div><div class="s9-treq-f">'
        +'<button type="button" id="s9tsend" style="'+SENDST+';opacity:.5;cursor:not-allowed">\uc804\uc1a1</button>'
        +'<button type="button" id="s9tcancel" style="'+CANCELST+'">\ucde8\uc18c</button></div></div>';
      document.body.appendChild(ov);
      var close=function(){ ov.style.display='none'; };
      ov.addEventListener('click',function(e){ if(e.target===ov) close(); });
      ov.querySelector('#s9tcancel').onclick=close;
      var hr=ov.querySelector('#s9thr'), send=ov.querySelector('#s9tsend');
      var setSend=function(ok){ sendOk=ok; send.setAttribute('style', SENDST+';opacity:'+(ok?'1':'.5')+';cursor:'+(ok?'pointer':'not-allowed')); };
      var upd=function(){ setSend(!!(cur.evalSel || (hr.value!=='' && parseFloat(hr.value)>=0))); };
      var tb=ov.querySelectorAll('#s9teval button');
      tb.forEach(function(b){ b.onclick=function(){ var on=cur.evalSel===b.dataset.v; tb.forEach(function(x){x.setAttribute('style',EVOFF);}); if(!on){ b.setAttribute('style',EVON); cur.evalSel=b.dataset.v; } else cur.evalSel=null; upd(); }; });
      hr.addEventListener('input',upd);
      send.onclick=function(){
        if(!sendOk) return;
        var cmt=ov.querySelector('#s9tcmt').value.trim();
        var modelTxt=cur.model+(cur.engine?(' ('+cur.engine+(cur.gen?(', '+cur.gen):'')+')'):'');
        var subj='[\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad] '+cur.model+' - '+cur.job;
        var body='\u25a0 \uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad\n\n\ubaa8\ub378: '+modelTxt+'\n\uc791\uc5c5\ubd84\ub958: '+(cur.cat||'-')+'\n\uc791\uc5c5\uba85: '+cur.job+'\n\ud604\uc7ac \ud45c\uc900\uc2dc\uac04: '+(cur.time!==''?cur.time+'h':'-')+'\n\ud3c9\uac00: '+(cur.evalSel||'-')+'\n\uc81c\uc548 \uc2dc\uac04: '+(hr.value!==''?hr.value+'h':'-')+'\n\ucf54\uba58\ud2b8: '+(cmt||'-')+'\n\n\u2014 s9a.co.kr \uc815\ube44\uc81c\uc6d0 \ud398\uc774\uc9c0\uc5d0\uc11c \uc790\ub3d9 \uc791\uc131\ub428';
        var ok=function(){ close(); toast('\u2713 \ubcc0\uacbd\uc694\uccad\uc774 \uc811\uc218\ub418\uc5c8\uc2b5\ub2c8\ub2e4. \uac10\uc0ac\ud569\ub2c8\ub2e4.'); };
        var viaFormspree=function(){
          fetch(S9_FORMSPREE,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
            _subject:subj, '\uc720\ud615':'\uc791\uc5c5\uc2dc\uac04 \ubcc0\uacbd\uc694\uccad', '\ubaa8\ub378':modelTxt, '\uc791\uc5c5\ubd84\ub958':(cur.cat||'-'), '\uc791\uc5c5\uba85':cur.job,
            '\ud604\uc7ac\ud45c\uc900\uc2dc\uac04':(cur.time!==''?cur.time+'h':'-'), '\ud3c9\uac00':(cur.evalSel||'-'),
            '\uc81c\uc548\uc2dc\uac04':(hr.value!==''?hr.value+'h':'-'), '\ucf54\uba58\ud2b8':(cmt||'-'), '\ucd9c\ucc98':(window.S9_SRC_LABEL||'s9a.co.kr \uc815\ube44\uc81c\uc6d0')
          })}).then(function(r){ if(r.ok){ ok(); } else { throw 0; } })
            .catch(function(){ window.location.href='mailto:'+S9_REQ_EMAIL+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body); close(); });
        };
        // 1차: Supabase 접수 (승인 대시보드 연동) → 실패 시 Formspree → mailto
        fetch(S9_REQ_FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
          action:'submit', token:S9_REQ_TOKEN, series:S9_REQ_SERIES,
          generation_key:(cur.gen||''), model:modelTxt, category:(cur.cat||''), work_name:cur.job,
          current_hours:(cur.time!==''?cur.time:null), proposed_hours:(hr.value!==''?hr.value:null),
          evaluation:(cur.evalSel||''), comment:(cmt||'')
        })}).then(function(r){ if(r.ok){ ok(); } else { throw 0; } })
          .catch(viaFormspree);
      };
      ov._reset=function(){ tb.forEach(function(x){x.setAttribute('style',EVOFF);}); hr.value=''; ov.querySelector('#s9tcmt').value=''; setSend(false); };
    }
    function open(ds){
      if(!ov) build();
      cur={ model:ds.model||'', engine:ds.engine||'', gen:ds.gen||'', cat:ds.cat||'', job:ds.job||'', time:ds.time||'', evalSel:null };
      ov.querySelector('#s9tctx').innerHTML=(cur.model?'<b>'+esc(cur.model)+'</b>'+(cur.engine?(' \u00b7 '+esc(cur.engine)):'')+'<br>':'')
        +'\uc791\uc5c5: <b>'+esc(cur.job)+'</b> \u00b7 \ud604\uc7ac \ud45c\uc900\uc2dc\uac04 <b>'+(cur.time!==''?esc(cur.time)+'h':'-')+'</b>';
      ov._reset();
      ov.style.display='flex';
    }
    document.addEventListener('click',function(e){
      var b=e.target&&e.target.closest?e.target.closest('.s9-treq'):null;
      if(b){ e.stopPropagation(); open(b.dataset); }
    });
  })();

  /* ============================================================
   * S9 AI 정비 어시스턴트 — 플로팅 버튼 + 채팅 패널
   * · 데이터: Supabase Edge Function `ai-search` (회원 토큰 필수)
   * · 컨텍스트: window.S9_AI_GET_CTX() — 현재 선택 차량의 제원 자동 첨부
   * · 모달/패널은 document.body 에 부착 (아임웹 transform 이슈 회피)
   * ============================================================ */
  (function(){
    var S9_AI = {
      functionUrl: "https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/ai-search",
      series: "porsche_911",
      // 회원 전용 페이지에만 노출되는 접근 토큰 — S9_AI_TEST_TOKEN 시크릿과 동일하게 유지
      token: (window.__s9Token ? window.__s9Token() : ""),
      maxHistory: 8,          // 서버로 보내는 최근 대화 수 (질문+답변 쌍 기준 4쌍)
      maxLaborMatch: 25       // 질문 키워드로 추린 작업시간 항목 상한
    };
    var hist=[], panel=null, msgsEl=null, inEl=null, sendEl=null, busy=false;
    function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];}); }
    function fmt(s){ // 이스케이프 후 최소 마크다운(굵게/불릿/줄바꿈)만 허용
      var t=esc(s).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
      return t.split('\n').map(function(ln){
        var m=ln.match(/^\s*[-·•]\s+(.*)$/); return m?('<span class="li">'+m[1]+'</span>'):ln;
      }).join('<br>').replace(/(<br>)+(<span class="li">)/g,'<br>$2').replace(/(<\/span>)<br>(<span class="li">)/g,'$1$2');
    }
    function ctx(){ try{ return (window.S9_AI_GET_CTX && window.S9_AI_GET_CTX()) || {}; }catch(e){ return {}; } }
    function laborMatches(c,q){
      var L=c._labor||[];
      var toks=String(q||'').toLowerCase().split(/[\s,./()]+/).filter(function(t){return t.length>=2;});
      var out=[];
      if(toks.length){
        for(var i=0;i<L.length && out.length<S9_AI.maxLaborMatch;i++){
          var l=L[i]; var hay=((l.job_category||'')+' '+(l.job_name||'')+' '+(l.related_part_category||'')).toLowerCase();
          for(var j=0;j<toks.length;j++){ if(hay.indexOf(toks[j])>=0){
            out.push({ category:l.job_category||'', job:l.job_name||'', part_no:l.related_part_no||'', hours:(l.labor_time_h!=null?l.labor_time_h:l.hours) }); break; } }
        }
      }
      // 고장수리 서버검색 결과가 있으면 컨텍스트에 포함 (AI 보조)
      var ex=window.S9_AI_EXTRA_LABOR||[];
      for(var k=0;k<ex.length && out.length<S9_AI.maxLaborMatch;k++){
        out.push({ category:ex[k].category||'', job:ex[k].name||ex[k].job||'', part_no:'', hours:(ex[k].hours!=null?ex[k].hours:null) });
      }
      return out;
    }
    function ctxLabel(c){
      if(c.model) return '<b>'+esc(c.model)+'</b>'+(c.engine_code?(' \u00b7 '+esc(c.engine_code)):'')+(c.model_year?(' \u00b7 '+esc(c.model_year)):'');
      if(c.generation) return '<b>Porsche 911</b> \u00b7 '+esc(c.generation);
      return '<b>포르쉐 911</b> \u00b7 \ucc28\ub7c9 \ubbf8\uc120\ud0dd';
    }
    function chipsFor(c){
      return c.model
        ? [((c&&c.fuel==='Electric')?'이 차 고전압 배터리 용량 알려줘':'이 차 엔진오일 규격과 용량 알려줘'),'브레이크 관련 작업시간은?','이 차량 정비 시 주의사항은?']
        : ['포르쉐 911 세대별 차이 알려줘','소모품 교환 주기 알려줘','차량을 선택하면 무엇이 달라져?'];
    }
    function scrollBottom(){ if(msgsEl) msgsEl.scrollTop=msgsEl.scrollHeight; }
    function addMsg(role,html){ var d=document.createElement('div'); d.className='s9-ai-m '+role; d.innerHTML=html; msgsEl.appendChild(d); scrollBottom(); return d; }
    function addTyping(){ var d=document.createElement('div'); d.className='s9-ai-typing'; d.innerHTML='<i></i><i></i><i></i>'; msgsEl.appendChild(d); scrollBottom(); return d; }
    function renderHello(){
      var c=ctx();
      var w=document.createElement('div'); w.className='s9-ai-hello';
      w.innerHTML='<b>S9 AI \uc815\ube44 \uc5b4\uc2dc\uc2a4\ud134\ud2b8</b>\uc785\ub2c8\ub2e4.<br>'
        +(c.model?('\ud604\uc7ac \uc120\ud0dd\ub41c <b>'+esc(c.model)+'</b> \uae30\uc900\uc73c\ub85c \uc624\uc77c \uaddc\uaca9\u00b7\uc6a9\ub7c9, \uc18c\ubaa8\ud488, \ud45c\uc900 \uc791\uc5c5\uc2dc\uac04\uc744 \ubc14\ub85c \ub2f5\ubcc0\ud569\ub2c8\ub2e4.')
                :('\ucc28\ub7c9\uc744 \uc120\ud0dd\ud558\uba74 \ud574\ub2f9 \ubaa8\ub378 \uc81c\uc6d0 \uae30\uc900\uc73c\ub85c \ub354 \uc815\ud655\ud788 \ub2f5\ubcc0\ud569\ub2c8\ub2e4.'));
      msgsEl.appendChild(w);
      var ch=document.createElement('div'); ch.className='s9-ai-chips';
      chipsFor(c).forEach(function(q){ var b=document.createElement('button'); b.type='button'; b.className='s9-ai-chip'; b.textContent=q;
        b.onclick=function(){ inEl.value=q; send(); }; ch.appendChild(b); });
      msgsEl.appendChild(ch);
    }
    function ensurePanel(){
      if(panel) return panel;
      panel=document.createElement('div'); panel.className='s9-ai-panel';
      panel.innerHTML=''
        +'<div class="s9-ai-hd">'
        +  '<div class="s9-ai-eyebrow">S9 \uc815\ube44\uc5f0\uad6c\uc18c</div>'
        +  '<div class="s9-ai-ttl">AI \uc815\ube44 \uc5b4\uc2dc\uc2a4\ud134\ud2b8</div>'
        +  '<div class="s9-ai-ctx" id="s9aiCtx"></div>'
        +  '<button type="button" class="s9-ai-x" aria-label="\ub2eb\uae30">\u00d7</button>'
        +'</div>'
        +'<div class="s9-ai-msgs" id="s9aiMsgs"></div>'
        +'<div class="s9-ai-ft">'
        +  '<div class="s9-ai-inrow">'
        +    '<textarea class="s9-ai-in" rows="1" placeholder="\uc815\ube44 \uad00\ub828 \uc9c8\ubb38\uc744 \uc785\ub825\ud558\uc138\uc694"></textarea>'
        +    '<button type="button" class="s9-ai-send" aria-label="\uc804\uc1a1">\u27a4</button>'
        +  '</div>'
        +  '<div class="s9-ai-note">AI \ub2f5\ubcc0\uc740 \ucc38\uace0\uc6a9\uc785\ub2c8\ub2e4. \uacf5\uc784\u00b7\uac00\uaca9\uc740 \ud398\uc774\uc9c0 \ud45c\uc640 \uac00\uaca9 \ubc84\ud2bc \uae30\uc900\uc774 \uc6b0\uc120\uc785\ub2c8\ub2e4.</div>'
        +'</div>';
      document.body.appendChild(panel);
      msgsEl=panel.querySelector('#s9aiMsgs'); inEl=panel.querySelector('.s9-ai-in'); sendEl=panel.querySelector('.s9-ai-send');
      panel.querySelector('.s9-ai-x').onclick=function(){ panel.classList.remove('on'); };
      sendEl.onclick=send;
      inEl.addEventListener('keydown',function(e){ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); send(); } });
      inEl.addEventListener('input',function(){ inEl.style.height='auto'; inEl.style.height=Math.min(inEl.scrollHeight,110)+'px'; });
      renderHello();
      return panel;
    }
    function refreshCtxChip(){ var el=panel&&panel.querySelector('#s9aiCtx'); if(el) el.innerHTML=ctxLabel(ctx()); }
    async function send(){
      if(busy) return;
      var q=(inEl.value||'').trim(); if(!q) return;
      if(q.length>500) q=q.slice(0,500);
      inEl.value=''; inEl.style.height='auto';
      addMsg('user',esc(q));
      hist.push({role:'user',content:q});
      busy=true; sendEl.disabled=true;
      var tip=addTyping();
      try{
        var c=ctx();
        var payload={ token:S9_AI.token, series:S9_AI.series, question:q,
          history: hist.slice(-(S9_AI.maxHistory+1),-1),
          context:{ series:c.series, generation:c.generation||'', model:c.model||'', engine_code:c.engine_code||'',
            fuel:c.fuel||'', model_year:c.model_year||'', fluids:c.fluids||[], consumables:c.consumables||[],
            labor_matches: laborMatches(c,q) } };
        var res=await fetch(S9_AI.functionUrl,{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload) });
        var data=null; try{ data=await res.json(); }catch(e){}
        tip.remove();
        if(res.status===401){ addMsg('err','\uc811\uadfc \uad8c\ud55c \uc624\ub958 \u2014 \ud68c\uc6d0 \uc804\uc6a9 \uae30\ub2a5\uc785\ub2c8\ub2e4. \uad00\ub9ac\uc790\uc5d0\uac8c \ubb38\uc758\ud558\uc138\uc694.'); hist.pop(); return; }
        if(!res.ok || !data || data.error || !data.answer){ throw new Error((data&&data.error)||('HTTP '+res.status)); }
        addMsg('ai',fmt(data.answer));
        hist.push({role:'assistant',content:data.answer});
        if(hist.length>S9_AI.maxHistory*2) hist=hist.slice(-S9_AI.maxHistory*2);
      }catch(err){
        if(tip&&tip.parentNode) tip.remove();
        addMsg('err','\ub2f5\ubcc0\uc744 \ubc1b\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4 ('+esc(err&&err.message?err.message:err)+'). \uc7a0\uc2dc \ud6c4 \ub2e4\uc2dc \uc2dc\ub3c4\ud574 \uc8fc\uc138\uc694.');
        hist.pop();
      }finally{ busy=false; sendEl.disabled=false; inEl.focus(); }
    }
    // ── 플로팅 버튼 ──
    var fab=document.createElement('button'); fab.type='button'; fab.className='s9-ai-fab'; fab.setAttribute('aria-label','AI \uc815\ube44 \uc5b4\uc2dc\uc2a4\ud134\ud2b8 \uc5f4\uae30');
    fab.innerHTML='AI<span class="sp">\u2726</span>';
    fab.onclick=function(){ var p=ensurePanel(); var on=p.classList.toggle('on'); if(on){ refreshCtxChip(); setTimeout(function(){ inEl&&inEl.focus(); },80); } };
    document.body.appendChild(fab);
    // 외부(고장수리 검색 등)에서 질문을 전달하는 훅
    window.S9_AI_ASK=function(q){ var p=ensurePanel(); if(!p.classList.contains('on')){ p.classList.add('on'); refreshCtxChip(); } setTimeout(function(){ inEl&&inEl.focus(); },80); if(q){ inEl.value=String(q); send(); } };
  })();

  
