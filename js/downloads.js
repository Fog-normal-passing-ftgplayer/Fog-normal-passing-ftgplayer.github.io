/* 详情页「下载源码」块。
   用法：页面里放一个占位 <div data-download="项目 id"></div>，
   先引入 data/projects.js，再引入本脚本；内容由 repo + source 自动生成。
   下载地址 = window.GH_PROXIES 里的加速前缀 + GitHub 官方归档地址。
   改线路 / 改版本只动 data/projects.js，不用碰 HTML。 */
(function () {
  "use strict";

  var list = window.PROJECTS || [];
  var proxies = window.GH_PROXIES || [];
  var slots = document.querySelectorAll("[data-download]");
  if (!slots.length) return;

  function byId(id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  /* GitHub 官方源码归档（zip）：tag 用 refs/tags，分支用 refs/heads */
  function archiveUrl(p) {
    var s = p.source || {};
    var ref = encodeURIComponent(s.ref || "main");
    if (s.type === "tag") return p.repo + "/archive/refs/tags/" + ref + ".zip";
    return p.repo + "/archive/refs/heads/" + ref + ".zip";
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  Array.prototype.forEach.call(slots, function (slot) {
    var p = byId(slot.getAttribute("data-download"));
    if (!p || !p.repo) return;

    var raw = archiveUrl(p);
    var s = p.source || {};
    var sub = [];
    sub.push(s.type === "tag" ? "标签 " + s.label + " 的源码快照" : (s.label || "主分支") + "的源码快照（最新提交）");
    sub.push("zip 压缩包");
    if (s.size) sub.push(s.size);

    var acts = proxies.map(function (it, idx) {
      var url = it.prefix + raw;
      var cls = idx === 0 ? "btn" : "btn ghost";
      var label = idx === 0 ? (it.action || "国内加速下载") + ' <span class="arrow">↓</span>' : esc(it.name);
      return '<a class="' + cls + '" href="' + esc(url) + '" download>' + label + '</a>';
    }).join("");

    var names = proxies.map(function (it) {
      return '<a href="' + esc(it.prefix + raw) + '" download>' + esc(it.name) + '</a>';
    }).join(" · ");

    var short = p.repo.replace(/^https?:\/\/(www\.)?github\.com\//, "github.com/");

    slot.innerHTML =
      '<section class="dlcard" id="download" aria-label="下载源码">' +
        '<div class="dl-txt">' +
          '<p class="dl-title">下载源码</p>' +
          '<p class="dl-sub">' + esc(sub.join(" · ")) + '</p>' +
        '</div>' +
        '<div class="dl-act">' + acts +
          '<a class="btn ghost" href="' + esc(raw) + '" download>GitHub 原地址 <span class="arrow">↗</span></a>' +
        '</div>' +
        '<p class="dl-note">加速线路：' + names + '，转发的是 GitHub 官方归档地址（<code>' + esc(short) + '/archive/…</code>），文件不经过本站。某条线路慢或打不开就换一条，或用 GitHub 原地址。</p>' +
      '</section>';
  });
})();
