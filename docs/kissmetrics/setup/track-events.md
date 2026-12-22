---
title: Track events
summary: Record events with record, attach facts with set, wire clicks and forms with trackClick and trackSubmit, or build no-code rules in the Event Manager; names are not case-sensitive.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/reference/track-main
    quotes:
      - "_kmq.push(['record', name, properties, callback])"
      - "_kmq.push(['trackClick', selector, name, properties])"
      - "The ID or class of the element to track."
      - "_kmq.push(['trackSubmit', selector, name, properties])"
      - "Canceling the original click event's default behavior"
      - "Waiting 250ms"
      - "For this reason we don't recommend this for usual click tracking."
      - "we use the name attribute of the <input>'s to name each Property"
  - url: https://support.kissmetrics.io/reference/identify-main
    quotes:
      - "set sets properties for the current user."
  - url: https://support.kissmetrics.io/docs/technical-notes-on-events-and-properties
    quotes:
      - "Event names are not case sensitive."
      - "Events that share the same name will be aggregated."
      - "Commas (,) and colons (:) will be changed to spaces"
      - "The value of a property is case sensitive."
      - "The values of properties can be text or numbers: 512 characters. We do not support JSON-structured values."
      - "Kissmetrics will treat that as the integer 123"
      - "Currency should be passed to Kissmetrics without a currency symbol."
      - "upper limit of 65,535 unique event names"
      - "upper limit of 65,535 unique property names"
  - url: https://support.kissmetrics.io/docs/naming-and-structuring-data
    quotes:
      - "as if you were describing something that happened in the past"
      - "Logging an event for viewing or purchasing each product or SKU"
      - "Most of our customers have around 20 key events"
  - url: https://support.kissmetrics.io/docs/form-fields-we-do-not-track
    quotes:
      - "We will track any form input with class km_include."
      - "with a class km_ignore"
      - "that isn't an <input> or a <select>; (like a <textarea>)"
      - "if it doesn't have an HTML name attribute"
      - "with a type that isn't text, radio, or checkbox"
      - "if it's an <input> that is an unchecked radio button or checkbox"
      - "pass|billing|creditcard|cardnum|^cc|ccnum|exp|seccode"
  - url: https://scripts.kissmetrics.io/68e287cb2aee6731962a534de77239262a73deac.2.js
    quotes:
      - "KM.trackClick=function(a,b,c){KM.e$(a,function(a){KM.ev(a,\"mousedown\""
      - '"."==a.substring(0,1))c=KM.$$(a.substring(1));else{var d=KM.$(a);d&&(c=[d])}'
      - "a.type.match(/button|file|hidden|image|password|reset|submit/i)"
      - "KM.trackSubmit=function(a,b,c){KM.trackFormOn(\"submit\",a,b,c)}"
  - url: https://support.kissmetrics.io/docs/tracking-rules-event-manager
    quotes:
      - "There are three kinds of tracking rules you can create"
      - "The event will continue to record until you turn off/delete the tracking rule or remove the code"
      - "If you want to suspend a tracking rule and temporarily prevent it from tracking, you can turn it off."
  - url: https://support.kissmetrics.io/docs/events-submits-a-form
    quotes:
      - "use jQuery to customize a form's submit() function. Submitting via jQuery bypasses the default Kissmetrics event listener."
      - "the Event Manager takes only a single HTML ID or a single class name"
  - url: https://support.kissmetrics.io/docs/hosting-the-javascript-library-yourself
    quotes:
      - "The Event Manager will not work since it will update only your hosted JavaScript file."
  - url: https://support.kissmetrics.io/docs/url-api
    quotes:
      - "If your URL includes the parameter kme Kissmetrics will record an event with the value of that parameter."
      - "Any URL parameter with the prefix km_ will be set as a property for the user."
      - "you should have Tagged URLs enabled in your site settings (it's on by default)"
      - "This lets you identify people coming from email messages"
  - url: https://support.kissmetrics.io/docs/how-to-rename-events-and-properties
    quotes:
      - "If you change the name in your codebase you will be creating a new event, not just renaming the old event."
