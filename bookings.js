$(function () {
  function load() {
    return JSON.parse(localStorage.getItem('bookings')) || [];
  }

  function update(id, changes) {
    const bookings = load().map(function (b) {
      return b.id === id ? Object.assign(b, changes) : b;
    });
    localStorage.setItem('bookings', JSON.stringify(bookings));
    render();
  }

  function editForm(b) {
    const box = $('<div>');
    const date = $('<input type="date">').val(b.date);
    const time = $('<input type="time">').val(b.time);
    const pickup = $('<input type="text">').val(b.pickup);
    const destination = $('<input type="text">').val(b.destination);
    const message = $('<p class="error">');
    const save = $('<button class="button">').text('Save');

    save.on('click', function () {
      const today = new Date().toLocaleDateString('en-CA');
      if (date.val() < today || date.val() > '2030-12-31' || !time.val() ||
          pickup.val().trim().length < 3 || destination.val().trim().length < 3) {
        message.text('Check the date, time and addresses.');
        return;
      }
      update(b.id, {
        date: date.val(),
        time: time.val(),
        pickup: pickup.val().trim(),
        destination: destination.val().trim()
      });
    });

    return box.append(date, time, pickup, destination, save, message);
  }

  function render() {
    const filter = $('#filter').val();
    const list = $('#bookings-list').empty();
    const shown = load().filter(function (b) {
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

      const details = $('<p>').text(b.name + ', ' + b.email + ', ' +
        b.phone + ', ' + b.service).hide();

      const view = $('<button class="button">').text('View Details');
      view.on('click', function () { details.toggle(); });
      card.append(view);

      if (b.status !== 'Cancelled') {
        const edit = $('<button class="button">').text('Edit Booking');
        edit.one('click', function () { card.append(editForm(b)); });

        const cancel = $('<button class="button button-secondary">').text('Cancel Booking');
        cancel.on('click', function () { update(b.id, { status: 'Cancelled' }); });

        card.append(' ', edit, ' ', cancel);
      }

      card.append(details);
      list.append(card);
    });
  }

  $('#filter').on('change', render);
  render();
});