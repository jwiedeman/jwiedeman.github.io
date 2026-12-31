---
title: Cookies and consent
summary: Clarity needs a consent signal for visitors in the EEA, UK and Switzerland; without one it runs without cookies and every page view becomes a separate session. Send it with clarity('consentv2', ...), Google consent mode or a supported consent tool.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management
    quotes:
      - "Starting October 31, 2025, Clarity begins enforcing consent signal requirements for page visits originating from the European Economic Area (EEA), United Kingdom (UK), and Switzerland (CH)."
      - "Clarity tag loads, but only cookieless data is collected."
      - "Clarity tag loads, cookies are set, and all features function as expected."
      - "Clarity shares data with Microsoft Ads to improve retargeting, conversions, and campaign effectiveness."
      - "Clarity does not share any data with Microsoft Ads."
      - "Consent Mode is enabled by default for all users originating from the European Economic Area (EEA), United Kingdom (UK), and Switzerland (CH)."
      - "any existing Clarity first-party cookies are deleted"
      - "Clarity treats consent as valid for up to 9 months, unless updated by the user or required sooner by local configurations."
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "Clarity uses IP address-based geolocation to determine user location."
      - "Clarity is designed to be GDPR ready and operates as a data controller"
      - "Your location is not relevant. The impact depends on where your users originate."
      - "Support for Google Consent Mode (GCM) is coming soon."
      - "No update is needed. Consent handling is integrated into the UET tag."
      - "Any page using Clarity should include a call to the Consent API."
      - "each Clarity project operates independently and requires separate consent signal handling"
      - "Clarity features rely on first-party cookies"
      - "Clarity doesn't currently respond to browser DNT signals."
      - "We utilize the system built by the Digital Advertising Alliance to enable opt-out experiences for customers."
      - "In addition, Clarity supports Global Privacy Control (GPC)."
      - "Do I need to inform my users of the cookie Clarity uses? Yes."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-without-cookie-consent
    quotes:
      - "Each pageview creates a new session."
      - "Every user is considered as a unique user."
      - "No user is considered as a returning user."
      - "Every page is considered both an entry and an exit page."
      - "Funnels spanning multiple steps show a full drop-off."
      - "Increased number of session recordings."
      - 'More "Direct" resources.'
      - "More referrers listed as the site's domain."
      - 'Increased labeling as "Other".'
      - "Recorded as 0."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode
    quotes:
      - "Go to Settings -> Setup and Turn OFF to avoid setting cookies by default."
      - "Once enabled, Clarity waits for a valid consent signal before setting any cookies."
      - "clarity('metadata', (d, upgrade, consent) => {"
      - 'analytics_storage: "DENIED"'
      - "observe that there's no entry for _clck or _clsk"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-setup
    quotes:
      - "Manage cookies and fraud detection through advanced settings."
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2
    quotes:
      - "window.clarity('consentv2', { ad_Storage: \"denied\", analytics_Storage: \"granted\" });"
      - "ad_Storage String Yes"
      - "analytics_Storage String Yes"
      - "It replaces the older Consent API, which is planned for deprecation and should no longer be used."
      - "Clarity applies the same state for each of the consent types"
      - "Clarity deletes any existing cookie for the website, ends the current session, and restarts tracking in no-consent mode"
      - "window.clarity('consent', false);"
  - url: https://unpkg.com/@microsoft/clarity@1.0.2/index.js
    quotes:
      - "consentV2(consentOptions = { ad_Storage: 'granted', analytics_Storage: 'granted' })"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/cookie-gcm
    quotes:
      - "Clarity automatically interprets and honors GCM consent signals, such as ad_storage and analytics_storage, based on user preferences."
      - "If your website already uses GCM, no additional changes are required."
  - url: https://unpkg.com/clarity-js@0.8.78/src/data/consent.ts
    quotes:
      - "ics.addListener("
      - "window.google_tag_data?.ics"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/cookie-cmps
    quotes:
      - "Before using any CMP with Clarity, you must enable Clarity Consent Mode"
      - "Cookiebot ✓ ✓ ✗ CookieHub"
      - "CookieYes ✓ ✓ ✗ CookieZen"
      - "Usercentrics ✓ ✓ ✗ WebToffee"
      - "The following CMPs are currently in development and is supported shortly: OneTrust"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-cookies
    quotes:
      - "Persists the Clarity User ID and preferences, unique to that site is attributed to the same user ID."
      - "Connects multiple page views by a user into a single Clarity session recording."
      - "Identifies the first-time Clarity saw this user on any site using Clarity."
      - "Clarity doesn't use ANID and so this is always set to 0."
      - "Indicates whether to refresh MUID."
      - "Used in synchronizing the MUID across Microsoft domains."
      - "Identifies unique web browsers visiting Microsoft sites."
  - url: https://unpkg.com/clarity-js@0.8.78/types/data.d.ts
    quotes:
      - "Expire = 365, // 1 Year"
      - "SessionExpire = 1, // 1 Day"
      - 'CookieKey = "_clck"'
      - 'SessionKey = "_clsk"'
  - url: https://unpkg.com/clarity-js@0.8.78/src/core/index.ts
    quotes:
      - "(!globalPrivacyControlSet || (config && config.diagnostics))"
      - "navigator['globalPrivacyControl'] == true"
