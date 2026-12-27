const capacityFilter = document.querySelector("#capacity-filter");
const vehicleStatus = document.querySelector("#vehicle-status");
const vehicleCards = [...document.querySelectorAll(".vehicle-card")];
const recommendButton = document.querySelector("#recommend-vehicle");
const recommendationResult = document.querySelector("#recommendation-result");
const loadVolume = document.querySelector("#load-volume");
const loadVolumeValue = document.querySelector("#load-volume-value");

function calculateLoadFit(capacity, volume) {
  const remaining = capacity - volume;
  return {
    fill: Math.min(volume / capacity, 1) * 100,
    overloaded: remaining < 0,
    message: remaining < 0
      ? "Exceeds capacity by " + Math.abs(remaining) + " m³"
      : remaining + " m³ space remaining"
  };
}

const loadIndicators = vehicleCards.map((card) => {
  const container = document.createElement("div");
  container.className = "load-indicator";
  const track = document.createElement("div");
  track.className = "load-track";
  track.setAttribute("aria-hidden", "true");
  const fill = document.createElement("span");
  track.append(fill);
  const label = document.createElement("p");
  container.append(track, label);
  card.insertBefore(container, card.querySelector("button"));
  return { capacity: Number(card.dataset.capacity), container, fill, label };
});

function updateLoadPlanner() {
  const volume = Number(loadVolume.value);
  loadVolumeValue.textContent = volume + " m³";
  loadIndicators.forEach(({ capacity, container, fill, label }) => {
    const fit = calculateLoadFit(capacity, volume);
    fill.style.width = fit.fill + "%";
    container.classList.toggle("is-overloaded", fit.overloaded);
    label.textContent = fit.message;
  });
}

loadVolume.addEventListener("input", updateLoadPlanner);
updateLoadPlanner();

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

if (new URLSearchParams(window.location.search).get("recommend") === "1") {
  recommendButton.click();
}
