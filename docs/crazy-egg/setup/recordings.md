---
title: Recordings
summary: Turn recordings on per domain, choose which landing pages start them, set a sampling rate to spread the monthly allowance, and optionally start them from JavaScript or tag them with a visitor ID.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.crazyegg.com/knowledge-base/setting-up-recordings-and-page-targeting/
  - https://support.crazyegg.com/knowledge-base/how-to-customize-your-recordings-sampling-rate/
  - https://support.crazyegg.com/knowledge-base/track-by-name-for-video-recordings/
  - https://support.crazyegg.com/knowledge-base/visitor-identifier/
  - https://support.crazyegg.com/knowledge-base/recordings-understanding-user-session-recordings/
  - https://support.crazyegg.com/knowledge-base/how-to-block-ip-addresses-in-crazy-egg/
  - https://www.crazyegg.com/pricing
order: 2
---

## Turn them on

1. Click **Recordings** in the left menu, then **Customize Recordings** at the top right.
2. Click **Settings** beside the domain.
3. Select the option to enable recordings and click **Save**.

Each domain is switched on separately.

## Choose which sessions start

**Page targeting** decides when a recording begins. The default records wherever visitors land. The alternative starts a recording only when a visitor lands on pages you name, useful for studying one funnel. A session ends after [[fact:crazy-egg#session_timeout]] without activity; a visitor who comes back later starts a new recording.

## Sampling

Recordings are limited per month by plan, from 50 on Starter to 10,000 on Enterprise. On **Customize Recordings** you set a sampling rate for all domains, or open **Settings** for a domain and choose **Manual** to record a percentage of sessions or a fixed number. Sampling applies to the sessions your page targeting allows. Crazy Egg's articles do not say what happens when the monthly allowance runs out, so set the rate low enough to last the month.

## Start from JavaScript

To record only after something happens, choose **Start recording sessions when triggered via JavaScript** under **What should we record**, then call this at the right moment, after the main script has loaded:

```js
(window.CE_API || (window.CE_API = [])).push(function () {
  CE2.startRecording();
});
```

## Tag a recording with your user ID

```js
(window.CE_API || (window.CE_API = [])).push(function () {
  CE2.identify('USER_ID');
});
```

The value is a string, and recordings can then be filtered by it. It is only set if the session is being recorded. Crazy Egg's example allows email addresses; an internal ID keeps personal data out. Both samples follow Crazy Egg's articles and were not run against a live account.

## Keep your own visits out

Admins can block IP addresses in **Options → Advanced Tracking**: enter single addresses, wildcards such as `203.0.*.1`, or ranges such as `203.0.113.1-203.0.113.50`, or click **Add My IP**, then **Update Settings**. Crazy Egg's article does not mention IPv6.
