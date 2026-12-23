---
title: Consent and privacy settings
summary: Hold Analytics until the visitor agrees, with the Web SDK's defaultConsent and setConsent or the ID service's Opt-in feature, and use report suite privacy settings such as IP obfuscation.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/defaultconsent.md
    quotes:
      - 'Your Consent Management Platform (CMP) can detect the customer''s region'
      - 'the default value is **`in`**'
      - 'Data collection operates normally until the user opts out.'
      - 'Data is permanently discarded until the user opts in.'
      - 'Data is stored locally until the user opts in'
      - 'The `defaultConsent` value does not persist between page loads.'
      - 'Visitors inside the jurisdiction of GDPR could have their default consent set to `pending`.'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/setconsent.md
    quotes:
      - 'the Web SDK writes the user''s preferences to the [`kndctr_<orgId>_consent`]'
      - 'Set this to `"y"` when users opt in and to `"n"` when users opt out.'
      - 'Set this property to `"IAB TCF"` for the IAB TCF 2.0 standard.'
      - 'The Web SDK tag extension equivalent to this command is the'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/identity/consent.md
    quotes:
      - 'Queued events are discarded. No ECID is generated.'
      - 'Events queued while consent is `pending` are held in memory and do not survive page reloads.'
      - 'The existing ECID and `kndctr_` identity cookies remain in the browser until they expire.'
      - 'This approach generates an ECID and sends at least one request before consent is denied.'
      - 'Configure your CMP to preserve `kndctr_` cookies.'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/tags/extensions/client/web-sdk/configure/consent.md
    quotes:
      - 'section allows you to select the default level of consent'
  - url: https://github.com/AdobeDocs/id-service.en/blob/main/help/implementation-guides/opt-in-service/api.md
    quotes:
      - 'If false, indicates visitors do not need to opt in.'
      - 'Function that approves, or opts the visitor in to all categories in a list.'
      - '"ANALYTICS": "aa"'
      - 'Opt-in configurations are provided in the Visitor JavaScript `getInstance()` function'
  - url: https://github.com/AdobeDocs/id-service.en/blob/main/help/implementation-guides/opt-in-service/getting-started.md
    quotes:
      - 'will not generate cookies unless the solution has been granted permission'
      - 'AppMeasurement 2.11 or later'
      - 'ECID 4.0 or later'
  - url: https://github.com/AdobeDocs/id-service.en/blob/main/help/implementation-guides/opt-in-service/optin-overview.md
    quotes:
      - 'It does not provide support for either gathering user consent preferences, nor is it a repository for preferences.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/js/opt-out.md
    quotes:
      - 'append the path `/optout.html` to the end'
      - 'they are prompted to install an opt-out cookie'
      - 'AppMeasurement continues to send data to Adobe. However, that data is not processed or included in reports.'
      - 'These links are limited to AppMeasurement implementations; Adobe recommends using'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/general-acct-settings-admin.md
    quotes:
      - 'The IP addresses are obfuscated everywhere in Analytics, including Data Warehouse.'
      - 'the original IP addresses are permanently lost'
      - 'all needed processing including IP filtering/exclusion, bot rules and Geosegmentation lookups are done before the IP address is obfuscated'
      - 'the IP setting in Target is controlled separately'
      - 'changes the IP to two colons followed by a hashed value'
      - 'This option is selected by default for new report suites.'
      - 'This occurs before geo-related reports are populated and therefore may impact the accuracy of these reports.'
      - 'This obfuscation impacts bot rules and geo lookups.'
order: 12
---

Neither Adobe library asks the visitor for you. Your consent management platform collects the choice,[^1][^7] and Adobe's libraries hold or release data based on what it tells them.

## Web SDK

Set the starting state in `configure`, then update it when the visitor chooses:[^1][^2]

```js
alloy("configure", {
  datastreamId: "00000000-0000-0000-0000-000000000000",
  orgId: "XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg",
  defaultConsent: "pending"
});

// Have your consent platform call this: "y" on accept, "n" on refusal
function sendConsentChoice(choice) {
  return alloy("setConsent", {
    consent: [{
      standard: "Adobe",
      version: "2.0",
      value: { collect: { val: choice } }
    }]
  });
}
```

The code follows Adobe's samples and was not run against a real datastream.

| `defaultConsent` | Behavior[^1] |
|---|---|
| `"in"` | Collects normally until the visitor opts out. The default |
| `"pending"` | Queues events in the browser and sends them if the visitor opts in |
| `"out"` | Discards events until the visitor opts in |

`setConsent` also accepts an IAB TCF 2.0 string (`standard: "IAB TCF"`). The visitor's choice is stored in a `kndctr_…_consent` cookie and applied on later pages.[^2] `defaultConsent` is not stored, so set it on every page.[^1] In the tag extension, use the **Consent** section of the extension settings[^4] and the **Set consent** action.[^2] Adobe's example is `pending` where GDPR applies and `in` elsewhere.[^1]

Three things go wrong here:[^3]

- **The queue is lost on navigation.** Events held under `pending` live in memory. If the visitor moves to another page without answering the banner, they are gone.
- **`"in"` with a banner sends data first.** At least one request leaves and an ECID is created before the visitor can refuse.
- **The banner deletes Adobe's cookies.** Some consent platforms clear all cookies before asking. If `kndctr_` cookies go, a returning visitor who accepts is counted as new. Exempt them, or clear them only on refusal.

## AppMeasurement: the ID service Opt-in feature

With AppMeasurement, consent is handled by the Experience Cloud ID service's **Opt-in** feature. It needs AppMeasurement 2.11 and ID service 4.0 or later.[^6] Turn it on with `doesOptInApply: true` in `Visitor.getInstance`.[^5] Adobe's libraries then set no cookies until their category is approved:[^6]

```js
adobe.optIn.approve(["aa", "ecid"]);   // Analytics and ECID
```

The categories are `aa` (Analytics), `ecid`, `target` and `aam` (Audience Manager).[^5] This call was not run here.

You can also leave the tag out entirely until consent, typically with a rule condition in Tags. It works, but anything that happened on the page before consent is lost.

## Opt-out links

AppMeasurement supports an opt-out page at `/optout.html` on your tracking server, where the visitor is asked to accept an opt-out cookie. Once it is set, AppMeasurement keeps sending data, and Adobe leaves it out of processing and reports. Adobe recommends the Opt-in feature instead.[^8]

## Report suite privacy settings

These are in [[fact:adobe-analytics#rs_settings_path]] → **General → General Account Settings**:[^9]

- **IP Obfuscation** either hashes the IP address or removes it, everywhere in Analytics, including Data Warehouse. Removal is the default for new report suites. The original addresses are lost for good. IP exclusion, bot rules and geography lookups run first, so they still work. Adobe Target has its own setting.
- **Replace the last octet of IP addresses with 0** keeps a partial IP. It is applied before geography lookups, so location reports may become less accurate.

A Web SDK datastream can obfuscate IP addresses too. That happens before the data reaches Analytics, so it does affect bot rules and geography.[^9]

For access and deletion requests, see [data retention and deletion](doc:adobe-analytics/admin/data-retention).
