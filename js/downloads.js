/* 详情页下载区块（都由 data/projects.js + 本脚本渲染，改链接只动数据与 GH_PROXIES）：

   1) 最新固件：占位 <div data-firmware="项目 id"></div>
      读项目的 release（tag / assets），链接 = 加速前缀 + repo + /releases/download/<tag>/<file>
   2) 下载源码：占位 <div data-download="项目 id"></div>
      读项目的 repo + source，链接 = 加速前缀 + GitHub 官方归档地址

   用法：页面里放占位，先引入 data/projects.js，再引入本脚本。 */
(function () {
  "use strict";

  var list = window.PROJECTS || [];
  var proxies = window.GH_PROXIES || [];
  var srcSlots = document.querySelectorAll("[data-download]");
  var fwSlots = document.querySelectorAll("[data-firmware]");
  if (!srcSlots.length && !fwSlots.length) return;

  function byId(id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function proxyNames() {
    return proxies.map(function (it) { return esc(it.name); }).join(" · ");
  }

  /* ---------- 最新固件（Release 附件） ---------- */
  Array.prototype.forEach.call(fwSlots, function (slot) {
    var p = byId(slot.getAttribute("data-firmware"));
    if (!p || !p.repo || !p.release) return;

    var r = p.release;
    var main = proxies[0] ? proxies[0].prefix : "";

    /* 同一套附件行渲染：最新 Release 与其他分支固件共用 */
    function assetRows(rel) {
      var base = p.repo + "/releases/download/" + encodeURIComponent(rel.tag) + "/";
      return (rel.assets || []).map(function (a) {
        var raw = base + encodeURIComponent(a.file);
        return '<li class="fw-item">' +
          '<div class="fw-info">' +
            '<p class="fw-file">' + esc(a.file) + (a.size ? '<span class="fw-size">' + esc(a.size) + '</span>' : '') + '</p>' +
            '<p class="fw-desc">' + (a.role ? '<b>' + esc(a.role) + '</b> · ' : '') + esc(a.desc || "") + '</p>' +
          '</div>' +
          '<div class="fw-act">' +
            (main ? '<a class="btn" href="' + esc(main + raw) + '" download>加速下载 <span class="arrow">↓</span></a>' : '') +
            '<a class="btn ghost" href="' + esc(raw) + '" download>原地址 <span class="arrow">↗</span></a>' +
          '</div>' +
        '</li>';
      }).join("");
    }

    var assets = r.assets || [];

    /* 其他分支固件（extraBranches）：分属不同 Release，按 label 分组放在最新固件列表下面 */
    var branches = (r.extraBranches || []).map(function (ex) {
      var exAssets = ex.assets || [];
      return '<div class="fw-branch">' +
        '<div class="fw-head">' +
          '<div>' +
            '<p class="fw-title fw-title-sm">' + esc(ex.label || "其他分支") + ' <span class="fw-ver">' + esc(ex.tag) + '</span></p>' +
            '<p class="fw-sub">' + esc(ex.name || "") + (ex.date ? ' · ' + esc(ex.date) + ' 发布' : '') + ' · ' + exAssets.length + ' 个文件</p>' +
          '</div>' +
          '<a class="fw-all" href="' + esc(p.repo + "/releases/tag/" + encodeURIComponent(ex.tag)) + '" target="_blank" rel="noopener">该版本 Release <span class="arrow">↗</span></a>' +
        '</div>' +
        '<ul class="fw-list">' + assetRows(ex) + '</ul>' +
      '</div>';
    }).join("");

    var note = "刷写：按住 <code>BOOTSEL</code> 键再插 USB，电脑出现 <code>RPI-RP2</code> 盘后把 .uf2 拖进去，自动重启生效；" +
      "两个无线接收端固件按手里的板子二选一。加速线路 " + proxyNames() +
      " 转发的是 GitHub Release 附件，文件不经过本站，某条慢就用「原地址」。";

    slot.innerHTML =
      '<section class="fwcard" aria-label="下载固件">' +
        '<div class="fw-head">' +
          '<div>' +
            '<p class="fw-title">最新固件 <span class="fw-ver">' + esc(r.tag) + '</span></p>' +
            '<p class="fw-sub">' + esc(r.name || "") + ' · ' + esc(r.date || "") + ' 发布 · ' + assets.length + ' 个文件</p>' +
          '</div>' +
          '<a class="fw-all" href="' + esc(p.repo + "/releases") + '" target="_blank" rel="noopener">全部版本与 Release <span class="arrow">↗</span></a>' +
        '</div>' +
        '<ul class="fw-list">' + assetRows(r) + '</ul>' +
        branches +
        '<p class="fw-note">' + note + '</p>' +
      '</section>';
  });

  /* ---------- 下载源码（GitHub 官方归档 zip） ---------- */
  function archiveUrl(p) {
    var s = p.source || {};
    var ref = encodeURIComponent(s.ref || "main");
    if (s.type === "tag") return p.repo + "/archive/refs/tags/" + ref + ".zip";
    return p.repo + "/archive/refs/heads/" + ref + ".zip";
  }

  Array.prototype.forEach.call(srcSlots, function (slot) {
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
      '<section class="dlcard" id="source" aria-label="下载源码">' +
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
