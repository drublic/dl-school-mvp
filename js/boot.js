/**
 * Load slide HTML fragments, then start Reveal.
 * Edit the list when you add a new workshop block.
 */
(function () {
  var SLIDE_FILES = [
    "slides/00-kickoff.html",
    "slides/01-openspec.html",
    "slides/02-idea.html",
    "slides/03-live-1.html",
    "slides/04-live-2.html",
    "slides/05-close.html",
  ];

  var TAG_LABELS = { repeat: "Repeat", bonus: "Bonus", summary: "Summary" };

  function prepareInSlideHeaders() {
    var headerHtml =
      '<div class="dl-header">' +
      '<img src="images/dl-school-logo-icon.svg" alt="DL">' +
      '<div class="dl-header-text">' +
      '<span class="dl-top">DIGITALE LEUTE</span>' +
      '<span class="dl-bottom">SCHOOL</span>' +
      "</div>" +
      "</div>";

    document
      .querySelectorAll(".reveal .slides > section")
      .forEach(function (sec) {
        var inner = sec.querySelector(":scope > .slide-inner");
        if (!inner) return;

        // Ensure a header node exists in markup for older fragments; chrome
        // renders the visible one, and CSS hides these in-slide copies.
        if (!inner.querySelector(":scope > .dl-header")) {
          inner.insertAdjacentHTML("afterbegin", headerHtml);
        }

        var legacyLogo = inner.querySelector(
          'img[src="images/dl-school-logo.svg"]',
        );
        if (legacyLogo && legacyLogo.closest(".col-60, .col-40")) {
          if (!legacyLogo.closest('[style*="rgba(255,255,255"]')) {
            legacyLogo.remove();
          }
        }
      });
  }

  function syncDeckChromeHeaderLayout() {
    var chrome = document.getElementById("deck-chrome-header");
    if (!chrome || typeof Reveal === "undefined" || !Reveal.isReady()) return;

    // Pin to the Reveal stage (stable across transitions) — never to a
    // per-slide spacer, which moves off-screen while slides animate.
    var scale = Reveal.getScale();
    var conf = Reveal.getConfig();
    var slideW = conf.width;
    var slideH = conf.height;
    var reveal = document.querySelector(".reveal");
    if (!reveal) return;
    var stage = reveal.getBoundingClientRect();
    var scaledW = slideW * scale;
    var scaledH = slideH * scale;
    var slideLeft = stage.left + (stage.width - scaledW) / 2;
    var slideTop = stage.top + (stage.height - scaledH) / 2;

    var slide = Reveal.getCurrentSlide();
    var inner = slide && slide.querySelector(":scope > .slide-inner");
    var padL = 56;
    var padR = 56;
    // Keep header Y identical on every slide (ignore per-slide padding-top
    // variants like .slide-compact). Matches absolute .dl-header top in CSS.
    var padT = 36;
    if (inner) {
      var cs = getComputedStyle(inner);
      padL = parseFloat(cs.paddingLeft) || padL;
      padR = parseFloat(cs.paddingRight) || padR;
    }

    chrome.style.left = Math.round(slideLeft + padL * scale) + "px";
    chrome.style.top = Math.round(slideTop + padT * scale) + "px";
    chrome.style.width = Math.round(slideW - padL - padR) + "px";
    chrome.style.transform = "scale(" + scale + ")";
    chrome.style.transformOrigin = "top left";
  }

  function triggerLoopMark(slide) {
    document.querySelectorAll(".loop-mark.is-marking").forEach(function (el) {
      el.classList.remove("is-marking");
    });
    if (!slide || !slide.getAttribute("data-loop-start")) return;
    var mark = slide.querySelector(".loop-mark");
    if (!mark) return;
    void mark.offsetWidth;
    mark.classList.add("is-marking");
  }

  function syncDeckChrome() {
    var slide = Reveal.getCurrentSlide();
    var bg = (
      (slide && slide.getAttribute("data-background-color")) ||
      ""
    ).toLowerCase();
    var dark = bg === "#151616" || bg === "#000" || bg === "#000000";
    document.documentElement.classList.toggle("deck-chrome-dark", dark);

    var chrome = document.getElementById("deck-chrome-header");
    if (!chrome) return;

    var existing = chrome.querySelector(".slide-tag");
    if (existing) existing.remove();

    var tag = ((slide && slide.getAttribute("data-slide-tag")) || "").toLowerCase();
    if (tag && TAG_LABELS[tag]) {
      var el = document.createElement("span");
      el.className = "slide-tag slide-tag-" + tag;
      el.textContent = TAG_LABELS[tag];
      chrome.appendChild(el);
    }

    // Contrast/tag only on slide change; layout stays put (footer-like).
    // Still refresh layout in case padding class differs between slides.
    syncDeckChromeHeaderLayout();
    triggerLoopMark(slide);
  }

  function startDeck() {
    prepareInSlideHeaders();

    var kiosk = new URLSearchParams(window.location.search).has("kiosk");

    Reveal.initialize({
      hash: true,
      loop: !kiosk,
      transition: "slide",
      backgroundTransition: "fade",
      slideNumber: kiosk ? false : "c/t",
      showSlideNumber: "all",
      controls: !kiosk,
      controlsLayout: "bottom-right",
      controlsTutorial: false,
      controlsBackArrows: "visible",
      progress: !kiosk,
      keyboard: !kiosk,
      touch: !kiosk,
      center: false,
      width: 1280,
      height: 720,
      margin: 0.05,
      totalTime: 3 * 60 * 60,
      plugins: [RevealNotes],
    });

    Reveal.on("ready", syncDeckChrome);
    Reveal.on("slidechanged", syncDeckChrome);
    Reveal.on("resize", syncDeckChromeHeaderLayout);
    window.addEventListener("resize", syncDeckChromeHeaderLayout);

    if (kiosk) {
      document.head.insertAdjacentHTML(
        "beforeend",
        "<style>#nav-btn,#nav-overlay,#deck-chrome-left,#deck-chrome-header{display:none!important}</style>",
      );
    }

    document.dispatchEvent(new Event("dl-slides-ready"));
  }

  var host = document.querySelector(".reveal .slides");
  if (!host) return;

  Promise.all(
    SLIDE_FILES.map(function (file) {
      return fetch(file).then(function (res) {
        if (!res.ok) throw new Error("Failed to load " + file + " (" + res.status + ")");
        return res.text();
      });
    }),
  )
    .then(function (parts) {
      host.innerHTML = parts.join("\n");
      startDeck();
    })
    .catch(function (err) {
      console.error(err);
      host.innerHTML =
        '<section data-background-color="#ffffff"><div class="slide-inner top">' +
        "<h2>Could not load slides</h2>" +
        "<p>Serve the deck over HTTP (<code>npm run start</code>) so fragment files can be fetched.</p>" +
        "<p>" +
        String(err).replace(/</g, "&lt;") +
        "</p></div></section>";
    });
})();
