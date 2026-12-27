$(function () {
  function getPrice() {
    return Number($('#service option:selected').data('price'))+
    Number($('#vehicle option:selected').data('price'));
  }

  function updatePrice() {
    $('#price-summary').text(getPrice() + ' €');
  }

  $('#service, #vehicle').on('change', updatePrice);
  updatePrice();
  $('#booking-form').on('submit', function (event) {
    event.preventDefault();
    $('.error').remove();
    $('#form-message').text('');

    let valid = true;

    function showError(field, message) {
      $(field).after('<span class="error">' + message + '</span>');
      valid = false;
    }

    
    const name = $('#name').val().trim();
    const email = $('#email').val().trim();
    const phone = $('#phone').val().trim();
    const date = $('#date').val();
    const time = $('#time').val();
    const today = new Date().toLocaleDateString('en-CA');

    if (name.length < 3) showError('#name', 'Enter your full name.');
    if (!/^\S+@\S+\.\S+$/.test(email)) showError('#email', 'Enter a valid email.');
    if (!/^\+?[0-9\s-]{8,15}$/.test(phone)) showError('#phone', 'Enter a valid phone number.');
    if (!date || date < today) showError('#date', 'Choose today or a later date.');
    if (!time) showError('#time', 'Choose a time.');

    if (valid) $('#form-message').text('All fields are valid.');
    
    const pickup = $('#pickup').val().trim();
const destination = $('#destination').val().trim();

if (pickup.length < 3) showError('#pickup', 'Enter the pickup address.');
if (destination.length < 3) showError('#destination', 'Enter the destination.');

if (valid) {
  const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  const booking = {
    id: 'ME-' + Date.now(),
    name, email, phone, date, time, pickup, destination,
    service: $('#service').val(),
    vehicle: $('#vehicle').val(),
    price: getPrice(),
    status: 'Confirmed'
  };
  bookings.push(booking);
  localStorage.setItem('bookings', JSON.stringify(bookings));
  this.reset();
  updatePrice();
  $('#form-message').text('Booking saved: ' + booking.id);
}
  });
});