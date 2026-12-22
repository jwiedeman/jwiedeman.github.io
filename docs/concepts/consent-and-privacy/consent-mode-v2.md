---
title: "Google consent mode"
group: "Consent"
order: 2
terms: ["consent mode", "Consent Mode"]
summary: "Consent mode passes a visitor's cookie choice to Google's tags. What the signals switch off, what Google still receives after a refusal, and who has to send them."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/tag-platform/security/concepts/consent-mode?hl=en
    quotes:
      - "Consent mode allows web and app developers to adjust tag and app SDK behavior based on user consent choices."
      - "you can implement a consent banner or other custom consent solution, or use a Consent Management Platform (CMP)"
      - "Tags and SDKs for the following Google products contain built-in consent checks"
      - "Enables storage, such as cookies (web) or device identifiers (apps), related to advertising."
      - "Sets consent for sending user data to Google for online advertising purposes."
      - "Sets consent for personalized advertising."
      - "Enables storage, such as cookies (web) or device identifiers (apps), related to analytics"
      - "when the user doesn't consent, no data is transferred to Google at all – not even the consent status"
      - "While consent is denied, the Google tags send measurements without cookies."
      - "as it provides an advertiser-specific model as opposed to a general model"
      - "Full page URLs are collected, including ad-click information in URL parameters (e.g., GCLID / DCLID)"
      - "Ads products truncate IP addresses at collection."
      - "Personal data collection for online advertising is disabled, including: user_id Enhanced conversions: Hashed first party data"
      - "Functional information (such as headers added passively by the browser): Timestamp User Agent Referrer"
      - "Random number generated on each page load"
      - "Ad-click identifiers (e.g., GCLID / DCLID) in consent and key event pings are redacted."
      - "The gcs parameter is used to transmit the ad_storage and analytics_storage parameters"
      - "The gcd parameter is always sent to Google services, regardless of whether consent mode is activated or not."
      - "No existing advertising cookies or device identifiers may be read."
      - "If you create tags that don't have built-in consent checks, you can add checks in Tag Manager"
      - "Won't read or write first-party analytics cookies or app identifiers."
      - "Enables storage that supports the functionality of the website or app"
      - "Personalized advertising is disabled, the following features won't receive data: Remarketing in Google Ads"
  - url: https://developers.google.com/tag-platform/security/guides/consent
    quotes:
      - "Consent mode was updated in November, 2023 and now contains two additional parameters."
      - "By default, no consent mode values are set."
      - "Since consent mode doesn't save consent choices, update the consent status as soon as a user interacts with your consent management solution."
      - "The order of the code here is vital. If your consent code is called out of order, consent defaults won't work."
      - "set ads_data_redaction to true"
      - "many sessions with consent could be missing a session_start event"
      - "It is best practice to scope the default consent settings to the regions where you are surfacing consent banners to your visitors."
      - "gtag commands are queued after all other pending messages and may not be processed before the next event begins."
  - url: https://www.google.com/about/company/user-consent-policy-help/
    quotes:
      - "you need to pass through end-user consent choices to Google (e.g. via consent mode or TCF)"
      - "Google's publishers are required to adopt a Google-Certified CMP when serving personalized ads to users in the EEA, the UK and Switzerland."
      - "including suspension of audience functionalities including ad personalization (e.g. remarketing) and conversion measurement capabilities for advertisers"
      - "we do not have an expectation for advertisers to send a verified consent signal to Google for UK or Swiss traffic"
      - "this obligation will apply, for example, to the use of IP addresses for ads personalization or ads measurement, or fingerprinting for ads personalization or ads measurement"
      - "Beginning in August 2026, Google will begin launching its IP-based ads measurement and ads personalization solutions in these regions."
      - "Our reviewers visit a website or app as a user would visit it"
      - "Adopting any of these CMPs does not guarantee compliance with Google's EU user consent policy"
---

