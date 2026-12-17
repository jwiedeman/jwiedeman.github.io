---
title: Consent
summary: What consent mode signals and publisher consent strings do to Floodlight measurement and DV360 remarketing.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/google-ads/answer/13802165
  - https://support.google.com/displayvideo/answer/7562276
  - https://support.google.com/displayvideo/answer/9188083
  - https://support.google.com/campaignmanager/answer/14217426
order: 3
---

Two sets of consent reach DV360: your visitors' choices on your own site, which govern Floodlight, and the choices of people on publishers' sites, which govern where and how ads are served.

## On your site

Floodlight runs in the Google tag, so it obeys the same consent mode signals as Google Ads and GA4. How to send them is on [Google Analytics: consent](doc:google-analytics/setup/consent) and [Google Tag Manager: consent](doc:google-tag-manager/setup/consent).

| Signal denied | Effect on Floodlight and DV360 |
|---|---|
| `ad_storage` | No `_gcl_dc` or other advertising cookie is written or read, so the click cannot be joined to the conversion directly |
| `ad_user_data` | No customer data for enhanced conversions |
| `ad_personalization` | Visitors are not added to DV360 remarketing lists |

The base tag setting `allow_ad_personalization_signals: false` turns off remarketing data for everyone, whatever they chose. Use it if you do not run remarketing at all.

Custom Floodlight variables (`u1`, `u2` …) must never hold personal data; Google's tag documentation says so explicitly.

## On publishers' sites

When a publisher signals that the visitor refused consent, the exchange serves limited ads. Click trackers then carry `ltd=1`, and DV360 does not add a `dclid`, so those clicks reach your site without a click ID. Floodlight also accepts an `npa` value for non-personalized ads, and `tag_for_child_directed_treatment` for children's content.

For the general picture of consent signals across Google's tags, see [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2).
