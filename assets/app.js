/* 백세수첩 — 글자 크기 조절, 섹션 필터, 검색 */
(function () {
  "use strict";

  /* ---------------- 글자 크기 조절 (localStorage) ---------------- */
  var SIZES = { 1: 15, 2: 17, 3: 19, 4: 21 };
  var LEVELS = { 1: "88%", 2: "100%", 3: "112%", 4: "124%" };
  var KEY = "baekse-note-font-size";
  var cur = 2;

  try {
    var saved = parseInt(window.localStorage.getItem(KEY), 10);
    if (saved >= 1 && saved <= 4) cur = saved;
  } catch (e) { /* 저장소를 쓸 수 없으면 기본 크기 */ }

  function applyFont() {
    document.documentElement.style.fontSize = SIZES[cur] + "px";
    var level = document.querySelectorAll(".font-level");
    for (var i = 0; i < level.length; i++) level[i].textContent = LEVELS[cur];
    var btns = document.querySelectorAll("[data-font]");
    for (var j = 0; j < btns.length; j++) {
      var isReset = btns[j].getAttribute("data-font") === "reset";
      btns[j].setAttribute("aria-pressed", isReset && cur === 2 ? "true" : "false");
    }
    try { window.localStorage.setItem(KEY, String(cur)); } catch (e) {}
  }

  var fontBtns = document.querySelectorAll("[data-font]");
  for (var f = 0; f < fontBtns.length; f++) {
    fontBtns[f].addEventListener("click", function () {
      var action = this.getAttribute("data-font");
      if (action === "dec") cur = Math.max(1, cur - 1);
      else if (action === "inc") cur = Math.min(4, cur + 1);
      else cur = 2;
      applyFont();
    });
  }
  applyFont();

  /* ---------------- 기사 필터·검색 (index.html) ---------------- */
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-article]"));
  if (!items.length) return;

  var filterEls = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip[data-filter]"));
  var searchInput = document.getElementById("site-search");
  var resultInfo = document.getElementById("result-info");
  var emptyState = document.getElementById("empty-state");
  var topWrap = document.querySelector("[data-top-wrap]");
  var gridWrap = document.querySelector("[data-grid-wrap]");
  var gridList = document.querySelector("[data-grid-list]");
  var listWrap = document.querySelector("[data-list-wrap]");
  var validCats = ["all", "policy", "pension", "health", "local"];
  var current = "all";

  function normalize(s) { return (s || "").toLowerCase().replace(/\s+/g, " ").trim(); }

  function applyFilter(cat, query, updateUrl) {
    if (validCats.indexOf(cat) === -1) cat = "all";
    current = cat;
    var q = normalize(query == null && searchInput ? searchInput.value : query);

    var seen = {};
    var visibleSlugs = [];
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      var slug = el.getAttribute("data-article");
      var elCat = el.getAttribute("data-cat");
      var haystack = normalize((el.getAttribute("data-keywords") || "") + " " + el.textContent);
      var show = (cat === "all" || elCat === cat) && (!q || haystack.indexOf(q) !== -1);
      el.hidden = !show;
      if (show && !seen[slug]) { seen[slug] = true; visibleSlugs.push(slug); }
    }

    // 톱 기사·그리드·목록 영역: 보이는 항목이 하나도 없으면 영역 숨김
    function updateRegion(wrap, selector) {
      if (!wrap) return;
      var any = false;
      var nodes = wrap.querySelectorAll(selector);
      for (var k = 0; k < nodes.length; k++) if (!nodes[k].hidden) { any = true; break; }
      wrap.hidden = !any;
    }
    updateRegion(topWrap, "[data-article]");
    if (gridList) {
      var gridAny = false;
      var gridNodes = gridList.querySelectorAll("[data-article]");
      for (var g = 0; g < gridNodes.length; g++) if (!gridNodes[g].hidden) { gridAny = true; break; }
      if (gridWrap) gridWrap.hidden = !gridAny;
    }
    updateRegion(listWrap, "[data-article]");

    if (emptyState) emptyState.hidden = visibleSlugs.length !== 0;

    if (resultInfo) {
      var allSlugs = {};
      for (var t = 0; t < items.length; t++) allSlugs[items[t].getAttribute("data-article")] = true;
      var total = Object.keys(allSlugs).length;
      var label = cat === "all" ? "전체" : ({ policy: "정책·지원금", pension: "연금·일자리", health: "건강·돌봄", local: "우리동네·생활" })[cat];
      if (cat === "all" && !q) {
        resultInfo.textContent = "전체 기사 " + total + "편을 모두 보여 드립니다.";
      } else {
        var cond = [];
        if (cat !== "all") cond.push("섹션 ‘" + label + "’");
        if (q) cond.push("검색어 ‘" + (searchInput ? searchInput.value.trim() : q) + "’");
        resultInfo.textContent = cond.join(" · ") + " 결과 " + visibleSlugs.length + "편";
      }
    }

    for (var m = 0; m < filterEls.length; m++) {
      var isOn = filterEls[m].getAttribute("data-filter") === cat;
      filterEls[m].classList.toggle("is-active", isOn);
      if (filterEls[m].tagName === "BUTTON") filterEls[m].setAttribute("aria-pressed", isOn ? "true" : "false");
      else if (isOn) filterEls[m].setAttribute("aria-current", "page");
      else filterEls[m].removeAttribute("aria-current");
    }

    if (updateUrl && window.history && window.history.replaceState) {
      var url = window.location.pathname + (cat === "all" ? "" : "?section=" + cat) + window.location.hash;
      window.history.replaceState(null, "", url);
    }
  }

  for (var c = 0; c < filterEls.length; c++) {
    filterEls[c].addEventListener("click", function (ev) {
      ev.preventDefault();
      applyFilter(this.getAttribute("data-filter"), null, true);
      var target = document.getElementById("articles");
      if (target && this.classList.contains("nav-link")) {
        // 헤더 내비게이션에서 눌렀을 때만 기사 영역으로 이동
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      applyFilter(current, this.value, false);
    });
    var form = searchInput.closest("form");
    if (form) form.addEventListener("submit", function (ev) { ev.preventDefault(); applyFilter(current, searchInput.value, false); });
  }

  // URL의 ?section= 값으로 첫 필터 적용
  var initial = "all";
  try {
    var params = new URLSearchParams(window.location.search);
    var s = params.get("section");
    if (s && validCats.indexOf(s) !== -1) initial = s;
  } catch (e) {}
  applyFilter(initial, "", false);

  // 뒤로가기 대응
  window.addEventListener("popstate", function () {
    var s2 = "all";
    try { s2 = new URLSearchParams(window.location.search).get("section") || "all"; } catch (e) {}
    applyFilter(s2, null, false);
  });
})();
