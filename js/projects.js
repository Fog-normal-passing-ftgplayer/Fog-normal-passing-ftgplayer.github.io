/* 用 data/projects.js 里的数据渲染：项目总览卡片 + 筛选，以及首页的精选 / 全部项目 / 统计。 */
(function () {
  "use strict";

  var P = window.PROJECTS || [];
  var CATS = window.PROJECT_CATS || [{ id: "all", label: "全部" }];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function badgeStatus(p) {
    return '<span class="badge ' + esc(p.status) + '"><span class="dot"></span>' + esc(p.statusLabel) + "</span>";
  }
  function badgeCat(p) {
    return '<span class="badge cat">' + esc(p.catLabel) + "</span>";
  }
  function badgePlayNote(p) {
    return p.playNote ? '<span class="badge warn">' + esc(p.playNote) + "</span>" : "";
  }

  /* ---------- 卡片 ---------- */
  function cardHTML(p) {
    return (
      '<a class="pcard' + (p.status === "archived" ? " is-archived" : "") + '" href="' + esc(p.href) + '">' +
        '<div class="cover ' + esc(p.coverClass || "") + '">' +
          '<img src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.name) + '" loading="lazy" decoding="async" width="480" height="270">' +
        "</div>" +
        '<div class="body">' +
          '<div class="toprow">' + badgeCat(p) + badgeStatus(p) + "</div>" +
          "<h3>" + esc(p.name) + "</h3>" +
          "<p>" + esc(p.desc) + "</p>" +
          '<div class="meta"><span>' + esc(p.lang) + "</span><span>★ " + esc(p.stars) + "</span><span>更新 " + esc(p.updated) + "</span></div>" +
        "</div>" +
      "</a>"
    );
  }

  /* ---------- 精选大卡 ---------- */
  function featHTML(p) {
    return (
      '<a class="feat" href="' + esc(p.href) + '">' +
        '<div class="cover"><img src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.name) + '" decoding="async" width="640" height="360"></div>' +
        '<div class="body">' +
          '<div class="tags">' + badgeStatus(p) + badgeCat(p) + "</div>" +
          "<h3>" + esc(p.name) + "</h3>" +
          "<p>" + esc(p.tagline) + "</p>" +
          "<p>" + esc(p.desc) + "</p>" +
          '<div class="meta"><span>' + esc(p.lang) + "</span><span>★ " + esc(p.stars) + "</span><span>更新 " + esc(p.updated) + '</span><span class="go">看详情 →</span></div>' +
        "</div>" +
      "</a>"
    );
  }

  /* ---------- 紧凑清单 ---------- */
  function listHTML() {
    return P.map(function (p, i) {
      return (
        '<a href="' + esc(p.href) + '">' +
          '<span class="idx">' + pad(i + 1) + "</span>" +
          '<span class="nm">' + esc(p.name) + "</span>" +
          badgeStatus(p) +
          '<span class="arrow">↗</span>' +
        "</a>"
      );
    }).join("");
  }

  /* ---------- 项目总览页 ---------- */
  var grid = document.getElementById("project-grid");
  if (grid) {
    var filtersBox = document.getElementById("project-filters");
    var countBox = document.getElementById("project-count");
    var state = { cat: "all" };

    function render() {
      var list = P.filter(function (p) { return state.cat === "all" || p.cat === state.cat; });
      grid.innerHTML = list.length
        ? list.map(cardHTML).join("")
        : '<p class="empty">这个分类下还没有东西。</p>';
      if (countBox) {
        countBox.innerHTML = "显示 <b>" + list.length + "</b> / " + P.length + " 个项目" +
          (state.cat === "all" ? "　·　<b>" + P.filter(function (p) { return p.status === "active"; }).length + "</b> 个维护中，<b>" +
            P.filter(function (p) { return p.status === "archived"; }).length + "</b> 个已归档" : "");
      }
      if (filtersBox) {
        filtersBox.querySelectorAll("button").forEach(function (b) {
          var on = b.dataset.cat === state.cat;
          b.classList.toggle("on", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
      }
    }

    if (filtersBox) {
      filtersBox.innerHTML = CATS.map(function (c) {
        var n = c.id === "all" ? P.length : P.filter(function (p) { return p.cat === c.id; }).length;
        return '<button type="button" data-cat="' + esc(c.id) + '">' + esc(c.label) + '<span class="n">' + n + "</span></button>";
      }).join("");
      filtersBox.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-cat]");
        if (!b) return;
        state.cat = b.dataset.cat;
        render();
      });
    }
    render();
  }

  /* ---------- 首页 ---------- */
  var featBox = document.getElementById("home-featured");
  if (featBox) {
    var featured = P.filter(function (p) { return p.featured; });
    // 第一张做主视觉大卡，其余排成卡片
    featBox.innerHTML =
      (featured[0] ? featHTML(featured[0]) : "") +
      (featured.length > 1
        ? '<div class="card-grid">' + featured.slice(1).map(cardHTML).join("") + "</div>"
        : "");
  }

  /* ---------- 首页「Fog的游戏栏目」 ---------- */
  var gamesBox = document.getElementById("home-games");
  if (gamesBox) {
    var playable = P.filter(function (p) { return p.play; });
    gamesBox.innerHTML = playable.map(function (p) {
      return (
        '<article class="gcard">' +
          '<a class="gcard-cover" href="' + esc(p.play) + '" aria-label="开始游玩 ' + esc(p.name) + '">' +
            '<img src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt || p.name) + '" decoding="async" width="640" height="360">' +
            '<span class="gcard-play">▶ 开始游玩</span>' +
          "</a>" +
          '<div class="gcard-body">' +
            '<div class="tags">' + badgeCat(p) + badgeStatus(p) + badgePlayNote(p) + "</div>" +
            "<h3>" + esc(p.name) + "</h3>" +
            (p.intro ? '<p class="gcard-intro">' + esc(p.intro) + "</p>" : "") +
            '<p class="gcard-desc">' + esc(p.desc) + "</p>" +
            '<div class="gcard-act">' +
              '<a class="btn" href="' + esc(p.play) + '">开始游玩 <span class="arrow">→</span></a>' +
              '<a class="btn ghost" href="' + esc(p.href) + '">游戏介绍</a>' +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  var allBox = document.getElementById("home-all");
  if (allBox) allBox.innerHTML = listHTML();

  var statsBox = document.getElementById("home-stats");
  if (statsBox) {
    var active = P.filter(function (p) { return p.status === "active"; }).length;
    var archived = P.length - active;
    statsBox.innerHTML =
      "<span><b>" + P.length + "</b> 个项目</span>" +
      "<span><b>" + active + "</b> 个维护中</span>" +
      "<span><b>" + archived + "</b> 个已归档</span>" +
      "<span>整理于 <b>2026-12</b></span>";
  }
})();
