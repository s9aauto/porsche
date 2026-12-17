/* S9 포르쉐 차종 선택 — 기존 porsche_select 위젯(검색·탭·세대 코드·연식 검색·라이트 스트립 호버·아임웹 이미지) 그대로, 링크만 같은 페이지의 ?series=<key> 로 (2026-12-17 · BMW select.js 와 같은 방식)
   loader.js 가 ?series= 없는 주소에서 select.css 와 함께 불러옴. 단독으로도 됨:
     <section id="s9-porsche-page"></section> + select.css + select.js
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/porsche@main/pages/select.js (+ select.css) */
(function () {
  var host = document.getElementById("s9-porsche-page");
  if (!host) { host = document.createElement("section"); host.id = "s9-porsche-page"; var cs = document.currentScript; (cs && cs.parentNode ? cs.parentNode : document.body).insertBefore(host, cs || null); }
  var sel = document.createElement("section"); sel.id = "s9-porsche-model-selector"; sel.innerHTML = "<div class=\"s9-wrap\">\n    <div class=\"s9-head\">\n      <div>\n        <p class=\"s9-eyebrow\"><span class=\"s9-strip\"></span> PORSCHE LINEUP</p>\n        <h2 class=\"s9-title\">포르쉐 차종 선택</h2>\n        <p class=\"s9-sub\">\n          차종을 선택하면 해당 포르쉐 제원·정보 페이지로 이동합니다.<br>\n          국내 판매 모델 기준이며, 연식이나 세대 코드로도 찾을 수 있습니다.\n        </p>\n      </div>\n\n      <div class=\"s9-search-box\">\n        <svg class=\"s9-search-ico\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\">\n          <circle cx=\"11\" cy=\"11\" r=\"7\" stroke=\"currentColor\" stroke-width=\"2\"/>\n          <path d=\"M20 20l-3.2-3.2\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n        </svg>\n        <input class=\"s9-search\" id=\"s9PorscheSearch\" type=\"text\" autocomplete=\"off\"\n               aria-label=\"차종 검색\" placeholder=\"차종 검색  예: 카이엔, 997, 2015\">\n        <button class=\"s9-clear\" id=\"s9PorscheClear\" type=\"button\" aria-label=\"검색어 지우기\">✕</button>\n      </div>\n    </div>\n\n    <div class=\"s9-tabs\" id=\"s9PorscheTabs\">\n      <button class=\"s9-tab active\" type=\"button\" data-filter=\"all\" aria-pressed=\"true\">전체 <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" type=\"button\" data-filter=\"sports\" aria-pressed=\"false\">스포츠카 <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" type=\"button\" data-filter=\"sedan\" aria-pressed=\"false\">세단 <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" type=\"button\" data-filter=\"suv\" aria-pressed=\"false\">SUV <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" type=\"button\" data-filter=\"ev\" aria-pressed=\"false\">전기 <span class=\"s9-count\"></span></button>\n    </div>\n\n    <div class=\"s9-resultline\" id=\"s9PorscheResult\" aria-live=\"polite\"></div>\n\n    <div class=\"s9-grid\" id=\"s9PorscheGrid\"></div>\n\n    <div class=\"s9-empty\" id=\"s9PorscheEmpty\">\n      <p>‘<b id=\"s9PorscheEmptyKw\"></b>’에 대한 검색 결과가 없습니다.</p>\n      <p class=\"s9-hint\">차종명, 세대 코드, 연식으로 찾을 수 있습니다. 예: 카이엔, 997, 2015</p>\n      <button class=\"s9-reset\" id=\"s9PorscheReset\" type=\"button\">검색 초기화</button>\n    </div>\n  </div>"; host.innerHTML = ""; host.appendChild(sel);
  var BASE = location.pathname;                                   // 같은 페이지에 ?series= 를 붙여 연다
  function seriesUrl(key) { return BASE + "?series=" + key; }

      /*
        국내 판매 기준 · 첨부 연식표(포르쉐_년도별_차종리스트.xlsx) 범위

        key   : loader.js 가 아는 차종 키 (pages/<key>.css|js) → 카드 링크는 같은 페이지의 ?series=<key>
                비워 두면("") 링크 없는 '준비중' 카드로 표시됩니다.
        image : 아임웹에 업로드한 이미지 링크 (그대로 유지)
        gens  : [세대 코드, 시작 연도, 끝 연도]  ← 끝 연도 0 = 현재 판매 중
                카드의 연식(예: 1998 - 현재)은 gens에서 자동 계산됩니다.
                검색창에 연도(예: 2015)를 넣으면 그 해에 해당하는 세대가 진하게 표시됩니다.
        alias : 화면에는 보이지 않고 검색에만 쓰이는 단어
      */
      const porscheModels = [
        {
          name: "911", ko: "", type: "sports", body: "coupe",
          gens: [["996", 1998, 2005], ["997", 2006, 2012], ["991", 2013, 2019], ["992", 2020, 0]],
          alias: "카레라 carrera 타르가 targa gt3 gt2 쿠페 카브리올레",
          image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/c77c0cef72cda.png",
          key: "911"
        },
        {
          /* 718 박스터: 2025년 글로벌 생산 종료, 국내 판매 종료 */
          name: "Boxster", ko: "박스터", type: "sports", body: "roadster",
          gens: [["986", 1997, 2004], ["987", 2005, 2012], ["981", 2013, 2015], ["982", 2016, 2025]],
          alias: "718 박스터 718 boxster 로드스터 roadster 컨버터블 오픈카",
          image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/da42f1a4a4421.png",
          key: "boxster"
        },
        {
          /* 718 카이맨: 2025년 글로벌 생산 종료, 국내 판매 종료 */
          name: "Cayman", ko: "카이맨", type: "sports", body: "coupe",
          gens: [["987C", 2006, 2012], ["981", 2013, 2016], ["982", 2017, 2025]],
          alias: "718 카이맨 718 cayman 쿠페 gt4",
          image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/80a37b2240fd7.png",
          key: "cayman"
        },
        {
          name: "Panamera", ko: "파나메라", type: "sedan", body: "sedan",
          gens: [["970", 2010, 2016], ["971", 2017, 0]],
          alias: "4도어 스포츠 세단 스포츠 투리스모 sport turismo",
          image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/baad323c5c63a.png",
          key: "panamera"
        },
        {
          name: "Cayenne", ko: "카이엔", type: "suv", body: "suv",
          gens: [["9PA", 2003, 2010], ["92A", 2011, 2017], ["9YA", 2018, 0]],
          alias: "955 957 958 카이엔 쿠페 cayenne coupe",
          image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/cba0ebff1eab2.png",
          key: "cayenne"
        },
        {
          name: "Macan", ko: "마칸", type: "suv", body: "suv",
          gens: [["95B", 2014, 0]],
          alias: "",
          image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/f037484d9b8ea.png",
          key: "macan"
        },
        {
          name: "Taycan", ko: "타이칸", type: "ev", body: "evsport",
          gens: [["Y1A", 2020, 0], ["Y1B", 2020, 0]],
          alias: "전기차 순수 전기 4도어 세단 j1 크로스 투리스모 cross turismo",
          image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/d57a5ade4768e.png",
          key: "taycan"
        }
        /* 제외: 연식표 범위 밖 모델 (996 이전 911, 928·944·968 등 클래식, 카레라 GT·918 스파이더 등 한정 모델) */
      ];
      porscheModels.forEach(function (m) { m.url = m.key ? seriesUrl(m.key) : ""; });   // 카드 링크 = 같은 페이지 + ?series=<key>

      const TYPES = {
        sports: { label: "SPORTS", ko: "스포츠카" },
        sedan: { label: "SEDAN", ko: "세단" },
        suv: { label: "SUV", ko: "SUV" },
        ev: { label: "EV", ko: "전기" }
      };

      const THIS_YEAR = new Date().getFullYear();

      const grid = sel.querySelector("#s9PorscheGrid");
      const search = sel.querySelector("#s9PorscheSearch");
      const clearBtn = sel.querySelector("#s9PorscheClear");
      const tabs = sel.querySelectorAll("#s9PorscheTabs .s9-tab");
      const empty = sel.querySelector("#s9PorscheEmpty");
      const emptyKw = sel.querySelector("#s9PorscheEmptyKw");
      const resetBtn = sel.querySelector("#s9PorscheReset");
      const resultLine = sel.querySelector("#s9PorscheResult");

      let currentFilter = "all";

      function esc(value) {
        return String(value || "")
          .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
      }

      function lastGen(item) {
        return item.gens[item.gens.length - 1];
      }

      function isDiscontinued(item) {
        return !!lastGen(item)[2];
      }

      function yearLabel(item) {
        return item.gens[0][1] + " - " + (lastGen(item)[2] || "현재");
      }

      function getTypeLabel(type) {
        return (TYPES[type] || TYPES.sports).label;
      }

      function isYear(token) {
        return /^(19|20)\d{2}$/.test(token);
      }

      // 검색 대상 문자열: 이름·한글명·분류·세대 코드·별칭 (띄어쓰기 없는 형태도 함께)
      // 연도는 여기 넣지 않는다 → "997"을 찾을 때 "1997"이 걸리는 일을 막기 위해 따로 비교
      function buildHaystack(item) {
        const t = TYPES[item.type] || {};
        const codes = item.gens.map(function (g) { return g[0]; }).join(" ");
        const text = [item.name, item.ko, item.type, t.label, t.ko, codes, item.alias,
                      isDiscontinued(item) ? "단종" : "현재 판매", "porsche 포르쉐"]
          .join(" | ").toLowerCase();
        return text + " | " + text.replace(/\s+/g, "");
      }

      porscheModels.forEach(function (item) {
        item._hay = buildHaystack(item);
        item._years = [];
        item.gens.forEach(function (g) {
          item._years.push(String(g[1]));
          if (g[2]) item._years.push(String(g[2]));
        });
      });

      // 모든 검색어가 맞으면 강조할 세대 코드 목록을, 하나라도 안 맞으면 null을 돌려준다
      function matchItem(item, tokens) {
        const hits = {};
        for (let i = 0; i < tokens.length; i++) {
          const tk = tokens[i];
          let matched = false;

          if (isYear(tk)) {
            // 연도 네 자리: 그 해를 포함하는 세대를 찾는다
            const y = parseInt(tk, 10);
            item.gens.forEach(function (g) {
              if (y >= g[1] && y <= (g[2] || THIS_YEAR)) {
                hits[g[0]] = true;
                matched = true;
              }
            });
          } else if (/^(1|19|19\d|2|20|20\d)$/.test(tk)) {
            // 연도를 입력하는 도중(예: 201): 결과가 출렁이지 않도록 앞자리만 비교
            matched = item._years.some(function (y) { return y.indexOf(tk) === 0; });
          }

          if (!matched && item._hay.indexOf(tk) !== -1) {
            matched = true;
            if (tk.length >= 2) {
              item.gens.forEach(function (g) {
                if (g[0].toLowerCase().indexOf(tk) !== -1) hits[g[0]] = true;
              });
            }
          }

          if (!matched) return null;
        }
        return hits;
      }

      function carSvg(body) {
        const common = `
          <circle cx="38" cy="66" r="9" fill="#0e1418"/>
          <circle cx="104" cy="66" r="9" fill="#0e1418"/>
          <circle cx="38" cy="66" r="4" fill="#ffffff"/>
          <circle cx="104" cy="66" r="4" fill="#ffffff"/>
          <path d="M23 66H13c-3 0-5-2-5-5v-9c0-3 2-5 5-5h8" fill="none" stroke="#0e1418" stroke-width="4" stroke-linecap="round"/>
          <path d="M119 47h8c3 0 5 2 5 5v9c0 3-2 5-5 5h-9" fill="none" stroke="#0e1418" stroke-width="4" stroke-linecap="round"/>
        `;
        const shapes = {
          suv: `<path d="M18 47c8-16 22-24 43-24h26c17 0 29 8 37 24" fill="#f3f4f6" stroke="#0e1418" stroke-width="4" stroke-linejoin="round"/><path d="M24 47h94c8 0 15 7 15 15v4H9v-4c0-8 7-15 15-15z" fill="#e5e7eb" stroke="#0e1418" stroke-width="4" stroke-linejoin="round"/><path d="M51 28v19M84 28v19" stroke="#0e1418" stroke-width="3"/>`,
          sedan: `<path d="M22 49c10-14 25-21 44-21h14c17 0 29 7 39 21" fill="#f3f4f6" stroke="#0e1418" stroke-width="4" stroke-linejoin="round"/><path d="M19 49h101c8 0 14 6 14 14v3H8v-3c0-8 5-14 11-14z" fill="#e5e7eb" stroke="#0e1418" stroke-width="4" stroke-linejoin="round"/><path d="M60 31v18M87 31v18" stroke="#0e1418" stroke-width="3"/>`,
          coupe: `<path d="M24 51c15-16 33-23 56-21 17 1 31 8 41 21" fill="#f3f4f6" stroke="#0e1418" stroke-width="4" stroke-linejoin="round"/><path d="M17 51h103c8 0 14 5 14 12v3H8v-3c0-7 4-12 9-12z" fill="#e5e7eb" stroke="#0e1418" stroke-width="4" stroke-linejoin="round"/><path d="M73 32v19" stroke="#0e1418" stroke-width="3"/>`,
          roadster: `<path d="M28 52c14-13 27-18 44-18h12c12 0 23 6 34 18" fill="#f3f4f6" stroke="#0e1418" stroke-width="4" stroke-linejoin="round"/><path d="M17 52h103c8 0 14 5 14 12v2H8v-2c0-7 4-12 9-12z" fill="#e5e7eb" stroke="#0e1418" stroke-width="4" stroke-linejoin="round"/><path d="M73 36v16" stroke="#0e1418" stroke-width="3"/>`,
          evsport: `<path d="M23 52c16-17 35-24 58-22 17 1 30 8 41 22" fill="#f3f4f6" stroke="#0e1418" stroke-width="4" stroke-linejoin="round"/><path d="M17 52h103c8 0 14 5 14 12v2H8v-2c0-7 4-12 9-12z" fill="#e5e7eb" stroke="#0e1418" stroke-width="4" stroke-linejoin="round"/><path d="M70 36l-7 12h9l-5 12 14-18H70l5-6z" fill="#0e1418"/>`
        };
        return `<svg viewBox="0 0 142 82" role="img" aria-label="car icon">${shapes[body] || shapes.coupe}${common}</svg>`;
      }

      function renderVehicle(item) {
        if (item.image && item.image.trim() !== "") {
          return `<img class="s9-img" src="${esc(item.image)}" alt="포르쉐 ${esc(item.name)}" loading="lazy" data-body="${esc(item.body)}">`;
        }
        return carSvg(item.body);
      }

      function bindImageFallback() {
        grid.querySelectorAll(".s9-img").forEach(function (img) {
          img.addEventListener("error", function () {
            const body = img.getAttribute("data-body") || "coupe";
            img.parentElement.innerHTML = carSvg(body);
          });
        });
      }

      // 탭별 개수 표시
      function setTabCounts() {
        tabs.forEach(function (tab) {
          const f = tab.getAttribute("data-filter");
          const n = f === "all" ? porscheModels.length : porscheModels.filter(function (m) { return m.type === f; }).length;
          const span = tab.querySelector(".s9-count");
          if (span) span.textContent = n;
        });
      }

      function renderCard(item, hits, i, animate) {
        const disc = isDiscontinued(item);
        const ready = !!(item.url && item.url.trim() !== "");
        const fullName = item.ko ? `${item.name}(${item.ko})` : item.name;

        const gens = item.gens.map(function (g) {
          const range = g[1] + " - " + (g[2] || "현재");
          return `<span class="s9-gen${hits[g[0]] ? " hit" : ""}" title="${esc(g[0])} : ${esc(range)}">${esc(g[0])}</span>`;
        }).join("");

        const inner = `
              <span class="s9-badge${disc || !ready ? " disc" : ""}">${ready ? esc(getTypeLabel(item.type)) : "준비중"}</span>
              <span class="s9-arrow" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
              <div class="s9-icon">${renderVehicle(item)}</div>
              <div class="s9-model"><span class="s9-en">${esc(item.name)}</span>${item.ko ? `<span class="s9-ko">${esc(item.ko)}</span>` : ""}</div>
              <div class="s9-year">${esc(yearLabel(item))}${disc ? `<span class="s9-end">단종</span>` : ""}</div>
              <div class="s9-gens">${gens}</div>`;

        const cls = "s9-card" + (animate ? " s9-in" : "") + (ready ? "" : " is-soon");
        const delay = animate ? ` style="animation-delay:${Math.min(i * 40, 280)}ms"` : "";

        if (!ready) {
          return `
            <div class="${cls}" data-type="${esc(item.type)}" aria-label="포르쉐 ${esc(fullName)} 페이지 준비중"${delay}>${inner}
            </div>`;
        }
        return `
            <a class="${cls}" href="${esc(item.url)}" data-type="${esc(item.type)}" aria-label="포르쉐 ${esc(fullName)} 정보 보기"${delay}>${inner}
            </a>`;
      }

      function render(animate) {
        const raw = search.value.trim();
        const tokens = raw.toLowerCase().split(/\s+/).filter(Boolean);
        clearBtn.classList.toggle("show", raw.length > 0);

        const rows = [];
        porscheModels.forEach(function (item) {
          if (currentFilter !== "all" && item.type !== currentFilter) return;
          const hits = matchItem(item, tokens);
          if (hits) rows.push({ item: item, hits: hits });
        });

        grid.innerHTML = rows.map(function (row, i) {
          return renderCard(row.item, row.hits, i, animate);
        }).join("");

        bindImageFallback();

        const hasResult = rows.length > 0;
        empty.style.display = hasResult ? "none" : "block";
        if (!hasResult) emptyKw.textContent = raw || "(검색어 없음)";

        const yearToken = tokens.filter(isYear)[0];
        resultLine.innerHTML = hasResult
          ? `총 <b>${rows.length}</b>개 차종` + (yearToken ? ` · <b>${esc(yearToken)}</b>년에 해당하는 세대를 진하게 표시했습니다` : "")
          : "";
      }

      function setActiveTab(target) {
        tabs.forEach(function (t) {
          const on = t === target;
          t.classList.toggle("active", on);
          t.setAttribute("aria-pressed", on ? "true" : "false");
        });
        currentFilter = target.getAttribute("data-filter");
      }

      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          setActiveTab(tab);
          render(true);
        });
      });

      search.addEventListener("input", function () {
        render(false);
      });

      clearBtn.addEventListener("click", function () {
        search.value = "";
        search.focus();
        render(false);
      });

      resetBtn.addEventListener("click", function () {
        search.value = "";
        setActiveTab(tabs[0]);
        render(true);
        search.focus();
      });

      setTabCounts();
      render(true);
    
})();
