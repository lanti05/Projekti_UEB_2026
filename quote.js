const quoteForm = document.querySelector("#quote-form");
const quoteResult = document.querySelector("#quote-result");
const continueBooking = document.querySelector("#continue-booking");
const costBreakdown = document.querySelector("#cost-breakdown");
const costChart = document.querySelector("#cost-chart");

const basePrices = {
  house: 80,
  apartment: 65,
  office: 100,
  furniture: 45
};

function calculateQuote() {
  if (!quoteForm.checkValidity()) {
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
  const quote = calculateQuote();
  continueBooking.hidden = !quote;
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

continueBooking.addEventListener("click", () => {
  const quote = calculateQuote();
  if (quote) {
    localStorage.setItem("moveEasyQuote", JSON.stringify(quote));
  }
});

updateSummary();
