const quoteForm = document.querySelector("#quote-form");
const quoteResult = document.querySelector("#quote-result");
const continueBooking = document.querySelector("#continue-booking");
const compareVehicles = document.querySelector("#compare-vehicles");
const navigationStatus = document.querySelector("#quote-navigation-status");
const costBreakdown = document.querySelector("#cost-breakdown");
const costChart = document.querySelector("#cost-chart");
const presetButtons = [...document.querySelectorAll("[data-preset]")];

const quotePresets = {
  studio: { service: "apartment", rooms: 1, floors: 0, elevator: true, packing: false },
  family: { service: "house", rooms: 4, floors: 1, elevator: false, packing: true },
  office: { service: "office", rooms: 6, floors: 2, elevator: true, packing: true }
};

function updatePresetButtons() {
  const fields = quoteForm.elements;
  presetButtons.forEach((button) => {
    const preset = quotePresets[button.dataset.preset];
    const matches = fields.service.value === preset.service
      && Number(fields.rooms.value) === preset.rooms
      && Number(fields.floors.value) === preset.floors
      && fields.elevator.checked === preset.elevator
      && fields.packing.checked === preset.packing;
    button.setAttribute("aria-pressed", String(matches));
  });
}

presetButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const preset = quotePresets[button.dataset.preset];
    const fields = quoteForm.elements;
    fields.service.value = preset.service;
    fields.rooms.value = preset.rooms;
    fields.floors.value = preset.floors;
    fields.elevator.checked = preset.elevator;
    fields.packing.checked = preset.packing;
    updateSummary();
  });
});

const basePrices = {
  house: 80,
  apartment: 65,
  office: 100,
  furniture: 45
};

const draftKey = "moveEasyQuoteDraft";
const draftStatus = document.querySelector("#draft-status");
const quoteErrors = document.querySelector("#quote-errors");
let invalidField = null;

quoteForm.addEventListener("invalid", (event) => {
  if (!invalidField) {
    invalidField = event.target;
    quoteErrors.textContent = "Please complete the required fields with valid values.";
  }
}, true);

quoteForm.addEventListener("input", () => {
  if (invalidField && invalidField.validity.valid) {
    invalidField = null;
    quoteErrors.textContent = "";
  }
});

document.querySelector("#save-draft").addEventListener("click", () => {
  const fields = quoteForm.elements;
  const draft = {
    service: fields.service.value,
    rooms: fields.rooms.value,
    distance: fields.distance.value,
    floors: fields.floors.value,
    elevator: fields.elevator.checked,
    packing: fields.packing.checked
  };
  try {
    localStorage.setItem(draftKey, JSON.stringify(draft));
    draftStatus.textContent = "Draft saved on this device.";
  } catch {
    draftStatus.textContent = "Could not save the draft in this browser.";
  }
});

document.querySelector("#restore-draft").addEventListener("click", () => {
  try {
    const draft = JSON.parse(localStorage.getItem(draftKey));
    if (!draft || typeof draft !== "object") {
      draftStatus.textContent = "No saved draft found.";
      return;
    }
    const fields = quoteForm.elements;
    fields.service.value = Object.hasOwn(basePrices, draft.service) ? draft.service : "";
    ["rooms", "distance", "floors"].forEach((name) => {
      fields[name].value = typeof draft[name] === "string" ? draft[name] : "";
    });
    fields.elevator.checked = draft.elevator === true;
    fields.packing.checked = draft.packing === true;
    updateSummary();
    draftStatus.textContent = "Draft restored.";
  } catch {
    draftStatus.textContent = "Could not restore the saved draft.";
  }
});

function calculateQuote() {
  if (quoteForm.querySelector(":invalid")) {
    return null;
  }

  const fields = new FormData(quoteForm);
  const service = fields.get("service");
  const rooms = Number(fields.get("rooms"));
  const distance = Number(fields.get("distance"));
  const floors = Number(fields.get("floors"));
  const elevator = fields.has("elevator");
  const packing = fields.has("packing");

  // Demo prices for the project estimate.
  const base = basePrices[service];
  const roomCost = rooms * 15;
  const distanceCost = distance * 1.2;
  const floorCost = elevator ? 0 : floors * 10;
  const packingCost = packing ? rooms * 12 : 0;
  const total = base + roomCost + distanceCost + floorCost + packingCost;

  const costs = { base, rooms: roomCost, distance: distanceCost, floors: floorCost, packing: packingCost };
  return { service, rooms, distance, floors, elevator, packing, total: Number(total.toFixed(2)), costs };
}

function updateSummary() {
  updatePresetButtons();
  const quote = calculateQuote();
  continueBooking.hidden = !quote;
  compareVehicles.hidden = !quote;
  costBreakdown.hidden = !quote;
  costChart.hidden = !quote;
  if (quote) {
    Object.entries(quote.costs).forEach(([name, amount]) => {
      document.querySelector("#cost-" + name).textContent = "€" + amount.toFixed(2);
    });
    costChart.querySelectorAll("[data-cost]").forEach((segment) => {
      const amount = quote.costs[segment.dataset.cost];
      segment.style.width = (amount / quote.total) * 100 + "%";
    });
  }
  quoteResult.textContent = quote
    ? `Estimated total: €${quote.total.toFixed(2)}`
    : "Fill in the form to see your estimate.";
  return quote;
}

quoteForm.addEventListener("input", updateSummary);
quoteForm.addEventListener("change", updateSummary);
quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateSummary();
});

[continueBooking, compareVehicles].forEach((link) => {
  link.addEventListener("click", (event) => {
    const quote = calculateQuote();
    if (!quote) {
      event.preventDefault();
      return;
    }
    try {
      localStorage.setItem("moveEasyQuote", JSON.stringify(quote));
      navigationStatus.textContent = "";
    } catch {
      event.preventDefault();
      navigationStatus.textContent = "Could not save the quote in this browser.";
    }
  });
});

const requestedService = new URLSearchParams(window.location.search).get("service");
if (Object.hasOwn(basePrices, requestedService)) {
  quoteForm.elements.service.value = requestedService;
}

updateSummary();

