(function () {
  function setItemState(item, open) {
    if (!item) return;
    var state = open ? "open" : "closed";
    var trigger = item.querySelector(".E0kJGG_expTrigger");
    var panel = item.querySelector(".E0kJGG_expPanel");
    item.setAttribute("data-state", state);
    if (trigger) {
      trigger.setAttribute("data-state", state);
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    }
    if (panel) {
      panel.setAttribute("data-state", state);
      panel.setAttribute("aria-hidden", open ? "false" : "true");
    }
  }

  function getTriggers() {
    return Array.prototype.slice.call(
      document.querySelectorAll("#experience .E0kJGG_expTrigger")
    );
  }

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;
    var trigger = target.closest("#experience .E0kJGG_expTrigger");
    if (!trigger) return;

    var item = trigger.closest(".E0kJGG_experienceItem");
    var list = trigger.closest(".E0kJGG_experienceList");
    if (!item || !list) return;

    var isOpen = trigger.getAttribute("aria-expanded") === "true";
    var items = list.querySelectorAll(".E0kJGG_experienceItem");
    for (var i = 0; i < items.length; i++) {
      if (items[i] !== item) setItemState(items[i], false);
    }
    setItemState(item, !isOpen);
  });

  document.addEventListener("keydown", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;
    var trigger = target.closest("#experience .E0kJGG_expTrigger");
    if (!trigger) return;

    var triggers = getTriggers();
    var idx = triggers.indexOf(trigger);
    if (idx === -1) return;

    var nextIdx = -1;
    if (e.key === "ArrowDown") nextIdx = (idx + 1) % triggers.length;
    else if (e.key === "ArrowUp") nextIdx = (idx - 1 + triggers.length) % triggers.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = triggers.length - 1;

    if (nextIdx !== -1) {
      e.preventDefault();
      triggers[nextIdx].focus();
    }
  });
})();
