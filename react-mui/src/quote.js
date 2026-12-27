export const services = [
  { id: "house", label: "House Moving", base: 80 },
  { id: "apartment", label: "Apartment Moving", base: 65 },
  { id: "office", label: "Office Moving", base: 100 },
  { id: "furniture", label: "Furniture Transport", base: 45 }
];

export const presets = [
  { label: "Studio", service: "apartment", rooms: "1", floors: "0", elevator: true, packing: false },
  { label: "Family home", service: "house", rooms: "4", floors: "1", elevator: false, packing: true },
  { label: "Office", service: "office", rooms: "6", floors: "2", elevator: true, packing: true }
];

export const initialQuote = {
  service: "house", rooms: "1", distance: "", floors: "0", elevator: false, packing: false
};

function inRange(value, min, max) {
  return value !== "" && Number.isInteger(Number(value)) && Number(value) >= min && Number(value) <= max;
}

export function calculateQuote(details) {
  const service = services.find((item) => item.id === details.service);
  if (!service || !inRange(details.rooms, 1, 20) || !inRange(details.distance, 1, 2000)
    || !inRange(details.floors, 0, 50)) return null;

  const rooms = Number(details.rooms);
  const costs = [
    { label: "Service base price", amount: service.base, color: "#174e75" },
    { label: "Rooms", amount: rooms * 15, color: "#287d78" },
    { label: "Distance", amount: Number(details.distance) * 1.2, color: "#a85c20" },
    { label: "Floors", amount: details.elevator ? 0 : Number(details.floors) * 10, color: "#7353a2" },
    { label: "Packing", amount: details.packing ? rooms * 12 : 0, color: "#a34469" }
  ];
  return { costs, total: Number(costs.reduce((sum, item) => sum + item.amount, 0).toFixed(2)) };
}

export const euro = (amount) => new Intl.NumberFormat("en-IE", {
  style: "currency", currency: "EUR"
}).format(amount);
