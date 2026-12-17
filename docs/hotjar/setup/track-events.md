---
title: Track events
summary: Call hj('event', 'name') when something happens so you can filter recordings and heatmaps by it, start recording on it, or show a survey; events carry a name only, no properties.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/36819965075473
  - https://help.hotjar.com/hc/en-us/articles/36819964544913
  - https://help.hotjar.com/hc/en-us/articles/36819988791313
  - https://help.hotjar.com/hc/en-us/articles/36820025530641
order: 4
---

A Hotjar event is a label on the session saying "this happened". You use it for three things: filtering recordings and heatmaps, starting session capture only when it fires, and triggering a survey.

```js
hj('event', 'checkout_failed');
```

The samples on this page follow Hotjar's documentation and were not run against a live site. That is the whole API. The first argument is always `'event'`; the second is a name you choose. Events have no value or properties, and they do not count anything in reports.

## Naming rules and limits

| Rule | Limit |
|---|---|
| Name length | 250 characters |
| Allowed characters | Letters, digits, spaces and `_ - . : \| /` |
| Distinct event names per site | 10,000. Past that, only the most used are searchable |
| Events used for filtering, per session | The first 50 distinct names. Later ones show in the player but do not match filters |
| Content | No email addresses, IP addresses, or numbers of 9 or more digits |

Keep names to a fixed list, such as `signup_completed` or `variant_b_shown`. Building names from timestamps, order numbers or data layer values quickly uses up the 10,000 and can leak personal data.

## Calling it before the script loads

`hj()` exists only after the tracking code has run. If your code may run first, define the queue so calls wait:

```js
window.hj = window.hj || function(){ (hj.q = hj.q || []).push(arguments); };
```

The tracking code already contains this line, so it is only needed when your script is placed above it.

## Order with user attributes

If a survey is targeted by both an event and a [user attribute](doc:hotjar/setup/user-attributes), the `identify` call must finish before the `event` call, or the survey will not show.

## Older calls

`hj('trigger', ...)` and `hj('tagRecording', [...])` are the old forms. They still run, but triggers cannot be used in recording filters and tags cannot be used for targeting. Replace both with `event`.

## Check it

Open the page with `?hjDebug=1` and run the call in the console. A line reading `COMMAND: Processing command: event checkout_failed` means Hotjar received it. Then repeat the real user action to make sure your code fires it.

## From Google Tag Manager

Create a Custom HTML tag, fire it on the trigger you want, and put the queue line in the same script so the tag works even if it runs before Hotjar loads:

```html
<script>
  window.hj = window.hj || function(){ (hj.q = hj.q || []).push(arguments); };
  hj('event', 'checkout_failed');
</script>
```
