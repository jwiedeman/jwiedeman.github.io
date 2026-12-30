---
title: Consent
summary: Tell Google's tag what the visitor agreed to with consent mode. Set defaults before the tag loads, then update them when the visitor chooses.
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/security/guides/consent
    quotes:
      - "call the gtag('consent', 'default', ...) command on every page of your site before any commands that send measurement data"
      - "specify wait_for_update along with a millisecond value to control how long to wait before data is sent"
      - "Since consent mode doesn't save consent choices, update the consent status as soon as a user interacts"
      - "persist their choice and call the update command accordingly on subsequent pages"
      - "Make sure that consent updates are tracked on the page where they occur, before any page transition."
      - "many sessions with consent could be missing a session_start event"
      - "By default, no consent mode values are set."
      - "sets the default for all visitors not covered by another region-specific command"
      - "specify a region (according to ISO 3166-2)"
      - "Don't use gtag('consent','update',...) methods instead of updateConsentState."
  - url: https://developers.google.com/tag-platform/security/concepts/consent-mode?hl=en
    quotes:
      - "you prevent Google tags from loading until a user interacts with a consent banner"
      - "when the user doesn't consent, no data is transferred to Google at all"
      - "While consent is denied, the Google tags send measurements without cookies."
      - "Enables storage, such as cookies (web) or device identifiers (apps), related to analytics"
      - "Enables storage, such as cookies (web) or device identifiers (apps), related to advertising."
      - "Sets consent for sending user data to Google for online advertising purposes."
      - "Sets consent for personalized advertising."
      - "Many CMPs handle sending the consent state to Google."
  - url: https://support.google.com/analytics/answer/9976101
    quotes:
      - "Consent mode does not provide a consent banner or widget. Rather, it interacts with it."
      - "The default behaviors work as if all consent options are granted"
      - "In Google Analytics full page URL is collected"
      - "may include the following information: user agent, screen resolution, IP address"
      - "If an advertiser sets other fields, such as user_id and custom dimensions, they will be sent normally."
      - "No Analytics cookies are set, accessed, or read from the device."
      - "Note that Google Analytics does not store or log IP addresses."
      - "When your users deny consent with a consent solution that uses the TCF, Google Analytics properties aren't able to model data"
      - "you will not get modeled data in your Google Analytics property"
  - url: https://support.google.com/analytics/answer/11161109
    quotes:
      - "at least 1,000 events per day with analytics_storage='denied' for at least 7 days"
      - "at least 1,000 daily users sending events with analytics_storage='granted' for at least 7 of the previous 28 days"
      - "Consent mode is enabled across all pages of your sites"
      - "doesn't guarantee eligibility"
      - "To see modeled data in your reports, choose the Blended reporting identity"
      - "Data export, for example, BigQuery export"
      - "if there isn't enough consented traffic to inform the model, then events triggered by users who decline consent aren't reported"
  - url: https://support.google.com/analytics/answer/14275483
    quotes:
      - "In Admin, under Data collection and modification, click Consent settings."
      - "It may take 48-72 hours for the notifications to update."
      - "you take no action, only end users outside the EEA will be included in audiences used by your linked advertising products"
  - url: https://support.google.com/analytics/answer/17016975
    quotes:
      - "starting June 15, 2026, Google Analytics will transition to using Consent Mode (within Google Ads) as the single control for data"
      - "the Google Signals setting in Google Analytics admin and the Google Signals API will only control the association"
      - "will be encrypted and flow to your linked Google Ads account"
      - "the exact dates for changes to ads personalization and IP address controls will be shared later this year"
  - url: https://support.google.com/analytics/answer/12017362
    quotes:
      - "all IP lookups are performed on EU, Switzerland, or UK-based servers"
      - "If you disable this data collection, Analytics does not collect the following data: City Latitude (of city)"
      - "Device brand Device model Device name Operating system minor version Platform minor version Screen resolution"
      - "modeled-conversion volume is significantly reduced for that region"
  - url: https://support.google.com/analytics/answer/13544947
    quotes:
      - "When you create a new property, email data redaction is on by default."
      - "Data redaction evaluates event data for email addresses on a best-effort basis."
  - url: https://developers.google.com/tag-platform/security/guides/privacy
    quotes:
      - "window['ga-disable-GA_MEASUREMENT_ID'] = true;"
      - "it will first check if this property is set, and will take no action if the value is set to true"
      - "The window property must be set before any calls to gtag() are made, and it must be set on each page"
  - url: https://developers.google.com/tag-platform/security/guides/consent-debugging
    quotes:
      - "Whether your website sets the correct default consent state before any tags fire."
      - "Whether your website updates consent states correctly after visitors grant or deny consent."
  - url: https://support.google.com/analytics/answer/13504892
    quotes:
      - "will report (not set) for sessions where the automatically collected event session_start is missing"
  - url: https://developers.google.com/analytics/blog/2023/bigquery-vs-ui
    quotes:
      - "BigQuery dataset will contain cookieless pings collected by GA and each session will have a different user_pseudo_id"
  - url: https://support.google.com/analytics/answer/13965727
    quotes:
      - "Beginning June 15, 2026, Google Analytics transitioned to using Consent Mode (within Google Ads) as the single control for this data."
order: 8
---

