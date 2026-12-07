const billingSwitch = document.getElementById('billingSwitch');
const monthlyLabel = document.getElementById('monthlyLabel');
const yearlyLabel = document.getElementById('yearlyLabel');
const prices = document.querySelectorAll('.price');
const billingNotes = document.querySelectorAll('.billing-note');

function setBilling(isYearly) {
  billingSwitch.setAttribute('aria-checked', String(isYearly));
  monthlyLabel.classList.toggle('active', !isYearly);
  yearlyLabel.classList.toggle('active', isYearly);

  prices.forEach((price) => {
    price.textContent = isYearly ? price.dataset.yearly : price.dataset.monthly;
  });

  billingNotes.forEach((note) => {
    note.textContent = isYearly ? 'Billed annually' : 'Billed monthly';
  });
}

billingSwitch.addEventListener('click', () => {
  const isYearly = billingSwitch.getAttribute('aria-checked') !== 'true';
  setBilling(isYearly);
});
