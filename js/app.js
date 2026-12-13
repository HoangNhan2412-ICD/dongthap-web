/* Đồng Tháp, au fil du Mékong vert – logic chính (không cần sửa khi đổi nội dung) */
(function () {
  "use strict";
  var LANGS = { fr: "🇫🇷 FR", en: "🇬🇧 EN", vi: "🇻🇳 VI" };
  var PAGES = ["decouvrir", "carte", "catalogue", "engagements"];
  var C = window.CONFIG || {};
  var lang = localStorage.getItem("lang");
  if (!LANGS[lang]) lang = "fr";
  var page = "decouvrir";
  var catTab = 0;
  var D = function () { return window.I18N[lang]; };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  function get(path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, D()); }

  /* ---------- Ảnh: nếu file chưa có thì hiện khung tạm ---------- */
  window.__ph = function (img) {
    var d = document.createElement("div");
    d.className = "ph"; d.setAttribute("role", "img"); d.setAttribute("aria-label", img.alt || "");
    d.textContent = (img.alt || "") + " · " + D().ui.imgSoon;
    img.replaceWith(d);
  };
  function img(src, alt) {
    return '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" onerror="__ph(this)">';
  }

  /* Nguồn ảnh của mục Khám phá */
  var IMG_CREDIT = {
    "images/where.jpg": "OpenStreetMap, Overture Maps",
    "images/nature.jpg": "Sforum (CellphoneS)", "images/people.jpg": "Sforum (CellphoneS)",
    "images/tourism.jpg": "Sforum (CellphoneS)", "images/seasons-sen.jpg": "Sao Media"
  };
  /* ---------- Biểu tượng ---------- */
  var ICON = {
    nature: '<path d="M12 2 5 12h4l-4 6h6v4h2v-4h6l-4-6h4z"/>',
    bird: '<path d="M2 13c3 0 5-5 10-5 2 0 3 1 4 2l6-1-4 3c0 4-4 8-10 8-2 0-4-1-5-2l4-1c-3-1-4-2-5-4z"/>',
    flower: '<circle cx="12" cy="6" r="3.6"/><circle cx="17.7" cy="10.2" r="3.6"/><circle cx="15.5" cy="16.8" r="3.6"/><circle cx="8.5" cy="16.8" r="3.6"/><circle cx="6.3" cy="10.2" r="3.6"/><circle cx="12" cy="12" r="2.6" fill="#000"/>',
    historic: '<path d="M10.5 2h3l1 5v12h3v3h-11v-3h3V7z"/>',
    heritage: '<path d="M12 2 1 8.5h3.5L2.5 11H7v9h3.5v-5h3v5H17v-9h4.5l-2-2.5H23z"/>',
    craft: '<path d="M3 3h18v2.5H3zm0 15.5h18V21H3zM5.5 5.5h2.2v13H5.5zm5.4 0h2.2v13h-2.2zm5.4 0h2.2v13h-2.2zM3 10h18v1.6H3zm0 3.5h18v1.6H3z"/>',
    food: '<path d="M6 2v8a2.5 2.5 0 0 0 1.5 2.3V22h2.2v-9.7A2.5 2.5 0 0 0 11.2 10V2H9.8v6.5H9V2H8.2v6.5h-.8V2zM17 2c-2.4 0-3.6 3.6-3.6 7s1.2 4.5 2.4 4.6V22H18V2z"/>',
    stay: '<path d="M12 3 1.5 12H5v9h5.5v-6h3v6H19v-9h3.5z"/>',
    market: '<path d="M1.5 14h21l-3.5 6H5zM11 2v11H4zm2 2.5 7 8.5h-7z"/>'
  };
  function icon(cat) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[cat] + "</svg>"; }
  var CARD_ICON = [
    '<path d="M4 20C4 10 10 4 20 4c0 10-6 16-15 16zM4 20 14 10"/>',
    '<path d="M20 12a8 8 0 0 1-14.3 5M4 12a8 8 0 0 1 14.3-5"/><path d="M19 3v4.5h-4.5M5 21v-4.5h4.5"/>',
    '<path d="M2.5 9h19l-2.2 11H4.7zM8 9l4-6 4 6M9 13v4m6-4v4"/>',
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.5 3.5 3.5 14.5 0 18M12 3c-3.5 3.5-3.5 14.5 0 18"/>',
    '<circle cx="12" cy="4" r="2"/><path d="M4.5 8h15M12 8v6.5l-4 7M12 14.5l4 7"/>'
  ];

  /* ---------- Chữ cố định trong HTML ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = D().meta.title;
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", D().cat.subtitle);
    $$("[data-i18n]").forEach(function (el) { var v = get(el.dataset.i18n); if (v != null) el.textContent = v; });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", get(el.dataset.i18nAria)); });
    $("#lang-current").textContent = LANGS[lang];
    $$("#lang-list li").forEach(function (li) { li.setAttribute("aria-selected", li.dataset.lang === lang); });
  }

  /* ---------- Mục 1 ---------- */
  function renderVideo() {
    var box = $("#video-box"), u = C.videoUrl || "";
    if (!box) return;
    var yt = u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
    if (yt) {
      var hl = { fr: "fr", en: "en", vi: "vi" }[lang];
      box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + yt[1] + "?cc_load_policy=1&hl=" + hl + "&cc_lang_pref=" + hl +
        '" title="' + esc(D().hero.script + " Đồng Tháp") + '" allowfullscreen loading="lazy"></iframe>';
    } else if (u) {
      var subs = C.videoSubtitles || {};
      var tracks = Object.keys(subs).filter(function (k) { return subs[k]; }).map(function (k) {
        return '<track kind="subtitles" src="' + esc(subs[k]) + '" srclang="' + k + '" label="' + k.toUpperCase() + '"' + (k === lang ? " default" : "") + ">";
      }).join("");
      box.innerHTML = '<video controls preload="metadata" src="' + esc(u) + '">' + tracks + "</video>";
    } else {
      box.innerHTML = '<div class="ph">▶ ' + esc(D().ui.videoSoon) + "</div>";
    }
  }
  function renderBlocks() {
    $("#blocks").innerHTML = D().blocks.map(function (b, i) {
      var media;
      if (b.type === "food") {
        media = '<div class="block-media grid">' + b.dishes.map(function (d, j) {
          return "<figure>" + img("images/food-" + (j + 1) + ".jpg", d) + "<figcaption>" + esc(d) + "</figcaption></figure>";
        }).join("") + '<span class="gal-credit">' + esc({ fr: "source : ", en: "source: ", vi: "nguồn: " }[lang] + D().ui.foodCredit) + "</span></div>";
      } else {
        var cr = IMG_CREDIT[b.img];
        media = '<div class="block-media">' + img(b.img, b.alt) + (cr ? '<span class="gal-credit">' + esc({ fr: "source : ", en: "source: ", vi: "nguồn: " }[lang] + cr) + "</span>" : "") + "</div>";
      }
      var extra = b.seasons ? '<div class="seasons">' + b.seasons.map(function (s) {
        return '<div class="season"><b>' + esc(s.t) + "</b>" + esc(s.d) + "</div>";
      }).join("") + "</div>" : "";
      return '<article class="block">' + media + '<div><h2 class="h3">' + esc(b.h) + "</h2><p>" + esc(b.p) + "</p>" + extra + "</div></article>";
    }).join("");
  }

  /* ---------- Mục 3 ---------- */
  function list(arr, cls) { return '<ul class="ticks ' + (cls || "") + '">' + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
  function audioFor(key) {
    var a = C.audio && C.audio[key] && C.audio[key][lang];
    return a ? '<audio class="audio-btn" controls preload="none" src="' + esc(a) + '" aria-label="' + esc(D().ui.listen) + '"></audio>' : "";
  }
  function renderTab() {
    var c = D().cat, panel = $("#cat-panel");
    $$(".tabs [role=tab]").forEach(function (b, i) { b.setAttribute("aria-selected", i === catTab); b.tabIndex = i === catTab ? 0 : -1; });
    var html;
    if (catTab < 2) {
      var k = catTab === 0 ? "day1" : "day2";
      html = "<p>" + esc(c[k + "Intro"]) + "</p>" + audioFor(k) + '<ol class="timeline">' + c[k].map(function (r) {
        return "<li><time>" + esc(r.t) + "</time><strong>" + esc(r.a) + "</strong><p>" + esc(r.d) + "</p></li>";
      }).join("") + "</ol>";
    } else {
      html = "<p>" + esc(c.option3Intro) + '</p><ol class="timeline">' + c.option3.map(function (r) {
        return "<li><time>" + esc(r.d) + "</time><p>" + esc(r.t) + "</p></li>";
      }).join("") + '</ol><p class="tag">' + esc(c.option3Price) + "</p>";
    }
    panel.innerHTML = html;
  }
  function renderCatalogue() {
    var c = D().cat;
    var mail = C.email ? '<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a>" : D().ui.soon;
    var tel = C.phone ? '<a href="tel:' + esc(C.phone.replace(/\s/g, "")) + '">' + esc(C.phone) + "</a>" : D().ui.soon;
    $("#cat-root").innerHTML =
      '<section class="cat-section"><p class="desc">' + esc(c.desc) + "</p></section>" +
      '<section class="cat-section cols"><div><h2 class="h3">' + esc(c.factsTitle) + '</h2><div class="facts">' +
        c.facts.map(function (f) { return '<div class="fact"><small>' + esc(f.k) + "</small>" + esc(f.v) + "</div>"; }).join("") +
      '</div></div><div><h2 class="h3">' + esc(c.priceTitle) + '</h2><p class="price-big">' + esc(c.priceValue) + " <span>" + esc(c.priceUnit) + "</span></p><p>" + esc(c.priceNote) + "</p>" +
        '<table class="price"><thead><tr><th>' + esc(c.priceHead[0]) + "</th><th>" + esc(c.priceHead[1]) + "</th></tr></thead><tbody>" +
        c.priceRows.map(function (r) { return "<tr><td>" + esc(r[0]) + "</td><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</tbody></table></div></section>" +
      '<section class="cat-section cols"><div><h2 class="h3">' + esc(c.summaryTitle) + "</h2>" +
        c.summary.map(function (s) { return '<p><span class="tag">' + esc(s.d) + "</span><br>" + esc(s.t) + "</p>"; }).join("") +
      '</div><div><h2 class="h3">' + esc(c.whyTitle) + "</h2>" + list(c.why) + "</div></section>" +
      '<section class="cat-section" id="programme"><h2 class="h3">' + esc(c.progTitle) + '</h2><div class="tabs" role="tablist">' +
        c.tabs.map(function (t, i) { return '<button class="btn sm" role="tab" aria-controls="cat-panel" data-tab="' + i + '">' + esc(t) + "</button>"; }).join("") +
      '</div><div id="cat-panel" role="tabpanel"></div></section>' +
      '<section class="cat-section cols"><div><p class="tag">' + esc(c.incTitle) + "</p>" + list(c.inc) +
        '</div><div><p class="tag">' + esc(c.excTitle) + "</p>" + list(c.exc, "no") +
        '<h2 class="h3" style="margin-top:28px">' + esc(c.forTitle) + "</h2>" + list(c.for, "dot") + "</div></section>" +
      '<section class="cat-section cols"><div><h2 class="h3">' + esc(c.tipsTitle) + "</h2>" + list(c.tips, "dot") +
        '</div><div><h2 class="h3">' + esc(c.cancelTitle) + "</h2>" + list(c.cancel, "dot") + "</div></section>" +
      '<section class="cat-section contact-box"><h2 class="h3" style="display:inline-block">' + esc(c.contactTitle) + "</h2><p>" + esc(c.contactText) + "</p><p>" +
        esc(c.phone) + ": " + tel + " · " + esc(c.email) + ": " + mail + "</p>" +
        (C.email ? '<a class="btn" href="mailto:' + esc(C.email) + "?subject=" + encodeURIComponent(D().meta.title) + '">' + esc(c.bookBtn) + "</a>" : "") +
      "</section>";
    $$(".tabs [role=tab]").forEach(function (b) {
      b.addEventListener("click", function () { catTab = +b.dataset.tab; renderTab(); });
      b.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        catTab = (catTab + (e.key === "ArrowRight" ? 1 : 2)) % 3; renderTab(); $$(".tabs [role=tab]")[catTab].focus();
      });
    });
    renderTab();
  }

  /* ---------- Mục 4 ---------- */
  function renderResp() {
    var r = D().resp;
    $("#resp-root").innerHTML =
      '<div class="cards">' + r.cards.map(function (c, i) {
        return '<article class="card"><svg viewBox="0 0 24 24" aria-hidden="true">' + CARD_ICON[i] + "</svg><h3>" + esc(c.h) + "</h3><p>" + esc(c.p) + "</p></article>";
      }).join("") + "</div>" +
      '<h2 class="h3">' + esc(r.rulesTitle) + '</h2><ul class="rules">' + r.rules.map(function (x) {
        return '<li><span class="ico" aria-hidden="true">' + x.i + "</span>" + esc(x.t) + "</li>";
      }).join("") + "</ul>" +
      '<h2 class="h3">' + esc(r.surveyTitle) + '</h2><div class="stats">' + r.stats.map(function (s) {
        return '<div class="stat"><div class="num" data-n="' + s.n + '">' + s.n + "%</div><p>" + esc(s.t) + "</p></div>";
      }).join("") + '</div><div class="center" style="margin-top:0"><a class="btn" target="_blank" rel="noopener" href="' + esc(C.surveyUrl) + '">' + esc(r.surveyBtn) + "</a></div>";
  }
  function countUp() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    $$("#resp-root .num").forEach(function (el) {
      var n = +el.dataset.n, t0 = null;
      function step(t) { t0 = t0 || t; var p = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + "%"; if (p < 1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    var f = D().footer, s = D().ui.soon;
    var cls = [C.course, C.className].filter(Boolean).join(", ");
    $("#footer").innerHTML =
      "<div><b>" + esc(f.author) + "</b><p>" + esc(C.author || s) + "</p></div>" +
      "<div><b>" + esc(f.course) + "</b><p>" + esc(cls || s) + "</p><p>" + esc(C.school || "") + "</p></div>" +
      "<div><b>" + esc(f.year) + "</b><p>" + esc(C.year || s) + "</p>" + (C.email ? '<p><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a></p>" : "") + "</div>" +
      "<div><b>" + esc(f.survey) + '</b><p><a target="_blank" rel="noopener" href="' + esc(C.surveyUrl) + '">' + esc(f.surveyBtn) + " ↗</a></p></div>" +
      '<p class="academic">' + esc(f.academic) + " · " + esc(f.mapCredit) + "</p>";
  }

  /* ---------- Mục 2: bản đồ ---------- */
  var map, markers = {}, routeLine, legendCtl;
  var dayLabel = function (p) {
    var w = { fr: ["Jour", "Nuit"], en: ["Day", "Night"], vi: ["Ngày", "Đêm"] }[lang];
    return p.day === "1n" ? w[1] + " 1" : w[0] + " " + p.day;
  };
  function popupHtml(p) {
    var m = D().map, L1 = lang;
    var imgs = (p.images || []).map(function (s, i) { return img(s, p.name[L1] + " " + (i + 1)); }).join("") || '<div class="ph">' + esc(D().ui.imgSoon) + "</div>";
    var chips = p.cat.map(function (c) { return '<span class="chip">' + esc(m.cats[c]) + "</span>"; }).join("");
    if (p.order) chips = '<span class="chip lime">' + esc(m.onTour.replace("{d}", dayLabel(p))) + "</span>" + chips;
    var nav = (p.images || []).length > 1 ? '<button type="button" class="gal-btn prev" aria-label="‹">‹</button><button type="button" class="gal-btn next" aria-label="›">›</button><span class="gal-count">1 / ' + p.images.length + "</span>" : "";
    if (p.credit) nav += '<span class="gal-credit">' + esc({ fr: "source : ", en: "source: ", vi: "nguồn: " }[L1] + p.credit) + "</span>";
    return '<div class="pop-gal"><div class="pop-gallery">' + imgs + "</div>" + nav + '</div><div class="pop-body"><h3>' + (p.order ? p.order + ". " : "") + esc(p.name[L1]) + "</h3>" +
      '<div class="pop-meta">' + chips + "</div><p>" + esc(p.desc[L1]) + "</p>" +
      (p.acts && p.acts[L1] ? "<b>" + esc(m.activities) + "</b><ul>" + p.acts[L1].map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" : "") +
      (p.approx ? '<p style="font-size:12px;opacity:.7">* ' + esc(m.approx) + "</p>" : "") +
      '<div class="pop-actions"><button type="button" class="btn" data-route="' + p.id + '">' + esc(m.directions) + "</button>" +
      (p.order ? '<a class="btn" href="#catalogue" data-goto-day="' + (p.day === "2" ? 1 : 0) + '">' + esc(m.seeCatalogue) + "</a>" : "") + "</div></div>";
  }
  function legendHtml() {
    var m = D().map;
    return "<b>" + esc(m.legendTitle) + "</b>" + Object.keys(ICON).filter(function (k) { return window.POINTS.some(function (p) { return p.cat.indexOf(k) >= 0; }); }).map(function (k) {
      return '<div class="row">' + icon(k) + esc(m.cats[k]) + "</div>";
    }).join("") + '<div class="row"><span class="dot tour"></span>' + esc(m.inTour) + '</div><div class="row"><span class="dot"></span>' + esc(m.also) + "</div>";
  }
  function initMap() {
    if (map || !window.L) return;
    map = L.map("map", { scrollWheelZoom: true, tap: true }).setView([10.5, 105.75], 10);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
    var tour = window.POINTS.filter(function (p) { return p.order; }).sort(function (a, b) { return a.order - b.order; });
    routeLine = L.polyline(tour.map(function (p) { return [p.lat, p.lng]; }), { color: "#d4f51e", weight: 3, dashArray: "2 10", lineCap: "round" }).addTo(map);
    window.POINTS.forEach(function (p) {
      var html = '<div class="pin' + (p.order ? " tour" : "") + '">' + icon(p.cat[0]) + (p.order ? '<span class="pin-num">' + p.order + "</span>" : "") + "</div>";
      var mk = L.marker([p.lat, p.lng], {
        icon: L.divIcon({ html: html, className: "", iconSize: [38, 38], iconAnchor: [19, 46], popupAnchor: [0, -44] }),
        title: p.name[lang], keyboard: true, riseOnHover: true
      }).addTo(map).bindPopup(popupHtml(p), { maxWidth: 340, autoPanPadding: [20, 60] });
      markers[p.id] = { m: mk, p: p };
    });
    map.fitBounds(L.featureGroup(Object.keys(markers).map(function (k) { return markers[k].m; })).getBounds(), { padding: [40, 40] });
    legendCtl = L.control({ position: "bottomleft" });
    legendCtl.onAdd = function () {
      var w = L.DomUtil.create("div");
      w.innerHTML = '<button class="btn sm legend-toggle" type="button"></button><div class="legend"></div>';
      L.DomEvent.disableClickPropagation(w); L.DomEvent.disableScrollPropagation(w);
      w.firstChild.onclick = function () { w.lastChild.classList.toggle("show"); };
      return w;
    };
    legendCtl.addTo(map);
    $("#only-tour").addEventListener("change", function (e) {
      Object.keys(markers).forEach(function (k) {
        var o = markers[k]; if (o.p.order) return;
        e.target.checked ? map.removeLayer(o.m) : o.m.addTo(map);
      });
    });
    map.on("popupopen", function (e) {
      var el = e.popup.getElement();
      var g = el.querySelector(".pop-gallery"), cnt = el.querySelector(".gal-count");
      if (g && cnt) {
        var go = function (d) { var n = g.children.length, i = Math.round(g.scrollLeft / g.clientWidth); i = (i + d + n) % n; g.scrollTo({ left: i * g.clientWidth, behavior: "smooth" }); };
        el.querySelector(".gal-btn.prev").onclick = function () { go(-1); };
        el.querySelector(".gal-btn.next").onclick = function () { go(1); };
        g.onscroll = function () { cnt.textContent = (Math.round(g.scrollLeft / g.clientWidth) + 1) + " / " + g.children.length; };
      }
      var a = el.querySelector("[data-goto-day]");
      if (a) a.addEventListener("click", function () { catTab = +a.dataset.gotoDay; });
      var r = el.querySelector("[data-route]");
      if (r) r.addEventListener("click", function () { openPointDir(r.dataset.route); });
    });
    $("#tour-route-btn").addEventListener("click", openTourDir);
    updateMapText();
    loadTour().catch(function () {}); // vẽ sẵn đường đi thật của tour; lỗi mạng thì giữ đường chấm
  }

  /* ---------- Chỉ đường trong web: theo đường bộ, từ điểm này sang điểm kế tiếp ---------- */
  var ROUTERS = ["https://routing.openstreetmap.de/routed-car/route/v1/driving/", "https://router.project-osrm.org/route/v1/driving/"];
  var dir = null, reqId = 0, tourData = null, tourPromise = null, tourLayer = null, dirLayer = null, hiLayer = null;
  function pickupLL() { var p = C.pickup || { lat: 10.7769, lng: 106.7009 }; return [p.lat, p.lng]; }
  function tourStops() { return window.POINTS.filter(function (p) { return p.order; }).sort(function (a, b) { return a.order - b.order; }); }
  function pointById(id) { return window.POINTS.filter(function (p) { return p.id === id; })[0]; }
  function placeLL(v) { if (v === "pickup") return pickupLL(); var p = pointById(v); return [p.lat, p.lng]; }
  function placeName(v) { if (v === "pickup") return D().map.pickupShort; var p = pointById(v); return (p.order ? p.order + ". " : "") + p.name[lang]; }

  function fetchRoute(pts) {
    var q = pts.map(function (p) { return p[1].toFixed(5) + "," + p[0].toFixed(5); }).join(";") + "?overview=full&geometries=geojson&steps=true";
    var i = 0;
    function attempt() {
      if (i >= ROUTERS.length) return Promise.reject(new Error("no route"));
      return fetch(ROUTERS[i++] + q)
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (j) { if (j.code !== "Ok" || !j.routes || !j.routes[0]) throw new Error(j.code); return j.routes[0]; })
        .catch(attempt);
    }
    return attempt();
  }
  function lineLayer(lls, color, w) {
    return L.featureGroup([
      L.polyline(lls, { color: "#000", weight: w + 4, opacity: .55, interactive: false }),
      L.polyline(lls, { color: color, weight: w, opacity: .95, interactive: false })
    ]);
  }
  function legLatLngs(leg) {
    var out = [];
    leg.steps.forEach(function (s) { s.geometry.coordinates.forEach(function (c) { out.push([c[1], c[0]]); }); });
    return out;
  }
  function geoLatLngs(g) { return g.coordinates.map(function (c) { return [c[1], c[0]]; }); }
  function fmtDist(m) {
    var km = m / 1000, s = km < 10 ? km.toFixed(1) : String(Math.round(km));
    return (lang === "en" ? s : s.replace(".", ",")) + " km";
  }
  function fmtDur(sec) {
    var u = D().map.units, m = Math.max(1, Math.round(sec / 60)), h = Math.floor(m / 60); m %= 60;
    return h ? h + " " + u.h + (m ? " " + m + " " + u.min : "") : m + " " + u.min;
  }
  function stepText(st) {
    var S = D().map.steps, m = st.maneuver || {}, t = m.type, mod = m.modifier || "", txt;
    if (t === "depart") txt = S.depart;
    else if (t === "arrive") txt = S.arrive;
    else if (t === "roundabout" || t === "rotary" || t === "exit roundabout" || t === "exit rotary") txt = S.roundabout.replace("{n}", m.exit || 1);
    else if (t === "fork" || t === "merge" || t === "on ramp" || t === "off ramp") txt = /left/.test(mod) ? S.keepLeft : /right/.test(mod) ? S.keepRight : S.cont;
    else if (t === "new name" || ((t === "continue" || t === "notification") && (!mod || mod === "straight"))) txt = S.cont;
    else txt = S.turn[mod] || S.cont;
    if (st.name && t !== "arrive") txt += " " + S.onto.replace("{name}", st.name);
    return txt;
  }
  function gmapsUrl(points) {
    var f = function (ll) { return ll[0] + "," + ll[1]; };
    var u = "https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=" + f(points[0]) + "&destination=" + f(points[points.length - 1]);
    if (points.length > 2) u += "&waypoints=" + encodeURIComponent(points.slice(1, -1).map(f).join("|"));
    return u;
  }

  function loadTour() {
    if (tourPromise) return tourPromise;
    var pts = [pickupLL()].concat(tourStops().map(function (p) { return [p.lat, p.lng]; })).concat([pickupLL()]);
    tourPromise = fetchRoute(pts).then(function (r) {
      tourData = r;
      tourLayer = lineLayer(geoLatLngs(r.geometry), "#d4f51e", 4).addTo(map);
      map.removeLayer(routeLine);
      L.marker(pickupLL(), {
        icon: L.divIcon({ html: '<div class="pin tour"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h14l4 5v6h-2a2.5 2.5 0 0 1-5 0H9a2.5 2.5 0 0 1-5 0H3zm2 2v3h4V8zm6 0v3h4V8zm6 .5V11h2.5z"/></svg></div>', className: "", iconSize: [38, 38], iconAnchor: [19, 46], popupAnchor: [0, -44] }),
        title: D().map.pickupShort
      }).addTo(map).bindPopup(function () { return '<div class="pop-body"><h3>' + esc(D().map.pickup) + "</h3></div>"; });
      return r;
    }, function (e) { tourPromise = null; throw e; });
    return tourPromise;
  }
  function clearDir() {
    [dirLayer, hiLayer].forEach(function (l) { if (l) map.removeLayer(l); });
    dirLayer = hiLayer = null; dir = null; renderDir();
  }
  function openTourDir() {
    map.closePopup();
    [dirLayer, hiLayer].forEach(function (l) { if (l) map.removeLayer(l); });
    dirLayer = hiLayer = null;
    dir = { mode: "tour", loading: !tourData, error: false, leg: -1 };
    var mine = dir;
    renderDir();
    loadTour().then(function () {
      if (dir !== mine) return;
      dir.loading = false; renderDir();
      map.fitBounds(tourLayer.getBounds(), { padding: [30, 30] });
    }, function () { if (dir !== mine) return; dir.loading = false; dir.error = true; renderDir(); });
  }
  function nearestStop(p) {
    var best = null, bd = Infinity;
    tourStops().forEach(function (s) { var d = Math.pow(s.lat - p.lat, 2) + Math.pow(s.lng - p.lng, 2); if (d < bd) { bd = d; best = s; } });
    return best ? best.id : "pickup";
  }
  function openPointDir(id) {
    var p = pointById(id), stops = tourStops(), from;
    if (p.order) from = p.order === 1 ? "pickup" : stops[p.order - 2].id; // từ điểm trước đó trong tour
    else from = nearestStop(p);                                            // điểm ngoài tour: từ điểm tour gần nhất
    map.closePopup();
    dir = { mode: "point", destId: id, from: from };
    computePoint();
  }
  function computePoint() {
    var my = ++reqId;
    dir.loading = true; dir.error = false; dir.route = null;
    if (dirLayer) { map.removeLayer(dirLayer); dirLayer = null; }
    renderDir();
    var p = pointById(dir.destId);
    fetchRoute([placeLL(dir.from), [p.lat, p.lng]]).then(function (r) {
      if (my !== reqId || !dir) return;
      dir.loading = false; dir.route = r;
      dirLayer = lineLayer(geoLatLngs(r.geometry), "#ffffff", 5).addTo(map);
      map.fitBounds(dirLayer.getBounds(), { padding: [40, 40] });
      renderDir();
    }, function () { if (my !== reqId || !dir) return; dir.loading = false; dir.error = true; renderDir(); });
  }
  function showLeg(i) {
    if (!tourData) return;
    if (hiLayer) map.removeLayer(hiLayer);
    dir.leg = i;
    hiLayer = lineLayer(legLatLngs(tourData.legs[i]), "#ffffff", 6).addTo(map);
    map.fitBounds(hiLayer.getBounds(), { padding: [50, 50] });
    renderDir();
  }
  function renderDir() {
    var panel = $("#dir-panel");
    if (!panel) return;
    if (!dir || !map) { panel.hidden = true; panel.innerHTML = ""; return; }
    var m = D().map, h = "", body = "";
    if (dir.loading) body = '<p class="dir-msg">' + esc(m.loading) + "</p>";
    else if (dir.error) body = '<p class="dir-msg err">' + esc(m.routeError) + "</p>";

    if (dir.mode === "tour") {
      var stops = tourStops(), seq = ["pickup"].concat(stops.map(function (s) { return s.id; })).concat(["pickup"]);
      h = '<div class="dir-head"><b>' + esc(m.tourTitle) + '</b><button type="button" class="dir-close" aria-label="' + esc(D().ui.close) + '">✕</button></div>';
      if (!dir.loading && !dir.error) {
        body = '<p class="dir-sum">' + fmtDist(tourData.distance) + " · " + fmtDur(tourData.duration) + "</p><small>" + esc(m.total) + " – " + esc(m.byCar) + "</small>" +
          '<p class="dir-msg">' + esc(m.legHint) + '</p><ul class="dir-legs">' +
          tourData.legs.map(function (leg, i) {
            var dest = stops[i], day = dest ? dest.day.charAt(0) : "2";
            var prevDay = i === 0 ? null : stops[i - 1].day.charAt(0);
            var head = day !== prevDay ? '<li style="border:0;padding:6px 0 4px"><span class="tag">' + esc(dayLabel({ day: day })) + "</span></li>" : "";
            return head + '<li><button type="button" class="btn sm" data-leg="' + i + '" style="text-transform:none;letter-spacing:0;text-align:left;width:100%' +
              (dir.leg === i ? ";background:var(--lime);color:#000" : "") + '"><b>' + esc(placeName(seq[i])) + " → " + esc(placeName(seq[i + 1])) + "</b>" +
              "<span>" + fmtDist(leg.distance) + " · " + fmtDur(leg.duration) + "</span></button></li>";
          }).join("") + "</ul>";
      }
      body += '<div class="dir-actions"><a class="btn" target="_blank" rel="noopener" href="' + esc(gmapsUrl(seq.map(placeLL))) + '">' + esc(m.openGoogle) + "</a>" +
        '<button type="button" class="btn" data-clear>' + esc(m.clear) + "</button></div>";
    } else {
      var p = pointById(dir.destId);
      var opts = ["pickup"].concat(tourStops().map(function (s) { return s.id; }))
        .concat(window.POINTS.filter(function (x) { return !x.order; }).map(function (x) { return x.id; }))
        .filter(function (v) { return v !== dir.destId; });
      h = '<div class="dir-head"><b>' + esc(m.dirTitle) + '</b><button type="button" class="dir-close" aria-label="' + esc(D().ui.close) + '">✕</button></div>' +
        "<label>" + esc(m.from) + '<select id="dir-from">' + opts.map(function (v) {
          return '<option value="' + v + '"' + (v === dir.from ? " selected" : "") + ">" + esc(v === "pickup" ? m.pickup : placeName(v)) + "</option>";
        }).join("") + "</select></label>" +
        '<p class="dir-to"><small>' + esc(m.to) + "</small><strong>" + esc(placeName(dir.destId)) + "</strong></p>";
      if (dir.route) {
        var steps = dir.route.legs[0].steps.filter(function (s) { return s.distance > 0 || s.maneuver.type === "arrive"; });
        body = '<p class="dir-sum">' + fmtDist(dir.route.distance) + " · " + fmtDur(dir.route.duration) + "</p><small>" + esc(m.byCar) + "</small>" +
          '<ol class="dir-steps">' + steps.map(function (s) {
            return "<li>" + esc(stepText(s)) + (s.distance > 0 ? " <span>" + fmtDist(s.distance) + "</span>" : "") + "</li>";
          }).join("") + "</ol>";
      }
      body += '<div class="dir-actions"><a class="btn" target="_blank" rel="noopener" href="' + esc(gmapsUrl([placeLL(dir.from), [p.lat, p.lng]])) + '">' + esc(m.openGoogle) + "</a>" +
        '<button type="button" class="btn" data-clear>' + esc(m.clear) + "</button></div>";
    }
    panel.innerHTML = h + body;
    panel.hidden = false;
    panel.querySelector(".dir-close").addEventListener("click", clearDir);
    panel.querySelector("[data-clear]").addEventListener("click", clearDir);
    var sel = panel.querySelector("#dir-from");
    if (sel) sel.addEventListener("change", function () { dir.from = sel.value; computePoint(); });
    $$("[data-leg]", panel).forEach(function (b) { b.addEventListener("click", function () { showLeg(+b.dataset.leg); }); });
    L.DomEvent.disableScrollPropagation(panel); L.DomEvent.disableClickPropagation(panel);
  }
  function updateMapText() {
    if (!map) return;
    Object.keys(markers).forEach(function (k) { markers[k].m.setPopupContent(popupHtml(markers[k].p)); markers[k].m.options.title = markers[k].p.name[lang]; });
    var c = legendCtl.getContainer();
    c.querySelector(".legend").innerHTML = legendHtml();
    c.querySelector(".legend-toggle").textContent = D().map.legendBtn;
    [["in", "zoomIn"], ["out", "zoomOut"]].forEach(function (z) {
      var b = map.getContainer().querySelector(".leaflet-control-zoom-" + z[0]);
      if (b) { b.title = D().ui[z[1]]; b.setAttribute("aria-label", D().ui[z[1]]); }
    });
    renderDir();
  }
  function renderPointList() {
    var pts = window.POINTS.slice().sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
    $("#point-list").innerHTML = pts.map(function (p) {
      return '<li class="' + (p.order ? "tour" : "") + '"><button type="button" data-id="' + p.id + '"><span class="n">' + (p.order || "•") + "</span>" + esc(p.name[lang]) + "</button></li>";
    }).join("");
  }
  $("#point-list").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b || !map) return;
    var o = markers[b.dataset.id];
    if (!map.hasLayer(o.m)) { $("#only-tour").checked = false; $("#only-tour").dispatchEvent(new Event("change")); }
    $("#map").scrollIntoView({ behavior: "smooth", block: "center" });
    map.flyTo(o.m.getLatLng(), 13, { duration: .8 });
    setTimeout(function () { o.m.openPopup(); }, 850);
  });

  /* ---------- Điều hướng ---------- */
  function moveCursor() {
    var a = $('.nav-list a[data-page="' + page + '"]'), cur = $("#nav-cursor");
    if (!a || !a.offsetWidth) return;
    var w = a.offsetWidth * .6;
    cur.style.width = w + "px";
    cur.style.transform = "translateX(" + (a.offsetLeft + (a.offsetWidth - w) / 2) + "px)";
  }
  function show(p, fromHash) {
    if (PAGES.indexOf(p) < 0) p = "decouvrir";
    var changed = p !== page; page = p;
    $$(".page").forEach(function (s) { s.hidden = s.dataset.page !== p; });
    $$(".nav-list a").forEach(function (a) { a.dataset.page === p ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    moveCursor();
    $(".nav").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false");
    if (p === "carte") { initMap(); setTimeout(function () { map && map.invalidateSize(); }, 60); }
    if (p === "catalogue") renderTab();
    if (p === "engagements") countUp();
    if (changed || fromHash) window.scrollTo({ top: 0, behavior: "auto" });
  }
  window.addEventListener("hashchange", function () { show(location.hash.slice(1), true); });
  document.addEventListener("click", function (e) { // bấm lại đúng mục đang mở vẫn đưa về đầu trang
    var a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); show(location.hash.slice(1), true); }
  });
  window.addEventListener("resize", moveCursor);
  $("#burger").addEventListener("click", function () {
    var open = $(".nav").classList.toggle("open"); this.setAttribute("aria-expanded", open);
  });

  /* ---------- Đổi ngôn ngữ (không tải lại trang) ---------- */
  var btn = $("#lang-btn"), ul = $("#lang-list");
  function closeLang() { ul.hidden = true; btn.setAttribute("aria-expanded", "false"); }
  btn.addEventListener("click", function () {
    ul.hidden = !ul.hidden; btn.setAttribute("aria-expanded", !ul.hidden);
    if (!ul.hidden) (ul.querySelector('[aria-selected="true"]') || ul.firstElementChild).focus();
  });
  ul.addEventListener("click", function (e) { var li = e.target.closest("li"); if (li) { setLang(li.dataset.lang); closeLang(); btn.focus(); } });
  ul.addEventListener("keydown", function (e) {
    var li = e.target.closest("li"); if (!li) return;
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); li.click(); }
    if (e.key === "ArrowDown") { e.preventDefault(); (li.nextElementSibling || ul.firstElementChild).focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); (li.previousElementSibling || ul.lastElementChild).focus(); }
    if (e.key === "Escape") { closeLang(); btn.focus(); }
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".lang")) closeLang(); });

  function renderAll() {
    applyStatic(); renderVideo(); renderBlocks(); renderCatalogue(); renderResp(); renderFooter(); renderPointList(); updateMapText();
    setTimeout(moveCursor, 30);
  }
  function setLang(l) {
    if (!LANGS[l]) return;
    lang = l; localStorage.setItem("lang", l); renderAll();
  }

  /* ---------- Ảnh nền các mục ---------- */
  $$("[data-bg]").forEach(function (el) {
    el.style.backgroundImage = "url('" + el.dataset.bg + "'), linear-gradient(160deg, #1f3a1a 0%, #0d2524 55%, #3d4f0f 100%)";
  });

  renderAll();
  show(location.hash.slice(1) || "decouvrir", false);
  if (document.fonts) document.fonts.ready.then(moveCursor);
})();
