console.log("Static Foundations loaded");

// Runs immediately (this script has no "defer"), before <body> paints,
// so a saved light-mode preference applies with no dark-then-light flash.
// Dark mode is the default: no attribute is set unless "light" was saved.
if (localStorage.getItem("theme") === "light") {
  document.documentElement.setAttribute("data-theme", "light");
}

// Keeps the browser toolbar color in step with the theme.
function syncThemeColor() {
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    var light = document.documentElement.getAttribute("data-theme") === "light";
    meta.setAttribute("content", light ? "#f6f7f9" : "#0a0c10");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var themeToggle = document.getElementById("theme-toggle");

  if (themeToggle) {
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    syncThemeColor();

    themeToggle.addEventListener("click", function () {
      isLight = document.documentElement.getAttribute("data-theme") === "light";

      // Swap every color at once: no transition runs during the switch.
      var root = document.documentElement;
      root.classList.add("theme-switching");

      if (isLight) {
        root.removeAttribute("data-theme");
        localStorage.setItem("theme", "dark");
      } else {
        root.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
      }

      themeToggle.setAttribute("aria-pressed", String(!isLight));
      syncThemeColor();

      void root.offsetHeight;
      requestAnimationFrame(function () {
        root.classList.remove("theme-switching");
      });
    });
  }

  document.querySelectorAll("[data-carousel]").forEach(function (carousel) {
    var track = carousel.querySelector(".carousel-track");
    var slides = Array.from(track.children);
    var prevBtn = carousel.querySelector(".carousel-prev");
    var nextBtn = carousel.querySelector(".carousel-next");
    var dotsContainer = carousel.querySelector(".carousel-dots");
    var controls = carousel.querySelector(".carousel-controls");
    var index = 0;

    if (slides.length <= 1) {
      if (slides[0]) {
        slides[0].classList.add("is-active");
      }
      if (controls) {
        controls.hidden = true;
      }
      return;
    }

    var dots = slides.map(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", "Show screenshot " + (i + 1) + " of " + slides.length);
      dot.addEventListener("click", function () {
        goTo(i);
      });
      dotsContainer.appendChild(dot);
      return dot;
    });

    function update() {
      slides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === index);
        // Hidden slides stay out of the screen-reader reading order.
        if (i === index) {
          slide.removeAttribute("aria-hidden");
        } else {
          slide.setAttribute("aria-hidden", "true");
        }
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle("active", i === index);
        if (i === index) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      update();
    }

    prevBtn.addEventListener("click", function () {
      goTo(index - 1);
    });

    nextBtn.addEventListener("click", function () {
      goTo(index + 1);
    });

    // Left/Right arrow keys step through the slides while focus is inside the carousel.
    carousel.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(index + 1);
      }
    });

    update();
  });
  // Email links: still open the visitor's mail app, and also copy the
  // address, so people without a mail app set up still get it.
  var toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  document.body.appendChild(toast);
  var toastTimer;

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 4000);
  }

  document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
    link.addEventListener("click", function () {
      var address = link.getAttribute("href").replace("mailto:", "").split("?")[0];
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(address).then(function () {
          showToast("Email copied: " + address);
        }, function () {
          showToast("Email: " + address);
        });
      } else {
        showToast("Email: " + address);
      }
    });
  });
});
