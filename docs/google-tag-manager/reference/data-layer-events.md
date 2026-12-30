---
title: "Data layer events"
summary: "The events and keys GTM itself adds to the data layer, and what each one means when you read it in the console."
status: proven
checked: 2026-12-23
sources:
  - url: https://www.simoahava.com/analytics/consent-settings-google-tag-manager/
    quotes:
      - "The dataLayer event for this trigger type is gtm.init_consent (although you won't actually find it in the dataLayer array)"
      - "The dataLayer event for this trigger type is gtm.init, and in Preview mode it shows up as Initialization."
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "Google Tag Manager loads on a site, it pushes three default events into dataLayer: gtm.js, gtm.dom and gtm.load"
      - "gtm.js is pushed in the container snippet itself."
      - "gtm.elementUrl - string with the value from the href or action attribute of the target element"
      - "These are internal to GTM"
      - "the GTM container library also caps the length of the dataLayer structure at 300"
      - "this has no impact on GTM's data model"
  - url: https://www.simoahava.com/analytics/trigger-guide-google-tag-manager/
    quotes:
      - "fires the trigger on the gtm.click event"
      - "fires the trigger on the gtm.linkClick event"
      - "fires the trigger on the gtm.formSubmit event"
      - "fires the trigger on the gtm.elementVisibility event"
      - "fires the trigger on the gtm.scrollDepth event"
      - "fires the trigger on the gtm.video event"
      - "fires the trigger on the gtm.historyChange event"
      - "fires the trigger on the gtm.pageError event"
      - "fires the trigger on the gtm.timer event"
      - "Once you create a trigger for an auto-event type, GTM automatically starts listening for these"
      - "GTM leverages the gtm.triggers key in the auto-event object to specify which trigger should fire"
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "gtag('js', new Date());"
      - "Tag Manager snippet from a prior version"
      - "w[l].push({'gtm.start':"
  - url: https://www.googletagmanager.com/gtm.js?id=GTM-PZ7GMV9
    quotes:
      - "useV2EventName?\"gtm.click-v2\":\"gtm.click\""
      - "\"event\",\"gtm.triggerGroup\",\"gtm.triggers\""
      - "\"vtp_eventName\":\"gtm.timer\""
  - url: https://ppc.land/google-forces-sites-mixing-gtm-snippets-and-gtag-config-onto-gtag-js/
    quotes:
      - "config commands will now surface in the dataLayer as visible gtag.config events"
      - "If your Google Tag Manager containers use wildcard custom event triggers, this change may cause those tags to fire."
  - url: https://developers.google.com/tag-platform/tag-manager/restrict
    quotes:
      - "use the gtm.allowlist and/or gtm.blocklist keys in your data layer"
order: 5
---

Type `dataLayer` in the browser console to see these next to your own pushes. Google publishes no list. This one comes from Simo Ahava's guides, from the container code, and from running a container ourselves in December 2026.

## Page events

| Event | Trigger |
|---|---|
| `gtm.init_consent` | Consent Initialization. Not visible in the array[^1] |
| `gtm.init` | Initialization.[^1] It was not visible in the array in our test either |
| `gtm.js` | Page View. Pushed by the older snippet itself.[^2] The new snippet puts a `js` entry with a date there instead[^4] |
| `gtm.dom` | DOM Ready[^2] |
| `gtm.load` | Window Loaded[^2] |

`gtm.dom` and `gtm.load` appear only if GTM has loaded. If your own pushes are there and these are not, the container is blocked or the array was replaced.

## Interaction events

These are the events behind each interaction trigger:[^3]

| Event | Trigger |
|---|---|
| `gtm.click` | Click - All Elements. The container code can also use the name `gtm.click-v2`;[^5] we have not seen when |
| `gtm.linkClick` | Click - Just Links |
| `gtm.formSubmit` | Form Submission |
| `gtm.elementVisibility` | Element Visibility |
| `gtm.scrollDepth` | Scroll Depth |
| `gtm.video` | YouTube Video |
| `gtm.historyChange` | History Change |
| `gtm.pageError` | JavaScript Error |
| `gtm.timer` | Timer. The name is a setting of the trigger,[^5] so yours may differ |
| `gtm.triggerGroup` | Trigger Group, when all its triggers have fired[^5] |

GTM starts listening for a type of interaction once you create a trigger for it.[^3] If `gtm.click` is missing, first check that the published container has a click trigger.

### One click, several entries

Suppose both **All Elements** and **Just Links** triggers are enabled. A click on a product link can produce both `gtm.click` and `gtm.linkClick`.[^3] That alone does not show that a product click was sent twice.

1. Select each entry in [Preview](doc:google-tag-manager/use/preview) and check whether the same tag fired on both.
2. If both entries fired the tag, choose the trigger that best describes the action. [Once per event](doc:google-tag-manager/use/tags#two-triggers-or-two-events) can still permit one run on each entry.
3. Compare the actual outgoing events for that destination before changing the trigger.

## Google tag entries

Commands made with `gtag()` appear as small lists instead of objects: `['consent', 'default', {...}]`, `['event', 'purchase', {...}]`.

Since October 8, 2026 a `config` command also raises a `gtag.config` event, according to Google's release note as quoted by PPC Land.[^6] A Custom Event trigger with the pattern `.*` fires on it, so a tag on such a trigger runs once more on pages that use `config`. List the events you want instead.

## Keys

| Key | Meaning |
|---|---|
| `event` | The name triggers listen for |
| `gtm.start` | Time the older snippet ran[^4] |
| `gtm.uniqueEventId` | A number GTM adds for its own use[^2] |
| `gtm.element`, `gtm.elementUrl` and similar | The clicked element, its link and other details[^2] behind the [built-in variables](doc:google-tag-manager/reference/built-in-variables) |
| `gtm.triggers` | Which triggers a click or submit applies to[^3] |
| `gtm.allowlist`, `gtm.blocklist` | [Restrictions](doc:google-tag-manager/admin/restrict-tags) set by the page[^7] |
| `eventCallback`, `eventTimeout` | [Run code after tags fire](doc:google-tag-manager/setup/data-layer#wait-until-tags-have-fired) |

## The array is shortened

GTM drops the oldest entries when the array grows too long. Simo Ahava reported a cap of 300.[^2] On December 23, 2026 we pushed 4,000 messages to a page running a current container, and 1,000 were left. Values stay available inside GTM either way,[^2] but code that searches `window.dataLayer` for an old event can fail on busy pages.
