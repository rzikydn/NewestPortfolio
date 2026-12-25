(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  // Spell UI RandomizedText timing: expoOut (cubic-bezier(0.16, 1, 0.3, 1)), 1.2s duration
  function randomDelay(baseDelay) {
    return baseDelay + Math.random() * 0.2 + Math.random() * 0.03;
  }

  function applyRandomizedChars(el, baseDelay) {
    if (!el || el.dataset.randInit) return;
    el.dataset.randInit = "1";

    var raw = el.textContent;
    if (!raw || !raw.trim()) return;

    var clean = raw.replace(/\s+/g, " ").trim();
    var sr = document.createElement("span");
    sr.className = "E0kJGG_screenReaderOnly";
    sr.textContent = clean;

    var frag = document.createDocumentFragment();
    frag.appendChild(sr);

    var words = clean.split(" ");
    words.forEach(function (word, wi) {
      var wordWrap = document.createElement("span");
      wordWrap.className = "sr-rand-word";
      wordWrap.setAttribute("aria-hidden", "true");

      for (var ci = 0; ci < word.length; ci++) {
        var ch = document.createElement("span");
        ch.className = "sr-rand-seg sr-rand-char";
        ch.style.setProperty("--sr-rand-delay", randomDelay(baseDelay).toFixed(3) + "s");
        ch.textContent = word[ci];
        wordWrap.appendChild(ch);
      }

      frag.appendChild(wordWrap);
      if (wi < words.length - 1) {
        frag.appendChild(document.createTextNode(" "));
      }
    });

    el.textContent = "";
    el.appendChild(frag);
    el.setAttribute("data-rand-text", "chars");
  }

  function applyRandomizedWords(el, baseDelay) {
    if (!el || el.dataset.randInit) return;
    el.dataset.randInit = "1";

    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest("svg, .E0kJGG_screenReaderOnly")) {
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

    textNodes.forEach(function (node) {
      var parts = node.nodeValue.split(/(\s+)/);
      var frag = document.createDocumentFragment();

      parts.forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(" "));
        } else {
          var wordEl = document.createElement("span");
          wordEl.className = "sr-rand-seg sr-rand-word-unit";
          wordEl.style.setProperty("--sr-rand-delay", randomDelay(baseDelay).toFixed(3) + "s");
          wordEl.textContent = part;
          frag.appendChild(wordEl);
        }
      });

      node.parentNode.replaceChild(frag, node);
    });

    el.setAttribute("data-rand-text", "words");
  }

  var detailsBlocks = document.querySelectorAll(".E0kJGG_project .E0kJGG_projectDetails");
  if (!detailsBlocks.length) return;

  detailsBlocks.forEach(function (block) {
    var heading = block.querySelector(".E0kJGG_projectHeading h3");
    var year = block.querySelector(".E0kJGG_years");
    var desc = block.querySelector(".E0kJGG_projectDescription");

    if (heading) applyRandomizedChars(heading, 0.08);
    if (year) applyRandomizedChars(year, 0.14);
    if (desc) applyRandomizedWords(desc, 0.22);
  });

  document.documentElement.classList.add("sr-rand-ready");

  function reveal(block) {
    var items = block.querySelectorAll("[data-rand-text]");
    items.forEach(function (el) {
      el.classList.add("sr-rand-in");
    });
  }

  if (typeof IntersectionObserver === "undefined") {
    detailsBlocks.forEach(reveal);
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
    { threshold: 0.05, rootMargin: "0px" }
  );

  requestAnimationFrame(function () {
    detailsBlocks.forEach(function (block) {
      io.observe(block);
    });
  });

  window.__srRandRefresh = function () {
    var blocks = document.querySelectorAll(".E0kJGG_project .E0kJGG_projectDetails");
    blocks.forEach(function (block) {
      var heading = block.querySelector(".E0kJGG_projectHeading h3");
      var desc = block.querySelector(".E0kJGG_projectDescription");
      var wasHeadingIn = heading && heading.classList.contains("sr-rand-in");
      var wasDescIn = desc && desc.classList.contains("sr-rand-in");
      if (heading) {
        delete heading.dataset.randInit;
        applyRandomizedChars(heading, 0.08);
      }
      if (desc) {
        delete desc.dataset.randInit;
        applyRandomizedWords(desc, 0.22);
      }
      var rect = block.getBoundingClientRect();
      var inView = rect.top < window.innerHeight && rect.bottom > 0;
      if ((wasHeadingIn || inView) && heading) heading.classList.add("sr-rand-in");
      if ((wasDescIn || inView) && desc) desc.classList.add("sr-rand-in");
      if (!wasHeadingIn && !inView) io.observe(block);
    });
  };
})();
