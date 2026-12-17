---
title: Consent and privacy settings
summary: Hold Analytics until the visitor agrees, with the Web SDK's defaultConsent and setConsent or the ID service's Opt-in feature, and use report suite privacy settings such as IP obfuscation.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/defaultconsent.md
  - https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/setconsent.md
  - https://github.com/AdobeDocs/id-service.en/blob/main/help/implementation-guides/opt-in-service/api.md
  - https://github.com/AdobeDocs/id-service.en/blob/main/help/implementation-guides/opt-in-service/optin-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/js/opt-out.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/general/general-acct-settings-admin.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/privacy/privacy-overview.md
order: 12
---

Adobe Analytics has no built-in consent banner. Your consent management platform decides; Adobe's libraries hold or release data based on what it tells them. Where consent is required, visitors who refuse are simply missing: Adobe Analytics does not model them.

## Web SDK

Set the starting state in `configure`, then update it when the visitor chooses:

```js
alloy("configure", {
  datastreamId: "00000000-0000-0000-0000-000000000000",
  orgId: "XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg",
  defaultConsent: "pending"
});

// When the visitor accepts (use "n" when they refuse)
alloy("setConsent", {
  consent: [{
    standard: "Adobe",
    version: "2.0",
    value: { collect: { val: "y" } }
  }]
});
```

| `defaultConsent` | Behavior |
|---|---|
| `"in"` | Collects normally until the visitor opts out. The default |
| `"pending"` | Queues events in the browser and sends them if the visitor opts in |
| `"out"` | Discards events until the visitor opts in |

`setConsent` also accepts an IAB TCF 2.0 string (`standard: "IAB TCF"`). The choice is stored in the `kndctr_…_consent` cookie. In the tag extension, use **Default consent** in the extension settings and the **Set consent** action. A common pattern is `pending` where GDPR applies and `in` elsewhere.

## AppMeasurement: the ID service Opt-in feature

With AppMeasurement, consent is handled by the Experience Cloud ID service's **Opt-in** feature. Turn it on with `doesOptInApply: true` in `Visitor.getInstance` (or in the ID service tag extension). Adobe libraries then wait until categories are approved:

```js
adobe.optIn.approve(["aa", "ecid"]);   // Analytics and ECID
```

The categories are `aa` (Analytics), `ecid`, `target` and `aam` (Audience Manager). Adobe's samples on this page were not run here.

An alternative still seen on older sites is not to load the tag at all until consent, typically by a rule condition in Tags. It works, but anything that happened before consent on that page is lost.

## Opt-out links

AppMeasurement supports an opt-out URL on your tracking server that sets an opt-out cookie. AppMeasurement keeps sending data, and Adobe drops it during processing. Adobe recommends the Opt-in feature instead.

## Report suite privacy settings

In [[fact:adobe-analytics#rs_settings_path]] → **General → General Account Settings**:

- **IP Obfuscation** replaces IP addresses with unrecognizable strings everywhere in Analytics, including Data Warehouse. The original IPs are lost for good. IP exclusion, bot rules and geography lookups still run first, so nothing else needs changing. It does not affect Adobe Target.
- **Replace the last octet of IP addresses with 0** keeps a partial IP. It is applied before geography lookups, so country and city reports become less precise.

Requests to access or delete a person's data go through Adobe's Privacy Service and depend on data governance labels on your variables; see [data retention and deletion](doc:adobe-analytics/admin/data-retention).
