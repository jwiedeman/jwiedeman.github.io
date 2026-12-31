---
title: Consent and privacy
summary: Set consent_mode to 'require_consent' so the browser SDK stores and sends nothing until opt_in_tracking() is called; the older opt_out_tracking_by_default option still sets a cookie on the first page.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/mixpanel/mixpanel-js/blob/master/CHANGELOG.md
    quotes:
      - "Adds a `consent_mode` config. With `consent_mode: 'require_consent'`, the SDK stores and sends nothing"
      - 'until `opt_in_tracking()` is called. An `identify()` made before consent is held and applied on opt-in.'
      - 'stops everything on the page at once and deletes stored identifiers, queued batches and persisted flag variants'
      - 'so subdomains that share the cookie also share the decision'
      - 'unsent session replay data stays on the device and is only uploaded after consent is given again'
      - '`opt_out_tracking()` stops full tracking but leaves the visitor exempt'
      - "An unrecognized `consent_mode` value is treated as `'require_consent'`."
      - "Adds `consent_mode: 'exempt'` for CNIL's audience-measurement exemption."
      - 'the SDK stores nothing and sends only anonymous page views, clicks, scrolls and page exits'
      - 'URLs are cut to origin and path'
      - '`time` is rounded down to the hour'
      - 'Adds `mixpanel.object_to_tracking()` for the objection link in a privacy policy.'
      - '2.85.0** (5 Nov 2026)'
      - '2.87.0** (1 Dec 2026)'
      - 'Removes the `consent_exempt_allowlist` config added in 2.87.0.'
  - url: https://github.com/mixpanel/mixpanel-js/blob/master/src/consent/opt-out-flag-decisions.js
    quotes:
      - "persistence isn't cleared here by default, since the opt-out default is often an initial"
      - "'clear_persistence': this.getConfig('opt_out_persistence_by_default')"
      - "'delete_user': true"
  - url: https://github.com/mixpanel/mixpanel-js/blob/master/src/consent/modes.js
    quotes:
      - "an opt-out under 'no_consent_required': the public calls do nothing, flags keep loading"
      - 'Do Not Track counts as one too'
      - "'objected': STATE_API_CALLS_STOPPED"
  - url: https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
    quotes:
      - 'The Javascript SDK is initialized with tracking enabled by default.'
      - 'Also returns true if the browser''s Do Not Track setting is on, unless you initialize the SDK with ignore_dnt: true.'
      - 'By default, the status is saved in local storage under the key __mp_opt_in_out_<YOUR_PROJECT_TOKEN>.'
      - 'By default, opt_in_tracking() also tracks an $opt_in event.'
      - 'To disable geolocation, set the ip to false when initializing the library.'
  - url: https://docs.mixpanel.com/docs/privacy/protecting-user-data
    quotes:
      - 'The client-side ''opt out'' call will not affect server-side events.'
      - 'Mixpanel does not store IP addresses, but rather, only uses IPs to assign geolocation properties to data upon ingestion.'
      - 'You can also disable geolocation for individual payloads by setting the ip property value to 0.'
      - 'data previously collected will remain in your project until the data retention period has passed'
      - 'specify a list of properties to blacklist on library load'
      - 'it is the responsibility of the implementing company to ensure compliance with privacy regulations'
  - url: https://docs.mixpanel.com/docs/privacy/eu-residency
    quotes:
      - 'use a real-time collaboration service hosted in the United States'
      - 'Event data stays in your project''s region.'
  - url: https://docs.mixpanel.com/docs/tracking-methods/autocapture
    quotes:
      - 'By default, Autocapture will not capture the text that your website or app displays'
      - 'If you have entered into a BAA (Business Associate Agreement) with Mixpanel, we do not recommend using Autocapture.'
      - 'You can also opt an individual element out of being included in any tracking (including the ''elements'' prop of another target''s event) using .mp-sensitive.'
  - url: https://docs.mixpanel.com/docs/session-replay/session-replay-privacy-controls
    quotes:
      - 'By default, Mixpanel masks and/or blocks the most common elements that contain content like input text, non-input text, images, and videos.'
      - 'interactions (such as mouse-clicks) with blocked and masked elements are still captured'
      - 'If a user is opted out of regular SDK tracking, they will also be opted out of Session Replay recording.'
  - url: https://docs.mixpanel.com/docs/pricing
    quotes:
      - 'Opt In ($opt_in)'
