(function () {
  var DEFINITIONS = [
    { id: "intro", title: "Introduction", titleId: "Pengantar", level: 2, selector: ".E0kJGG_introduction" },
    { id: "github", title: "GitHub", titleId: "GitHub", level: 2, selector: "#github-contributions" },
    { id: "experience", title: "Experience", titleId: "Pengalaman", level: 2, selector: ".E0kJGG_experience" },
    { id: "selected-work", title: "Selected Work", titleId: "Karya Pilihan", level: 2, selector: ".E0kJGG_work" },
    { id: "ilmuprogram", title: "Ilmuprogram", titleId: "Ilmuprogram", level: 3, selector: ".E0kJGG_project:nth-of-type(1)" },
    { id: "mirov", title: "Mirov", titleId: "Mirov", level: 3, selector: ".E0kJGG_project:nth-of-type(2)" },
    { id: "injourney", title: "InJourney", titleId: "InJourney", level: 3, selector: ".E0kJGG_project:nth-of-type(3)" },
    { id: "al-azhar", title: "Al Azhar", titleId: "Al Azhar", level: 3, selector: ".E0kJGG_project:nth-of-type(4)" },
    { id: "contact", title: "Contact", titleId: "Kontak", level: 2, selector: ".E0kJGG_cta" }
  ];

  var sections = [];
  DEFINITIONS.forEach(function (def) {
    var target = document.querySelector(def.selector);
    if (target && (def.level === 2 || def.level === 3)) {
      sections.push({ id: def.id, title: def.title, titleId: def.titleId, level: def.level, el: target });
    }
  });
  if (!sections.length) return;

  function isIdLang() {
    return document.documentElement.getAttribute("data-lang") === "id";
  }

  var TOTAL_TICKS = 60;
  var LAST_TICK = TOTAL_TICKS - 1;
  var activeIndex = 0;

  var aside = document.createElement("aside");
  aside.className = "nx-si";
  aside.setAttribute("aria-label", "Section scroll indicator");

  var track = document.createElement("div");
  track.className = "nx-si-track";

  var tickEls = [];
  for (var i = 0; i < TOTAL_TICKS; i++) {
    var tickWrap = document.createElement("div");
    tickWrap.className = "nx-si-tickRow";
    tickWrap.style.top = ((i / LAST_TICK) * 100).toFixed(4) + "%";

    var tickLine = document.createElement("div");
    tickLine.className = "nx-si-tick" + (i % 5 === 0 ? " is-major" : "");
    tickWrap.appendChild(tickLine);
    track.appendChild(tickWrap);
    tickEls.push(tickLine);
  }

  function sectionTick(idx) {
    return Math.round((idx / Math.max(sections.length - 1, 1)) * LAST_TICK);
  }

  var markerEls = [];
  var labelWraps = [];
  var labelBtns = [];

  sections.forEach(function (sec, idx) {
    var pct = ((sectionTick(idx) / LAST_TICK) * 100).toFixed(4) + "%";

    var marker = document.createElement("div");
    marker.className = "nx-si-marker" + (sec.level === 2 ? " is-l2" : " is-l3");
    marker.style.top = pct;
    track.appendChild(marker);
    markerEls.push(marker);

    var labelWrap = document.createElement("div");
    labelWrap.className = "nx-si-labelWrap";
    labelWrap.style.top = pct;
    labelWrap.style.setProperty("--nx-stagger", idx * 35 + "ms");

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nx-si-label";
    btn.textContent = isIdLang() ? sec.titleId : sec.title;
    btn.addEventListener("click", function () {
      scrollToSection(idx);
    });

    labelWrap.appendChild(btn);
    track.appendChild(labelWrap);
    labelWraps.push(labelWrap);
    labelBtns.push(btn);
  });

  var cursor = document.createElement("div");
  cursor.className = "nx-si-cursor";

  var cursorLine = document.createElement("div");
  cursorLine.className = "nx-si-cursorLine";

  var counterWrap = document.createElement("div");
  counterWrap.className = "nx-si-counterWrap";

  var counter = document.createElement("span");
  counter.className = "nx-si-counter";
  counterWrap.appendChild(counter);

  cursor.appendChild(cursorLine);
  cursor.appendChild(counterWrap);
  track.appendChild(cursor);

  aside.appendChild(track);
  document.body.appendChild(aside);

  function scrollToSection(idx) {
    var sec = sections[idx];
    if (!sec) return;
    setActive(idx);
    var top = Math.max(0, sec.el.getBoundingClientRect().top + window.scrollY - 32);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.__lenis && !reduce) {
      window.__lenis.scrollTo(top);
    } else {
      window.scrollTo({ top: top, behavior: reduce ? "auto" : "smooth" });
    }
  }

  function setActive(idx) {
    activeIndex = idx;
    var activeTick = sectionTick(idx);
    var trackH = track.clientHeight || 0;
    cursor.style.transform = "translateY(" + ((activeTick / LAST_TICK) * trackH).toFixed(2) + "px)";

    for (var i = 0; i < tickEls.length; i++) {
      tickEls[i].classList.toggle("is-past", i <= activeTick);
    }
    for (var j = 0; j < sections.length; j++) {
      var isAct = j === idx;
      markerEls[j].classList.toggle("is-active", isAct);
      labelBtns[j].classList.toggle("is-active", isAct);
      if (isAct) {
        labelBtns[j].setAttribute("aria-current", "true");
      } else {
        labelBtns[j].removeAttribute("aria-current");
      }
    }
    counter.textContent = (idx + 1) + "/" + sections.length;
  }

  function computeActiveFromScroll() {
    var doc = document.documentElement;
    if (window.scrollY <= 4) {
      return 0;
    }
    if (window.scrollY + window.innerHeight >= doc.scrollHeight - 8) {
      return sections.length - 1;
    }
    var triggerY = window.innerHeight * 0.34;
    var best = 0;
    for (var i = 0; i < sections.length; i++) {
      var rect = sections[i].el.getBoundingClientRect();
      if (rect.top <= triggerY) {
        best = i;
      }
    }
    return best;
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var next = computeActiveFromScroll();
      if (next !== activeIndex) {
        setActive(next);
      }
    });
  }

  track.addEventListener("mouseenter", function () {
    aside.classList.add("is-hovered");
  });
  track.addEventListener("mouseleave", function () {
    aside.classList.remove("is-hovered");
  });
  track.addEventListener("focusin", function () {
    aside.classList.add("is-hovered");
  });
  track.addEventListener("focusout", function (e) {
    if (!track.contains(e.relatedTarget)) {
      aside.classList.remove("is-hovered");
    }
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () {
    function syncLangLabels() {
    var isId = isIdLang();
    aside.setAttribute("aria-label", isId ? "Indikator gulir bagian" : "Section scroll indicator");
    for (var i = 0; i < sections.length; i++) {
      if (labelBtns[i]) {
        labelBtns[i].textContent = isId ? sections[i].titleId : sections[i].title;
      }
    }
  }

  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(syncLangLabels).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-lang"]
    });
  }

  syncLangLabels();
  setActive(computeActiveFromScroll());
  });

  function syncLangLabels() {
    var isId = isIdLang();
    aside.setAttribute("aria-label", isId ? "Indikator gulir bagian" : "Section scroll indicator");
    for (var i = 0; i < sections.length; i++) {
      if (labelBtns[i]) {
        labelBtns[i].textContent = isId ? sections[i].titleId : sections[i].title;
      }
    }
  }

  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(syncLangLabels).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-lang"]
    });
  }

  syncLangLabels();
  setActive(computeActiveFromScroll());
})();
