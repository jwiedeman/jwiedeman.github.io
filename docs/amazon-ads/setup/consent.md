---
title: Consent and country code
summary: Every Amazon Ad Tag and Events API event needs a country code or it is dropped, and EEA and UK events also need one consent signal, sent with Amazon's consent library, a TCF or GPP string, or GTM consent mode.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/country-code-and-consent
  - https://advertising.amazon.com/API/docs/en-us/guides/events/events
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag
  - https://github.com/amzn/ads-pao-amznjs-gtm-template
  - https://ppc.land/amazon-ads-consent-deadline-is-june-30-your-data-wont-work-after-that/
order: 4
---

Amazon applies two rules to tag and API data.

1. **Every event needs a two-letter ISO 3166 country code**, uppercase, for the country whose law applies. Without it the data is not processed, wherever the visitor is.
2. **EEA and UK events also need a consent signal.** Amazon began enforcing this on 30 June 2026, according to trade press coverage at the time.

## Choose one signal

| Signal | Use it when |
|---|---|
| IAB TCF string | Your banner is a TCF-registered CMP. Amazon recommends it |
| GPP string | Your CMP produces GPP |
| Amazon Consent Signal (ACS) | You have your own banner, or a CMP without TCF |

Send one. If several arrive, Amazon uses TCF and ignores ACS. A TCF or GPP string does not count as a country code; send the code as well.

ACS has two values. `amznAdStorage` is consent to read and write advertising cookies. `amznUserData` is consent for Amazon to use personal data, such as advertising IDs, for ads. In the EEA only events with both granted can be processed.

## On the page: the consent library

Load `amzn-consent.js` before the tag's base code, then build the signal once the visitor has chosen. Every setting starts as denied until you build it.

```html
<script src="https://c.amazon-adsystem.com/aat/amzn-consent.js"></script>
<script>
  // ACS from your own banner
  window.amznConsent()
    .setCountryCode('GB')
    .setEnableAdStorage(true)
    .setEnableUserData(true)
    .build();

  // or, with a TCF CMP:
  // window.__tcfapi('getTCData', 2, function (tcData) {
  //   window.amznConsent().setCountryCode('FR').setTcf(tcData.tcString).build();
  // });
</script>
```

Not run. The `true` values must come from the visitor's choice, not be hard-coded. The library stores the result in a first-party `amzn_consent` cookie and fires an `amznConsentChange` event, which `amzn.js` reads. If your CMP blocks first-party cookies, this fails. `setGpp()` works the same way for GPP strings.

## In Google Tag Manager

Amazon's template checks GTM consent mode and does not fire while `ad_storage` or `ad_user_data` is denied. That stops the tag but does not send Amazon a country code. To send one:

1. In the tag, tick **Amazon Consent → Enabled**.
2. Fill **Country Code**. It is required.
3. Map your CMP's data layer value to **Amazon Ad Storage** and **Amazon User Data**, or tick **TCFv2** and pass the TCF string instead.

## From the server

Events API requests carry `countryCode` at the top of each event and a `consent` object holding `tcf`, `gpp` or `amazonConsent`. The consent object is required whenever an EEA or UK event includes personal data in its match keys. Set `dataProcessingOptions` to `LIMITED_DATA_USE` for a user who opted out; Amazon does not process those events.

## If personal data was sent without consent

Amazon's terms require you to stop processing and sharing it and to tell Amazon in writing. Trade coverage reported this obligation; we did not find it on a public Amazon page.
