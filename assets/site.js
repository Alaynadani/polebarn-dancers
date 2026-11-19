// Shared Polebarn Line Dancers behavior
const btnList = document.getElementById('view-list-btn');
const btnGrid = document.getElementById('view-grid-btn');
const viewList = document.getElementById('calendar-list-view');
const viewGrid = document.getElementById('calendar-grid-view');

if (btnList && btnGrid && viewList && viewGrid) {
  btnList.addEventListener('click', () => {
    viewList.classList.remove('hidden');
    viewGrid.classList.add('hidden');
    btnList.classList.add('bg-white', 'shadow-sm', 'text-chocolate-brown');
    btnGrid.classList.remove('bg-white', 'shadow-sm', 'text-chocolate-brown');
  });

  btnGrid.addEventListener('click', () => {
    viewGrid.classList.remove('hidden');
    viewList.classList.add('hidden');
    btnGrid.classList.add('bg-white', 'shadow-sm', 'text-chocolate-brown');
    btnList.classList.remove('bg-white', 'shadow-sm');
  });
}

const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileBtn && mobileMenu) {
  mobileBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('hidden') === false;
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thank you! Your message has been sent to Brenda & Cody.');
  });
}
