---
title: Consent and privacy
summary: Start the SDK opted out until consent, turn off IP geolocation, keep data in the EU or India, and limit what Autocapture and Session Replay record.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
  - https://docs.mixpanel.com/docs/privacy/protecting-user-data
  - https://docs.mixpanel.com/docs/privacy/eu-residency
  - https://docs.mixpanel.com/docs/privacy/in-residency
  - https://docs.mixpanel.com/docs/tracking-methods/autocapture
  - https://docs.mixpanel.com/docs/session-replay/session-replay-privacy-controls
order: 5
---

Mixpanel has no consent banner and no built-in link to consent platforms. You decide when the SDK may track, and tell it.

## Wait for consent

Start opted out, then opt in when the visitor agrees:

```javascript
mixpanel.init("YOUR_PROJECT_TOKEN", { opt_out_tracking_by_default: true });

// later, from your consent tool's "accepted" callback
mixpanel.opt_in_tracking();
```

While opted out, the SDK sends nothing and does not keep its tracking cookie. `opt_in_tracking()` sends an `$opt_in` event, which is not billed. If the visitor withdraws, call `mixpanel.opt_out_tracking()`.

The choice is stored per project in localStorage under a key starting `__mp_opt_in_out_` (or in a cookie if localStorage is unavailable), so it survives page loads. `has_opted_in_tracking()` and `has_opted_out_tracking()` read it, which helps decide whether to show your banner.

`has_opted_out_tracking()` also returns true when the browser sends Do Not Track, unless you set `ignore_dnt: true`.

Opting out stops future data only. Past events stay until they [age out or are deleted](doc:mixpanel/admin/data-retention).

## Location from IP addresses

Mixpanel turns the request's IP address into city, region and country and, by its own account, does not store the IP itself. To skip location in the browser, set `ip: false` in `init`. For a single server event, set the `ip` property to `0`.

## Where data is stored

Projects can store data in the US (default), the EU or India. The SDK must send to the matching host (see [install](doc:mixpanel/setup/install#3-set-the-api-host-for-eu-and-india-projects)); residency cannot be changed on an existing project.

## Autocapture and Session Replay

Autocapture skips what users type and page text by default. Add the class `mp-sensitive` to keep an element out of every capture, or `mp-no-track` to skip clicks on it. Session Replay masks or blocks input text, other text, images and video by default; unmasking is a choice you make in code or settings. Clicks on masked elements are still recorded. Mixpanel advises against Autocapture where a business associate agreement (HIPAA) is in place.

## Before you start

- Do not send names, emails or free text as event properties unless you need them.
- Use `property_blacklist` in `init` to stop default properties you do not want, such as `$referrer`.
- Write down which events need consent in your region. Mixpanel leaves that legal decision to you.
