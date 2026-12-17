---
title: Consent
summary: UET consent mode has one signal, ad_storage. Microsoft enforces it for the EEA, the UK and Switzerland, where a missing signal counts as denied and conversions are lost.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_consent
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
  - https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
  - https://ppc.land/microsoft-advertising-mandates-user-consent-signals-by-may-2025/
order: 4
---

UET's consent mode looks like Google's but has a single signal, `ad_storage`. For the idea behind it, see [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2). You still need a banner or consent platform.

| `ad_storage` | Effect |
|---|---|
| `granted` | UET reads and writes its first-party cookies and Microsoft's third-party cookie |
| `denied` | No first-party UET cookies are read or written; no third-party cookie is written, and an existing one is read only for fraud and spam checks |

## Where it is enforced

Since May 5, 2025 (the date reported by trade press; Microsoft's help gives no date), Microsoft has enforced consent for visitors from the EEA, the UK and Switzerland. There, a page with no signal is treated as denied, so visitors who accepted your banner are still lost unless the tag is told `granted`. Elsewhere, no signal means granted.

## Set it

Most consent platforms on Microsoft's list (Cookiebot, OneTrust, Usercentrics, Didomi and others) send the signal for you, and Microsoft's Tag Manager template can pass on the signal your consent platform gives GTM. If you write it yourself, set a default on every page, right after the tag:

```html
<script>
  window.uetq = window.uetq || [];
  window.uetq.push('consent', 'default', { ad_storage: 'denied' });
</script>
```

and update it when the visitor chooses, again on every later page for as long as the choice stands:

```javascript
window.uetq.push('consent', 'update', { ad_storage: 'granted' });
```

These are Microsoft's documented calls; we have not run them against a live tag. Microsoft does not remember the choice, so your banner must send the update on each page.

| Mode | Before a choice | After refusal |
|---|---|---|
| Basic | The tag is not loaded | Nothing is sent |
| Advanced | The tag loads with `denied` | Microsoft says only anonymized data is collected, then aggregated for modeling |

Microsoft recommends advanced mode. Whether sending anything after a refusal is lawful is for whoever owns privacy to decide.

## Automatic consent

If you do not send signals yourself, UET tries to read them from a standard banner or IAB TCF string. Turn that off with `enableAutoConsent: false` in the tag options if you want explicit control. The TCF framework is an accepted alternative to consent mode.

## Other controls

- **Opt-out cookie.** If a first-party cookie `_uetmsdns` is set to `1`, UET sends no events at all. You set it, for example when someone asks you not to share their data.
- **Server events.** The Conversions API takes `adStorageConsent: "G"` or `"D"`; events marked `D` are not used for attribution or retargeting. Events without it are treated as granted.
- **Clarity.** If the tag is linked to Microsoft Clarity, Clarity's consent is set separately.

## Check it

UET Tag Helper shows an `asc` value on each event: `denied` before a choice, `granted` after acceptance. The UET tag list has a **Consent signal** column: Healthy when more than 75% of the last 7 days' events carried a signal, Moderate below that, Missing at 0%.
