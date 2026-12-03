# Google Calendar setup

The homepage and Dance Calendar page read events from one public Google Calendar. Once configured, instructors can manage the schedule in Google Calendar without changing website files.

## Configure Google Calendar

1. Create a dedicated calendar for public Polebarn Line Dancers events. Do not put private information in a calendar that will be publicly readable.
2. In Google Calendar settings, open **Settings for my calendars → Integrate calendar** and copy the Calendar ID.
3. In Google Cloud Console, select or create a project, enable the **Google Calendar API**, and create an API key.
4. In **APIs & Services → Credentials**, restrict the key:
   - Under **Application restrictions**, select **Websites (HTTP referrers)**.
   - Add the exact production origins with a wildcard path, for example `https://example.com/*` and `https://www.example.com/*`. Replace these examples with the site's actual domain.
   - Under **API restrictions**, select **Restrict key** and allow only **Google Calendar API**.
   - If you need local development, add the local origin temporarily and remove it before release.
5. In Google Calendar settings, enable public access for the calendar (at least **See all event details**) so the API can read its events.
6. Replace `YOUR_PUBLIC_GOOGLE_CALENDAR_ID` and `YOUR_GOOGLE_CALENDAR_API_KEY` in [assets/calendar-config.js](assets/calendar-config.js). Keep the timezone set to `America/Detroit`.
7. Publish the site and confirm that the calendar and homepage upcoming-events section load without errors.

The API key is necessarily visible in a static website. Restricting it to the site's HTTP referrers and the Calendar API limits its use; also set a reasonable API quota in Google Cloud.

## Add and edit events

- Add regular weekly classes as recurring Google Calendar events. The site requests expanded occurrences, so it does not need the recurring schedule hardcoded.
- Include the location in Google Calendar's **Where** field. Add the event cost in the description as `Cost: $5` (or another amount); it is shown in event details.
- Add optional metadata on separate description lines:

  ```text
  Level: Beginner
  Type: Class
  Cost: $5
  ```

  `Level` may be `Beginner`, `Intermediate`, `All Levels`, or `Open Dance`. `Type` may be `Class`, `Open Dance`, or `Special Event`. If omitted, the site makes a best-effort classification from the event title and defaults to all levels / class.
- For an event that is not yet confirmed, prefix its title with `[PENDING]` or add `Status: Pending` on a description line.
- Google Calendar does not reliably return deleted/cancelled events to public event-list requests. To show a cancellation on the website, keep the original event and update its title to `[CANCELLED] Event name`, or create a separate dated event with that title; set `Status: Cancelled` if using description metadata. Remove the cancellation entry after it is no longer useful.
- Changes to the public calendar appear as visitors load or navigate the website calendar. There is no separate website deployment step for schedule edits.

The calendar page shows the current month on desktop and a month agenda on smaller screens. Events use the `America/Detroit` timezone. Visitors can filter by level and event type, open event details, and add an event to Google Calendar.
