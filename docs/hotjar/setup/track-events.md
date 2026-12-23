---
title: Track events
summary: Call hj('event', 'name') when something happens so you can filter recordings by it, start recording on it, or show a survey; events carry a name only, no properties.
status: proven
checked: 2026-12-22
sources:
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - "t.event=function(e){l(e),h([[e[0]]])}"
      - "t.tagRecording=function(e){h(e)},t.trigger=function(e){l(e)}"
      - "hj.maxRecordingTagLength=250"
      - ", should have length 1.. "
      - "has been removed due to possible PII information included"
      - "return!!(m(e)||t&&j(e)||_(e))"
      - "f=/([+(]{0,2}\\d[-_ ()/]{0,4}){9,}/"
      - "var w=function(){j()&&(null==n||n(!0))}"
      - "rules:hj.settings.record_targeting_rules"
      - 'a=["ready","stateChange","trigger","session_event"]'
      - "blocked due to opt-out"
      - "Processing command: "
  - url: https://segment.com/docs/connections/destinations/catalog/hotjar/
    quotes:
      - "The Hotjar Events API doesn't support ingesting event properties"
      - "Hotjar only ingests the event name"
  - url: https://hotjar.github.io/hotjar-js/
    quotes:
      - "you can then filter your Recordings by users who encountered that event during their session"
  - url: https://docs.contentsquare.com/en/web/personal-data-handling/
    quotes:
      - "Contain characters other than letters a-z and A-Z, digits, spaces, and _, -, ., :, /."
      - "Are empty or longer than 250 characters."
  - url: https://docs.contentsquare.com/en/web/command-reference/
    quotes:
      - "Use trackEvent instead of hj(\"event\") in new implementations."
  - url: https://raw.githubusercontent.com/hotjar/hotjar-js/main/src/utils.ts
    quotes:
      - "h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)}"
order: 4
---

A Hotjar event is a label on the session saying "this happened". It lets you filter recordings,[^3] start capture only when it fires, or trigger a survey.[^1]

```js
hj('event', 'checkout_failed');
```

The samples on this page were not run against a live site. That is the whole API: the first argument is always `'event'`, the second is a name you choose. Events have no properties, and anything else you pass is dropped.[^2]

## Naming rules

- The name must be 1 to 250 characters.[^1]
- A name containing an email address, an IP address or [[fact:hotjar#digit_mask]] is discarded before it reaches the recording. The digits count even with spaces, hyphens or slashes between them, so a timestamp such as `2026-12-22 10:15` in a name can be enough.[^1]
- Stick to unaccented letters, digits, spaces and `_ - . : /`. Contentsquare's survey tool drops event names with any other character, so surveys that wait for them may stop appearing after [the move](doc:hotjar/admin/move-to-contentsquare).[^4]

Keep names to a fixed list, such as `signup_completed` or `variant_b_shown`. Names built from order numbers or timestamps use up the [event limits](doc:hotjar/reference/limits#events-and-attributes) and can leak personal data.

A name that breaks the length or personal-data rule is left off the recording but still fires survey targeting, because the script handles the two separately.[^1]

## Order with user attributes

If a survey is targeted by both an event and a [user attribute](doc:hotjar/setup/user-attributes), call `identify` before `event`. The script checks the attributes at the moment the event fires.[^1]

## Do Not Track blocks events

For visitors with Do Not Track on, the script refuses `event` and `identify`. In debug mode it logs `Command "event" blocked due to opt-out`. A survey that waits for an event will not appear for them.[^1]

## Older calls

`hj('tagRecording', ['name'])` only labels the recording. `hj('trigger', 'name')` only fires targeting. Both still run, and `event` does both jobs at once, so use it instead.[^1] In projects already on Contentsquare, the vendor recommends its own `trackEvent` command.[^5]

## From Google Tag Manager

Create a Custom HTML tag and fire it on the trigger you want. The first line is the queue from Hotjar's own loader,[^6] so the tag works even if it runs before Hotjar loads:

```html
<script>
  window.hj = window.hj || function(){ (hj.q = hj.q || []).push(arguments); };
  hj('event', 'checkout_failed');
</script>
```

## Check it

Open the page with `?hjDebug=1` and repeat the real user action. A console line reading `Processing command: event checkout_failed` means the script received it.[^1]
