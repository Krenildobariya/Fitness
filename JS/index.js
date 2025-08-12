const headerBtn = document.querySelector(".header-btn");
const headerBtnClose = document.querySelector(".header-btn-close");
const navUl = document.querySelector("nav ul");
const nav = document.querySelector("nav");

// Toggle menu when header-btn is clicked
headerBtn.addEventListener("click", () => {
  navUl.style.display = "flex";
  headerBtn.style.display = "none";
  headerBtnClose.style.display = "block";
  nav.style.padding = "15px";
});

// Close menu when header-btn-close is clicked
headerBtnClose.addEventListener("click", () => {
  navUl.style.display = "none";
  headerBtn.style.display = "flex";
  headerBtnClose.style.display = "none";
  nav.style.padding = "15px";
});

// Close menu when clicking outside the nav
document.addEventListener("click", (event) => {
  if (!nav.contains(event.target) && navUl.style.display === "flex") {
    navUl.style.display = "none";
    headerBtn.style.display = "flex";
    headerBtnClose.style.display = "none";
    nav.style.padding = "15px";
  }
});
