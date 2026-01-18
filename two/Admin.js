// ADMIN DASHBOARD LOGIC

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".admin-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const shipmentData = {
      email: form.querySelector('input[type="email"]').value,
      trackingId: form.querySelector('input[placeholder="DHLX-XXXXXXXX"]').value,
      location: form.querySelector('input[placeholder="Frankfurt, Germany"]').value,
      status: form.querySelector("select").value,
      btcAddress: form.querySelector('input[placeholder^="bc1"]').value,
      approved: document.getElementById("approved").checked
    };

    localStorage.setItem("shipmentData", JSON.stringify(shipmentData));
    alert("Shipment saved successfully");
  });
});

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
