const quoteForm = document.querySelector("#quote-form");
const quoteResult = document.querySelector("#quote-result");
const continueBooking = document.querySelector("#continue-booking");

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

  return { service, rooms, distance, floors, elevator, packing, total: Number(total.toFixed(2)) };
}

function updateSummary() {
  const quote = calculateQuote();
  continueBooking.hidden = !quote;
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
