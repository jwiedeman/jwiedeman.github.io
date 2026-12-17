---
title: Consent and privacy
summary: Taboola documents no consent mode for its pixel, so load the base pixel and event calls only after the visitor agrees to advertising cookies; Taboola is IAB TCF vendor 42.
status: reviewed
checked: 2026-12-16
sources:
  - https://vendor-list.consensu.org/v3/vendor-list.json
  - https://www.taboola.com/policies/cookie-policy
  - https://www.taboola.com/policies/privacy-policy
  - https://developers.taboola.com/pixel/docs/shopify-cookie-banner-settings
  - https://developers.taboola.com/pixel/docs/submitting-first-party-data
  - https://developers.taboola.com/pixel/docs/codeless-conversions
order: 4
---

The Taboola Pixel sets advertising cookies (`t_gid`, `t_pt_gid`; see [cookies](doc:taboola/reference/click-id-and-cookies)) and uses them for targeting across sites. Where the law requires opt-in consent for that, such as under the EU ePrivacy rules, the pixel must wait for it.

Taboola's developer documentation does not describe a consent API, a "denied" mode or what the pixel does with a TCF consent string. Treat it as all-or-nothing:

1. List **Taboola** in your consent tool under advertising or marketing. Taboola Europe Limited is vendor 42 in the IAB Europe Global Vendor List, so TCF-based tools can show it by name.
2. Fire the base pixel and every event call only once advertising consent is granted. In GTM, use your consent tool's trigger or GTM's consent checks on the Taboola tags.
3. If a visitor refuses, send nothing from the browser. Conversions you need for billing or bidding can still go by [S2S](doc:taboola/setup/server-side) only if your legal basis covers it; Taboola leaves that to you.

Taboola's own troubleshooting assumes this: its codeless tool and testing tool both tell you to accept the cookie banner first, because a banner holding back the base pixel stops everything else.

## Shopify

The Taboola Pixel app sends events through Shopify's customer-privacy API. If Shopify's cookie banner is off for a region, or off at checkout, no events reach Taboola from it. Turn the banner on under **Settings → Customer privacy**, including **Show cookie banner in checkout**, or install a privacy app that replaces it.

## Personal data you choose to send

- **Hashed email** (`unified_id`): lowercase the address and hash it with SHA-256 before sending.
- **Demographics** (`demo`): only with the person's consent, and never for anyone under 18.

## Opt-out and retention

Taboola honors opt-outs through its own page, the NAI, DAA and EDAA tools, and Global Privacy Control signals. It keeps ad-serving data for at most 13 months after a user's last interaction, then de-identifies it.
