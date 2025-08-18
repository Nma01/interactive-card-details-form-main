document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.form');
  const nameInput = document.getElementById('card-name');
  const cardNumberInput = document.getElementById('card-number');
  const expiryInput = document.getElementById('expiry-date');
  const cvcInput = document.getElementById('cvc');

  const cardNameDisplay = document.querySelector('.card-name');
  const cardNumberDisplay = document.querySelector('.card-number');
  const cardExpiryDisplay = document.querySelector('.card-expiry');
  const cardCvcDisplay = document.querySelector('.card-cvc');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    cardNameDisplay.textContent = nameInput.value || 'Jane Appleseed';
    cardNumberDisplay.textContent =
      cardNumberInput.value || '0000 0000 0000 0000';
    cardExpiryDisplay.textContent = expiryInput.value || '00/00';
    cardCvcDisplay.textContent = cvcInput.value || '000';
  });
});
