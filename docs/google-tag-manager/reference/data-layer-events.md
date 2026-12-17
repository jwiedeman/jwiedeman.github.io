---
title: "Data layer events"
summary: "The events and keys GTM itself adds to the data layer, and what each one means when you read it in the console."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.analyticsmania.com/post/google-tag-manager-debug-mode/
  - https://www.simoahava.com/analytics/consent-settings-google-tag-manager/
  - https://developers.google.com/tag-platform/tag-manager/datalayer
  - https://support.google.com/tagmanager/answer/7679319
  - https://support.google.com/tagmanager/answer/4620708
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
  - https://www.simoahava.com/analytics/trigger-guide-google-tag-manager/
order: 5
---

Type `dataLayer` in the browser console to see these next to your own pushes. The page events were checked in a live container on December 16, 2026; the interaction events come from the sources below.

## Page events

| Event | Trigger |
|---|---|
| `gtm.init_consent` | Consent Initialization. Not visible in the array |
| `gtm.init` | Initialization. Not visible in the array |
| `gtm.js` | Page View. Visible only with the older snippet. The new snippet puts a `js` entry with a date there instead |
| `gtm.dom` | DOM Ready |
| `gtm.load` | Window Loaded |

`gtm.dom` and `gtm.load` appear only if GTM has loaded. If your own pushes are there and these are not, the container is blocked or the array was replaced.

## Interaction events

| Event | Trigger |
|---|---|
| `gtm.click` | Click - All Elements. The container code we read also contains `gtm.click-v2`; we have not seen when it is used |
| `gtm.linkClick` | Click - Just Links |
| `gtm.formSubmit` | Form Submission |
| `gtm.elementVisibility` | Element Visibility |
| `gtm.scrollDepth` | Scroll Depth |
| `gtm.video` | YouTube Video |
| `gtm.historyChange` | History Change |
| `gtm.pageError` | JavaScript Error |
| `gtm.timer` | Timer, unless you renamed it |

These appear only when the container has a trigger of that type. If `gtm.click` is missing, first check that the published container has a click trigger.

## Google tag entries

Commands made with `gtag()` appear as small lists instead of objects: `['consent', 'default', {...}]`, `['event', 'purchase', {...}]`. Since October 2026 config commands also raise a visible `gtag.config` event, which can set off regex triggers that match everything.

## Keys

| Key | Meaning |
|---|---|
| `event` | The name triggers listen for |
| `gtm.start` | Time the snippet ran |
| `gtm.uniqueEventId` | Number GTM gives each message it has processed |
| `gtm.element`, `gtm.elementUrl` and similar | Details behind the [built-in variables](doc:google-tag-manager/reference/built-in-variables) |
| `gtm.triggers` | Which triggers a click or submit applies to |
| `gtm.allowlist`, `gtm.blocklist` | [Restrictions](doc:google-tag-manager/admin/restrict-tags) set by the page |
| `eventCallback`, `eventTimeout` | [Run code after tags fire](doc:google-tag-manager/setup/data-layer) |

## The array is shortened

GTM drops the oldest entries when the array grows too long. Simo Ahava reported a length of 300. On December 16, 2026 we pushed 4,000 messages to a page with a live container, and 1,000 were left. Values stay available inside GTM either way, but code that searches `window.dataLayer` for an old event can fail on busy pages.
