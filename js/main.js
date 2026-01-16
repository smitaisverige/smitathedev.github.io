const hamburger = document.querySelector(".social-hamburger");
const sidebar = document.querySelector(".social-sidebar");

if (hamburger && sidebar) {
  hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    sidebar.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (
      sidebar.classList.contains("active") &&
      !sidebar.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      sidebar.classList.remove("active");
    }
  });
}
