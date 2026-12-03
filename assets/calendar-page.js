(() => {
  const calendarElement = document.getElementById('dance-calendar');
  if (!calendarElement) return;

  const status = document.getElementById('calendar-status');
  const retryButton = document.getElementById('calendar-retry');
  if (!window.PolebarnCalendar || !window.FullCalendar) {
    status.textContent = 'The calendar could not be initialized. Please refresh the page or try again later.';
    status.classList.remove('hidden');
    retryButton.classList.remove('hidden');
    console.error('Calendar data module or FullCalendar library did not load.');
    return;
  }
  const modal = document.getElementById('event-modal');
  const filters = {
    level: document.getElementById('filter-level'),
    type: document.getElementById('filter-type'),
  };
  const timeZone = window.PolebarnCalendar.timeZone;
  let calendar;

  const formatDate = (date) => new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);

  const formatTimeRange = (event) => {
    if (event.allDay) return 'All day';
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
    });
    const start = formatter.format(event.start);
    const end = event.end ? formatter.format(event.end) : '';
    return end ? `${start} – ${end}` : start;
  };

  const setStatus = (message, isError = false) => {
    status.textContent = message;
    status.classList.toggle('hidden', !message);
    status.classList.toggle('text-red-900', isError);
    status.classList.toggle('text-chocolate-brown', !isError);
    retryButton.classList.toggle('hidden', !isError);
  };

  const setField = (id, value) => {
    document.getElementById(id).textContent = value || 'Not provided';
  };

  const openEventModal = (event) => {
    const props = event.extendedProps;
    document.getElementById('event-modal-title').textContent = event.title;
    document.getElementById('event-modal-status').style.backgroundColor = event.backgroundColor;
    setField('event-modal-date', formatDate(event.start, event.allDay));
    setField('event-modal-time', formatTimeRange(event));
    setField('event-modal-location', props.location);
    setField('event-modal-level', props.skillLevel);
    setField('event-modal-cost', props.cost);
    setField('event-modal-status', props.status);
    document.getElementById('event-modal-description').textContent = props.description || 'No description provided.';
    const addToCalendar = document.getElementById('add-to-calendar');
    const dateValue = (date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const dates = event.allDay
      ? `${event.startStr.replaceAll('-', '')}/${(event.endStr || event.startStr).replaceAll('-', '')}`
      : `${dateValue(event.start)}/${dateValue(event.end || new Date(event.start.getTime() + 60 * 60 * 1000))}`;
    const url = new URL('https://calendar.google.com/calendar/render');
    url.searchParams.set('action', 'TEMPLATE');
    url.searchParams.set('text', event.title);
    url.searchParams.set('dates', dates);
    url.searchParams.set('details', props.description || '');
    url.searchParams.set('location', props.location || '');
    url.searchParams.set('ctz', timeZone);
    addToCalendar.href = url.toString();
    modal.showModal();
  };

  const selectedEvents = async (fetchInfo) => {
    const events = await window.PolebarnCalendar.fetchEvents({
      start: fetchInfo.start.toISOString(),
      end: fetchInfo.end.toISOString(),
    });
    return events.filter((event) => {
      const levelMatches = filters.level.value === 'all' || event.extendedProps.skillLevel.toLowerCase() === filters.level.value;
      const typeMatches = filters.type.value === 'all' || event.extendedProps.eventType.toLowerCase() === filters.type.value;
      return levelMatches && typeMatches;
    });
  };

  const isMobile = window.matchMedia('(max-width: 767px)');
  const query = new URLSearchParams(window.location.search);
  const requestedEventId = query.get('event');
  const requestedDate = query.get('date');
  let requestedEventOpened = false;
  calendar = new FullCalendar.Calendar(calendarElement, {
    plugins: [FullCalendar.Luxon3.default],
    timeZone,
    initialView: isMobile.matches ? 'listMonth' : 'dayGridMonth',
    initialDate: requestedDate || undefined,
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: '',
    },
    buttonText: { today: 'Today' },
    height: 'auto',
    fixedWeekCount: false,
    dayMaxEvents: true,
    events: async (fetchInfo, successCallback, failureCallback) => {
      setStatus('Loading calendar events…');
      try {
        const events = await selectedEvents(fetchInfo);
        successCallback(events);
        setStatus(events.length ? '' : 'No events match this month and the selected filters.');
      } catch (error) {
        console.error('Unable to load Google Calendar events.', error);
        setStatus(`Calendar events could not be loaded. ${error.message}`, true);
        failureCallback(error);
      }
    },
    eventClick: (info) => {
      info.jsEvent.preventDefault();
      openEventModal(info.event);
    },
    eventDidMount: (info) => {
      info.el.setAttribute('aria-label', `${info.event.title}, ${formatDate(info.event.start)}`);
    },
    eventsSet: (events) => {
      if (requestedEventId && !requestedEventOpened) {
        const event = events.find((item) => item.id === requestedEventId);
        if (event) {
          requestedEventOpened = true;
          openEventModal(event);
        }
      }
    },
    loading: (isLoading) => {
      if (isLoading) setStatus('Loading calendar events…');
    },
    noEventsContent: 'No scheduled events',
    eventDisplay: 'block',
  });
  calendar.render();

  Object.values(filters).forEach((filter) => {
    filter.addEventListener('change', () => calendar.refetchEvents());
  });
  retryButton.addEventListener('click', () => calendar.refetchEvents());
  document.getElementById('event-modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });
  isMobile.addEventListener('change', (event) => {
    calendar.changeView(event.matches ? 'listMonth' : 'dayGridMonth');
  });

})();
