---
title: Track events
summary: Record events with record, attach facts with set, wire clicks and forms with trackClick and trackSubmit, or build no-code rules in the Event Manager; names are not case-sensitive.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/reference/track-main
  - https://support.kissmetrics.io/reference/identify-main
  - https://support.kissmetrics.io/docs/common-methods
  - https://support.kissmetrics.io/docs/technical-notes-on-events-and-properties
  - https://support.kissmetrics.io/docs/form-fields-we-do-not-track
  - https://support.kissmetrics.io/docs/url-api
  - https://support.kissmetrics.io/docs/hosting-the-javascript-library-yourself
order: 4
---

```js
_kmq.push(['record', 'Signed Up', { 'Plan': 'Pro', 'Amount': 99.95 }]);
_kmq.push(['set', { 'Company Size': '11-50' }]);
```

`record` logs an event, with optional properties and an optional callback as the fourth item. `set` stores properties on the person without an event. Properties are kept on the person, so a property sent once is available to filter every later report.

## Naming

- Event and property names are **not** case-sensitive and are merged by name, so `Signed Up` from the browser and `signed up` from the server are one event.
- Commas and colons in names become spaces.
- Property values **are** case-sensitive: `Premium` and `premium` are two values.
- Values are text or numbers up to 512 characters; JSON is not supported. A string such as `"123"` is treated as the number 123.
- Send money without a currency symbol (`49.00`, not `$49.00`), or it cannot be summed.
- Name events as past-tense actions, such as `Viewed Pricing Page`, and never put an ID or value in the name. Each site allows 65,535 event names and as many property names.

## Clicks and forms

```js
_kmq.push(['trackClick', 'upgrade-button', 'Clicked Upgrade']);
_kmq.push(['trackSubmit', '.contact-form', 'Submitted Contact Form']);
_kmq.push(['trackClickOnOutboundLink', 'partner-link', 'Visited Partner Site']);
```

The second item is an element ID or class. `trackSubmit` records on submit, not on success, and also saves the form's fields as properties, named after each input's `name`. It skips passwords, text areas, hidden fields, unchecked boxes and fields whose names look like card numbers, security codes or social security numbers. Add the class `km_ignore` to skip a field, or `km_include` to force one in. Check what a form sends before you rely on it, because a field named, say, `phone` will be stored.

`trackClickOnOutboundLink` cancels the click, sends the event, waits 250 ms and then follows the link. Use it only for links that leave your site.

## Without code: the Event Manager

The Event Manager in the app creates rules such as "visits this URL", "clicks on" an element, or "submits a form". The rules are written into the hosted library, so they stop working if you host the script yourself, and URL rules fail in single-page apps. Turning a rule off hides it from reports but keeps tracking; **Delete** stops it.

## Links from email and ads

The URL API reads parameters on any page with the library: `kme` records an event, `km_` followed by a name sets a property, and `kmi` sets the identity.

```text
https://example.com/offer?kme=Clicked+Email&km_Link+Location=top
```

It is on by default and can be switched off as **Tagged URLs** in the [JavaScript settings](doc:kissmetrics/reference/events#settings-you-can-change).

The samples follow Kissmetrics' documentation; we have not run them. For what the library records by itself, see [Automatic events](doc:kissmetrics/reference/events).
