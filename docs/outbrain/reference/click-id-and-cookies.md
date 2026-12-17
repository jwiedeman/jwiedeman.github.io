---
title: Click ID and cookies
summary: Outbrain's click ID reaches your page only if you add {{ob_click_id}} to the tracking parameters; the pixel relies on the obuid and dicbo_id cookies, plus a first-party cookie in some browsers.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.outbrain.com/help/advertisers/server2server-integrations/
  - https://www.outbrain.com/help/advertisers/how-does-outbrains-pixel-track-conversions/
  - https://www.outbrain.com/privacy/cookies/
  - https://www.outbrain.com/privacy/
---

## Click ID

Outbrain does not add a click ID to your landing URLs by default. To receive one, put the macro in the campaign's tracking parameters: [[fact:outbrain#click_macro]]. Each click then lands with a unique value. You need it for [server-to-server conversions](doc:outbrain/setup/server-side); the pixel does not.

Other parameters, such as UTM tags for GA4, go in the same tracking box.

## Cookies

From Outbrain's cookie notice, the advertising cookies the pixel and ads depend on:

| Name | Lasts | Purpose |
|---|---|---|
| `obuid` | 90 days | Outbrain's user ID, for tracking and personalized ads |
| `dicbo_id` | 30 days | Conversion attribution |
| `auid` | 90 days | Advertising ID on mobile devices |

Outbrain sets these only with consent where GDPR applies, or where the user has not opted out elsewhere. In some browsers, the pixel also sets a first-party cookie on your site to match conversions for up to 24 hours. You can turn that first-party cookie off in Amplify where the pixel is shown, at the cost of fewer tracked conversions. Outbrain does not name that cookie in its help pages.

Cookies named `zuid`, `zpb` and `zpbid` belong to Zemanta, the demand-side platform covered by Outbrain's separate DSP privacy policy, not to Amplify conversion tracking.

## Retention

Outbrain's privacy notice says user profile data is kept for no more than 90 days from the last interaction.