order: 4
---

```js
_kmq.push(['record', 'Signed Up', { 'Plan': 'Pro', 'Amount': 99.95 }]);
_kmq.push(['set', { 'Company Size': '11-50' }]);
```

`record` logs an event, with optional properties and an optional callback as the fourth item.[^1] `set` stores properties on the current person without an event.[^2]

## Naming

The rules Kissmetrics applies:[^3]

- Event and property names are **not** case-sensitive and are merged by name, so `Signed Up` from the browser and `signed up` from the server are one event.
- Commas and colons in names become spaces.
- Property values **are** case-sensitive: `Premium` and `premium` are two values.
- Values are text or numbers up to 512 characters; JSON is not supported. The string `"123"` is treated as the number 123.
- Send money without a currency symbol (`49.00`, not `$49.00`), or it cannot be summed.
- Each site allows 65,535 event names and as many property names.

Name events as things that happened, such as `Viewed Pricing Page`, and keep IDs, products and addresses in properties. An event per product or per URL is how sites end up with thousands of names; most customers track around 20 key events.[^4]

Do not rename an event in code: that starts a new event. Change its display name under Tracked Events in the Event Manager.[^11]

## Clicks and forms

```js
_kmq.push(['trackClick', 'upgrade-button', 'Clicked Upgrade']);
_kmq.push(['trackSubmit', '.contact-form', 'Submitted Contact Form']);
_kmq.push(['trackClickOnOutboundLink', 'partner-link', 'Visited Partner Site']);
```

The second item is an element ID or class.[^1] In the library copy we read (generated in September 2025), a class needs its leading dot and anything else is taken as an ID. The element must already be in the page when the call runs, so put these calls after it.[^6]

`trackClick` listens for `mousedown`, so a press that is dragged away still counts, and a keyboard activation does not.[^6]

`trackClickOnOutboundLink` cancels the click, sends the event, waits 250 ms and then follows the link. Kissmetrics advises against it for ordinary clicks.[^1] Use it only for links that leave your site.

### What trackSubmit saves

`trackSubmit` fires when the form is submitted, not when your server accepts it.[^6] It also saves the form's fields as properties, named after each input's `name`.[^1]

It skips passwords, text areas, unchecked boxes, fields without a name, and fields whose names look sensitive. The class `km_ignore` skips a field; `km_include` forces one in.[^5] The name test is blunt: anything containing `pass`, `billing` or `exp` is dropped,[^5] so `billing_city` and `experience` go missing too.

The help center says only text, radio and checkbox inputs are stored,[^5] but the library excludes only button, file, hidden, image, password, reset and submit inputs.[^6] A `tel` or `email` field is therefore sent. One named `email` can also [identify the visitor](doc:kissmetrics/setup/identify-users#forms-can-identify-people-too).

## Without code: the Event Manager

The Event Manager creates rules of three kinds: visits a page, submits a form, or clicks an element.[^7] Its limits:

- A form or element is found by a single ID or class name, not a longer CSS selector. Forms submitted through jQuery are missed; record those in code.[^8]
- Rules are written into the hosted library, so they do nothing [if you host the script yourself](doc:kissmetrics/setup/install#hosting-the-script-yourself).[^9]
- Switching off an *event* under Tracked Events only hides it. To stop recording, turn off or delete the *rule*.[^7]

## Links from email and ads

The URL API reads parameters on any page with the library: `kme` records an event, `km_` followed by a name sets a property, and `kmi` sets the identity.[^10]

```text
https://example.com/offer?kme=Clicked+Email&km_Link+Location=top
```

It is on by default and can be switched off as **Tagged URLs** in the [JavaScript settings](doc:kissmetrics/reference/events#settings-you-can-change).[^10] While it is on, anyone can type such a link and create events in your account.

The samples follow Kissmetrics' documentation; we have not run them. For what the library records by itself, see [Automatic events](doc:kissmetrics/reference/events).
