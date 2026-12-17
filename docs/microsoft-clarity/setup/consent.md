---
title: Cookies and consent
summary: Clarity needs a consent signal for visitors in the EEA, UK and Switzerland; without one it runs without cookies and every page view becomes a separate session. Send it with clarity('consentv2', ...) or a supported consent tool.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-cookies
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-without-cookie-consent
  - https://learn.microsoft.com/en-us/clarity/faq
  - https://www.npmjs.com/package/@microsoft/clarity
order: 4
---

Since [[fact:microsoft-clarity#consent_enforced]], Clarity waits for a consent signal before setting cookies for visitors in [[fact:microsoft-clarity#consent_regions]]. It decides who is in those regions by IP address. The rule depends on where visitors are, not where your business is.

Without a signal the tag still runs, but in no-cookie mode, and your numbers change shape.

## What happens without consent

Clarity gives each page view its own ID instead of using cookies. So:

| Area | Effect |
|---|---|
| Sessions, users | Each page view is a session and a new user. Returning users fall to zero |
| Pages per session | Always 1. Every page is both entry and exit |
| Funnels | Every multi-page funnel shows full drop-off |
| Recordings | More of them, each one page long |
| Sources | More "Direct" and "Other"; your own domain shows up as a referrer |

## Turn on consent mode

Consent mode is always on for visitors in those regions. To apply it everywhere, turn **Cookies** off in **Settings → Setup → Advanced settings**. Clarity then sets no cookies for anyone until consent arrives.

## Send the signal

Call this after the visitor chooses, and on every page load where the choice is already known:

```js
window.clarity('consentv2', {
  ad_Storage: 'denied',
  analytics_Storage: 'granted'
});
```

| Key | `granted` | `denied` |
|---|---|---|
| `analytics_Storage` | Cookies are set and sessions join up | No-cookie mode |
| `ad_Storage` | Clarity shares data with Microsoft Advertising | No sharing |

Both keys are required. The capital `S` is how Microsoft writes them. With the npm package the call is `Clarity.consentV2({...})`; called with no argument it grants both, so always pass the visitor's actual choice. The sample follows Microsoft's reference and was not run against a live project.

Other routes: supported consent platforms such as CookieYes pass the signal for you, and a Clarity tag enabled through a Microsoft Advertising UET tag gets consent from UET. Microsoft's FAQ says Google Consent Mode support is "coming soon", while its consent overview already lists it, so test before relying on it. Each Clarity project needs its own signal.

The older `clarity('consent')` call still works, applying one answer to both types, but Microsoft plans to retire it.

## Withdraw consent

```js
window.clarity('consent', false);
```

This deletes Clarity's cookies, ends the session and continues in no-cookie mode until consent is given again. Microsoft treats consent as valid for up to 9 months.

## Check it

In the browser console run:

```js
clarity('metadata', (d, upgrade, consent) => console.log(consent), false, true, true);
```

Before the visitor answers you should see both types `DENIED`, and no `_clck` or `_clsk` cookies.

## Cookies

| Name | Party | Purpose |
|---|---|---|
| `_clck` | First | Clarity user ID and preferences for this site |
| `_clsk` | First | Joins page views into one session |
| `CLID` | Third | First time Clarity saw this browser on any Clarity site |
| `MUID` | Third | Microsoft-wide browser ID, used for advertising and analytics |
| `SM`, `MR`, `ANONCHK` | Third | Syncing and refreshing `MUID`. `ANONCHK` is always 0 for Clarity |

Microsoft's page does not list lifetimes. Clarity's own features rely only on the first-party cookies, so third-party cookie blocking does not affect recordings.

## Do Not Track and opt-out

Clarity ignores the browser's Do Not Track setting. It honors Global Privacy Control and the Digital Advertising Alliance opt-out for Microsoft. You still need to tell visitors you use Clarity; see the [cookie consent](doc:concepts/consent-and-privacy/cookie-consent) concept page.
