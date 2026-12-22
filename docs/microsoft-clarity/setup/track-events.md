---
title: Track events
summary: Clarity detects nine common actions by itself as smart events; you can define more without code, send your own with clarity('event'), label sessions with clarity('set'), and keep chosen sessions with clarity('upgrade').
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/smart-events
    quotes:
      - "Clarity currently supports nine auto event types: Purchase Add to Cart Begin Checkout Contact Us Submit Form Request Quote Sign Up Login Download"
      - "Only admins of a project can create smart events. A maximum of 20 custom smart events can be created."
      - "Settings -> Smart events -> New event"
      - "Choose a category from Button clicks, API events, Auto events, or Page visits to add more events."
      - "Hide is only available for auto events."
      - "API events cannot be hidden or deleted through the settings page. To delete an API event, manually remove it in your website code."
      - "Delete is only available for user defined events."
      - "it starts showing up on the dashboard after a website user engages in that defined action"
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "If Clarity doesn't detect actions for these nine event types, you don't see any auto events for your project."
      - "a single page can have no more than 128 tags. Any more tags are ignored."
      - "it updates in your project within 30 minutes to 2 hours"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
    quotes:
      - 'window.clarity("event", "newsletterSignup")'
      - "Each event is logged individually and can be filtered, viewed in all the verticals."
      - "it appears with your other Smart events in the Filters, Dashboard, Settings, and Recordings vertical"
      - '"value": string or an array of strings'
      - "There is no limit to the number of custom tags you can have."
      - "You can use the upgrade API to prioritize specific types of sessions for recording."
      - 'window.clarity("upgrade", "button click")'
  - url: https://unpkg.com/clarity-js@0.8.78/src/data/custom.ts
    quotes:
      - "a.length < 255"
      - "data = { value: a }"
  - url: https://learn.microsoft.com/en-us/clarity/filters/custom-tags
    quotes:
      - "The tag and its value can't be longer than 255 characters."
      - "you can view the custom tag in the event details of a session recording"
  - url: https://unpkg.com/@microsoft/clarity@1.0.2/index.js
    quotes:
      - "setTag(key, value) {"
      - "upgrade(reason) {"
      - "event(eventName) {"
  - url: https://learn.microsoft.com/en-us/clarity/third-party-integrations/google-tag-manager
    quotes:
      - "add Custom ID, Session ID, Page ID, Friendly name, and Custom tag Key and Value"
  - url: https://unpkg.com/clarity-js@0.8.78/src/data/variable.ts
    quotes:
      - "log(variable, values);"
      - "variable.length < 255"
      - "value[i].length < 255"
order: 5
---

## Smart events, without code

Clarity looks for nine kinds of action and labels sessions that contain them: **Purchase**, **Add to Cart**, **Begin Checkout**, **Contact Us**, **Submit Form**, **Request Quote**, **Sign Up**, **Login** and **Download**.[^1] If it finds none on your site, the list is empty.[^2]

Admins can add up to 20 more in **Settings → Smart events → New event**, built from button clicks, page visits, auto events or API events. A new event shows up once a visitor performs the action. Auto events can be edited and hidden; only events you defined can be deleted.[^1]

Auto events are Clarity's guess at what a click meant. Do not read the **Purchase** count as an order count.

## Events from code

```js
window.clarity('event', 'newsletter_signup');
```

Each call is logged separately and shows up with the smart events.[^3] The documented call takes a name only, with no value or properties, and the library drops names of 255 characters or more without an error.[^4] API events cannot be hidden or deleted in settings; remove the call from your code instead.[^1]

## Custom tags

Tags are key-value labels on a session, used for filtering. A value can be a string or an array of strings.[^3]

```js
window.clarity('set', 'plan', 'pro');
window.clarity('set', 'experiment', ['checkout_v2', 'banner_b']);
```

There is no limit on distinct tags across the site,[^3] but a single page can carry at most 128, and the rest are ignored.[^2] Keep names and values under 255 characters: Microsoft gives 255 as the limit,[^5] and the library drops anything of 255 or more.[^8] New tags take 30 minutes to 2 hours to appear as filters; until then, look for them in a recording's event details.[^5]

## Keep a session's recording

Above [[fact:microsoft-clarity#recordings_per_day]], Clarity [samples which recordings it keeps](doc:microsoft-clarity/reference/limits#recording-and-sampling). Marking a session asks Clarity to prefer it:[^3]

```js
window.clarity('upgrade', 'reached_checkout');
```

The second argument is your reason. Microsoft says "prioritize", not "guarantee".

## Other ways to send them

The samples on this page follow Microsoft's API reference and were not run against a live project. With the npm package the same calls are `Clarity.event(name)`, `Clarity.setTag(key, value)` and `Clarity.upgrade(reason)`.[^6] In Google Tag Manager, the Clarity tag has fields for custom tags and IDs.[^7]

Do not put personal data in event names or tag values. Unlike [custom user IDs](doc:microsoft-clarity/setup/user-id), they are sent as you write them.[^4][^8]
