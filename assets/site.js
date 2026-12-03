/* Meridiem Inc. · comportamento compartilhado do protótipo */
(function () {
  /* Barra de navegação sólida após rolagem */
  var nav = document.querySelector(".nav");
  function syncNav() {
    if (nav) nav.classList.toggle("solid", window.scrollY > 16);
  }
  syncNav();
  window.addEventListener("scroll", syncNav, { passive: true });

  /* Menu mobile acessível */
  var toggle = document.querySelector(".nav-toggle");
  var drawer = document.getElementById("nav-drawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      drawer.classList.toggle("open", !open);
      toggle.textContent = open ? "Menu" : "Fechar";
    });
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        drawer.classList.remove("open");
        toggle.textContent = "Menu";
      });
    });
  }

  /* Destaque da seção visível na navegação */
  var anchorLinks = {};
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
    anchorLinks[a.getAttribute("href").slice(1)] = a;
  });
  var trackedSections = Object.keys(anchorLinks)
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function syncActiveSection() {
    var mid = window.innerHeight * 0.42;
    var activeId = null;
    trackedSections.forEach(function (sec) {
      var rect = sec.getBoundingClientRect();
      if (rect.top <= mid && rect.bottom > mid) activeId = sec.id;
    });
    Object.keys(anchorLinks).forEach(function (id) {
      if (id === activeId) {
        anchorLinks[id].setAttribute("aria-current", "true");
      } else {
        anchorLinks[id].removeAttribute("aria-current");
      }
    });
  }
  if (trackedSections.length) {
    window.addEventListener("scroll", function () {
      requestAnimationFrame(syncActiveSection);
    }, { passive: true });
    syncActiveSection();
  }

  /* Controles segmentados (Hero interativo e Prateleira Digital) */
  document.querySelectorAll(".segmented").forEach(function (control) {
    var tabs = control.querySelectorAll('[role="tab"]');
    var targetId = control.getAttribute("data-target");
    var container = targetId ? document.getElementById(targetId) : null;

    function activate(index) {
      control.setAttribute("data-state", String(index));
      tabs.forEach(function (tab, i) {
        tab.setAttribute("aria-selected", String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
      });
      if (!container) return;

      if (container.classList.contains("stage")) {
        container.setAttribute("data-mode", String(index));
        var summary = container.querySelector(".stage-summary");
        var causes = container.querySelector(".stage-causes");
        if (summary && causes) {
          summary.hidden = index !== 0;
          causes.hidden = index !== 1;
        }
      } else {
        container.setAttribute("aria-labelledby", tabs[index].id);
        container.querySelectorAll(".shelf-q").forEach(function (q) {
          var ps = q.querySelectorAll("p");
          if (ps.length >= 2) {
            ps[0].hidden = index !== 0;
            ps[1].hidden = index !== 1;
          }
        });
      }
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        activate(idx);
      });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          var next = (idx + 1) % tabs.length;
          activate(next);
          tabs[next].focus();
          e.preventDefault();
        }
      });
    });
  });

  /* Lista interativa de frases reconhecidas */
  document.querySelectorAll(".recog").forEach(function (list) {
    var countEl = list.parentElement.querySelector(".recog-count");
    var total = countEl ? countEl.getAttribute("data-total") : "4";
    list.querySelectorAll(".phrase").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pressed = btn.getAttribute("aria-pressed") === "true";
        btn.setAttribute("aria-pressed", String(!pressed));
        var selected = list.querySelectorAll('.phrase[aria-pressed="true"]').length;
        if (countEl) {
          countEl.textContent = selected === 0
            ? "Marque as frases que você já disse em reunião."
            : selected + " de " + total + " marcadas. Todas têm causa fora do relatório padrão.";
        }
      });
    });
  });
})();
