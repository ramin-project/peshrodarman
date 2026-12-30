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

  document.querySelectorAll("a[data-nav]").forEach(link => {
    const linkPath = link.getAttribute("href").replace(/\/$/, "");

    if (linkPath === currentPath) {
      link.classList.add(
        "border-b-2",
        "border-teal-700",
        "text-teal-800"
      );
    } else {
      link.classList.add("hover:text-teal-700");
    }
  });
}