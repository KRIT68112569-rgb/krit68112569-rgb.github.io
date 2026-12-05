/* เอฟเฟกต์ของเว็บ: หน้าเปิดตัว "สวัสดีครับ" แตกกระจาย + ตัวหนังสือวาปขึ้นมา + เปลี่ยนหน้าแบบนุ่ม ๆ
   ถ้าไม่ต้องการเอฟเฟกต์ ลบบรรทัด <script src="js/main.js"></script> ออกจากไฟล์ .html ได้ เว็บยังใช้งานได้ปกติ */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var flag = function (get, set) {
    try { return get ? sessionStorage.getItem("fromNav") : sessionStorage.setItem("fromNav", "1"); } catch (e) { return null; }
  };

  /* ---------- หน้าเปิดตัว (เฉพาะหน้าแรก) ---------- */
  var wantIntro = document.body && document.body.hasAttribute("data-intro") && !reduce;
  if (wantIntro) {
    var fromNav = flag(true);
    try { sessionStorage.removeItem("fromNav"); } catch (e) {}
    if (fromNav) wantIntro = false;
  }
  var intro = null;
  if (wantIntro) {
    root.classList.add("intro-on");
    intro = document.createElement("div");
    intro.id = "intro";
    intro.setAttribute("role", "button");
    intro.setAttribute("tabindex", "0");
    intro.setAttribute("aria-label", "แตะเพื่อเข้าสู่เว็บไซต์");
    intro.innerHTML = '<div class="intro-box"><div class="intro-hi">สวัสดีครับ</div>' +
      '<div class="intro-hint">แตะที่ใดก็ได้เพื่อเข้าสู่เว็บไซต์ของผม</div></div>';
    document.body.appendChild(intro);
  }

  function shatter() {
    if (!intro || intro.dataset.done) return;
    intro.dataset.done = "1";
    var W = window.innerWidth, H = window.innerHeight;
    var cols = W < 700 ? 6 : 10, rows = W < 700 ? 8 : 6;
    var tw = Math.ceil(W / cols), th = Math.ceil(H / rows);
    var box = document.createElement("div");
    box.id = "shards";
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var tile = document.createElement("div");
        tile.className = "shard";
        tile.style.cssText = "left:" + c * tw + "px;top:" + r * th + "px;width:" + tw + "px;height:" + th + "px";
        var inner = intro.cloneNode(true);
        inner.removeAttribute("id");
        inner.className = "shard-in";
        inner.style.cssText = "width:" + W + "px;height:" + H + "px;left:" + -c * tw + "px;top:" + -r * th + "px";
        tile.appendChild(inner);
        box.appendChild(tile);
      }
    }
    document.body.appendChild(box);
    intro.remove();
    root.classList.remove("intro-on");
    var tiles = box.children;
    for (var i = 0; i < tiles.length; i++) {
      var t = tiles[i];
      var cx = parseFloat(t.style.left) + tw / 2 - W / 2;
      var cy = parseFloat(t.style.top) + th / 2 - H / 2;
      var dx = cx * (1.2 + Math.random()) + (Math.random() - .5) * 200;
      var dy = cy * (1.2 + Math.random()) + (Math.random() - .5) * 200 + 160;
      var rot = (Math.random() - .5) * 220;
      t.animate([
        { transform: "none", opacity: 1, offset: 0 },
        { opacity: 1, offset: .55 },
        { transform: "translate(" + dx + "px," + dy + "px) rotate(" + rot + "deg) scale(.5)", opacity: 0, offset: 1 }
      ], { duration: 900 + Math.random() * 500, delay: Math.random() * 120, easing: "cubic-bezier(.25,.7,.3,1)", fill: "forwards" });
    }
    setTimeout(function () { box.remove(); }, 1700);
  }
  if (intro) {
    intro.addEventListener("click", shatter);
    intro.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); shatter(); }
    });
  }

  /* ---------- ตัวหนังสือวาปขึ้นมา + เปลี่ยนหน้า ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var sel = ".photo,.hero h1,.hero .sub,.chips,.hero .btn,.pagehead h1,.pagehead p," +
      "main h2,main p,main .info li,main .card,main blockquote,main .links,main .btn";
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) {
      els[i].classList.add("warp");
      els[i].style.setProperty("--i", Math.min(i, 14));
    }
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
      var href = a.getAttribute("href");
      if (!/\.html(#.*)?$/.test(href) || reduce) return;
      e.preventDefault();
      flag(false);
      document.body.classList.add("leaving");
      setTimeout(function () { window.location.href = href; }, 380);
    });
  });
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) document.body.classList.remove("leaving");
  });
})();
