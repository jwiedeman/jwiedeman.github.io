---
title: Track events
summary: Call woopra.track with a lowercase name and properties, tag buttons with data-woopra attributes, and watch how campaign tags and form fields behave.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.woopra.com/reference/woopratrack
    quotes:
      - "All event names and properties should be lowercase. It is best practice to use _ instead of spaces."
      - "you can always customize how events are displayed, described and aggregated throughout Woopra in your schemas"
      - "When true, forces the action to be queued and sent as a beacon."
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/CHANGELOG.md
    quotes:
      - "Queued actions are flushed and sent to woopra's tracking servers every time the user closes the tab/window or switches away from the tab, navigates away from the page"
      - "New API to update existing actions using an ID of a"
      - "New API to cancel actions with `lifecycle` of `page` from further updating themselves"
      - "Object returned from `onSuccess` and `onBeforeSend` callbacks"
  - url: https://docs.woopra.com/docs/estimating-total-event-count
    quotes:
      - "every time a property is changed, for example, a user updates their email address or joins a segment, it will be listed as an event in the customer profile and counted towards your quota"
  - url: https://docs.woopra.com/docs/campaign-tracking
    quotes:
      - "you can use utm_ instead of woo _ tags"
      - "automatically add them as custom event properties to the landing pageview event"
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/tracker.js
    quotes:
      - "// Load campaign params (load first to allow overrides) if (!this.config(KEY_CAMPAIGN_ONCE) || !this.sentCampaign)"
      - "const properties = Woopra.serializeForm(el, options);"
      - "const personData = options.identify(properties) || {};"
      - "if (!options.noSubmit) el.setAttribute(DATA_TRACKED_ATTRIBUTE, 1);"
      - "trackForm(eventName = 'Tracked Form', selector, options)"
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/woopra.js
    quotes:
      - "href.replace(/[?&]+([^=&]+)=([^&]*)/gi"
  - url: https://docs.woopra.com/reference/woopraconfig
    quotes:
      - "This will send a separate event to Woopra ('custom button click event') instead of sending the standard 'button click' event for that particular button."
      - "It's possible to add custom attributes to the button's HTML using data-woopra-<property name> in the code."
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/lib/form.js
    quotes:
      - "case 'text': case 'hidden': case TYPE_BUTTON: case TYPE_RESET: case TYPE_SUBMIT:"
      - "const exclude = options.exclude || [];"
  - url: https://docs.woopra.com/docs/configuring-your-schema
    quotes:
      - "the new properties will not be automatically added to the existing Schema"
      - "For Schemas to be auto-generated, the allowed characters are -- lower case letters, numbers, underscore, dashes, and spaces."
order: 3
---

```js
woopra.track('signup', {
  plan: 'team',
  trial_days: 14
});
```

Use lowercase names with underscores.[^1] An event with other characters does not get a **schema** by itself, and the schema is what makes it appear with readable labels in reports.[^9] You can change the labels later without touching the code.[^1]

Send every property you plan to use the first time an event goes out. Woopra builds the schema from the first arrival, and properties added later must be added to it by hand.[^9]

Property changes and segment moves count as events too.[^3] A login that updates five properties can use more of your quota than the login itself.

## Events just before the page closes

The third argument is a callback or an options object. With `queue: true` the event waits and goes out as a beacon[^1] when the visitor leaves, switches tab or closes the window:[^2]

```js
woopra.track('plan_selected', { plan: 'team' }, { queue: true });
```

## Buttons and links

With `click_tracking: true`, attributes on the element refine the click event. `data-woopra` replaces the name, and each `data-woopra-<name>` adds a property:[^7]

```html
<button data-woopra="pricing_cta_click" data-woopra-position="header">Start</button>
```

## Forms

`trackForm` sends an event with the form's fields when it is submitted.[^5] It is in the tracker's source but not in Woopra's reference:

```js
woopra.trackForm('demo_request', '#demo-form', {
  exclude: ['internal_note'],
  identify: () => ({ email: document.querySelector('#demo-form [name=email]').value })
});
```

Call it after the form is on the page, because it looks the form up once. It collects text, hidden, checkbox, radio, select and textarea fields. It skips inputs of type `email`, `tel`, `number` and `password`,[^8] so read the email yourself in `identify`, as above. Hidden fields are included, so exclude any that hold tokens.

Only the first submission of a form is tracked per page load. If your page submits the form by script and stays open, add `noSubmit: true` to track every one.[^5]

## Campaigns

Woopra reads `utm_` tags, or its own `woo_` tags, from the page address.[^4] Two behaviors are not in its help. We confirmed both in the live tracker, run in a simulated page on December 22, 2026:

- **Tags go on every event, not only the landing page view.** Each `track()` call on a page whose address has tags carries them,[^5] so a signup there is credited too. To get only the first, set the undocumented `campaign_once: true`, or set `hide_campaign: true` to strip the tags after they are read.
- **The part after `#` sticks to the last tag.** For `?utm_source=news#pricing`, the source is recorded as `news#pricing`, because the tracker reads up to the next `&`.[^6] In links with an anchor, put a harmless parameter last, such as `&x=1`.

## Change or stop an event

The `onSuccess` and `onBeforeSend` callbacks receive an action with an `id`. `woopra.update(id, props)` adds to an event already sent. `woopra.cancelAction(id)` only stops a page view from updating its duration and scroll depth. It does not remove the event.[^2]

We have not run the samples against a real project.
