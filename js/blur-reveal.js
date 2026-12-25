(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  var STAGGER_CHAR = 0.02; // Spell UI: 0.03 / speedReveal (1.5)
  var STAGGER_WORD = 0.018;

  function splitTextChars(el, baseDelay) {
    if (!el || el.dataset.blurInit) return;
    el.dataset.blurInit = "1";
    var raw = "";
    var preserved = [];
    for (var n = 0; n < el.childNodes.length; n++) {
      var cn = el.childNodes[n];
      if (cn.nodeType === 3) raw += cn.nodeValue;
      else if (cn.nodeType === 1) preserved.push(cn);
    }
    if (!raw || !raw.trim()) return;

    var sr = document.createElement("span");
    sr.className = "E0kJGG_screenReaderOnly";
    sr.textContent = raw.trim();

    var frag = document.createDocumentFragment();
    frag.appendChild(sr);

    var words = raw.trim().split(/\s+/);
    var idx = 0;

    words.forEach(function (word, wi) {
      var wordSpan = document.createElement("span");
      wordSpan.className = "sr-blur-word";
      wordSpan.setAttribute("aria-hidden", "true");

      for (var ci = 0; ci < word.length; ci++) {
        var ch = document.createElement("span");
        ch.className = "sr-blur-seg";
        ch.style.setProperty("--sr-delay", (baseDelay + idx * STAGGER_CHAR).toFixed(3) + "s");
        ch.textContent = word[ci];
        wordSpan.appendChild(ch);
        idx++;
      }
      frag.appendChild(wordSpan);

      if (wi < words.length - 1) {
        frag.appendChild(document.createTextNode(" "));
      }
    });

    el.textContent = "";
    el.appendChild(frag);
    preserved.forEach(function (child) {
      el.appendChild(child);
    });
    el.setAttribute("data-blur-text", "");
  }

  function splitWordsPreserveMarkup(el, baseDelay) {
    if (!el || el.dataset.blurInit) return;
    el.dataset.blurInit = "1";

    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest("svg, .HqwuyW_bubble, .rd-note, .E0kJGG_screenReaderOnly")) {
          return NodeFilter.FILTER_REJECT;
        }
        return node.nodeValue && node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });

    var textNodes = [];
    var current;
    while ((current = walker.nextNode())) {
      textNodes.push(current);
    }

    var idx = 0;
    textNodes.forEach(function (node) {
      var parts = node.nodeValue.split(/(\s+)/);
      var frag = document.createDocumentFragment();
      parts.forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          var span = document.createElement("span");
          span.className = "sr-blur-seg";
          span.style.setProperty("--sr-delay", (baseDelay + idx * STAGGER_WORD).toFixed(3) + "s");
          span.textContent = part;
          frag.appendChild(span);
          idx++;
        }
      });
      node.parentNode.replaceChild(frag, node);
    });

    el.setAttribute("data-blur-words", "");
  }

  function markBlock(el, delay) {
    if (!el) return;
    el.setAttribute("data-blur-block", "");
    el.style.setProperty("--sr-delay", delay.toFixed(3) + "s");
  }

  // Hero / Introduction
  var entry = document.querySelector("._0719DG_entry");
  markBlock(entry, 0);

  var nameEl = document.querySelector(".E0kJGG_profileName");
  splitTextChars(nameEl, 0.05);

  var roleEl = document.querySelector(".E0kJGG_profileRole");
  splitTextChars(roleEl, 0.22);

  var bioParagraphs = document.querySelectorAll(".E0kJGG_biography > p");
  bioParagraphs.forEach(function (p, i) {
    splitWordsPreserveMarkup(p, 0.32 + i * 0.14);
  });

  // GitHub Contribution Activity
  var ghSection = document.getElementById("github-contributions");
  markBlock(ghSection, 0.08);

  // Experience
  var expHeading = document.getElementById("experience-heading");
  splitTextChars(expHeading, 0);

  var expItems = document.querySelectorAll(".E0kJGG_experienceItem");
  expItems.forEach(function (item, i) {
    markBlock(item, i * 0.08);
  });

  // Selected Work
  var workHeading = document.getElementById("selected-work");
  splitTextChars(workHeading, 0);

  var projects = document.querySelectorAll(".E0kJGG_project");
  projects.forEach(function (card, i) {
    markBlock(card.querySelector(".E0kJGG_projectMedia") || card, i * 0.08);
  });

  // Contact CTA
  var ctaSection = document.querySelector(".E0kJGG_cta");
  markBlock(ctaSection, 0.06);

  // Footer
  var footerEl = document.querySelector(".E0kJGG_footer");
  markBlock(footerEl, 0.04);

  document.documentElement.classList.add("sr-blur-ready");

  var targets = document.querySelectorAll("[data-blur-block], [data-blur-text], [data-blur-words]");
  if (!targets.length) return;

  function reveal(el) {
    el.classList.add("sr-blur-in");
  }

  if (typeof IntersectionObserver === "undefined") {
    targets.forEach(reveal);
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px" }
  );

  requestAnimationFrame(function () {
    targets.forEach(function (el) {
      io.observe(el);
    });
  });

  window.__srBlurRefresh = function () {
    var freshRole = document.querySelector(".E0kJGG_profileRole");
    var freshExp = document.getElementById("experience-heading");
    var freshWork = document.getElementById("selected-work");
    var freshBios = document.querySelectorAll(".E0kJGG_biography > p");

    function unwrapBlurSegs(el) {
      if (!el) return;
      var segs = el.querySelectorAll(".sr-blur-seg");
      segs.forEach(function (seg) {
        if (seg.parentNode) {
          seg.parentNode.replaceChild(document.createTextNode(seg.textContent), seg);
        }
      });
      el.normalize();
    }

    function resplit(el, fn, delay) {
      if (!el) return;
      var wasIn = el.classList.contains("sr-blur-in");
      unwrapBlurSegs(el);
      delete el.dataset.blurInit;
      fn(el, delay);
      var rect = el.getBoundingClientRect();
      if (wasIn || (rect.top < window.innerHeight && rect.bottom > 0)) {
        el.classList.add("sr-blur-in");
      } else {
        io.observe(el);
      }
    }

    resplit(freshRole, splitTextChars, 0.22);
    resplit(freshExp, splitTextChars, 0);
    resplit(freshWork, splitTextChars, 0);
    freshBios.forEach(function (p, i) {
      resplit(p, splitWordsPreserveMarkup, 0.32 + i * 0.14);
    });
  };
})();
