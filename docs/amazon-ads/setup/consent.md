---
title: Consent and country code
summary: Every Amazon Ad Tag and Events API event needs a country code or it is dropped, and EEA and UK events also need one consent signal, sent with Amazon's consent library, a TCF or GPP string, or the GTM template.
status: proven
checked: 2026-12-30
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/country-code-and-consent.md
    quotes:
      - "Without a valid country code Amazon cannot determine the legal origin of the request and your data will not be processed."
      - "in ISO 3166 two-letter uppercase format"
      - "A consent signal is additionally required for the European Economic Area (EEA) and the UK."
      - "Only ACS signals with EnableAdStorage and amznUserData granted can be processed in the EEA."
      - "Do not send multiple consent signals. If more than one is provided, Amazon Ads uses TCF and ignores ACS."
      - "all settings default to DENIED until the user interacts with the CMP and consent is updated via amznConsent"
      - "Load the Amazon Consent library (amzn-consent.js) before the AAT script (amzn.js)"
      - "Transparency and Consent Framework (TCF), by the IAB | Recommended |"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag.md
    quotes:
      - "Country information inside the TCF signal does not satisfy the country code requirement. The same applies to GPP"
      - "To send country code and consent through GTM, activate the Amazon Consent section within the template."
  - url: https://c.amazon-adsystem.com/aat/amzn-consent.js
    quotes:
      - "COOKIE_NAME:amzn_consent,COOKIE_TTL_MS:24192e5"
      - "CONSENT_CHANGE_EVENT:amznConsentChange"
      - "document.cookie=`${this.cookieName}=${encodeURIComponent(e)}; expires=${o.toUTCString()}"
  - url: https://raw.githubusercontent.com/amzn/ads-pao-amznjs-gtm-template/main/README.md
    quotes:
      - "If ad_storage or ad_user_data consent is denied, the tag will not fire."
      - "Country code is always required for Amazon to process your data"
      - "Amazon User Data — consent for user data processing. Accepted values: GRANTED, DENIED, true, false"
      - "enable TCFv2 to pass consent signals (GDPR applicability, consent string, personal data flag) with your events"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/privacy-and-security.md
    quotes:
      - "Events without consent signals from UK/EEA users are rejected."
      - "Events with DENIED consent are accepted but not used for personalized advertising or measurement."
      - "AAT reads the TCF consent string from the CMP via the IAB TCF API"
      - "AAT reads the GPP string from the CMP via the IAB GPP API."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/05-consent-uk-eea.md
    quotes:
      - "tcf and gpp are plain strings, not objects."
      - "There is no consent.countryCode."
      - "A misspelled or non-existent consent key returns 207 with an empty error[], and all four consent keys come back null."
      - "That is a fabricated legal record with your name on it."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/events-api.md
    quotes:
      - "Events marked for limited data use will not be processed."
      - "dataProcessingOptions: {options: LIMITED_DATA_USE}"
  - url: https://ppc.land/amazon-ads-consent-deadline-is-june-30-your-data-wont-work-after-that/
    quotes:
      - "An enforcement deadline of June 30, 2026 applies."
      - "the advertiser must immediately cease processing and sharing that data and notify Amazon in writing as soon as possible"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/faq.md
    quotes:
      - "Events without a country code are rejected server-side."
order: 4
---

Amazon applies two rules to data from the tag and the API:

1. **Every event needs a country code**, wherever the visitor is: two uppercase letters for the country whose law applies, such as `US` or `GB`. Without it the event is not processed.[^1]
2. **EEA and UK events also need a consent signal.**[^1] Without one they are rejected.[^5] PPC Land reported 30 June 2026 as the enforcement date.[^8]

A US-only site therefore still has work to do. And because the rejection happens on Amazon's servers,[^9] a missing code looks fine in the browser.

## Choose one signal

| Signal | Use it when |
|---|---|
| IAB TCF string | Your banner is a TCF-registered consent platform. Amazon recommends it[^1] |
| GPP string | Your platform produces GPP |
| Amazon Consent Signal (ACS) | You have your own banner, or a platform without TCF |

Send one. If several arrive, Amazon uses TCF and ignores ACS.[^1] The country inside a TCF or GPP string does not count as the country code, so send the code as well.[^2]

ACS has two parts: ad storage, for advertising cookies, and user data, for using personal data in ads. In the EEA, Amazon processes an event only if both are granted.[^1]

## On the page: the consent library

Load `amzn-consent.js` before the tag's base code. Until you build a signal, everything counts as denied.[^1]

```html
<script src="https://c.amazon-adsystem.com/aat/amzn-consent.js"></script>
<script>
  // ACS from your own banner
  window.amznConsent()
    .setCountryCode('GB')
    .setEnableAdStorage(true)
    .setEnableUserData(true)
    .build();

  // or, with a TCF platform:
  // window.__tcfapi('getTCData', 2, function (tcData) {
  //   window.amznConsent().setCountryCode('FR').setTcf(tcData.tcString).build();
  // });
</script>
```

Not run. The `true` values must come from the visitor's choice, never be hard-coded. `setGpp()` does the same job for a GPP string. The tag can also read a TCF or GPP platform on the page by itself,[^5] but you still have to supply the country code.[^2]

The library's code stores the result in a first-party cookie, `amzn_consent`, that expires after 28 days, and announces changes with an `amznConsentChange` event.[^3] Two consequences follow. A banner that remembers its answer for a year has to call `build()` again on later visits, not only when the visitor clicks. And if your consent platform blocks the cookie, the choice does not survive to the next page.

Using this library also changes how ad clicks are remembered. See [when the click cookie is not used](doc:amazon-ads/reference/cookies#when-the-click-cookie-is-not-used).

## In Google Tag Manager

Amazon's template stays silent while GTM consent mode denies `ad_storage` or `ad_user_data`.[^4] That stops the tag, but it does not give Amazon a country code or a signal when the tag does fire. To send them:

1. In the tag, open **Amazon Consent** and tick **Enabled**.
2. Fill in **Country Code**. It is always required.[^4]
3. Map your platform's answer to **Amazon Ad Storage** and **Amazon User Data**.[^4] Or enable **TCFv2** and pass the TCF string.[^4]

## From the server

In the [Events API](doc:amazon-ads/setup/server-side), `countryCode` sits on the event itself and the signal goes in `consent`, as `tcf`, `gpp` or `amazonConsent`. This is easy to get wrong without noticing:[^6]

- `tcf` and `gpp` are plain strings. An object there fails the whole batch with an empty error list.
- A country code inside `consent` is ignored.
- A misspelled key returns success and records no consent. Compare the `consent` object echoed in the response with what you sent.

Events sent with consent denied are accepted and then not used for measurement.[^5] For someone who opted out, add `"dataProcessingOptions": {"options": "LIMITED_DATA_USE"}`, the form in Amazon's schema, and Amazon does not process the event.[^7]

Never fill in `GRANTED` because the field is required. Amazon's own guide calls that a fabricated legal record.[^6]

## If personal data was sent without consent

You must stop processing and sharing it at once and tell Amazon in writing, according to PPC Land's summary of Amazon's requirements.[^8] We did not find that text on a page of Amazon's that we could open.
