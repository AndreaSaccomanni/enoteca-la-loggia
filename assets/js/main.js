(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Header material state on scroll ------------------------------------- */
  var header = document.querySelector("[data-header]");

  if (header) {
    var ticking = false;
    var syncHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(syncHeader);
        }
      },
      { passive: true }
    );

    syncHeader();
  }

  /* Mobile menu --------------------------------------------------------- */
  var toggle = document.querySelector("[data-menu-toggle]");
  var mobileNav = document.getElementById("mobile-nav");

  if (toggle && mobileNav) {
    var pageRegions = document.querySelectorAll("main, .site-footer");

    var closeMenu = function (returnFocus) {
      root.classList.remove("menu-open");
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.querySelector("[data-menu-label]").textContent = "Menu";
      pageRegions.forEach(function (region) {
        region.inert = false;
      });
      if (returnFocus) toggle.focus();
    };

    var openMenu = function () {
      root.classList.add("menu-open");
      document.body.classList.add("menu-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.querySelector("[data-menu-label]").textContent = "Chiudi";
      pageRegions.forEach(function (region) {
        region.inert = true;
      });
      var first = mobileNav.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    };

    toggle.addEventListener("click", function () {
      if (root.classList.contains("menu-open")) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    mobileNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && root.classList.contains("menu-open")) {
        closeMenu(true);
      }
    });

    window.matchMedia("(min-width: 980px)").addEventListener("change", function (event) {
      if (event.matches) closeMenu(false);
    });
  }

  /* Stagger indices for grouped reveals --------------------------------- */
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, index) {
      if (!child.hasAttribute("data-reveal")) child.setAttribute("data-reveal", "");
      child.style.setProperty("--i", String(Math.min(index, 5)));
    });
  });

  /* Scroll reveals ------------------------------------------------------ */
  var revealables = document.querySelectorAll("[data-reveal]");

  if (revealables.length) {
    if (!("IntersectionObserver" in window) || reduceMotion.matches) {
      revealables.forEach(function (el) {
        el.classList.add("is-in");
      });
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );

      revealables.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  /* Gallery lightbox ---------------------------------------------------- */
  var lightbox = document.querySelector("[data-lightbox]");

  if (lightbox && typeof lightbox.showModal === "function") {
    var lightboxImg = lightbox.querySelector("img");

    document.querySelectorAll("[data-lightbox-src]").forEach(function (button) {
      button.addEventListener("click", function () {
        var inner = button.querySelector("img");
        lightboxImg.src = button.getAttribute("data-lightbox-src");
        lightboxImg.alt = inner ? inner.alt : "";
        lightbox.showModal();
      });
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox || event.target.closest("[data-lightbox-close]")) {
        lightbox.close();
      }
    });
  }

  /* Contact form — opens the visitor's mail client --------------------- */
  var form = document.querySelector("[data-contact-form]");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.reportValidity()) return;

      var data = new FormData(form);
      var name = String(data.get("nome") || "").trim();
      var email = String(data.get("email") || "").trim();
      var site = String(data.get("sito") || "").trim();
      var message = String(data.get("messaggio") || "").trim();

      var subject = "Richiesta informazioni" + (name ? " — " + name : "");
      var body = [
        "Nome: " + name,
        "Email: " + email,
        site ? "Sito web: " + site : "",
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n");

      var status = form.querySelector("[data-form-status]");
      if (status) {
        status.textContent =
          "Si aprirà il tuo programma di posta per completare l'invio del messaggio.";
      }

      window.location.href =
        "mailto:info@enotecalaloggia.it?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
    });
  }
})();
