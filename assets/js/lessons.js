/* DSPIRA lessons site behaviour. Vanilla ES5, no dependencies.

   There is no menu code here. The masthead's mobile menu is the WVU Design
   System's own: its navigation script (loaded by the layout, after <main>)
   looks for .js-wvu-site-nav-toggle and .js-wvu-site-nav-items, toggles
   is-opened and aria-expanded, swaps "Open Menu" / "Close Menu", and closes
   on Escape. This script filters lessons and makes overflowing content
   keyboard-accessible. */
(function () {
   "use strict";

   // Filter lessons and hide modules without matches.
   var filterBox = document.querySelector("[data-lesson-filter]");
   if (filterBox) {
      var input = filterBox.querySelector("#lesson-filter");
      var noTelescope = filterBox.querySelector("#no-telescope");
      var count = filterBox.querySelector(".filter__count");
      var jump = filterBox.querySelector("[data-results-link]");
      var clear = filterBox.querySelector("[data-clear-filter]");
      var cards = [].slice.call(document.querySelectorAll(".lesson-card[data-search]"));
      var groups = [].slice.call(document.querySelectorAll("[data-module]"));
      var intros = [].slice.call(document.querySelectorAll("[data-module-intro]"));
      var related = filterBox.querySelector("[data-related-pages]");
      var pages = [].slice.call(document.querySelectorAll("[data-page-search]"));
      filterBox.hidden = false;

      // Lesson text and searches go through the same steps, so "calibrating"
      // finds "calibration" and "21cm" finds "21 cm".
      var normalize = function (text) {
         return text.toLowerCase()
            .replace(/calibrat(?:ions?|ing|ed|e)?/g, "calibrat")
            .replace(/install(?:ations?|ing|ed)?/g, "install")
            .replace(/observ(?:ations?|ing|ed|e)/g, "observ")
            .replace(/measur(?:ements?|ing|ed|es?)/g, "measur")
            .replace(/build(?:ings?|s)?/g, "build")
            .replace(/rotat(?:ions?|ing|ed|es?)/g, "rotat")
            .replace(/solder(?:ing|ed|s)?/g, "solder")
            .replace(/([0-9])([a-z])/g, "$1 $2")
            .replace(/[^a-z0-9]+/g, " ").trim();
      };
      // Words that carry no topic: "what is ubuntu" searches for "ubuntu".
      // "can" stays, because the horn feed is a can.
      var filler = /^(?:a|an|and|are|do|does|for|how|i|in|is|my|of|on|or|the|to|what|with)$/;
      var searchTerms = function (text) {
         var all = normalize(text).split(/\s+/).filter(Boolean);
         var topics = all.filter(function (term) { return !filler.test(term); });
         // A term matches anywhere in a word, so the singular also finds the plural.
         return (topics.length ? topics : all).map(function (term) {
            if (term.length < 4 || /ss$/.test(term)) return term;
            return term.replace(/(ch|sh|x|ss)es$/, "$1").replace(/ies$/, "").replace(/([^aeiou])y$/, "$1").replace(/s$/, "");
         });
      };
      var matches = function (text, terms) {
         var words = normalize(text);
         var joined = words.replace(/ /g, "");
         return terms.every(function (term) {
            // "gnuradio" and "rtlsdr" find "GNU Radio" and "RTL-SDR". Short
            // terms are left out: joining the words would match by accident.
            return words.indexOf(term) !== -1 || (term.length > 5 && joined.indexOf(term) !== -1);
         });
      };
      var apply = function () {
         var q = input.value.trim();
         var filtered = !!q || noTelescope.checked;
         var terms = searchTerms(q);
         var shown = 0;
         cards.forEach(function (card) {
            // Only a teacher-selected activity qualifies. A mention of a
            // browser in a construction guide does not make it an activity.
            var activity = card.querySelector("[data-no-telescope]");
            var hit = (!noTelescope.checked || !!activity) &&
               matches(card.getAttribute("data-search"), terms);
            card.hidden = !hit;
            if (activity) activity.hidden = !noTelescope.checked;
            if (hit) shown++;
         });
         groups.forEach(function (group) {
            group.hidden = !group.querySelector(".lesson-card:not([hidden])");
         });
         intros.forEach(function (intro) { intro.hidden = filtered; });
         jump.hidden = !filtered || !shown;
         clear.hidden = !filtered;
         // Useful pages that are not lessons, such as telescope kits. If
         // nothing at all matches, offer every one of them.
         var found = pages.filter(function (page) {
            return !!terms.length && matches(page.getAttribute("data-page-search"), terms);
         });
         var offered = found.length || shown || !terms.length ? found : pages;
         pages.forEach(function (page) { page.hidden = offered.indexOf(page) === -1; });
         if (related) related.hidden = !offered.length;
         count.textContent = !filtered ? "" : shown
            ? shown + " of " + cards.length + " lessons match"
            : found.length ? "No lessons match, but these pages may help."
            : "No lessons match. Try one word, such as Doppler or worksheet.";
      };
      var update = function () {
         var url = new URL(window.location.href);
         if (input.value.trim()) url.searchParams.set("q", input.value.trim());
         else url.searchParams.delete("q");
         if (noTelescope.checked) url.searchParams.set("no_telescope", "1");
         else url.searchParams.delete("no_telescope");
         window.history.replaceState(window.history.state, "", url.toString());
         apply();
      };
      var restore = function () {
         var params = new URL(window.location.href).searchParams;
         input.value = params.get("q") || "";
         noTelescope.checked = params.get("no_telescope") === "1";
         apply();
      };
      input.addEventListener("input", update);
      noTelescope.addEventListener("change", update);
      window.addEventListener("pageshow", restore);
      window.addEventListener("popstate", restore);
      input.addEventListener("keydown", function (event) {
         if (event.key === "Escape") { input.value = ""; update(); }
      });
      clear.addEventListener("click", function () {
         input.value = "";
         noTelescope.checked = false;
         update();
         input.focus();
      });
      restore();
   }

   /* --- Scrollable code blocks and tables --------------------------------
      A lesson's code samples are wider than the column on a narrow screen, so
      the stylesheet lets them scroll sideways. A region you can only scroll
      with a mouse or a finger is unreachable from the keyboard, which is
      WCAG 2.1.1; giving it a tab stop and a name fixes that. Only blocks that
      actually overflow get one, so the tab order does not fill up with code
      samples that fit. Re-measured on resize because the column narrows. */
   var scrollables = function () {
      var blocks = document.querySelectorAll("pre, .highlight, .highlighter-rouge");
      for (var i = 0; i < blocks.length; i++) {
         var el = blocks[i];
         if (el.querySelector("pre, .highlight")) { continue; }  /* only the innermost */
         var overflows = el.scrollWidth > el.clientWidth + 1;
         if (overflows && !el.hasAttribute("tabindex")) {
            el.setAttribute("tabindex", "0");
            el.setAttribute("role", "region");
            el.setAttribute("aria-label", "Code sample " + (i + 1) + ", scrollable");
         } else if (!overflows && el.getAttribute("role") === "region") {
            el.removeAttribute("tabindex");
            el.removeAttribute("role");
            el.removeAttribute("aria-label");
         }
      }
      // Keep native table semantics while allowing keyboard scrolling.
      var tables = document.querySelectorAll(".prose table");
      for (var j = 0; j < tables.length; j++) {
         var table = tables[j];
         if (table.scrollWidth > table.clientWidth + 1 && !table.hasAttribute("tabindex")) {
            table.setAttribute("tabindex", "0");
            table.setAttribute("data-scroll-focus", "true");
         } else if (table.scrollWidth <= table.clientWidth + 1 && table.hasAttribute("data-scroll-focus")) {
            table.removeAttribute("tabindex");
            table.removeAttribute("data-scroll-focus");
         }
      }
   };
   scrollables();
   var resizeTimer;
   window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(scrollables, 200);
   });

})();
