---
title: Track events
summary: Send events with add_event using a fixed key plus optional count, sum, duration and segmentation. Keep values out of the key, because an app stores 500 event keys by default and new ones beyond that are dropped.
status: proven
checked: 2026-12-30
sources:
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/360037441932.json
    quotes:
      - "key - the name of the event (mandatory)"
      - "(optional) (defaults to 1)"
      - "duration expressed in seconds (optional)"
      - "an object with key/value pairs (optional)"
      - "Keys that exceed this limit will be truncated."
      - "max_segmentation_values"
      - "Key/value pairs that exceed this limit in a single event will be removed."
      - "these methods operate on the memory layer and shouldn't be used to calculate durations in situations where a browser restart/refresh occurs"
      - "no event will be sent to the server"
      - "This method will automatically track clicks on the last reported view and display them on the heatmap."
      - "This method will automatically track scrolls on the last reported view"
      - "This method will track clicks to specific links and will report events with the"
      - "It never records password fields"
      - "Fields named or labelled like secrets, payment card, bank or identity data"
      - "and values that contain a payment card number"
      - "Hidden inputs are not collected by default."
      - "The event then carries only the form's id, name, action and method and the view."
      - "JavaScript errors on your website"
      - "The values you have provided will be captured and stored as user properties"
      - "Second option is to define your custom utm tags"
  - url: https://countly.com/learn/track-custom-events
    quotes:
      - "In Countly every SDK sends the same event shape"
      - "different casing or a trailing space makes a different event"
      - "it cannot be fixed later without splitting its history"
      - "a project counts only so many event keys: 500 by default in Countly"
      - "a rule can accept a request and still drop the event"
      - "The event keeps the time it happened"
  - url: https://github.com/Countly/countly-server/blob/master/api/api.js
    quotes:
      - "event_limit: 500,"
      - "event_segmentation_limit: 100,"
      - "event_segmentation_value_limit: 1000,"
  - url: https://github.com/Countly/countly-server/blob/master/api/parts/data/events.js
    quotes:
      - "appEvents.length >= pluginsGetConfig.event_limit &&"
      - "appSegments[currEvent.key].length >= pluginsGetConfig.event_segmentation_limit) { continue;"
      - "[segKey].length >= pluginsGetConfig.event_segmentation_value_limit) { continue;"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/21273428876700.json
    quotes:
      - "The limit is 500 by default, and you can change it"
      - "Management &gt; Settings &gt; API &gt; Data limits"
      - "Max unique event keys"
      - "Manage &gt; Operations &gt; Settings"
      - "Event key limit"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30394433229084.json
    quotes:
      - "The display name is yours to change at any time, but the key is what the SDK sends"
      - "A core-only server shows Custom events and Event groups"
      - "Two releases named the same action differently"
      - "A transformation rewrites that as the data arrives, without touching the app."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/26173669019804.json
    quotes:
      - "The maximum number of unique event keys stored in the database."
  - url: https://github.com/Countly/countly-sdk-web/blob/master/lib/countly.js
    quotes:
      - '_this.userData.unset("utm_" + tag);'
      - "track_pageview, Adding fresh utm tags to segmentation"
      - "Current logic adds utm tags to each view if the user landed with utm tags for that session"
order: 2
---

```js
Countly.q.push(['add_event', {
  key: 'Purchase Completed',
  count: 1,
  sum: 49.90,
  dur: 25,
  segmentation: { plan: 'pro', payment: 'card' }
}]);
```

| Field | Meaning[^1] |
|---|---|
| `key` | The event's name. Required |
| `count` | How many times it happened. Defaults to 1 |
| `sum` | A number to add up, such as revenue. The event has no currency field, so send one currency |
| `dur` | Duration in seconds |
| `segmentation` | Properties as key/value pairs, to break the event down by |

Every SDK sends the same shape,[^2] so an event from the website and one from the app with the same key are one event.

## Keep the number of keys small

A different capital letter or a trailing space makes a different event, and renaming the key later splits its history.[^2] The name people see in the dashboard can be changed in Data Manager at any time. On servers with Drill, a transformation there can also merge two keys into one, permanently.[^6]

**Never put a value in the key.** An app stores 500 different event keys by default.[^3] Once it is full, the server skips every event with a new key, while the known ones keep working.[^4] The setting counts the unique event keys stored in the database.[^7] An administrator can raise it. In the classic version it is **Max unique event keys** under **Management → Settings → API → Data limits**. In Countly 27 it is **Event key limit** in the **API** section of **Manage → Operations → Settings**.[^5]

| Limit | Default | Over it |
|---|---|---|
| Event keys per app (server) | 500[^3] | New keys are dropped[^4] |
| Segmentation keys in one event (SDK) | 100 | Extra pairs are removed[^1] |
| Segmentation keys an event has ever had (server) | 100[^3] | New ones are left out of reports[^4] |
| Different values per segmentation key (server) | 1,000[^3] | New ones are left out of reports[^4] |
| Key length (SDK) | 128 characters | Cut off[^1] |
| Value length (SDK) | 256 characters | Cut off[^1] |

## Timed events

```js
Countly.q.push(['start_event', 'Video Watched']);
// ...later
Countly.q.push(['end_event', { key: 'Video Watched', segmentation: { title: 'Intro' } }]);
```

The timer lives in memory, so a reload loses it. If `end_event` is never called, nothing is sent.[^1]

## Built-in helpers

| Call | Records[^1] |
|---|---|
| `track_clicks()`, `track_scrolls()` | Heatmap data |
| `track_links()` | A `linkClick` event with the link's text, ID and URL |
| `track_forms()` | A `formSubmit` event with the values of the fields |
| `track_errors()` | Unhandled JavaScript errors, as crashes |

`track_forms` stores what people type. Since SDK 26.8.0 it leaves out passwords, card numbers and fields that look like secrets or identity data,[^1] but names, emails and free text still go in. Set `track_form_values: false` to keep only the form's name and the page, or put the class `cly_user_ignore` on fields to skip.

## Campaigns

The SDK reads the five standard UTM tags from the landing address and stores them as **user properties**.[^1] It also adds them to the views recorded until the next full page load, which in a single-page app means every view, but not to your own events. A visit with new tags replaces the old ones, and clears any tag the new link does not have.[^8] If you need the campaign on a purchase, put it in the event's `segmentation` yourself. Add tags of your own with the `utm` option.[^1]

## Missing events

Check **Incoming Data** before any chart. If the request arrived without its event showing up, compare the key letter by letter, then look for a filtering rule: a rule can accept the request and still drop the event.[^2] More in [Common problems](doc:countly/troubleshoot/common-problems#an-event-is-missing).

Samples follow Countly's documentation; we have not run them.
