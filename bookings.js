$(function () {
  function render() {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    const filter = $('#filter').val();
    const list = $('#bookings-list').empty();

    const shown = bookings.filter(function (b) {
      return filter === 'All' || b.status === filter;
    });

    if (shown.length === 0) {
      list.append($('<p>').text('No bookings found.'));
      return;
    }

    shown.forEach(function (b) {
      const card = $('<article class="booking-card">');
      card.append($('<h2>').text(b.id));
      card.append($('<p>').text(b.date + ' at ' + b.time));
      card.append($('<p>').text(b.pickup + ' → ' + b.destination));
      card.append($('<p>').text(b.vehicle + ' | ' + b.price + ' €'));
      card.append($('<p>').text('Status: ' + b.status));
      list.append(card);
    });
  }

  $('#filter').on('change', render);
  render();
});