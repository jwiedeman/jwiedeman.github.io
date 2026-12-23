---
title: Consent
summary: What consent mode signals and publisher consent strings do to Floodlight measurement and DV360 remarketing.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/13802165
    quotes:
      - "In Google Analytics full page URL is collected, may include ad-click information in URL parameters"
      - "No new cookies pertaining to advertising may be written"
      - "No existing first-party advertising cookies may be read"
      - "Full page URL is collected, may include ad-click information in URL parameters (e.g., GCLID / DCLID). Ad-click information will only be used to approximate accurate traffic measurement"
      - "Remarketing in Google Ads, Display & Video 360, Search Ads 360"
      - "Using personal data for online advertising is disabled, including use cases supported by user_id and user-provided data"
      - "Both ad_user_data and ad_personalization need to be granted to enable personalized advertising"
      - "The ad_user_data consent type is required for measurement use cases, such as enhanced conversions and tag-based conversion tracking"
      - "ad-click identifiers (e.g., GCLID / DCLID) in consent and conversion pings are redacted"
  - url: https://support.google.com/displayvideo/answer/7562276
    quotes:
      - "please ensure that you're providing users with clear and comprehensive information about data collection, and obtaining consent where legally required"
      - "When you set the parameter's value to false, it will disable the usage of the data for personalized ads"
      - "add the highlighted gtag('set') command to your Google tag above the gtag('js') command"
      - "You must not pass any data that Google Marketing Platform could use or recognize as personally-identifiable information"
      - "In the EEA countries, if this value is missing or unpopulated, this field will default to 1"
      - "this particular request may come from a user who wishes to opt-out of remarketing"
  - url: https://support.google.com/campaignmanager/answer/9182069
    quotes:
      - "DCLID also isn't available on click trackers where the publisher has indicated a lack of consent (ltd=1) and is serving limited ads"
  - url: https://support.google.com/displayvideo/answer/9634508
    quotes:
      - "On GDPR Inventory with no indication of user consent, Display & Video 360 applies a Limited ads treatment"
      - "inventory in the EEA, the UK, and Switzerland with no indication of GDPR applicability"
      - "Limited ads: This disables the collection, sharing, and use of personal data for ads personalization and other features that require the use of a local identifier"
      - "End user grants Google consent to: Store and/or access information on a device (Purpose 1) Create a personalized ads profile (Purpose 3) Select personalized ads (Purpose 4)"
      - "they do still use user identifiers for purposes like frequency capping and aggregated ad reporting"
      - "If the requirements for personalized ads are not met for GDPR Inventory, Display & Video 360 will bid on non-personalized ads when all of the following criteria are met: Google has consent to: Store and/or access information on a device (Purpose 1)"
      - "Display & Video 360 only serves ads with third-party technologies when all vendors meet the following criteria"
  - url: https://developers.google.com/tag-platform/security/guides/consent
    quotes:
      - "ad click identifiers sent in network requests by Google Ads and Floodlight tags will be redacted"
order: 3
---

Two sets of consent reach DV360. Your visitors' choices on your own site govern Floodlight. The choices of people on publishers' sites govern where and how your ads are served.

## On your site

Floodlight runs in the Google tag, so it follows the consent mode signals. Google leaves it to you to inform visitors and get consent where the law requires it.[^2] How to send the signals is on [Google Tag Manager: consent](doc:google-tag-manager/setup/consent), and what they mean is on [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2).

| Signal denied | Effect[^1] |
|---|---|
| `ad_storage` | No advertising cookie is written, and existing first-party ones are not read. The page address, which can include a `dclid`, is still collected, but used only to approximate traffic |
| `ad_user_data` | No customer data for advertising, so no enhanced conversions |
| `ad_personalization` | DV360 remarketing gets no data |

Personalized ads need both `ad_user_data` and `ad_personalization`. To keep click IDs out of the requests as well, set `ads_data_redaction` to `true`, which removes them from Google Ads and Floodlight requests when `ad_storage` is denied.[^5] Google Analytics still collects the full page address.[^1]

If you do not run remarketing at all, turn it off for everyone with `gtag('set', 'allow_ad_personalization_signals', false)` above the `js` command.[^2]

Two more Floodlight points. Custom variables (`u1`, `u2` …) must never hold personal data. And a single tag can carry `npa`, which marks someone who may not want remarketing: if you leave it out, Floodlight treats visitors in EEA countries as if it were set.[^2] It is one of the [custom fields](doc:display-video-360/reference/events#inside-dc_custom_params).

## On publishers' sites

For ad space covered by the GDPR, or in the EEA, the UK or Switzerland, DV360 reads the publisher's consent string (IAB TCF) and bids in one of three ways:[^4]

| The person's consent for Google | DV360 buys |
|---|---|
| None indicated | Limited ads: no personal data for personalization, and no feature that needs a local identifier |
| Storage (purpose 1), but not everything personalized ads need | Non-personalized ads. Identifiers are still used for frequency caps and aggregated reports |
| Storage and personalized ads (purposes 1, 3 and 4) | Personalized ads |

The last two also depend on other purposes and on the exchange having a legal basis.[^4]

Two effects are easy to mistake for faults:

- **Clicks without a `dclid`.** Click trackers on limited ads carry `ltd=1` and get no click ID.[^3]
- **Creatives that do not serve.** If a creative includes third-party technology, every vendor in it must meet the consent framework's conditions, or DV360 will not serve it on that space.[^4]
