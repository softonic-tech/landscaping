(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Header state, back-to-top, scroll progress, hero parallax ----------
  var header = document.querySelector(".site-header");
  var toTop = document.querySelector(".to-top");
  var progress = document.querySelector(".scroll-progress");
  var hero = document.querySelector(".hero");
  var heroPic = hero && hero.querySelector("picture");
  var ticking = false;

  function update() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 40);
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    }
    if (heroPic && !reduceMotion && y < hero.offsetHeight) {
      heroPic.style.transform = "translate3d(0," + y * 0.3 + "px,0)";
    }
  }
  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();

  // ---------- Mobile menu ----------
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("main-nav");
  function setMenu(open) {
    if (!burger || !nav) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  }
  if (burger && nav) {
    burger.addEventListener("click", function () {
      setMenu(burger.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }

  // ---------- Count-up numbers ----------
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    var duration = 1600;
    var start = null;
    el.textContent = "0" + suffix;
    function frame(ts) {
      if (start === null) start = ts;
      var t = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
    // Safety net: background tabs pause animation frames, so always settle on the real value.
    setTimeout(function () { el.textContent = target + suffix; }, duration + 150);
  }

  // ---------- Reveal on scroll (with stagger) ----------
  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  // Stagger siblings that share a parent (cards in a grid, steps, stats...).
  items.forEach(function (el) {
    var siblings = Array.prototype.filter.call(el.parentNode.children, function (c) {
      return c.classList.contains("reveal");
    });
    if (siblings.length > 1) {
      var cols = siblings.length % 4 === 0 ? 4 : siblings.length % 3 === 0 ? 3 : 2;
      el.style.setProperty("--d", ((siblings.indexOf(el) % cols) * 0.12).toFixed(2) + "s");
    }
  });

  function reveal(el) {
    el.classList.add("is-in");
    var counter = el.querySelector("[data-count]");
    if (counter) {
      var delay = parseFloat(el.style.getPropertyValue("--d")) || 0;
      setTimeout(function () { countUp(counter); }, delay * 1000 + 200);
    }
    // Once the entrance has played, drop the animation classes so hover effects work normally.
    setTimeout(function () {
      el.classList.remove("reveal", "reveal--left", "reveal--right", "reveal--zoom", "is-in");
      el.style.removeProperty("--d");
    }, 2200);
  }

  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            io.unobserve(entry.target);
            reveal(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(reveal);
  }

  // ---------- FAQ: only one open at a time ----------
  var faqs = document.querySelectorAll(".faq details");
  faqs.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  // ---------- Project gallery filters ----------
  var chips = document.querySelectorAll(".filters .chip");
  var workItems = document.querySelectorAll(".work-item");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) {
        c.classList.toggle("is-active", c === chip);
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      workItems.forEach(function (item) {
        var show = f === "all" || item.getAttribute("data-cat") === f;
        item.classList.remove("is-filtered-in");
        item.classList.toggle("is-hidden", !show);
        if (show) {
          // Already-revealed items get a quick pop so the change is visible.
          void item.offsetWidth;
          if (!item.classList.contains("reveal")) item.classList.add("is-filtered-in");
        }
      });
    });
  });

  // ---------- Lightbox for project photos ----------
  var groups = document.querySelectorAll("[data-lightbox], .school-grid");
  if (groups.length) {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Project photo");
    lb.innerHTML =
      '<figure><img alt="" /><figcaption></figcaption></figure>' +
      '<button type="button" class="lb-btn lb-close" aria-label="Close"><svg class="ic"><use href="#i-close" /></svg></button>' +
      '<button type="button" class="lb-btn lb-prev" aria-label="Previous photo"><svg class="ic"><use href="#i-chev" /></svg></button>' +
      '<button type="button" class="lb-btn lb-next" aria-label="Next photo"><svg class="ic"><use href="#i-chev" /></svg></button>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector("figcaption");
    var current = [];
    var index = 0;
    var lastFocus = null;

    function show(i) {
      index = (i + current.length) % current.length;
      var a = current[index];
      lbImg.src = a.getAttribute("href");
      lbImg.alt = a.getAttribute("data-caption") || "";
      lbCap.innerHTML = "";
      lbCap.appendChild(document.createTextNode(a.getAttribute("data-caption") || ""));
      var small = document.createElement("small");
      small.textContent = index + 1 + " / " + current.length;
      lbCap.appendChild(small);
    }
    function open(list, i) {
      current = list;
      lastFocus = document.activeElement;
      show(i);
      lb.classList.add("is-open");
      document.body.classList.add("lb-locked");
      lb.querySelector(".lb-close").focus();
    }
    function close() {
      lb.classList.remove("is-open");
      document.body.classList.remove("lb-locked");
      if (lastFocus) lastFocus.focus();
    }
    groups.forEach(function (group) {
      group.addEventListener("click", function (e) {
        var a = e.target.closest("a");
        if (!a || !group.contains(a)) return;
        e.preventDefault();
        var list = Array.prototype.filter.call(group.querySelectorAll("a"), function (x) {
          return !x.classList.contains("is-hidden");
        });
        open(list, list.indexOf(a));
      });
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(index - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(index + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") show(index + 1);
      else if (e.key === "ArrowLeft") show(index - 1);
    });
    // Swipe on touch screens
    var startX = null;
    lb.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
