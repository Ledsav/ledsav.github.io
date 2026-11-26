/* Projects index: each row is a disclosure that opens in place (one at a
   time). With a precise pointer, a tilted preview follows the cursor with a
   critically damped lerp and stops its rAF loop once it settles. */
(function () {
  var list = document.getElementById("pindex");
  if (!list) return;

  var rows = Array.prototype.slice.call(list.querySelectorAll(".pi"));
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setOpen(row, open) {
    row.classList.toggle("is-open", open);
    row.querySelector(".pi-head").setAttribute("aria-expanded", String(open));
  }

  rows.forEach(function (row) {
    var head = row.querySelector(".pi-head");
    head.addEventListener("click", function () {
      var open = !row.classList.contains("is-open");
      rows.forEach(function (r) {
        if (r !== row && r.classList.contains("is-open")) setOpen(r, false);
      });
      setOpen(row, open);
      hideFloat();
      // Closing a row above can pull this one under the top bar; bring it back.
      if (open) {
        requestAnimationFrame(function () {
          var top = head.getBoundingClientRect().top;
          if (top < 60) {
            window.scrollBy({ top: top - 64, behavior: reduce ? "auto" : "smooth" });
          }
        });
      }
    });
  });

  /* ---- Filters ---------------------------------------------------------
     "All" shows the archive (featured rows hidden by CSS). Any other group
     searches all projects, featured included, and fades featured tiles that
     don't match. The buttons stay hidden without JS. */
  var filters = document.getElementById("pfilters");
  var tiles = Array.prototype.slice.call(document.querySelectorAll("#pfeat .pf"));
  var title = document.getElementById("parchTitle");
  var note = document.getElementById("parchNote");

  function groupsOf(el) {
    return (el.getAttribute("data-groups") || "").split(" ");
  }

  if (filters && title && note) {
    var buttons = Array.prototype.slice.call(filters.querySelectorAll(".pfilter"));
    var noteAll = note.textContent;

    buttons.forEach(function (b) {
      var g = b.getAttribute("data-group");
      var n = g === "all" ? rows.length : rows.filter(function (r) {
        return groupsOf(r).indexOf(g) !== -1;
      }).length;
      b.querySelector("span").textContent = n;
    });

    filters.addEventListener("click", function (e) {
      var b = e.target.closest(".pfilter");
      if (!b) return;
      var g = b.getAttribute("data-group");
      var all = g === "all";
      buttons.forEach(function (x) {
        x.setAttribute("aria-pressed", String(x === b));
      });
      list.classList.toggle("is-filtered", !all);
      var shown = 0;
      rows.forEach(function (r) {
        var match = all || groupsOf(r).indexOf(g) !== -1;
        r.hidden = !match;
        if (!match && r.classList.contains("is-open")) setOpen(r, false);
        if (match) shown++;
      });
      tiles.forEach(function (t) {
        t.classList.toggle("is-dim", !all && groupsOf(t).indexOf(g) === -1);
      });
      title.textContent = all ? "Archive" : b.firstChild.textContent.trim();
      note.textContent = all
        ? noteAll
        : shown + " of " + rows.length + " projects, featured ones included";
      hideFloat();
    });

    filters.hidden = false;
  }

  /* ---- Floating preview, precise pointers only ------------------------ */
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  var float = document.getElementById("piFloat");
  var wrap = list.parentElement;
  if (!float || !wrap) return;
  var img = float.querySelector("img");

  var tx = 0, ty = 0, x = 0, y = 0, running = false, placed = false;

  function render() {
    float.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
  }
  function loop() {
    x += (tx - x) * 0.18;
    y += (ty - y) * 0.18;
    render();
    if (Math.abs(tx - x) < 0.3 && Math.abs(ty - y) < 0.3) {
      running = false;
      return;
    }
    requestAnimationFrame(loop);
  }

  function hideFloat() {
    // float is unset on touch devices, where the preview never initialises.
    if (float) float.classList.remove("is-on");
  }

  list.addEventListener("pointermove", function (e) {
    var r = wrap.getBoundingClientRect();
    tx = e.clientX - r.left + 28;
    ty = e.clientY - r.top - float.offsetHeight / 2;
    // First appearance: start at the cursor instead of sliding in from 0,0.
    if (!placed || reduce) {
      x = tx;
      y = ty;
      placed = true;
      render();
      return;
    }
    if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  });

  rows.forEach(function (row) {
    var head = row.querySelector(".pi-head");
    head.addEventListener("pointerenter", function () {
      if (row.classList.contains("is-open")) return hideFloat();
      var src = head.getAttribute("data-preview");
      if (img.getAttribute("src") !== src) img.setAttribute("src", src);
      float.classList.toggle("is-phone", !!row.querySelector(".pi-shot--phone"));
      float.classList.add("is-on");
    });
    head.addEventListener("pointerleave", hideFloat);
  });

  list.addEventListener("pointerleave", function () {
    hideFloat();
    placed = false;
  });
})();
