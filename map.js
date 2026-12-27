$(function () {
  const map = L.map('map').setView([42.66, 21.16], 9);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  let markers = [];
  let route;

  function clearMap() {
    markers.forEach(function (m) { m.remove(); });
    markers = [];
    if (route) route.remove();
    $('#distance').text('');
  }

  map.on('click', function (e) {
    if (markers.length === 2) clearMap();
    markers.push(L.marker(e.latlng).addTo(map));
    if (markers.length < 2) return;

    const points = markers.map(function (m) {
      return m.getLatLng().lng + ',' + m.getLatLng().lat;
    }).join(';');

    $.getJSON('https://router.project-osrm.org/route/v1/driving/' + points +
      '?overview=full&geometries=geojson')
      .done(function (data) {
        route = L.geoJSON(data.routes[0].geometry).addTo(map);
        $('#distance').text('Distance: ' +
          (data.routes[0].distance / 1000).toFixed(1) + ' km');
      })
      .fail(function () {
        $('#distance').text('Route is not available.');
      });
  });

  $('#booking-form').on('reset', clearMap);
});