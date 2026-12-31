/* 公共交互：图片灯箱 + 页脚年份。详情页 / 文章页引入即可。 */
(function () {
  "use strict";

  /* ---------- 灯箱：点击 figure.shot 里的图片放大 ---------- */
  var lb = document.getElementById("lightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.id = "lightbox";
    lb.hidden = true;
    lb.innerHTML = '<span class="x">ESC 关闭</span><img alt="">';
    document.body.appendChild(lb);
  }
  var lbImg = lb.querySelector("img");

  function open(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt || "";
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function close() {
    lb.hidden = true;
    lbImg.removeAttribute("src");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.tagName === "IMG" && t.closest("figure.shot") && !lb.contains(t)) {
      open(t.currentSrc || t.src, t.alt);
    } else if (t === lb || t === lbImg || (t.classList && t.classList.contains("x"))) {
      close();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lb.hidden) close();
  });

  /* ---------- 图片挂了给个可见提示，别留破图 ---------- */
  document.addEventListener("error", function (e) {
    var img = e.target;
    if (!img || img.tagName !== "IMG") return;
    var fig = img.closest("figure");
    if (!fig || fig.dataset.broken) return;
    fig.dataset.broken = "1";
    var cap = fig.querySelector("figcaption");
    if (cap) cap.textContent += "（缺图）";
    fig.style.opacity = ".4";
  }, true);
})();

/* ---------- 页面背景轮换：Kula Diamond 五张图，交叉淡入 ---------- */
(function () {
  "use strict";

  var script = document.currentScript;
  var base = script && script.src ? script.src.replace(/js\/site\.js(?:\?.*)?$/, "") : "";
  var FILES = ["kula-1.webp", "kula-2.webp", "kula-3.webp", "kula-4.webp", "kula-5.webp"];
  var INTERVAL = 8000;   // 每张停留 8 秒；淡入淡出时长在 CSS 里（1.8s）

  var stage = document.createElement("div");
  stage.className = "bg-stage";
  stage.setAttribute("aria-hidden", "true");
  var layers = FILES.map(function (f) {
    var el = document.createElement("i");
    el.className = "bg-img";
    el.style.backgroundImage = 'url("' + base + "assets/bg/" + f + '")';
    stage.appendChild(el);
    return el;
  });
  var veil = document.createElement("i");
  veil.className = "bg-veil";
  stage.appendChild(veil);
  document.body.insertBefore(stage, document.body.firstChild);
  document.documentElement.classList.add("has-bg");

  /* 右下角小胶囊：显示当前第几张，点一下切下一张 */
  var chip = document.createElement("button");
  chip.type = "button";
  chip.className = "bg-chip";
  chip.title = "切换背景";
  chip.setAttribute("aria-label", "切换页面背景");
  var dots = document.createElement("span");
  dots.className = "dots";
  var dotEls = FILES.map(function () {
    var d = document.createElement("i");
    dots.appendChild(d);
    return d;
  });
  chip.appendChild(dots);
  chip.appendChild(document.createTextNode("KULA DIAMOND"));
  document.body.appendChild(chip);

  var cur = -1;
  var timer = null;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function show(i) {
    i = ((i % layers.length) + layers.length) % layers.length;
    if (i === cur) return;
    cur = i;
    layers.forEach(function (el, k) { el.classList.toggle("on", k === cur); });
    dotEls.forEach(function (el, k) { el.classList.toggle("on", k === cur); });
  }

  function schedule() {
    clearTimeout(timer);
    if (reduce) return;
    timer = setTimeout(function () {
      show(cur + 1);
      schedule();
    }, INTERVAL);
  }

  chip.addEventListener("click", function () {
    show(cur + 1);
    schedule();
  });
  // 切到别的标签页时暂停计时，回来再接着轮
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) clearTimeout(timer);
    else schedule();
  });

  // 随机一张开场，免得每次都从同一张开始
  var start = Math.floor(Math.random() * layers.length);
  show(start);
  schedule();
  window.__bgShow = show;   // 调试用：控制台里 __bgShow(2) 直接切图
})();
