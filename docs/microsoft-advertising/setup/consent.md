---
title: Consent
summary: UET consent mode has one signal, ad_storage. Microsoft enforces it for the EEA, the UK and Switzerland, where a missing signal counts as denied and conversions are lost.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_consent
    quotes:
      - "Consent Mode is set via a property in UET called ad_storage."
      - "First-party cookies are not read nor written for UET. Third-party cookies are not written. Third-party cookies are read-only for fraud and spam purposes"
      - "In European Economic Area countries, along with the UK and Switzerland, Microsoft Advertising is enforcing Consent Mode."
      - "This will lead to conversion loss if the granted signal is not passed to UET when a user accepts consent."
      - "For most countries, if the consent setting is not set, UET uses granted by default."
      - "Call this script on subsequent pages for as long as the consent applies."
      - "Microsoft Advertising recommends Advanced Consent Mode"
      - "Basic Consent Mode ensures that no tags are fired and no data collection occurs until a user explicitly grants consent."
      - "If consent is denied, only anonymized data is collected and later aggregated prior to modeling."
      - "we support reading consent signals from all available sources, such as TCF"
      - "We recommend explicitly implementing Consent Mode or TCF for full control."
      - "you can do so by setting the following parameter during UET tag initialization: enableAutoConsent: false"
      - "you must set the consent setting for Clarity separately"
      - "Healthy: Valid consent signal present in greater than 75% of events in the last 7 days."
      - "Missing: Consent signal present in 0% of events in the last 7 days."
      - "The asc parameter should be: granted for all subsequent UET events."
      - "Consent Management Platforms (CMPs) that support our Consent Mode"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_consentfaq
    quotes:
      - "the official date to adopt Consent Mode is/was May 5, 2025"
      - "then we will stop tracking your UET-based conversions and populating your remarketing lists"
      - "Currently, we are only planning to enforce consent based on the ad_storage value."
      - "The default needs to be set before the page is fully loaded."
      - "Purpose 2: Select basic ads"
      - "you should never use both simultaneously"
      - "One or more Microsoft cookies are set before interaction with the cookie banner."
      - "Microsoft device identifiers will neither be set nor read on end-user devices visiting your site"
      - "window.uetq.uetConfig.consent.enabled"
      - "window.uetq.uetConfig.consent.adStorageAllowed"
      - "when consent is granted and"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_dynamicconsentgtm
    quotes:
      - "Inherit initial consent (disabled by default)"
      - "meaning we won't capture consent updates that occur before the UET tag is loaded"
      - "For these scenarios, we recommend enabling the Inherit Initial User Consent option."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_tcf
    quotes:
      - "window.uetq.push('config', 'tcf', { 'enabled' : true });"
      - "Include Microsoft (Vendor ID: 1126) and Xandr (Vendor ID: 32) as authorized vendors"
      - "Microsoft Advertising requires this purpose for all conversions."
      - "If your CMP doesn't respond within 500 milliseconds"
      - "Remarketing lists will not accumulate data for unconsented users"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
    quotes:
      - "if the value is set to 1, no UET events will fire"
  - url: https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
    quotes:
      - "By default, all events are processed with the consent state set to granted."
      - "(events with this value will not be used for any advertising purposes, including conversion attribution and retargeting)"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_modeledconversionsfaq
    quotes:
      - "The account meets a minimum weekly click threshold of 700 ad clicks in the targeted market."
      - "Advertisers have correctly implemented UET Consent Mode or a similar framework"
order: 4
---

UET's consent mode looks like Google's but acts on a single signal, `ad_storage`.[^1] `ad_user_data` and `ad_personalization` may be sent and are not enforced.[^2] For the idea behind it, see [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2).

| `ad_storage` | Effect[^1] |
|---|---|
| `granted` | UET reads and writes its own cookies and Microsoft's |
| `denied` | UET's cookies are neither read nor written. Microsoft's cookie is not written, and read only against fraud and spam |

## Where it is enforced

Microsoft has enforced this since May 5, 2025[^2] for visitors in the EEA, the UK and Switzerland. There, no signal means denied. So a visitor who clicked "accept" still counts as a refusal unless your banner tells UET. In most other countries, no signal means granted.[^1]

Cookies set too early have a cost as well. If Microsoft's review finds its cookies written before the visitor answers, or after a refusal, it stops recording the site's UET conversions and filling its remarketing lists.[^2]

## Set it

Cookiebot, OneTrust, Usercentrics, Didomi and some twenty other consent platforms support the signal. Follow the instructions for yours; the list is in Microsoft's [consent article](https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_consent).[^1] To write it yourself, set a default on every page, right after the tag:

```html
<script>
  window.uetq = window.uetq || [];
  window.uetq.push('consent', 'default', { ad_storage: 'denied' });
</script>
```

Update it when the visitor accepts, and again on every later page while that choice stands:[^1]

```javascript
window.uetq.push('consent', 'update', { ad_storage: 'granted' });
```

These are Microsoft's documented calls; we have not run them against a live tag.

| Mode[^1] | Before a choice | After refusal |
|---|---|---|
| Basic | The tag is not loaded | Nothing is sent |
| Advanced | The tag loads with `denied` | Anonymized data is sent, then aggregated for modeling |

Basic mode still needs the `granted` update. Where consent is enforced, a tag that merely loads after acceptance can count as denied.

Microsoft recommends advanced mode.[^1] It can also feed [modeled conversions](doc:microsoft-advertising/use/attribution#modeled-conversions), which need 700 ad clicks a week in the market.[^7] Whether you may send anything after a refusal is a question for whoever owns privacy in your company.

### In Google Tag Manager

The official UET template reads consent from Tag Manager, with a trap. By default it hears only changes made *after* the UET tag has loaded. If the tag loads after the visitor has answered, the answer is missed. Turn on **Inherit initial consent** in that case.[^3]

### With IAB TCF instead

Use consent mode or TCF, never both.[^2] For TCF, put this above the UET tag:[^4]

```html
<script>
  window.uetq = window.uetq || [];
  window.uetq.push('config', 'tcf', { enabled: true });
</script>
```

Then add Microsoft (vendor 1126) and Xandr (vendor 32) in your consent platform, and ask for purposes 1, 2, 3, 4, 7, 9 and 10.[^2] Conversions need purposes 7, 9 and 10; remarketing needs 1, 3 and 4. If the platform takes longer than 500 milliseconds to answer, UET carries on without TCF.[^4]

### Automatic reading

If you set up neither, UET tries to read consent from a standard banner by itself. Microsoft still recommends doing it explicitly. `enableAutoConsent: false` in the tag switches the guessing off.[^1]

## Other controls

- **Opt-out cookie.** Set a first-party cookie `_uetmsdns` to `1` and UET sends nothing, for example when someone asks you not to share their data.[^5]
- **Server events.** The Conversions API takes `adStorageConsent`: `G` or `D`. Events marked `D` are not used for advertising. An event without it counts as granted, so your server must pass on a refusal.[^6]
- **Clarity.** If the tag feeds Microsoft Clarity, set Clarity's consent separately.[^1]

## Check it

1. In UET Tag Helper, look at `asc` on each event. It should be denied before a choice and granted after acceptance.[^1] The value may be shown as `D` and `G`.[^2]
2. In the browser console, `window.uetq.uetConfig.consent.enabled` should be `true`, and `window.uetq.uetConfig.consent.adStorageAllowed` should turn `true` when you accept.[^2]
3. In [[fact:microsoft-advertising#uet_path]], the **Consent signal** column says Healthy when more than 75% of the last seven days' events carried a signal, Moderate below that, and Missing at 0%.[^1]
