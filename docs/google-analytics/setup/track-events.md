---
title: Track events
summary: Send an event with gtag('event', name, parameters). Check first whether GA4 already collects it, then whether Google has a recommended name for it.
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/events
    quotes:
      - "You don't need to set up automatically collected and enhanced measurement events."
      - "Examples include first_visit, session_start, and user_engagement."
      - "Google won't process data from events that you place above the Google tag snippet."
      - "Standardized events for different business verticals (e.g., retail, travel, games) that unlock prebuilt reporting panels."
      - "Events that you define yourself because no prepopulated automatic, enhanced, or recommended event fits your needs."
  - url: https://developers.google.com/tag-platform/gtagjs/reference
    quotes:
      - "event will take precedence over parameters scoped to config, and config parameters take precedence over parameters that are globally scoped using set"
  - url: https://support.google.com/analytics/answer/9216061
    quotes:
      - "Under Enhanced measurement, slide the switch On to enable all options."
      - "the first time a user reaches the bottom of each page"
      - "each time a user clicks a link that leads away from the current domain"
      - "each time a user is presented with a search results page"
      - "For YouTube embedded videos that have JS API support enabled"
      - "when a user clicks a link leading to a file (with a common file extension)"
      - "'form_submit': when the user submits a form"
  - url: https://support.google.com/analytics/answer/10085872
    quotes:
      - "You must be an Editor or above on the Google Analytics accountat the property level to generate an event from an existing event."
      - "Generating an event copies over an existing event into a new event with the parameters from the existing event plus any new parameters you specify."
      - "Modifying an event overwrites an existing event by adding, changing, or removing parameters. Modified events are processed before created events are processed."
      - "Modified and new events do not apply to historical data."
      - "You can modify up to 50 existing events and create up to 50 events based on existing events."
      - "An hour or more passes before modifications take effect."
      - "You can't generate or modify events based on parameters from the items array (e.g., item_brand, item_name, item_id) when you use gtag.js."
      - "if you modify the Google-provided page_view event to narrow its scope to a particular page, it will no longer collect data from any other pages"
      - "If you rename an event that is already marked as a key event, that event will no longer be a key event."
  - url: https://support.google.com/analytics/answer/13316687
    quotes:
      - "Event names are case sensitive."
      - "Event names must start with a letter. Use only letters, numbers, and underscores. Don't use spaces."
      - "The following event names are reserved and can't be used."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/event-parameters?client_type=gtag
    quotes:
      - "attaches parameters to all subsequent events on the current page"
      - "'currency': 'EUR' }); gtag('js', new Date());"
      - "Without this registration, the parameter data is collected but isn't available for reporting."
      - "it can take up to 48 hours for the data to become available in your reports"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/config
    quotes:
      - "User properties are attributes that can be used to describe segments of your user base"
      - "Up to 25 additional user properties can be set per project."
      - "property name=24 property value=36"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4
    quotes:
      - "Rules for generating or renaming events aren't triggered by events sent with the Measurement Protocol"
  - url: https://developers.google.com/analytics/devguides/config/admin/v1/rest/v1alpha/properties.dataStreams.eventCreateRules
    quotes:
      - "Must have at least one condition, and can have up to 10 max."
      - "Event Edit and Event Create rules can't be used to modify an event created from an Event Create rule."
  - url: https://support.google.com/analytics/answer/9267744
    quotes:
      - "Google Analytics doesn't log events, event parameters, and user properties that exceed the following limits."
      - "Length of event name 40 characters."
      - "Length of event parameter name 40 characters"
order: 3
---

Go down this list and stop at the first that fits:

1. **Automatic.** First visits, session starts and engagement are collected with no work.[^1]
2. **Enhanced measurement.** Scrolls, outbound clicks, site search, embedded YouTube videos, downloads and forms are switches in the web stream.[^3]
3. **Recommended.** Google has set names for common actions such as `login` and `purchase`. Spell them exactly, because they feed ready-made reports.[^1]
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

It applies to events sent after it on that page. To cover the first page view too, put it above `gtag('js', ...)`, as Google's own sample does.[^6] A value on a single event wins over `config`, which wins over `set`.[^2]

## Describe the person, not the event

```javascript
gtag('set', 'user_properties', { membership: 'gold' });
```

Use user properties for things that describe a group of people, such as a membership level. You get [[fact:google-analytics#user_properties]] per property. Names are limited to 24 characters and values to 36.[^7]

## Naming rules

- Start an event name with a letter, then use letters, numbers and underscores only. Case matters.[^5]
- The maximum is [[fact:google-analytics#event_name_length]] for event names and for parameter names.[^10]
- [Reserved names](doc:google-analytics/reference/events#reserved-names) such as `session_start` cannot be used.[^5]
- Anything over a [limit](doc:google-analytics/reference/limits) is not logged,[^10] so test long names and values in DebugView.

## Create or rename an event without code

With the Editor role, open [[fact:google-analytics#events_path]]:[^4]

- **Create event** keeps the original event and generates a second one for each match. For example, generate `lead_confirmed` when `event_name` equals `page_view` and `page_location` contains `/thank-you`.[^4]
- **Modify event**: change the name or parameters of the event itself.

You can have up to 50 of each.[^4] A create rule takes up to 10 conditions, and the event it makes cannot be changed by another rule.[^9] Modifications run before creations, so a create rule must match the new name, not the old one.[^4]

Rules take an hour or more to start and do not touch past data. They cannot read item details such as `item_name` from gtag.js.[^4] They also skip [Measurement Protocol](doc:google-analytics/setup/measurement-protocol) events.[^8]

Prefer **Create**. Modifying `page_view` to match one page stops it being collected for every other page. Renaming a key event removes its key event status.[^4]

### Test the confirmation page rule

Check the rule against these inputs before marking the result as a key event. The examples follow the two conditions above.[^4]

| Incoming event | Page location | Generates `lead_confirmed`? |
|---|---|---|
| `page_view` | `https://example.com/thank-you` | Yes |
| `scroll` | `https://example.com/thank-you` | No, the event name differs |
| `page_view` | `https://example.com/thank-you-preview` | Yes, the URL contains the same text |
| `page_view` | `https://example.com/contact?next=/thank-you` | Yes, even though the visitor is on the contact page |

If the last two cases are possible, narrow the URL match or send the event when the form submission succeeds. Reloading a confirmation page can also produce a second matching page view. Compare the result with accepted submissions before choosing a [counting method](doc:google-analytics/setup/key-events).

## After sending

1. Check it in [DebugView](doc:google-analytics/troubleshoot/debugging).
2. [Register](doc:google-analytics/setup/custom-dimensions) any custom parameter you want in reports. Until then it is collected but hidden, and afterwards the data can take up to 48 hours to show.[^6]
3. Mark it as a [key event](doc:google-analytics/setup/key-events) if it matters.
