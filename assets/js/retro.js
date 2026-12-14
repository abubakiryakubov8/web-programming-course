/* PHOSPHOR — small helpers, no dependencies.
   Author: ABUBAKIR YAKUBOV */

(function () {
  "use strict";

  var root = document.documentElement;
  var THEMES = ["green", "amber", "paper"];
  var STORE = "phosphor-theme";

  /* --- theme switching ------------------------------------------------- */

  function applyTheme(name) {
    if (THEMES.indexOf(name) === -1) name = "green";
    root.setAttribute("data-theme", name);
    document.querySelectorAll("[data-set-theme]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.setTheme === name));
    });
    try {
      localStorage.setItem(STORE, name);
    } catch (e) {
      /* private mode: theme just won't persist */
    }
  }

  var saved = null;
  try {
    saved = localStorage.getItem(STORE);
  } catch (e) {
    saved = null;
  }
  applyTheme(saved || root.getAttribute("data-theme") || "green");

  document.querySelectorAll("[data-set-theme]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(btn.dataset.setTheme);
    });
  });

  /* --- live clock ------------------------------------------------------- */

  var clock = document.querySelector("[data-clock]");
  if (clock) {
    var tick = function () {
      var now = new Date();
      var pad = function (n) {
        return String(n).padStart(2, "0");
      };
      clock.textContent =
        pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
      clock.setAttribute("datetime", now.toISOString());
    };
    tick();
    setInterval(tick, 1000);
  }

  /* --- archive filter --------------------------------------------------- */

  var input = document.getElementById("q");
  var out = document.getElementById("q-out");
  var empty = document.getElementById("q-empty");

  if (input) {
    var blocks = Array.prototype.slice.call(document.querySelectorAll("[data-module]"));
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-item]"));

    var run = function () {
      var term = input.value.trim().toLowerCase();
      var shown = 0;

      blocks.forEach(function (block) {
        var local = 0;
        var head = block.querySelector(".module-block__head");
        var meta = head ? head.textContent.toLowerCase() : "";
        block.querySelectorAll("[data-item]").forEach(function (item) {
          var hit = !term || meta.indexOf(term) !== -1 ||
            item.textContent.toLowerCase().indexOf(term) !== -1;
          item.hidden = !hit;
          if (hit) local += 1;
        });
        block.hidden = local === 0;
        shown += local;
      });

      if (out) {
        out.textContent = term
          ? shown + " / " + items.length + " items match “" + input.value.trim() + "”"
          : items.length + " items";
      }
      if (empty) empty.hidden = shown !== 0;
    };

    input.addEventListener("input", run);
    run();

    document.addEventListener("keydown", function (event) {
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName);
      if (event.key === "/" && !typing) {
        event.preventDefault();
        input.focus();
        input.select();
      }
      if (event.key === "Escape" && document.activeElement === input) {
        input.value = "";
        run();
        input.blur();
      }
    });
  }

  /* --- footer year ------------------------------------------------------ */

  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });
})();
