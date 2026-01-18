document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.querySelector("#username").value.trim();
    const password = document.querySelector("#password").value.trim();

    // DEFAULT ADMIN LOGIN
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("isLoggedIn", "true");
localStorage.setItem("isAdmin", "true");
location.href = "admin.html";

    }

    // NORMAL USER LOGIN
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("isAdmin", "false");
    window.location.href = "dashboard.html";
  });
});
