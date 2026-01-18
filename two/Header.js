document.addEventListener("DOMContentLoaded", () => {
  /* ===============================
     HAMBURGER MENU
  ================================ */
  const hamburger = document.getElementById("mainHamburger");
  const nav = document.getElementById("mainNav");

  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }

  /* ===============================
     AUTH STATE HANDLING
  ================================ */
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const isAdmin = localStorage.getItem("isAdmin");

  const authLink = document.getElementById("authLink");
  const dashboardLink = document.getElementById("dashboardLink");
  const logoutLink = document.getElementById("logoutLink");

  if (isLoggedIn === "true") {
    if (authLink) authLink.style.display = "none";
    if (dashboardLink) dashboardLink.style.display = "inline-block";
    if (logoutLink) logoutLink.style.display = "inline-block";
  }

  /* ===============================
     LOGOUT CONFIRMATION
  ================================ */
  if (logoutLink) {
    logoutLink.addEventListener("click", (e) => {
      e.preventDefault();

      const confirmLogout = confirm("Are you sure you want to logout?");

      if (confirmLogout) {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("isAdmin");
        window.location.href = "home.html";
      }
    });
  }
});
