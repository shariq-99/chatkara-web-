const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const reservationForm = document.getElementById('reservation-form');
const formStatus = document.getElementById('form-status');

navToggle?.addEventListener('click', () => {
  if (!mainNav) return;
  mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(mainNav.classList.contains('open')));
});

window.addEventListener('click', (event) => {
  if (!mainNav || !navToggle) return;
  if (!mainNav.contains(event.target) && !navToggle.contains(event.target)) {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

reservationForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!formStatus) return;

  const formData = new FormData(reservationForm);
  const name = formData.get('name')?.toString().trim();
  const email = formData.get('email')?.toString().trim();
  const date = formData.get('date')?.toString();
  const time = formData.get('time')?.toString();
  const guests = formData.get('guests')?.toString();

  if (!name || !email || !date || !time || !guests) {
    formStatus.textContent = 'Please complete all required fields before sending.';
    return;
  }

  formStatus.textContent = 'Reservation request sent! We will contact you soon to confirm.';
  reservationForm.reset();
});
