(function () {
  const mapElement = document.getElementById("service-map");
  const status = document.getElementById("map-status");

  if (!mapElement || !status || typeof L === "undefined") {
    if (mapElement) mapElement.classList.add("map-unavailable");
    return;
  }

  const pristina = [42.6629, 21.1655];
  const map = L.map(mapElement, { scrollWheelZoom: false }).setView(pristina, 13);

  const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  L.circleMarker(pristina, {
    radius: 9,
    color: "#ffffff",
    weight: 3,
    fillColor: "#174e75",
    fillOpacity: 1
  }).addTo(map).bindPopup("Prishtina — MoveEasy service area");

  tiles.on("load", function () {
    status.hidden = true;
  });

  tiles.on("tileerror", function () {
    status.hidden = false;
    status.textContent = "Some map tiles could not load. You can open the map in OpenStreetMap below.";
  });
})();
