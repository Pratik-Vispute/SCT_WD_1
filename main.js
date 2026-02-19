const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const icon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  icon.className = navLinks.classList.contains("open")
    ? "ri-close-line"
    : "ri-menu-4-line";
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  icon.className = "ri-menu-4-line";
});
