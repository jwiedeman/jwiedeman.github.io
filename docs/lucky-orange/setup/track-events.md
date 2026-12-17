---
title: Track events
summary: Lucky Orange records rage clicks, U-turns and other system events by itself; create more in the Events Manager by page or element, or send them with LO.events.track(name, metadata), and mark key and conversion events.
status: reviewed
checked: 2026-12-16
sources:
  - https://help-preview.luckyorange.com/article/319-how-to-set-up-events-and-key-events
  - https://developers.luckyorange.com/libraries/browser
  - https://help-preview.luckyorange.com/article/463-moving-from-classic-what-s-new-in-lucky-orange
  - https://developers.luckyorange.com/moving-from-classic
order: 5
---

Events label sessions so you can filter recordings, heatmaps and form reports, trigger surveys, chat invites and announcements, build funnels and show trends on the dashboard.

| Type | Examples |
|---|---|
| System events, built in | Rage Clicks, Shaky Mouse, U-Turn, Reloaded Page, Form Auto Fill, Survey Responded, Announcement Viewed |
| User-created, no code | A visit to a URL, or a click on an element, set up in the Events Manager |
| From code | Anything your site knows, sent with the API |

## From code

```js
window.LOQ = window.LOQ || [];
window.LOQ.push(['ready', async (LO) => {
  await LO.$internal.ready('events');
  LO.events.track('Account Created', { acceptedTerms: true });
}]);
```

The `ready` wrapper matters: calling `LO` before the script and its events module load throws "LO is not defined" or similar. The sample follows Lucky Orange's developer guide and was not run against a live site. Event names are required; the metadata object is optional and free-form.

## Key and conversion events

- A **Key Event** shows in the visitor and recordings lists, like Classic's behavior tags.
- One **Primary Conversion Event**, with a money value, feeds Discovery's conversion analysis and the Visit Value column. Any number of events can be **Secondary Conversion Events**.

## Classic code

Classic's `_loq.push(['tag', ...])` behavior tags are still picked up and recorded as events by the current script, so old tags keep working while you migrate.
