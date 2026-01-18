// PUBLIC TRACKING LOGIC

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("trackingForm");
  const result = document.getElementById("trackingResult");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const input = form.querySelector("input").value.trim();
    const shipment = JSON.parse(localStorage.getItem("shipmentData"));

    if (!shipment || shipment.trackingId !== input) {
      alert("Tracking number not found");
      return;
    }

    result.classList.remove("hidden");

    const values = result.querySelectorAll("h3");
    values[0].textContent = shipment.status;
    values[1].textContent = shipment.location;
    values[2].textContent = shipment.trackingId;
  });
});

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
