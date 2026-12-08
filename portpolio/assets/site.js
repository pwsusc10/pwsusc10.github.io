(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.getElementById("theme").addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  // PDF download: print the page with every section revealed and every card expanded
  var opened = [];
  function preparePrint() {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    opened = [];
    document.querySelectorAll("details.more:not([open])").forEach(function (d) { d.open = true; opened.push(d); });
  }
  function restorePrint() {
    opened.forEach(function (d) { d.open = false; });
    opened = [];
  }
  addEventListener("beforeprint", preparePrint);
  addEventListener("afterprint", restorePrint);
  document.querySelectorAll("[data-print]").forEach(function (btn) {
    btn.addEventListener("click", function () { preparePrint(); window.print(); });
  });

  // Project filter (main page only)
  var filters = document.querySelectorAll(".filter");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.dataset.filter;
      filters.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      document.querySelectorAll(".project").forEach(function (p) {
        p.hidden = f !== "all" && p.dataset.cat !== f;
      });
    });
  });

  // Fade-in on scroll
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  // Scroll progress bar
  var bar = document.querySelector(".scroll-progress");
  if (bar) {
    var update = function () {
      var max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
    };
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  }

  // Highlight the nav link of the section in view
  var links = {};
  document.querySelectorAll('nav.links a[href^="#"]').forEach(function (a) {
    links[a.getAttribute("href").slice(1)] = a;
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      Object.keys(links).forEach(function (id) {
        var on = id === e.target.id;
        links[id].classList.toggle("active", on);
        if (on) links[id].setAttribute("aria-current", "true");
        else links[id].removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  Object.keys(links).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) spy.observe(el);
  });
})();
