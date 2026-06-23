$(function () {
  $("body").addClass("animations-ready");
  const $html = $("html");
  const $navbar = $(".navbar");
  const $backToTop = $("#backToTop");
  const $themeToggle = $("#themeToggle");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applyTheme(theme) {
    const dark = theme === "dark";
    $html.attr("data-bs-theme", theme);
    $themeToggle
      .attr("aria-label", dark ? "Activar modo claro" : "Activar modo oscuro")
      .find("i")
      .attr("class", dark ? "bi bi-sun" : "bi bi-moon-stars");
  }

  const savedTheme = localStorage.getItem("cv-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  applyTheme(savedTheme || preferredTheme);

  $themeToggle.on("click", function () {
    const nextTheme = $html.attr("data-bs-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("cv-theme", nextTheme);
    applyTheme(nextTheme);
  });

  $("a[href^='#']").on("click", function (event) {
    const target = $(this.getAttribute("href"));
    if (!target.length) return;
    event.preventDefault();
    $("html, body").animate({ scrollTop: target.offset().top - 72 }, reduceMotion ? 0 : 450);
    const nav = bootstrap.Collapse.getInstance(document.getElementById("mainNav"));
    if (nav) nav.hide();
  });

  $backToTop.on("click", function () { $("html, body").animate({ scrollTop: 0 }, reduceMotion ? 0 : 450); });
  $("#currentYear").text(new Date().getFullYear());

  function updateScrollState() {
    const scrollTop = $(window).scrollTop();
    $navbar.toggleClass("scrolled", scrollTop > 30);
    $backToTop.toggleClass("visible", scrollTop > 600);

    let currentId = "";
    $("main section[id]").each(function () {
      if ($(this).offset().top - 130 <= scrollTop) currentId = this.id;
    });
    $(".nav-link").removeClass("active").filter(`[href='#${currentId}']`).addClass("active");
  }

  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $(".reveal").each(function () { observer.observe(this); });
  } else {
    $(".reveal").addClass("visible");
  }

  $(window).on("scroll", updateScrollState);
  updateScrollState();
});
