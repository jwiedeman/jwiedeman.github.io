---
title: Consent and privacy
summary: Turn on require_consent so the SDK collects nothing until you call add_consent for named features. Pass the stored choice again on every page load and after an unmerged ID change, because the SDK does not keep it.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/360037441932.json
    quotes:
      - "meaning all tracking is enabled"
      - "This would prevent running any functionality without proper consent (default: false)"
      - "there is no persistency for consent state in the SDK and the developer is fully responsible for saving/keeping the state"
      - "You may check all the supported features for the current SDK by checking the"
      - "allows survey, nps and rating widgets usage and reporting"
      - "allows the visitor to be subscribed to push notifications and their notification clicks to be recorded"
      - "Feature lists and groups written for an SDK version before 26.8.0 do not include the"
      - "features. Add them if you use the content zone or web push."
      - "If device ID is changed without merging and consent was enabled, all previously given consent will be removed."
      - "If offline mode is entered and consent was enabled, all previously given consent will be removed."
      - "It will persistently save settings to prevent tracking after page reloads."
      - "to stop tracking user data at next page load"
      - "persistent cookies have an expiration date (30 days after the value was last written)"
      - "all information will stay in memory and would be gone when the page is closed"
      - "to record the form submissions of"
      - "to disable domain tracking, so no domain data would be reported"
      - "combine these methods with the initial setting"
      - "Countly.require_consent = true;"
      - "Countly.q.push(['add_consent', feature]);"
  - url: https://countly.com/learn/cookieless-analytics
    quotes:
      - "Browser storage counts as storage on the device."
      - "in the EU, the rules on storing data on a device cover browser storage as well as cookies"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30329437229596.json
    quotes:
      - "it overrides the developer-set behavior in every SDK of the project"
      - "it is 4 hours by default"
  - url: https://countly.com/feature/sdk-manager
    quotes:
      - "Require consent"
      - "Only recent SDK versions read behavior settings"
  - url: https://countly.com/platform/data-privacy
    quotes:
      - "PII is masked, hashed or dropped before storage."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30339638678556.json
    quotes:
      - "Consent is recorded per feature."
      - "It has never sent a consent decision."
  - url: https://github.com/Countly/countly-sdk-web/blob/master/lib/countly.js
    quotes:
      - "opt_out, Opting out the user. Deprecated function call! Use 'consent' in place of this call."
      - "opt_in, Opting in the user. Deprecated function call! Use 'consent' in place of this call."
      - '!!getConfig("ignore_visitor", ob, false)'
order: 6
---

By default the SDK runs everything you switch on, from the first page. With consent mode on, it does nothing for a feature until you say so,[^1] and each opt-in and opt-out is recorded per feature in Compliance Hub.[^6]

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

This is the form for the npm package or a synchronous script. With the asynchronous snippet, set `Countly.require_consent = true` next to the app key and call `Countly.q.push(['add_consent', ['sessions', 'views', 'events']])`.[^1] Samples follow Countly's documentation; we have not run them.

**The SDK does not remember consent.** Store the answer yourself, in your consent tool or a cookie, and pass it on every page load. Consent also disappears in two cases that are easy to miss: when the device ID changes without a merge, such as a second person logging in, and when offline mode starts.[^1] Call `add_consent` again after both.

## Features

These are the names in web SDK 26.8. `Countly.features` lists what your version has.[^1]

| Feature | Covers |
|---|---|
| `sessions` | When, how often and how long |
| `views` | Pages viewed |
| `events` | Custom events |
| `scrolls`, `clicks` | Heatmaps; `clicks` also covers link clicks |
| `forms` | Form submissions |
| `crashes` | JavaScript errors |
| `attribution` | Direct attribution |
| `users` | Profile fields |
| `location` | Country and city |
| `star-rating` | Rating widgets |
| `feedback` | Surveys, NPS and rating widgets |
| `apm` | Performance traces |
| `remote-config` | Downloading remote config |
| `content` | Content zone and journey content |
| `push` | Web push subscription and clicks |

`Countly.group_features({ analytics: ['sessions', 'views', 'events'] })` lets you grant a named group at once. A list written for an SDK older than 26.8.0 lacks `content` and `push`.[^1] Without them the content zone stops working after the upgrade, and web push cannot start.

## Require consent from the server

The SDK settings on the server include **Require consent**.[^4] Applied there, it overrides the code of every SDK in the app, and reaches them at their next check, within 4 hours by default.[^3] Your code still has to call `add_consent`, or data stops. Older SDK versions ignore these settings.[^4]

## Opt out without consent mode

`opt_out()` stops tracking and is remembered in the browser. `opt_in()` reverses it. `ignore_visitor: true` in `init` starts visitors opted out.[^1] That option is read again on every page load, even after `opt_in()`,[^7] so leave it out once the visitor has agreed. The SDK now logs both calls as deprecated and points to consent mode,[^7] so do not build something new on them.

## Store and send less

| Option | Effect[^1] |
|---|---|
| `storage: 'none'` | Nothing is kept in the browser, so each page load is a new visitor |
| `storage: 'cookie'` | Cookies instead of local storage. They expire 30 days after they were last written |
| `track_form_values: false` | Form events without the typed values |
| `track_domains: false` | No domain sent |

Local storage is not a way around consent. Rules in the EU on storing data on a device cover it as well as cookies, as Countly itself points out;[^2] see [Tracking without consent](doc:concepts/consent-and-privacy/tracking-without-consent).

The paid product can also mask, hash or drop personal fields as data arrives.[^5] To export or erase one person, see [Delete data](doc:countly/admin/delete-data).
