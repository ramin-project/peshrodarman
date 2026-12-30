function initHeader() {
  // Burger menu
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobile-menu");

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // Active menu link
  const currentPath = window.location.pathname.replace(/\/$/, "");

  document.querySelectorAll("a[data-nav]").forEach((link) => {
    const linkPath = link.getAttribute("href").replace(/\/$/, "");

    if (linkPath === currentPath) {
      link.classList.add("border-b-2", "border-honey-700", "text-brand-800");
    } else {
      link.classList.add("hover:text-brand-700");
    }
  });
}

function initSlideshow() {
  const root = document.getElementById("hero-slideshow");
  if (!root) return;

  const slides = Array.from(root.querySelectorAll(".hero-slide"));
  const dots = Array.from(root.querySelectorAll(".hero-dot"));
  const prev = root.querySelector("[data-slide-prev]");
  const next = root.querySelector("[data-slide-next]");
  if (slides.length < 2) return;

  let index = 0;
  let timer = null;

  function show(nextIndex) {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
    });
  }

  function start() {
    stop();
    timer = window.setInterval(() => show(index + 1), 6500);
  }

  function stop() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  if (prev) {
    prev.addEventListener("click", () => {
      show(index - 1);
      start();
    });
  }

  if (next) {
    next.addEventListener("click", () => {
      show(index + 1);
      start();
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      show(i);
      start();
    });
  });

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);

  show(0);
  start();
}
