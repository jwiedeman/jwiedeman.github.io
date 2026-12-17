---
title: Consent and privacy
summary: Delay init() or use setOptOut() until consent, keep identity out of cookies with identityStorage, turn off IP capture, and choose the US or EU data center.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/sdks/analytics/browser/cookies-and-consent-management
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/reference
  - https://amplitude.com/docs/data/privacy-and-consent-implementation
  - https://amplitude.com/docs/get-started/cookies-and-consent-management
  - https://amplitude.com/docs/admin/security-and-privacy
order: 5
---

Amplitude does not ship a consent banner. Getting consent, and deciding how to classify its cookies in your policy, is your job.

## Do not create cookies before consent

The SDK can create its cookies as soon as `init()` runs, even if the visitor is opted out. If no cookie may exist before consent, do not call `init()` until the visitor agrees. Calls to `track()` made before `init()` are queued and sent once it runs.

```javascript
// on page load: nothing, or queued track() calls only
// in your consent tool's "accepted" callback:
amplitude.init("AMPLITUDE_API_KEY");
```

If the visitor later withdraws, call `amplitude.setOptOut(true)`. While opted out the SDK drops every event and starts no sessions; the flag is kept in identity storage. To remove the cookies themselves, delete `AMP_` and `AMP_MKTG_` plus the first 10 characters of the API key.

Amplitude ignores the browser's Do Not Track signal. Check it yourself and call `setOptOut(true)` if you want to honor it.

## Track without cookies

| `identityStorage` | Effect |
|---|---|
| `cookie` (default) | Shared across subdomains, kept 365 days (`cookieOptions.expiration`) |
| `localStorage` | No cookie; not shared across subdomains |
| `sessionStorage` | Forgotten when the tab closes |
| `none` | Nothing stored; every visit is a new device ID unless the person logs in |

Amplitude describes three consent models in its guide: track only with consent, track a minimal anonymous set without consent, or send consented and unconsented traffic to separate projects. Which is lawful for you is a legal question, not a technical one.

## IP addresses and other fields

By default the SDK sends `ip: "$remote"`, so Amplitude records the request's IP and derives location. Turn it off with `trackingOptions: { ipAddress: false }`. `language` and `platform` can be switched off the same way.

## Where data is stored

Organizations are created in the US or the EU data center. EU organizations must set `serverZone: "EU"` in the SDK and use the EU API hosts.

## Autocapture and replay

Element click events include the element's text. Exclude sensitive areas with Autocapture's options, or leave `elementInteractions` off. Session Replay has its own masking levels; review them before turning it on.

Deleting a person's data is covered in [data retention and deletion](doc:amplitude/admin/data-retention).
