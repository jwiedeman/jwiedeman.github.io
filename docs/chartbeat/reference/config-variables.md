---
title: Configuration variables
summary: Every documented _sf_async_config setting for Chartbeat's web snippet, with its type, default and limits; only uid and domain are required.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/configuration-variables
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/subscriber-engagement
  - https://help.chartbeat.com/hc/en-us/articles/4404408150171-June-2022-Change-in-scope-of-Chartbeat-s-first-party-cookies-on-customer-websites
---

Set these on `_sf_async_config` before `chartbeat.js` loads.

| Variable | Type | Default | Limit | Purpose |
|---|---|---|---|---|
| `uid` | integer | none | 3 to 6 digits | **Required.** Organization account ID |
| `domain` | text | none | | **Required.** Site ID in your account |
| `sections` | text | none | 10 per page, 63 characters each | Comma-separated sections. Avoid the `\|` character |
| `authors` | text | none | 10 per page, 63 characters each | Comma-separated authors. Use `""` when there is none |
| `useCanonical` | boolean | `false` | | Take the page path from the canonical link |
| `useCanonicalDomain` | boolean | `false` | | Take the domain from the canonical link too |
| `path` | text | none | | Custom page path, only if you cannot use canonical links |
| `title` | text | `document.title` | 100 characters | Override the page title |
| `type` | text | none | 64 characters | One content type, such as `video page`, for Advanced Queries and Data Lab |
| `sponsorName` | text | none | 64 characters | One sponsored-content campaign name |
| `pageVariantID` | text | reported as "Default" | 64 characters | Which version of a page this is, used by Journeys |
| `mobileApp` | boolean | `false` | | Set in app web views to separate app users. An add-on |
| `noCookies` | boolean | `false` | | Run without cookies. See [consent](doc:chartbeat/setup/consent) |
| `cookieDomain` | text | root domain | | Keep cookies on a subdomain instead of the root domain |
| `alias` | text | none | | The URL as linked from your homepage, when it differs from the page path. Fixes missing Heads Up Display pins |
| `pingServer` | text | | | Set to `'pong.chartbeat.net'` to route traffic through Chartbeat's EU proxy, which removes identifying IP data inside the EU |
| `flickerControl` | boolean | | | Part of the headline-testing setup; `false` in the standard snippet |

Pages with a custom scrolling container also need a scroll-element setting and the attribute `data-cb-scroll-element="1"` on that container, so scroll depth is measured.

## Subscriber status

Not a `_sf_async_config` field. Declare `_cbq` and push the visitor type after the configuration:

```js
var _cbq = window._cbq = (window._cbq || []);
_cbq.push(['_acct', 'paid']); // 'anon' guest, 'lgdin' registered, 'paid' subscriber
```

From Chartbeat's docs; not run. Dashboards can then be split by visitor type.
