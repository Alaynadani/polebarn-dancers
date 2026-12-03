(() => {
  const container = document.getElementById('upcoming-events');
  const status = document.getElementById('upcoming-events-status');
  if (!container || !status || !window.PolebarnCalendar) return;

  const makeText = (tagName, className, text) => {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
  };

  const formatDate = (event) => {
    const date = event.allDay ? new Date(`${event.start}T12:00:00Z`) : new Date(event.start);
    return new Intl.DateTimeFormat('en-US', {
      timeZone: window.PolebarnCalendar.timeZone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  const formatTime = (event) => {
    if (event.allDay) return 'All day';
    const date = new Date(event.start);
    return new Intl.DateTimeFormat('en-US', {
      timeZone: window.PolebarnCalendar.timeZone,
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  };

  const renderEvent = (event) => {
    const article = document.createElement('article');
    article.className = 'bg-sand-light border border-sand-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col gap-4';
    const heading = makeText('h3', 'font-headline text-headline-sm font-bold text-chocolate-brown', event.title);
    const badge = makeText('span', 'inline-flex w-fit px-2.5 py-0.5 rounded-full font-label text-label-sm font-bold text-white', event.extendedProps.status === 'Pending' ? 'Pending' : event.extendedProps.eventType);
    badge.style.backgroundColor = event.backgroundColor;
    const date = makeText('p', 'font-label text-label-sm font-semibold text-dusty-turquoise', `${formatDate(event)} · ${formatTime(event)}`);
    article.append(badge, heading, date);
    if (event.extendedProps.location) {
      article.append(makeText('p', 'font-body text-body-sm text-chocolate-brown', event.extendedProps.location));
    }
    const details = document.createElement('a');
    details.href = `calendar.html?event=${encodeURIComponent(event.id)}&date=${encodeURIComponent(String(event.start).slice(0, 10))}`;
    details.className = 'mt-auto font-label text-label-sm font-semibold text-dusty-turquoise hover:underline';
    details.textContent = 'View event details';
    article.append(details);
    return article;
  };

  const loadUpcomingEvents = async () => {
    status.textContent = 'Loading upcoming events…';
    status.classList.remove('hidden');
    container.replaceChildren();

    try {
      const now = new Date();
      const end = new Date(now);
      end.setFullYear(end.getFullYear() + 1);
      const events = await window.PolebarnCalendar.fetchEvents({
        start: now.toISOString(),
        end: end.toISOString(),
      });
      const currentDateParts = new Intl.DateTimeFormat('en-US', {
        timeZone: window.PolebarnCalendar.timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).formatToParts(now).reduce((parts, item) => {
        if (item.type !== 'literal') parts[item.type] = item.value;
        return parts;
      }, {});
      const currentDay = `${currentDateParts.year}-${currentDateParts.month}-${currentDateParts.day}`;
      const upcoming = events
        .filter((event) => (event.allDay ? event.start >= currentDay : new Date(event.start) >= now) &&
          event.extendedProps.status.toLowerCase() !== 'cancelled')
        .slice(0, 3);

      if (upcoming.length === 0) {
        status.textContent = 'No upcoming events are scheduled right now. Please check back soon.';
        return;
      }

      status.textContent = '';
      status.classList.add('hidden');
      container.replaceChildren(...upcoming.map(renderEvent));
    } catch (error) {
      console.error('Unable to load upcoming Google Calendar events.', error);
      status.textContent = `Upcoming events could not be loaded. ${error.message}`;
    }
  };

  loadUpcomingEvents();
})();
