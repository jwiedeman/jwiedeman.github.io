---
title: Consent and privacy
summary: Turn on require_consent so the SDK collects nothing until you call add_consent for named features, and pass the stored choice again on every page load because the SDK does not keep it.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.countly.com/hc/en-us/articles/360037441932-Web-analytics-JavaScript
  - https://support.countly.com/hc/en-us/articles/21791284726428-Privacy-and-Security
  - https://countly.com/platform/data-privacy
  - https://countly.com/learn/gdpr-data-deletion-analytics
order: 6
---

By default the SDK tracks everything you turn on, from the first page. Countly's consent mode makes it collect nothing until told otherwise, feature by feature, and records each change on the server.

## Turn it on

```js
Countly.init({
  app_key: 'YOUR_APP_KEY',
  url: 'https://your-countly-server.example',
  require_consent: true
});

// after your banner, and again on every page load:
Countly.add_consent(['sessions', 'views', 'events']);
// if they withdraw:
Countly.remove_consent('events');
```

**The SDK does not remember consent.** Store the visitor's answer yourself (in your consent tool or a cookie) and call `add_consent` with it on every page load. Samples follow Countly's documentation; we have not run them.

## Features

| Feature | Covers |
|---|---|
| `sessions` | When, how often and how long |
| `views` | Pages viewed |
| `events` | Custom events |
| `scrolls`, `clicks` | Heatmaps; `clicks` also covers link clicks |
| `forms` | Form submissions |
| `crashes` | JavaScript errors |
| `attribution` | Campaign attribution |
| `users` | Profile fields from `user_details` |
| `location` | Country and city |
| `star-rating`, `feedback` | Rating widgets, surveys and NPS |
| `apm` | Performance traces |
| `remote-config` | Downloading remote config |
| `content` | Content zones and journey content |
| `push` | Web push subscription |

`Countly.group_features({ analytics: ['sessions', 'views', 'events'] })` lets you grant a named group at once. Lists written for SDKs older than 26.8.0 lack `content` and `push`.

## Opt out without consent mode

`opt_out()` stops tracking from the next page load and is stored; `opt_in()` reverses it. `ignore_visitor: true` in `init` starts visitors opted out.

## Storage and data minimization

| Option | Effect |
|---|---|
| `storage: 'none'` | Nothing kept in the browser; every page is a new visitor |
| `storage: 'cookie'` | Cookies instead of local storage; they expire 30 days after last written |
| `track_form_values: false` | Form events without the typed values |
| `track_domains: false` | No domain sent with views |

On paid editions, the server can also mask, hash or drop personal fields as data arrives. To export or erase one person, see [Delete data](doc:countly/admin/delete-data).
