$(function () {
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
  });
});