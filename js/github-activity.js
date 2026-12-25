(function () {
  var USERNAME = "rzikydn";
  var DAY_MS = 86400000;
  var WEEK_MS = 7 * DAY_MS;
  var WEEKS = 53;
  var MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  var MONTH_FULL_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var MONTH_FULL_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  var WEEKDAY_FULL_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var WEEKDAY_FULL_ID = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  var LIGHT_COLORS = ["#d1fae5", "#86efac", "#22c55e", "#166534"];
  var LIGHT_EMPTY = "#eae9e6";
  var DARK_COLORS = ["#064e3b", "#15803d", "#22c55e", "#4ade80"];
  var DARK_EMPTY = "#252529";

  function sanitizeContributions(rawList) {
    if (!Array.isArray(rawList)) return [];
    var map = new Map();
    for (var i = 0; i < rawList.length; i++) {
      var d = rawList[i];
      if (!d || typeof d.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(d.date)) continue;
      if (typeof d.count !== "number" || !Number.isSafeInteger(d.count) || d.count < 0) continue;
      var ts = Date.parse(d.date + "T00:00:00Z");
      if (!Number.isFinite(ts) || new Date(ts).toISOString().slice(0, 10) !== d.date) continue;
      map.set(d.date, { date: d.date, count: d.count });
    }
    return Array.from(map.values()).sort(function (a, b) {
      return a.date.localeCompare(b.date);
    });
  }

  function parseIsoDate(value) {
    var parts = value.split("-").map(Number);
    return new Date(Date.UTC(parts[0], (parts[1] || 1) - 1, parts[2] || 1));
  }

  function isoKey(date) {
    return date.toISOString().slice(0, 10);
  }

  function startOfWeek(date) {
    return new Date(date.getTime() - date.getUTCDay() * DAY_MS);
  }

  function activityRange(contributions, to, weeks) {
    var end = parseIsoDate(to);
    var start = new Date(end.getTime() - (end.getUTCDay() + (weeks - 1) * 7) * DAY_MS);
    var from = isoKey(start);
    return {
      from: from,
      to: to,
      days: contributions.filter(function (day) {
        return day.date >= from && day.date <= to;
      })
    };
  }

  function activityStats(days) {
    var total = 0, activeDays = 0, peak = 0, peakDate = "", longestStreak = 0, streak = 0, prev = 0;
    var sorted = days.slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
    for (var i = 0; i < sorted.length; i++) {
      var day = sorted[i];
      var t = Date.parse(day.date + "T00:00:00Z");
      total += day.count;
      if (day.count > peak) { peak = day.count; peakDate = day.date; }
      if (day.count > 0) {
        activeDays += 1;
        streak = (t - prev === DAY_MS && streak > 0) ? streak + 1 : 1;
        if (streak > longestStreak) longestStreak = streak;
      } else {
        streak = 0;
      }
      prev = t;
    }
    return { total: total, activeDays: activeDays, longestStreak: longestStreak, peak: peak, peakDate: peakDate };
  }

  function linearThresholds(activeValues, bands) {
    var max = 0;
    for (var i = 0; i < activeValues.length; i++) {
      if (activeValues[i] > max) max = activeValues[i];
    }
    if (max <= 0) return [];
    var res = [];
    for (var b = 1; b <= bands; b++) res.push((max * b) / bands);
    return res;
  }

  function levelForValue(value, thresholds, levels) {
    if (value <= 0 || !thresholds.length) return 0;
    var idx = -1;
    for (var i = 0; i < thresholds.length; i++) {
      if (value <= thresholds[i]) { idx = i; break; }
    }
    var band = idx === -1 ? thresholds.length : idx + 1;
    return Math.max(1, Math.min(levels, Math.round((band / thresholds.length) * levels)));
  }

  function isIdLang() {
    return document.documentElement.getAttribute("data-lang") === "id";
  }

  function formatNum(n) {
    return n.toLocaleString(isIdLang() ? "id-ID" : "en-US");
  }

  function formatShortDate(dateStr) {
    var d = parseIsoDate(dateStr);
    if (isIdLang()) {
      return d.getUTCDate() + " " + MONTHS_ID[d.getUTCMonth()] + " " + d.getUTCFullYear();
    }
    return MONTHS_EN[d.getUTCMonth()] + " " + d.getUTCDate() + ", " + d.getUTCFullYear();
  }

  function formatAriaDate(dateStr) {
    var d = parseIsoDate(dateStr);
    var days = isIdLang() ? WEEKDAY_FULL_ID : WEEKDAY_FULL_EN;
    var months = isIdLang() ? MONTH_FULL_ID : MONTH_FULL_EN;
    return days[d.getUTCDay()] + ", " + d.getUTCDate() + " " + months[d.getUTCMonth()] + " " + d.getUTCFullYear();
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  var state = {
    contributions: sanitizeContributions(window.__GITHUB_CONTRIBS__ || []),
    tooltipEl: null
  };

  function getHost() {
    return document.getElementById("github-contributions");
  }

  function isDarkTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function closeTooltip() {
    if (state.tooltipEl && state.tooltipEl.parentNode) {
      state.tooltipEl.parentNode.removeChild(state.tooltipEl);
    }
    state.tooltipEl = null;
  }

  function showTooltip(slotEl, text) {
    closeTooltip();
    var tip = el("div", "heatmap__tooltip", text);
    tip.setAttribute("role", "tooltip");
    if (isDarkTheme()) {
      tip.setAttribute("data-theme", "dark");
    }
    document.body.appendChild(tip);
    var rect = slotEl.getBoundingClientRect();
    var tipRect = tip.getBoundingClientRect();
    var left = rect.left + rect.width / 2 - tipRect.width / 2;
    var top = rect.top - tipRect.height - 8;
    if (top < 8) top = rect.bottom + 8;
    left = Math.max(8, Math.min(window.innerWidth - tipRect.width - 8, left));
    tip.style.left = Math.round(left) + "px";
    tip.style.top = Math.round(top) + "px";
    state.tooltipEl = tip;
  }

  function render() {
    var host = getHost();
    if (!host || !state.contributions.length) return;
    closeTooltip();

    var dark = isDarkTheme();
    var isId = isIdLang();
    var months = isId ? MONTHS_ID : MONTHS_EN;
    var colors = dark ? DARK_COLORS : LIGHT_COLORS;
    var emptyColor = dark ? DARK_EMPTY : LIGHT_EMPTY;
    var accent = colors[colors.length - 1];

    var to = state.contributions[state.contributions.length - 1].date;
    var range = activityRange(state.contributions, to, WEEKS);
    var stats = activityStats(range.days);
    var within = isId ? "setahun ini" : "in the last year";

    var byDate = new Map();
    for (var i = 0; i < range.days.length; i++) {
      byDate.set(range.days[i].date, range.days[i].count);
    }

    var startDate = parseIsoDate(range.from);
    var endDate = parseIsoDate(range.to);
    var lastColStart = startOfWeek(endDate);
    var columns = WEEKS;
    var firstColStart = new Date(lastColStart.getTime() - (WEEKS - 1) * WEEK_MS);

    var gridStartTs = firstColStart.getTime();
    var startTs = startDate.getTime();
    var endTs = endDate.getTime();

    var columnLabels = [];
    var prevMonth = -1;
    var activeValues = [];
    var slots = [];

    for (var col = 0; col < columns; col++) {
      var colTs = gridStartTs + col * WEEK_MS;
      var colDate = new Date(Math.max(colTs, startTs));
      var m = colDate.getUTCMonth();
      if (m !== prevMonth) {
        columnLabels.push({ column: col, text: months[m] });
        prevMonth = m;
      }
      for (var row = 0; row < 7; row++) {
        var dayTs = colTs + row * DAY_MS;
        if (dayTs > endTs) continue;
        var key = isoKey(new Date(dayTs));
        var count = byDate.has(key) ? byDate.get(key) : 0;
        if (count > 0) activeValues.push(count);
        slots.push({ row: row, column: col, date: key, count: count });
      }
    }

    var CELL = 10;
    var GAP = 2.8;
    var STRIDE = CELL + GAP;
    var minCols = Math.ceil(30 / STRIDE);
    var keptMonths = [];
    var lastCol = -Infinity;
    for (var li = 0; li < columnLabels.length; li++) {
      var lbl = columnLabels[li];
      if (lbl.column - lastCol < minCols) {
        if (keptMonths.length === 1 && keptMonths[0].column === 0) {
          keptMonths[0] = lbl;
          lastCol = lbl.column;
        }
        continue;
      }
      keptMonths.push(lbl);
      lastCol = lbl.column;
    }

    var thresholds = linearThresholds(activeValues, 4);
    var gridW = Math.round((columns * STRIDE - GAP) * 10) / 10;
    var gridH = Math.round((7 * STRIDE - GAP) * 10) / 10;

    var rootWrap = el("div", "github-activity");
    rootWrap.setAttribute("data-theme", dark ? "dark" : "light");

    // Calendar scroll container + canvas
    var scrollWrap = el("div", "github-activity-scroll");
    var heatmapEl = el("div", "heatmap");
    heatmapEl.setAttribute("role", "group");
    heatmapEl.setAttribute("aria-label", (isId ? "Kontribusi GitHub untuk " : "GitHub contributions for ") + USERNAME + ", " + within);
    heatmapEl.setAttribute("data-heatmap-theme", dark ? "dark" : "light");

    var bodyEl = el("div", "heatmap__body");
    var viewportEl = el("div", "heatmap__viewport");
    viewportEl.setAttribute("data-anchor", "end");

    var canvasEl = el("div", "heatmap__canvas");
    var colLabelsEl = el("div", "heatmap__column-labels");
    colLabelsEl.style.height = "16px";
    colLabelsEl.style.width = gridW + "px";

    keptMonths.forEach(function (lbl) {
      var span = el("span", "heatmap__column-label", lbl.text);
      span.style.left = Math.round(lbl.column * STRIDE * 10) / 10 + "px";
      colLabelsEl.appendChild(span);
    });

    var gridEl = el("div", "heatmap__grid");
    gridEl.style.width = gridW + "px";
    gridEl.style.height = gridH + "px";

    var slotMap = {};
    var lastIdx = slots.length - 1;

    slots.forEach(function (slot, sIdx) {
      var level = levelForValue(slot.count, thresholds, 4);
      var fill = level === 0 ? emptyColor : colors[level - 1];
      var unit = isId ? "kontribusi" : (slot.count === 1 ? "contribution" : "contributions");
      var tipText = formatNum(slot.count) + " " + unit + (isId ? " pada " : " on ") + formatShortDate(slot.date);

      var slotNode = el("div", "heatmap__cell-slot");
      slotNode.style.left = Math.round(slot.column * STRIDE * 10) / 10 + "px";
      slotNode.style.top = Math.round(slot.row * STRIDE * 10) / 10 + "px";
      slotNode.style.width = CELL + "px";
      slotNode.style.height = CELL + "px";
      slotNode.setAttribute("tabindex", sIdx === lastIdx ? "0" : "-1");
      slotNode.setAttribute("data-col", String(slot.column));
      slotNode.setAttribute("data-row", String(slot.row));
      slotNode.setAttribute("aria-label", formatAriaDate(slot.date) + ". " + slot.count + " " + unit);

      var cellBox = el("div", "heatmap__cell");
      cellBox.style.width = CELL + "px";
      cellBox.style.height = CELL + "px";
      cellBox.style.borderRadius = "2.2px";
      cellBox.style.background = fill;
      slotNode.appendChild(cellBox);

      slotNode.addEventListener("pointerenter", function () {
        showTooltip(slotNode, tipText);
      });
      slotNode.addEventListener("pointerleave", closeTooltip);
      slotNode.addEventListener("focus", function () {
        showTooltip(slotNode, tipText);
      });
      slotNode.addEventListener("blur", closeTooltip);
      slotNode.addEventListener("keydown", function (e) {
        var c = slot.column, r = slot.row, nc = c, nr = r;
        if (e.key === "ArrowLeft") nc = c - 1;
        else if (e.key === "ArrowRight") nc = c + 1;
        else if (e.key === "ArrowUp") nr = r - 1;
        else if (e.key === "ArrowDown") nr = r + 1;
        else return;
        e.preventDefault();
        var nextSlot = slotMap[nr + ":" + nc];
        if (nextSlot) {
          slotNode.setAttribute("tabindex", "-1");
          nextSlot.setAttribute("tabindex", "0");
          nextSlot.focus();
        }
      });

      slotMap[slot.row + ":" + slot.column] = slotNode;
      gridEl.appendChild(slotNode);
    });

    canvasEl.appendChild(colLabelsEl);
    canvasEl.appendChild(gridEl);
    viewportEl.appendChild(canvasEl);
    bodyEl.appendChild(viewportEl);
    heatmapEl.appendChild(bodyEl);

    // Footer row: summary on left, legend on right
    var heatmapFooter = el("div", "heatmap__footer");
    var summary = el("p", "ga-summary");
    var countSpan = el("span", "ga-summary-count", formatNum(stats.total));
    summary.appendChild(countSpan);
    summary.appendChild(document.createTextNode((isId ? " kontribusi " : " contributions ") + within + (isId ? " di " : " on ")));
    var handleLink = el("a", "ga-handle", "@" + USERNAME);
    handleLink.href = "https://github.com/" + USERNAME;
    handleLink.target = "_blank";
    handleLink.rel = "noopener noreferrer";
    summary.appendChild(handleLink);
    heatmapFooter.appendChild(summary);

    var legend = el("div", "heatmap__legend");
    legend.setAttribute("aria-hidden", "true");
    legend.appendChild(el("span", "", isId ? "sedikit" : "less"));
    [emptyColor].concat(colors).forEach(function (c) {
      var sw = el("span", "heatmap__legend-swatch");
      sw.style.width = CELL + "px";
      sw.style.height = CELL + "px";
      sw.style.borderRadius = "2.2px";
      sw.style.background = c;
      legend.appendChild(sw);
    });
    legend.appendChild(el("span", "", isId ? "banyak" : "more"));
    heatmapFooter.appendChild(legend);
    heatmapEl.appendChild(heatmapFooter);

    scrollWrap.appendChild(heatmapEl);
    rootWrap.appendChild(scrollWrap);

    // Inline Stats
    var statsList = el("dl", "ga-stats");
    statsList.setAttribute("data-layout", "inline");
    var statItems = [
      { value: stats.activeDays, label: isId ? "hari aktif" : "active days" },
      { value: stats.longestStreak, label: isId ? "rekor hari" : "day streak" },
      { value: stats.peak, label: isId ? "di hari terbaik" : "on best day" }
    ];
    statItems.forEach(function (item) {
      var wrap = el("div", "ga-stat-item");
      var dd = el("dd", "ga-stat-value");
      dd.style.color = accent;
      dd.textContent = formatNum(item.value);
      var dt = el("dt", "ga-stat-label", item.label);
      wrap.appendChild(dd);
      wrap.appendChild(dt);
      statsList.appendChild(wrap);
    });
    rootWrap.appendChild(statsList);

    host.textContent = "";
    host.appendChild(rootWrap);

    // Scroll check on layout
    requestAnimationFrame(function () {
      var cw = canvasEl.getBoundingClientRect().width;
      var vw = viewportEl.clientWidth;
      if (cw > vw + 1) {
        viewportEl.setAttribute("data-scrolling", "true");
      } else {
        viewportEl.removeAttribute("data-scrolling");
      }
    });
  }

  window.addEventListener("scroll", closeTooltip, true);
  window.addEventListener("resize", function () {
    closeTooltip();
    var host = getHost();
    if (!host) return;
    var vp = host.querySelector(".heatmap__viewport");
    var cv = host.querySelector(".heatmap__canvas");
    if (vp && cv) {
      if (cv.getBoundingClientRect().width > vp.clientWidth + 1) vp.setAttribute("data-scrolling", "true");
      else vp.removeAttribute("data-scrolling");
    }
  });

  render();

  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(function () {
      render();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-lang"] });

    var main = document.querySelector("main.E0kJGG_content");
    if (main) {
      new MutationObserver(function () {
        var h = getHost();
        if (h && !h.firstChild && state.contributions.length) render();
      }).observe(main, { childList: true, subtree: true });
    }
  }
})();
