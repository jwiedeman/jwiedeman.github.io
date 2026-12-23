---
title: Track events
summary: Send an event with gtag('event', name, parameters). Check first whether GA4 already collects it, then whether Google has a recommended name for it.
status: reviewed
checked: 2026-12-16
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/events
    quotes:
      - "You don't need to set up automatically collected and enhanced measurement events."
      - "Google won't process data from events that you place above the Google tag snippet."
      - "Events that you define yourself because no prepopulated automatic, enhanced, or recommended event fits your needs."
  - url: https://developers.google.com/tag-platform/gtagjs/reference
    quotes:
      - "event will take precedence over parameters scoped to config"
  - https://support.google.com/analytics/answer/9216061
  - https://support.google.com/analytics/answer/10085872
  - https://support.google.com/analytics/answer/13316687
  - url: https://developers.google.com/analytics/devguides/collection/ga4/event-parameters?client_type=gtag
    quotes:
      - "attaches parameters to all subsequent events on the current page"
      - "Without this registration, the parameter data is collected but isn't available for reporting."
      - "it can take up to 48 hours for the data to become available in your reports"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/config
    quotes:
      - "Up to 25 additional user properties can be set per project."
      - "property name=24"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4
    quotes:
      - "Rules for generating or renaming events aren't triggered by events sent with the Measurement Protocol"
  - url: https://developers.google.com/analytics/devguides/config/admin/v1/rest/v1alpha/properties.dataStreams.eventCreateRules
    quotes:
      - "Must have at least one condition, and can have up to 10 max."
      - "Event Edit and Event Create rules can't be used to modify an event created from an Event Create rule."
order: 3
---

Go down this list and stop at the first that fits:

1. **Automatic.** Visits, sessions and engagement are collected with no work.[^1]
2. **Enhanced measurement.** Scrolls, outbound clicks, site search, YouTube videos, downloads and forms are switches in the web stream.
3. **Recommended.** Google has set names and parameters for common actions such as `login` and `purchase`. Use them exactly.
4. **Custom.** Invent a name only when nothing above fits.[^1]

The full lists are in [Events](doc:google-analytics/reference/events).

## Send an event

The Google tag must already be on the page, above this code. Events placed above it are not processed.[^1]

```html
<button id="demo">Book a demo</button>
<script>
  document.getElementById('demo').addEventListener('click', function () {
    gtag('event', 'book_demo_click', {
      button_location: 'header',
      plan: 'business'
    });
  });
</script>
```

For forms, send the event when the submission succeeds, not when the button is pressed:

```javascript
async function submitLead(form) {
  const response = await fetch('/api/leads', { method: 'POST', body: new FormData(form) });
  if (!response.ok) return;
  gtag('event', 'generate_lead', { currency: 'USD', value: 50, lead_source: 'contact form' });
}
```

If you use Google Tag Manager, push to its data layer and build the event there. See the [Tag Manager book](doc:google-tag-manager).

## Add a parameter to every event

```javascript
gtag('set', { site_section: 'help', content_language: 'en' });
```

It applies to events sent after it on that page.[^6] Put it above `gtag('js', ...)` in the snippet if page views need it. A value on a single event wins over `config`, which wins over `set`.[^2]

## Describe the person, not the event

```javascript
gtag('set', 'user_properties', { membership: 'gold' });
```

Use user properties for things that stay true across visits. You get [[fact:google-analytics#user_properties]] per property. Names are limited to 24 characters and values to 36.[^7]

## Naming rules

- Start with a letter; then letters, numbers and underscores only.
- Maximum [[fact:google-analytics#event_name_length]] for event and parameter names.
- Case matters.
- [Reserved names](doc:google-analytics/reference/events#reserved-names) such as `session_start` are refused.
- Anything over a [limit](doc:google-analytics/reference/limits) is dropped without an error on the page.

## Create or rename an event without code

In [[fact:google-analytics#events_path]] you can:

- **Create event**: copy an existing event under a new name when conditions match. Example: `page_view` where `page_location` contains `/thank-you` becomes `lead_confirmed`.
- **Modify event**: change the name or parameters of an event as it arrives.

Up to 50 of each, with up to 10 conditions in a rule. An event made by a create rule cannot be changed by another rule.[^9] Rules take an hour or more to start, do not touch past data, do not apply to [Measurement Protocol](doc:google-analytics/setup/measurement-protocol) events,[^8] and cannot read item details such as `item_name` from gtag.js. Prefer **Create**. Modifying `page_view` to match one page stops it being counted on every other page.

Renaming an event that is a key event removes that status.

## After sending

1. Check it in [DebugView](doc:google-analytics/troubleshoot/debugging).
2. [Register](doc:google-analytics/setup/custom-dimensions) any custom parameter you want in reports. Until then it is collected but hidden, and afterwards the data can take up to 48 hours to show.[^6]
3. Mark it as a [key event](doc:google-analytics/setup/key-events) if it matters.