Consent mode is not a banner. It is the message your banner sends to Google's tag.[^3] You still need a banner or consent platform, and a decision about which law applies to you. For the idea behind it, see [consent mode v2](doc:concepts/consent-and-privacy/consent-mode-v2).

## Basic or advanced

Google describes two ways to use it:[^2]

| | Basic | Advanced |
|---|---|---|
| Before a choice | Tag does not load | Tag loads, with storage denied if you set that default |
| After refusal | Nothing is sent | Events are sent without cookies |
| GA4 can estimate refusers | No[^3] | Yes, with [enough traffic](#modeled-data)[^4] |
| Main risk | Those visits are lost completely | Data about people who refused still reaches Google |

Advanced gives fuller reports. Basic is easier to defend. Whether requests after a refusal are lawful is a legal question, so decide with whoever is responsible for privacy, not by default.

## The signals

Each is `granted` or `denied`:[^2]

| Signal | Controls |
|---|---|
| `analytics_storage` | Analytics cookies |
| `ad_storage` | Advertising cookies |
| `ad_user_data` | Sending user data to Google for advertising |
| `ad_personalization` | Personalized ads |

The last three govern advertising. If you link GA4 to Google Ads and do not send them, visitors from the European Economic Area are left out of your ad audiences.[^5] Since June 15, 2026 the ads consent signals alone decide whether advertising cookies and IDs are collected.[^13] Turning off Google signals in GA4 no longer does it.[^6]

## Set it up

Many consent platforms do this for you.[^2] If you write it yourself, this must run on every page, **before** the Google tag:[^1]

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });
</script>
```

`wait_for_update` gives a slow banner that many milliseconds to report an earlier choice.[^1] When the visitor chooses:

```javascript
gtag('consent', 'update', {
  analytics_storage: 'granted',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
```

Inside Google Tag Manager, do not use this command. Use a consent template from its gallery, or the `updateConsentState` API in a template of your own.[^1]

Google does not remember the answer. Store it yourself and send the `update` on every later page. Send it on the page where the choice was made, before the visitor moves on. Otherwise sessions can lose their `session_start` event,[^1] and their source is then reported as `(not set)`.[^11]

To deny only where a banner is shown, add `region`, and set a general default for everyone else:[^1]

```javascript
gtag('consent', 'default', { analytics_storage: 'denied', region: ['ES', 'FR', 'DE'] });
gtag('consent', 'default', { analytics_storage: 'granted' });
```

The sample is shortened: list every region your policy covers, and set all four signals. Do not rely on Google to deny by default. If you set nothing, no consent values apply,[^1] and the tag works as if everything were granted.[^3]

## What is sent after a refusal (advanced)

Events still go to Google with the page address, browser and screen size, but no cookie is set or read. Any `user_id` or custom dimension you set is sent as normal.[^3] These events also appear in the [BigQuery export](doc:google-analytics/setup/bigquery-export), where each session gets a new visitor ID.[^12]

## Modeled data

With advanced mode on every page, GA4 can estimate the behavior of people who refused. It needs at least:[^4]

- 1,000 events a day with `analytics_storage` denied, for 7 days, and
- 1,000 daily users with it granted, for 7 of the last 28 days.

Meeting the numbers does not guarantee it. The estimates appear only with the **Blended** [reporting identity](doc:google-analytics/setup/user-id#choose-how-people-are-counted), and never in BigQuery.[^4] If your consent platform signals refusals through the IAB's TCF framework, there is no modeling at all.[^3] Where there is too little data to model, GA4 reports leave out the events of people who refused.[^4]

## Check it

1. Connect your site in [Tag Assistant](https://tagassistant.google.com) and look at the consent state of each event. The default must come before any tag fires, and the update after your click.[^10]
2. Start in a fresh browser profile **before** opening the site. Decline analytics storage, then inspect cookies in that same profile. Check that the tag did not create a new `_ga` cookie.[^2]
3. In GA4, **Admin → Data collection and modification → Consent settings** shows which signals arrive. Changes can take 48 to 72 hours to show there.[^5]

### Test each choice separately

Use a separate clean session for each row. These checks assume analytics storage starts denied. They cover the Google tag only.[^2][^10]

| Test | What to inspect |
|---|---|
| Leave the banner untouched | Confirm the tag is blocked in basic mode or starts with storage denied in advanced mode. |
| Decline analytics | Check both cookies and network traffic. In advanced mode a cookieless request can occur while storage remains denied. |
| Allow analytics | Check the consent state on the next event and verify that the update happened before that event. |

If the refusal test shows a cookie, record when it first appeared. A cookie written before the banner choice points to a different ordering problem from one first written after the refusal. Opening a new private session after clicking would erase the evidence you need to compare.

## Other privacy settings

- **IP addresses.** GA4 derives location from them and says it does not store them.[^3] For EU, UK and Swiss visitors that happens on servers there.[^7] Google has announced that IP addresses will be passed, encrypted, to linked Google Ads accounts; it had not given a date when this page was checked.[^6]
- **Location and device detail** can be turned off by region in Admin. City, device model and screen size then disappear for that region, and far fewer conversions are modeled there.[^7]
- **Email redaction** is on by default for new properties. It is best effort,[^8] so fix [personal data in URLs](doc:concepts/consent-and-privacy/pii-exposure) at the source.
- **Full opt-out.** Set `window['ga-disable-G-XXXXXXX'] = true` before the tag loads, on every page.[^9]
