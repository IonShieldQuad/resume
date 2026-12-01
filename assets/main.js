(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var TITLES = {
    en: "Lily Grinina — AI-first Developer · AI Agents & Automation",
    ru: "Лилия Гринина — AI-first разработчик · ИИ-агенты и автоматизация"
  };

  var UI_TEXT = {
    en: {
      sys: "SYS.STATUS: OPEN TO WORK",
      print: "Print / Save as PDF"
    },
    ru: {
      sys: "СИСТЕМА: В ПОИСКЕ",
      print: "Печать / Сохранить в PDF"
    }
  };

  var langBtns = Array.prototype.slice.call(
    document.querySelectorAll(".lang-btn")
  );
  var printBtn = document.getElementById("print-btn");

  function applyLang(lang, persist) {
    var blocks = document.querySelectorAll(".lang");
    for (var i = 0; i < blocks.length; i++) {
      var on = blocks[i].getAttribute("data-lang") === lang;
      blocks[i].classList.toggle("active", on);
    }
    for (var j = 0; j < langBtns.length; j++) {
      var pressed = langBtns[j].getAttribute("data-lang") === lang;
      langBtns[j].setAttribute("aria-pressed", pressed ? "true" : "false");
    }
    var labels = UI_TEXT[lang] || UI_TEXT.en;
    var translated = document.querySelectorAll("[data-tr]");
    for (var t = 0; t < translated.length; t++) {
      var key = translated[t].getAttribute("data-tr");
      if (labels[key]) translated[t].textContent = labels[key];
    }
    if (printBtn) {
      printBtn.setAttribute("aria-label", labels.print);
      printBtn.setAttribute("title", labels.print);
    }
    if (TITLES[lang]) document.title = TITLES[lang];
    root.lang = lang;
    // the portfolio beside this resume takes ?lang= too: a cross-link should land
    // in the language the reader is already in, not in their browser's
    var xlinks = document.querySelectorAll(
      'a[href^="https://ionshieldquad.github.io/msbinarylily"]'
    );
    for (var x = 0; x < xlinks.length; x++) {
      var raw = xlinks[x].getAttribute("href");
      var cut = raw.indexOf("#");
      var hash = cut >= 0 ? raw.slice(cut) : "";
      var bare = cut >= 0 ? raw.slice(0, cut) : raw;
      xlinks[x].setAttribute("href", bare.split("?")[0] + "?lang=" + lang + hash);
    }
    if (persist) {
      try { localStorage.setItem("resume-lang", lang); } catch (e) {}
    }
  }

  /* A link can name the language it must open in: ?lang=en / ?lang=ru (case
     insensitive). It outranks the stored choice, and it is not stored itself — the
     visitor's own preference has to stay what it was. */
  var urlLang = null;
  try {
    var asked = (new URLSearchParams(window.location.search).get("lang") || "")
      .trim()
      .toLowerCase();
    if (asked === "ru" || asked === "en") urlLang = asked;
  } catch (e) {}

  var saved = null;
  try { saved = localStorage.getItem("resume-lang"); } catch (e) {}
  applyLang(urlLang || (saved === "ru" || saved === "en" ? saved : "en"), false);

  for (var k = 0; k < langBtns.length; k++) {
    langBtns[k].addEventListener("click", function () {
      var chosen = this.getAttribute("data-lang");
      applyLang(chosen, true);
      // the address bar now names the language, so the URL in it is the one worth
      // sending to someone else
      try {
        var u = new URL(window.location.href);
        u.searchParams.set("lang", chosen);
        window.history.replaceState(null, "", u.pathname + u.search + u.hash);
      } catch (e) {}
    });
  }

  if (printBtn) {
    printBtn.addEventListener("click", function () {
      var details = document.querySelectorAll(".qa");
      var openStates = [];
      for (var q = 0; q < details.length; q++) {
        openStates[q] = details[q].open;
        details[q].open = true;
      }
      var restoreDetails = function () {
        for (var r = 0; r < details.length; r++) details[r].open = openStates[r];
        window.removeEventListener("afterprint", restoreDetails);
      };
      window.addEventListener("afterprint", restoreDetails);
      window.print();
    });
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduce) {
    for (var m = 0; m < targets.length; m++) targets[m].classList.add("in");
  } else {
    var io = new IntersectionObserver(function (entries) {
      for (var n = 0; n < entries.length; n++) {
        if (entries[n].isIntersecting) {
          entries[n].target.classList.add("in");
          io.unobserve(entries[n].target);
        }
      }
    }, { threshold: 0.12 });
    for (var p = 0; p < targets.length; p++) io.observe(targets[p]);
  }
})();
