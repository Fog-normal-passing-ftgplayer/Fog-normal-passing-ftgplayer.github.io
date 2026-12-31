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
