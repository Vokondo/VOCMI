// VOCMI — interactions
(() => {
  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile nav
  const nav = document.querySelector(".nav");
  const toggle = document.querySelector(".nav__toggle");
  const setMenu = (open) => {
    nav.style.setProperty("--nav-h", `${nav.offsetHeight}px`);
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.textContent = open ? "Close" : "Menu";
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll(".nav__links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });

  // Reveal on scroll
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Series slices: expand on hover / focus / tap
  const activate = (s) => {
    s.parentElement.querySelectorAll(".slice").forEach((x) => x.classList.toggle("is-active", x === s));
  };
  document.querySelectorAll(".slice").forEach((s) => {
    s.addEventListener("mouseenter", () => activate(s));
    s.addEventListener("focus", () => activate(s));
    s.addEventListener("click", () => activate(s));
  });

})();