order: 4
---

Microsoft calls Clarity "GDPR ready",[^2] but that does not remove the need for consent. Since [[fact:microsoft-clarity#consent_enforced]], Clarity waits for a consent signal before setting cookies for visitors in [[fact:microsoft-clarity#consent_regions]].[^1] It places visitors by IP address, and it is their location that counts, not yours.[^2] Without a signal the tag still runs and still collects data, but without cookies,[^1] and your numbers change shape.

## What happens without consent

Clarity cannot join page views together, so:[^3]

| Area | Effect |
|---|---|
| Sessions, users | Each page view is a session. Every user is unique and none returns |
| Pages per session | Always 1. Every page is both entry and exit |
| Funnels | Every multi-page funnel shows full drop-off |
| Recordings | More of them, each one page long |
| Quick backs | 0 |
| Sources and channels | More "Direct" and "Other"; your own domain shows up as a referrer |

## Turn on consent mode

Clarity's consent mode is on by default for visitors in those regions.[^1] To apply it everywhere, turn **Cookies** off in **Settings → Setup**, under the advanced settings.[^4][^5] Clarity then sets no cookies for anyone until consent arrives.[^4]

## Send the signal

Call this after the visitor chooses. Microsoft wants the call on every page that uses Clarity,[^2] so repeat it, after the Clarity tag, when the choice is already known:

```js
window.clarity('consentv2', {
  ad_Storage: 'denied',
  analytics_Storage: 'granted'
});
```

The sample follows Microsoft's reference, which lists both keys as required, with the capital `S`.[^6] We have not run it against a live project. The keys do this:[^1]

| Key | `granted` | `denied` |
|---|---|---|
| `analytics_Storage` | Cookies are set and sessions join up | Data without cookies |
| `ad_Storage` | Clarity shares data with Microsoft's ad business | No sharing |

With the npm package the call is `Clarity.consentV2({...})`. Called with no argument it grants both,[^7] so always pass the visitor's actual choice.

Three routes send the signal for you:

- **[Google consent mode](doc:concepts/consent-and-privacy/consent-mode-v2).** If the site already uses it, Clarity reads `ad_storage` and `analytics_storage` from it with no further setup.[^8] The library does this by listening to the consent state Google's tag keeps on the page.[^9] Microsoft's FAQ still says support is "coming soon";[^2] it is out of date.
- **A supported consent platform.** Microsoft's list includes Cookiebot, CookieYes and Usercentrics. OneTrust is listed as still in development. Consent mode must be on in Clarity for these to work.[^10]
- **A UET tag.** When Clarity was switched on inside a Microsoft Advertising UET tag, the UET tag handles consent.[^2]

Each Clarity project needs its own signal.[^2] The older `clarity('consent')` call still works, applying one answer to both types, but Microsoft plans to retire it.[^6]

## Withdraw consent

```js
window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
```

Clarity deletes its first-party cookies,[^1] ends the session and continues without cookies until consent is given again. Microsoft's page also gives `clarity('consent', false)` for erasing cookies, which is the older call.[^6] Microsoft treats consent as valid for up to 9 months,[^1] so ask again at least that often.

## Check it

In the browser console run:[^4]

```js
clarity('metadata', (d, upgrade, consent) => console.log(consent), false, true, true);
```

In consent mode, before the visitor answers, both types should read as denied, and there should be no `_clck` or `_clsk` cookie.[^4]

## Cookies

| Name | Party | Purpose[^11] | Lifetime |
|---|---|---|---|
| `_clck` | First | Clarity user ID and preferences for this site | 365 days[^12] |
| `_clsk` | First | Joins page views into one session | 1 day[^12] |
| `CLID` | Third | First time Clarity saw this browser on any Clarity site | Not published |
| `MUID` | Third | Microsoft-wide browser ID, used for advertising and analytics | Not published |
| `SM`, `MR` | Third | Syncing and refreshing `MUID` | Not published |
| `ANONCHK` | Third | Always 0 for Clarity | Not published |

Microsoft's cookie page gives no lifetimes. The two shown come from version 0.8.78 of its open-source tracking library. Clarity's features rely on the first-party cookies, so third-party cookie blocking does not affect recordings.[^2]

## Do Not Track, Global Privacy Control and opt-out

Clarity ignores the browser's Do Not Track setting. It honors the Digital Advertising Alliance opt-out for Microsoft, and Global Privacy Control.[^2] The library's start-up check fails when Global Privacy Control is on, so these visitors are not recorded at all.[^13] That is stricter than withholding consent, and it is worth remembering when Clarity counts fewer sessions than another tool.

You must also tell visitors that you use Clarity's cookies.[^2] The [cookie consent](doc:concepts/consent-and-privacy/cookie-consent) page covers the law.
