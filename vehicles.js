const capacityFilter = document.querySelector("#capacity-filter");
const vehicleStatus = document.querySelector("#vehicle-status");
const vehicleCards = [...document.querySelectorAll(".vehicle-card")];
const recommendButton = document.querySelector("#recommend-vehicle");
const recommendationResult = document.querySelector("#recommendation-result");

function findRecommendedVehicle(rooms) {
  // Demo estimate: allow 3 cubic metres per room.
  const requiredCapacity = rooms * 3;
  return [...vehicleCards]
    .sort((a, b) => Number(a.dataset.capacity) - Number(b.dataset.capacity))
    .find((card) => Number(card.dataset.capacity) >= requiredCapacity);
}

recommendButton.addEventListener("click", () => {
  vehicleCards.forEach((card) => {
    card.querySelector(".recommendation-badge").hidden = true;
  });

  let quote;
  try {
    quote = JSON.parse(localStorage.getItem("moveEasyQuote"));
  } catch {
    quote = null;
  }

  const rooms = Number(quote?.rooms);
  if (!Number.isInteger(rooms) || rooms < 1 || rooms > 20) {
    recommendationResult.textContent = "Save a quote first to get a recommendation.";
    return;
  }

  const recommended = findRecommendedVehicle(rooms);
  if (!recommended) {
    recommendationResult.textContent = "Your estimated load exceeds the largest vehicle's capacity.";
    return;
  }

  capacityFilter.value = "0";
  vehicleCards.forEach((card) => { card.hidden = false; });
  recommended.querySelector(".recommendation-badge").hidden = false;
  const name = recommended.querySelector("h2").textContent;
  recommendationResult.textContent = name + " is suggested for approximately " + (rooms * 3) + " m³.";
});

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