Consent mode is a message, not a banner. Your [cookie banner](doc:concepts/consent-and-privacy/cookie-consent) asks the question; consent mode tells Google's tags the answer, and they change what they store and send.[^1] Installing it does not make a site lawful, and it does nothing to a Meta or TikTok tag unless you connect that tag yourself.[^1]

## The four signals

Each is `granted` or `denied`.[^1] Three more types cover other storage, such as language settings and security, and are left out here.[^1]

| Signal | When denied |
|---|---|
| `analytics_storage` | Analytics cookies are not read or written |
| `ad_storage` | Advertising cookies are not read or written |
| `ad_user_data` | User ID and the hashed customer data in [enhanced conversions](doc:concepts/tracking/enhanced-conversions) are not collected for advertising |
| `ad_personalization` | Remarketing gets no data |

The last two were added in November 2023, and that is all "v2" means.[^2] A site that sends only the two storage signals is still on the old version.

## Basic or advanced

**Basic:** Google's tags do not load until the visitor agrees. After a refusal Google receives nothing, not even the refusal.[^1]

**Advanced:** the tags load at once and, while consent is denied, send measurements without cookies. In return, Google estimates the missing conversions from your own data instead of a general model.[^1]

"Without cookies" is not "without data". With `ad_storage` denied, Google's ad tags still send the full page address, including any click ID. The IP address is truncated when it arrives. The pings can also carry the time, browser and referrer, and a random number made for each page load.[^1] So anything [personal in the page address](doc:concepts/consent-and-privacy/pii-exposure) goes too. Setting `ads_data_redaction` to `true`[^2] removes the click IDs.[^1]

Google does not say which mode is lawful where you are. The [ePrivacy Directive](doc:concepts/compliance/eprivacy-directive) covers more than cookies, so have whoever is responsible for privacy choose. Basic is the easier one to defend; advanced loses less measurement.

## Who has to send the signals

This is a Google contract rule, separate from the law.[^3]

- **Advertisers** who use Google tags or audiences with visitors from the EEA must pass on their consent choices, through consent mode or the ad industry's Transparency and Consent Framework (TCF). Google does not expect the signal for UK or Swiss visitors, though its policy still requires consent from them.
- **Publishers** who show personalized Google ads in the EEA, the UK or Switzerland must use a consent platform that Google has certified.

The policy covers more than cookies. In the EEA and the UK, Google says, it also applies to IP addresses and fingerprinting used for ads. Google planned to start using IP addresses for ads there and in Switzerland from August 2026.[^3]

Google audits sites by visiting them. If a problem is not fixed, it can suspend remarketing and conversion measurement on the account. Using a listed consent platform does not guarantee a pass.[^3]

## Mistakes that break it

- **The default comes too late.** It has to run before the Google tag, or it does not work.[^2]
- **No default at all.** Consent mode sets no values by itself.[^2]
- **The choice is forgotten.** Consent mode does not store it. Your banner must save it and send an `update` on every later page.[^2]
- **The update waits for the next page.** Send it on the page where the visitor chose, or Analytics can lose the start of the session.[^2]
- **The commands sit in a Tag Manager Custom HTML tag.** They join the back of the queue, and the next event may begin first.[^2] Use a consent template instead.
- **Everyone is denied by default.** Google advises limiting the default to regions where you show a banner.[^2] A visitor who never sees a banner can never grant consent.

## See what was sent

Open the browser's network panel, choose a request to Google and find `gcs` in its address. It carries the `ad_storage` and `analytics_storage` choices. `gcd` covers all the signals, but it is sent even without consent mode, so finding it proves nothing.[^1] Then [test the whole site before consent](doc:concepts/consent-and-privacy/tracking-without-consent), because consent mode governs only the tags that listen to it.

The code and menu steps are in [Tag Manager consent](doc:google-tag-manager/setup/consent) and [Google Analytics consent](doc:google-analytics/setup/consent), which also has the traffic needed for modeled data.
