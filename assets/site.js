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

const videoCarousel = document.querySelector('[data-video-carousel]');
if (videoCarousel) {
  const slides = Array.from(videoCarousel.querySelectorAll('[data-video-slide]'));
  const previousButton = videoCarousel.querySelector('[data-video-previous]');
  const nextButton = videoCarousel.querySelector('[data-video-next]');
  const indicators = Array.from(videoCarousel.querySelectorAll('[data-video-indicator]'));

  if (!slides.length || !previousButton || !nextButton || indicators.length !== slides.length) {
    console.error('Video carousel is missing slides or navigation controls.', videoCarousel);
  } else {
    slides.forEach((slide) => {
      const video = slide.querySelector('[data-video-player]');
      const placeholder = slide.querySelector('[data-video-placeholder]');
      const videoSource = video?.dataset.videoSrc.trim();

      if (videoSource && video && placeholder) {
        video.src = videoSource;
        video.classList.remove('hidden');
        placeholder.classList.add('hidden');
      }
    });

    let activeSlide = 0;
    const showSlide = (requestedIndex) => {
      activeSlide = (requestedIndex + slides.length) % slides.length;

      slides.forEach((slide, index) => {
        slide.hidden = index !== activeSlide;
        if (index !== activeSlide) {
          slide.querySelector('[data-video-player]')?.pause();
        }
      });

      indicators.forEach((indicator, index) => {
        const isActive = index === activeSlide;
        if (isActive) {
          indicator.setAttribute('aria-current', 'true');
        } else {
          indicator.removeAttribute('aria-current');
        }
        indicator.classList.toggle('bg-chocolate-brown', isActive);
        indicator.classList.toggle('bg-sand-border', !isActive);
      });
    };

    previousButton.addEventListener('click', () => showSlide(activeSlide - 1));
    nextButton.addEventListener('click', () => showSlide(activeSlide + 1));
    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => showSlide(index));
    });
    showSlide(activeSlide);
  }
}

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const topic = String(formData.get('topic') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const subject = `Website inquiry: ${topic}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Topic: ${topic}`,
      '',
      'Message:',
      message,
    ].join('\n');
    const mailto = `mailto:rclipper@cisco.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    document.getElementById('contact-form-status').textContent =
      'Your email app should open with the message addressed to rclipper@cisco.com. Please review and send it there.';
    window.location.href = mailto;
  });
}

document.querySelectorAll('[data-weekly-event-date]').forEach((dateElement) => {
  const weekday = Number(dateElement.dataset.weekday);
  const eventHour = Number(dateElement.dataset.eventHour);
  const eventMinute = Number(dateElement.dataset.eventMinute || 0);
  const weekdayLabel = dateElement.querySelector('[data-event-weekday]');
  const dayLabel = dateElement.querySelector('[data-event-day]');
  const monthLabel = dateElement.querySelector('[data-event-month]');

  if (
    !Number.isInteger(weekday) || weekday < 0 || weekday > 6 ||
    !Number.isInteger(eventHour) || eventHour < 0 || eventHour > 23 ||
    !Number.isInteger(eventMinute) || eventMinute < 0 || eventMinute > 59 ||
    !weekdayLabel || !dayLabel || !monthLabel
  ) {
    console.error('Invalid weekly event date configuration.', dateElement);
    return;
  }

  const today = new Date();
  const eventToday = new Date(today);
  eventToday.setHours(eventHour, eventMinute, 0, 0);

  let daysUntilEvent = (weekday - today.getDay() + 7) % 7;
  if (daysUntilEvent === 0 && eventToday <= today) {
    daysUntilEvent = 7;
  }

  const eventDate = new Date(today);
  eventDate.setDate(today.getDate() + daysUntilEvent);
  eventDate.setHours(0, 0, 0, 0);

  weekdayLabel.textContent = eventDate.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
  dayLabel.textContent = String(eventDate.getDate());
  monthLabel.textContent = eventDate.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  dateElement.dateTime = [
    eventDate.getFullYear(),
    String(eventDate.getMonth() + 1).padStart(2, '0'),
    String(eventDate.getDate()).padStart(2, '0'),
  ].join('-');
});
