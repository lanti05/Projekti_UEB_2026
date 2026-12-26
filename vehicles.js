const capacityFilter = document.querySelector("#capacity-filter");
const vehicleStatus = document.querySelector("#vehicle-status");
const vehicleCards = [...document.querySelectorAll(".vehicle-card")];

function showSelection(vehicleId) {
  let selectedName = "";
  vehicleCards.forEach((card) => {
    const button = card.querySelector("button");
    const selected = button.dataset.vehicle === vehicleId;
    card.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
    button.textContent = selected ? "Selected" : "Select Vehicle";
    if (selected) selectedName = card.querySelector("h2").textContent;
  });
  vehicleStatus.textContent = selectedName
    ? `Selected vehicle: ${selectedName}`
    : "Choose a vehicle to save your selection.";
}

capacityFilter.addEventListener("change", () => {
  const minimum = Number(capacityFilter.value);
  vehicleCards.forEach((card) => {
    card.hidden = Number(card.dataset.capacity) < minimum;
  });
});

vehicleCards.forEach((card) => {
  const button = card.querySelector("button");
  button.addEventListener("click", () => {
    localStorage.setItem("moveEasyVehicle", button.dataset.vehicle);
    showSelection(button.dataset.vehicle);
  });
});

showSelection(localStorage.getItem("moveEasyVehicle"));