order: 5
---

To hold Mixpanel back until a visitor consents, set `consent_mode: "require_consent"` in `mixpanel.init()` and call `mixpanel.opt_in_tracking()` when they accept.[^1]

The JavaScript SDK tracks from the first page load unless you tell it not to.[^4] You connect it to your consent banner yourself, with one option and two calls.

## Wait for consent

Use `consent_mode`, added in SDK 2.85.0 (November 5, 2026).[^1]

```javascript
mixpanel.init("YOUR_PROJECT_TOKEN", { consent_mode: "require_consent" });

// from your consent tool's "accepted" callback
mixpanel.opt_in_tracking();

// if the visitor withdraws
mixpanel.opt_out_tracking();
```

We have not run this against a live project. Until the opt-in, the SDK stores and sends nothing: no events, profile updates, feature-flag requests or session recording. An `identify()` made too early is held and applied at the opt-in. An opt-out stops everything on the page and deletes the stored identifiers; replay data not yet sent stays on the device and is uploaded only if the visitor opts in again. Subdomains that share the cookie share the decision.[^1]

A misspelled value fails safe: it is treated as `require_consent`.[^1] An SDK older than 2.85.0 does not know the option and will track normally, so check the version in your lock file first if you install from npm.

`opt_in_tracking()` sends an `$opt_in` event,[^4] which is not billed.[^9]

## Why not opt_out_tracking_by_default

This is the older method, still the one in Mixpanel's guide. It blocks events, but it was built for a different case, and the source shows two gaps:

- **It keeps the cookie on the first page.** The SDK does not clear its storage when it opts someone out by default, unless you also set `opt_out_persistence_by_default: true`.[^2]
- **Feature flags still load.** An opt-out in this mode stops the public tracking calls, not the flag requests.[^3]

If you must stay on an older SDK, set both options. The choice is then stored in localStorage under `__mp_opt_in_out_` plus the token.[^4]

In this older mode, `opt_out_tracking()` also deletes the identified user's profile by default. Pass `{ delete_user: false }` to keep it.[^2]

## The French exemption mode

`consent_mode: "exempt"` (SDK 2.87.0, December 1, 2026) is built for the audience-measurement exemption of the CNIL, the French regulator. Before consent it stores nothing and sends only page views, clicks, scrolls and page exits, with web addresses cut to the path and times rounded to the hour. `opt_out_tracking()` does not stop these events. Put `mixpanel.object_to_tracking()`, which does, behind the objection link in your privacy policy.[^1] Whether your site qualifies is a legal question the SDK does not answer.

Do not use `consent_exempt_allowlist` from 2.87.0. It was removed in the next release.[^1]

## Do Not Track

If the browser sends Do Not Track, the SDK sends no events and `has_opted_out_tracking()` returns true, unless you set `ignore_dnt: true`.[^4] Without `consent_mode`, feature flags still load.[^3] This surprises people who test in a privacy-minded browser.

## What a browser opt-out does not cover

- **Server events.** The opt-out lives in the browser. Your server has to check consent itself.[^5]
- **Past events.** They stay until they [age out or are deleted](doc:mixpanel/admin/data-retention).[^5]

## Location from IP addresses

Mixpanel turns the IP address into city, region and country, and says it does not store the address. To skip location in the browser, set `ip: false` in `init`.[^4] For a single event, set the `ip` property to `0`.[^5]

## Where data is stored

Residency is chosen when the project is created; see [install](doc:mixpanel/setup/install#3-set-the-api-host-for-eu-and-india-projects). One gap to know: comments on reports, Metric Trees and some notifications are stored and processed in the US even for EU and India projects. Event data stays in the region.[^6]

## Autocapture and Session Replay

Autocapture leaves out page text by default. The class `mp-sensitive` keeps an element out of every capture. Mixpanel advises against Autocapture if you have a HIPAA business associate agreement with it.[^7]

Session Replay masks input and page text and blocks images and video by default, but clicks on masked elements are still recorded. It follows the SDK's opt-out.[^8]

To keep default properties such as `$referrer` from being sent, list them in `property_blacklist`.[^5] Which of all this needs consent in your region is your decision; Mixpanel leaves that responsibility with you.[^5]
