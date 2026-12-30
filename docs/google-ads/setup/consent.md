---
title: Consent
summary: What each consent mode signal does to Google Ads conversions, remarketing and modeling, and what is lost when a visitor refuses.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/13802165
    quotes:
      - "No new cookies pertaining to advertising may be written."
      - "No existing first-party advertising cookies may be read."
      - "Remarketing in Google Ads, Display & Video 360, Search Ads 360"
      - "Using personal data for online advertising is disabled, including use cases supported by user_id and user-provided data"
      - "Both ad_user_data and ad_personalization need to be granted to enable personalized advertising in Google advertising platforms."
      - "bidding optimization in Google Ads based on Google Analytics conversions, when ad_user_data='denied'"
      - "causing conversion pings to be sent as cookieless pings"
      - "Ad-click information will only be used to approximate accurate traffic measurement."
  - url: https://support.google.com/google-ads/answer/10548233
    quotes:
      - "You have a daily ad click threshold of 700 ad clicks over a 7 day period, per country and domain grouping."
      - "They are no longer able to directly tie users' ad interactions to conversions."
      - "Modeled conversions will appear in the “Conversions” column"
      - "modeled conversion values will also appear in the “Conversion value” column"
      - "This data then makes its way into Google's bidding tools"
      - "Conversion modeling may still be available to advertisers blocking cookieless pings"
      - "our systems will be unable to generate advertiser-specific calibration factors"
      - "Consented users are typically 2-5x more likely to convert than unconsented users."
      - "our models enter training periods"
  - url: https://support.google.com/analytics/answer/17016975
    quotes:
      - "starting June 15, 2026, Google Analytics will transition to using Consent Mode (within Google Ads) as the single control for data"
      - "will only control the association of your Google Analytics sourced data with signed in user information for behavioral reporting"
      - "we will be updating how Google Analytics data is managed for ads personalization later in 2026"
      - "the Consent Mode ad_personalization setting will exclusively control if that data is used for personalization in your Ads account"
      - "More details and the exact dates for changes to ads personalization and IP address controls will be shared later this year."
  - url: https://developers.google.com/tag-platform/security/concepts/consent-mode?hl=en
    quotes:
      - "no data is transferred to Google at all"
      - "it provides an advertiser-specific model as opposed to a general model"
      - "Enhanced conversions: Hashed first party data"
  - url: https://www.google.com/about/company/user-consent-policy/
    quotes:
      - "end users in the European Economic Area, the UK and Switzerland"
      - "the collection, sharing, and use of personal data for personalization of ads"
      - "we may limit or suspend your use of the Google product and/or terminate your agreement"
  - url: https://support.google.com/google-ads/answer/13695607
    quotes:
      - "you must collect consent for use of personal data from end users based in the EEA and share consent signals with Google"
      - "If you maintain your own banner, implement consent mode v2."
      - "If you prevent your Google tags from loading until a user interacts with your consent banner, Google won't be able to verify user consent choices"
      - "If you set both parameters with conflicting values, personalization is disabled."
  - url: https://developers.google.com/tag-platform/security/guides/consent
    quotes:
      - "identifiers sent in network requests by Google Ads and Floodlight tags will be redacted"
      - "you can optionally elect to pass information about ad clicks through URL parameters across pages using URL passthrough"
      - "gtag('set', 'url_passthrough', true);"
      - "gtag('set', 'ads_data_redaction', true);"
      - "The outgoing link refers to the same domain as the current page's domain."
order: 4
---

Google Ads reads the same consent mode signals as every Google tag. How to set them, basic against advanced mode, and the default-then-update code are on [Google Analytics: consent](doc:google-analytics/setup/consent) and, for Tag Manager, [Google Tag Manager: consent](doc:google-tag-manager/setup/consent). This page covers what they do to Ads.

## What each signal does to Ads

| Signal denied | Effect in Google Ads |
|---|---|
| `ad_storage` | No new advertising cookies are written and existing ones are not read.[^1] The conversion can no longer be tied directly to the ad click[^2] |
| `ad_user_data` | No personal data is used for advertising: no [enhanced conversions](doc:google-ads/setup/enhanced-conversions)[^4] and no `user_id`. Conversions are sent without cookies, and bidding on conversions imported from GA4 is limited[^1] |
| `ad_personalization` | Remarketing in Google Ads, Display & Video 360 and Search Ads 360 gets no data[^1] |

Personalized ads need both `ad_user_data` and `ad_personalization` granted.[^1] For visitors in the European Economic Area, an older setup that sends only `ad_storage` and `analytics_storage` is therefore not enough for remarketing, and Google tells sites with their own banner to move to version 2.[^6] If the site also sets `allow_ad_personalization_signals`, the stricter of the two wins.[^6]

## Where Google requires it

Google's EU user consent policy covers visitors in the European Economic Area, the UK and Switzerland. You must obtain their consent for cookies where the law requires it, and for using personal data to personalize ads. Google can limit or suspend your use of the product if you do not comply.[^5] For the European Economic Area, Google also requires the consent signals themselves if you want to keep measurement and remarketing.[^6]

That is Google's contract, not the law. Which laws apply to your visitors is a separate question; see [consent mode v2](doc:concepts/consent-and-privacy/consent-mode-v2).

## GA4 links follow Ads consent

Since June 15, 2026, consent mode alone decides whether the Google Analytics tag collects advertising cookies and IDs. The Google signals switch in GA4 now affects only GA4's own reports.[^3] Turning it off no longer keeps data out of a linked Ads account.

Google also announced that later in 2026 `ad_personalization` alone would decide whether linked GA4 data can be used for personalization in Ads. The announcement still gave no exact date when we read it.[^3]

## Modeled conversions

Where consent is missing, Google estimates the conversions it could not observe. The estimates are mixed into the **Conversions** and **Conversion value** columns, and bidding uses them.[^2]

- **There is a minimum.** Google's threshold is 700 ad clicks over 7 days for each country and domain grouping, followed by a training period.[^2] Below it, do not expect consent mode to fill the gap.
- **Basic mode gets a weaker model.** Nothing is sent after a refusal, so Google uses a general model rather than one built from your data.[^4] The same applies if you block the cookieless pings.[^2]
- **Refusers buy less.** Google says people who consent are typically two to five times more likely to convert.[^2] If half your visitors refuse, do not expect modeling to double your conversions.

Advanced mode gives Ads fuller data; basic mode sends nothing before consent. That choice belongs to whoever is responsible for privacy, not to the ads team.

## Two optional settings

| Setting | With `ad_storage` denied |
|---|---|
| `url_passthrough` | Carries the click ID from page to page in the address, on links within the same domain, instead of a cookie[^7] |
| `ads_data_redaction` | Removes click IDs from what the Ads tags send.[^7] Without it, the page address still goes to Google with any click ID in it[^1] |

These settings operate at different points. Both are configured with `gtag('set', ...)`.[^7] Check them separately during a test visit.

| Question | Where to look |
|---|---|
| Did the click ID travel to the next page? | Inspect the destination of an internal link on the same domain.[^7] |
| Did an advertising cookie appear? | Inspect storage in the same browser session after the choice.[^1] |
| Was a click ID sent to Ads? | Inspect the actual outgoing Ads request, including any page address it carries.[^1][^7] |

An ID in the address bar alone cannot answer all three questions. Compare with the [landing page test](doc:google-ads/setup/install#4-check-it) when investigating a redirect.
