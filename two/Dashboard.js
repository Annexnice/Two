// USER DASHBOARD LOGIC

document.addEventListener("DOMContentLoaded", () => {
  const loggedIn = localStorage.getItem("loggedIn");
  if (!loggedIn) {
    window.location.href = "login.html";
    return;
  }

  const user = JSON.parse(localStorage.getItem("user"));
  const shipment = JSON.parse(localStorage.getItem("shipmentData"));

  // User info
  if (user) {
    document.querySelector(".dash-card h2").textContent = `Welcome, ${user.name}`;
    document.querySelector(".dash-card p").textContent = `Email: ${user.email}`;
  }

  const beforeBox = document.getElementById("beforeApproval");
  const afterBox = document.getElementById("afterApproval");

  if (shipment && shipment.approved) {
    beforeBox.style.display = "none";
    afterBox.style.display = "block";

    const values = afterBox.querySelectorAll("h4");
    values[0].textContent = shipment.trackingId;
    values[1].textContent = shipment.status;
    values[2].textContent = shipment.location;
  } else {
    beforeBox.style.display = "block";
    afterBox.style.display = "none";
  }
});

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
