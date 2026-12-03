(() => {
  const config = window.POLEBARN_CALENDAR_CONFIG;
  const placeholderValues = new Set([
    'YOUR_PUBLIC_GOOGLE_CALENDAR_ID',
    'YOUR_GOOGLE_CALENDAR_API_KEY',
  ]);
  const colors = {
    beginner: '#C46C42',
    intermediate: '#426782',
    'all levels': '#4C9294',
    'open dance': '#493326',
    'special event': '#7B263A',
    cancelled: '#7B263A',
    pending: '#A65A27',
  };

  const readMetadata = (description = '') => {
    const metadata = {};
    for (const line of description.split(/\r?\n/)) {
      const match = line.match(/^\s*(skill level|level|type|event type|cost|status)\s*:\s*(.+?)\s*$/i);
      if (match) {
        metadata[match[1].toLowerCase()] = match[2];
      }
    }
    return metadata;
  };

  const cleanTitle = (title = '') => title.replace(/^\s*\[(?:pending|cancelled|canceled)\]\s*/i, '').trim();
  const normalizeLevel = (value) => {
    const level = String(value || '').toLowerCase();
    if (level.includes('intermediate') || level.includes('improver')) return 'Intermediate';
    if (level.includes('beginner')) return 'Beginner';
    if (level.includes('open')) return 'Open Dance';
    if (level.includes('all')) return 'All Levels';
    return value || 'All Levels';
  };
  const normalizeType = (value, title) => {
    const type = String(value || '').toLowerCase();
    if (type.includes('special') || type.includes('holiday')) return 'Special Event';
    if (type.includes('open')) return 'Open Dance';
    if (type.includes('class') || type.includes('workshop') || type.includes('lesson')) return 'Class';
    const lowerTitle = String(title || '').toLowerCase();
    if (/special|holiday|potluck|party|fundraiser/i.test(lowerTitle)) return 'Special Event';
    if (/open dance/i.test(lowerTitle)) return 'Open Dance';
    return 'Class';
  };

  const toCalendarEvent = (item) => {
    const rawDescription = item.description || '';
    const metadata = readMetadata(rawDescription);
    const description = rawDescription.split(/\r?\n/)
      .filter((line) => !/^\s*(skill level|level|type|event type|cost|status)\s*:/i.test(line))
      .join('\n')
      .trim();
    const rawTitle = item.summary || 'Untitled event';
    const title = cleanTitle(rawTitle);
    const extended = item.extendedProperties?.public || {};
    const rawStatus = String(extended.status || metadata.status ||
      (/\[(?:pending)\]/i.test(rawTitle) ? 'Pending' :
        (/\[(?:cancelled|canceled)\]/i.test(rawTitle) || item.status === 'cancelled' ? 'Cancelled' : 'Scheduled'))).trim();
    const status = /^cancel(?:led|ed)$/i.test(rawStatus) ? 'Cancelled' : rawStatus;
    const skillLevel = normalizeLevel(extended.level || metadata['skill level'] || metadata.level ||
      (/beginner/i.test(title) ? 'Beginner' :
        (/intermediate|improver/i.test(title) ? 'Intermediate' :
          (/open dance/i.test(title) ? 'Open Dance' : 'All Levels'))));
    const eventType = normalizeType(extended.type || metadata['event type'] || metadata.type, title);
    const colorKey = status.toLowerCase() === 'cancelled' ? 'cancelled' :
      status.toLowerCase() === 'pending' ? 'pending' :
        eventType === 'Special Event' ? 'special event' :
          eventType === 'Open Dance' ? 'open dance' :
            (colors[skillLevel.toLowerCase()] ? skillLevel.toLowerCase() : 'all levels');
    const start = item.start?.dateTime || item.start?.date;
    const end = item.end?.dateTime || item.end?.date;

    return {
      id: item.id,
      title,
      start,
      end,
      allDay: Boolean(item.start?.date),
      backgroundColor: colors[colorKey],
      borderColor: colors[colorKey],
      textColor: '#FFFFFF',
      extendedProps: {
        description,
        location: item.location || '',
        cost: extended.cost || metadata.cost || 'Not specified',
        skillLevel,
        eventType,
        status,
        htmlLink: item.htmlLink || '',
      },
    };
  };

  const fetchEvents = async ({ start, end }) => {
    if (!config || !config.calendarId || !config.apiKey ||
      placeholderValues.has(config.calendarId) || placeholderValues.has(config.apiKey)) {
      throw new Error('The public Google Calendar ID and API key have not been configured.');
    }

    const endpoint = new URL(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(config.calendarId)}/events`,
    );
    endpoint.searchParams.set('key', config.apiKey);
    endpoint.searchParams.set('timeMin', start);
    endpoint.searchParams.set('timeMax', end);
    endpoint.searchParams.set('timeZone', config.timeZone || 'America/Detroit');
    endpoint.searchParams.set('singleEvents', 'true');
    endpoint.searchParams.set('orderBy', 'startTime');
    endpoint.searchParams.set('maxResults', '2500');

    const items = [];
    let pageToken;
    do {
      if (pageToken) endpoint.searchParams.set('pageToken', pageToken);
      const response = await fetch(endpoint);
      const payload = await response.json();
      if (!response.ok) {
        const message = payload.error?.message || `Google Calendar request failed (${response.status}).`;
        throw new Error(message);
      }
      items.push(...(payload.items || []));
      pageToken = payload.nextPageToken;
    } while (pageToken);
    return items.map(toCalendarEvent);
  };

  window.PolebarnCalendar = {
    fetchEvents,
    timeZone: config?.timeZone || 'America/Detroit',
    cleanTitle,
  };
})();
