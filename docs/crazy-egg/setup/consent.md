---
title: Cookies and consent
summary: Crazy Egg's terms make you get consent before tracking; load the script after opt-in, because its undocumented delayed-cookie mode holds back cookies, not tracking, and appears to write them when consent is refused.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.crazyegg.com/terms
    quotes:
      - "provide notice to and obtain consent from any Client Site Visitor, before using Analysis Service to capture any information from such Client Site Visitor"
      - "a link to Crazy Egg's opt-out feature"
      - "you are the Controller of any Client Data of Client Site Visitors from the European Economic Area, Switzerland, or the United Kingdom"
  - url: https://www.crazyegg.com/cookies
    quotes:
      - "Last Updated: December 7, 2026"
      - "Records consent for delayed cookie mode. A value of 1 records acceptance. An empty value records withdrawal."
      - "Stores visitor and session information used for tracking across page views"
      - "Stores A/B test assignments to provide a consistent visitor experience and support conversion attribution"
      - "Stores server-side A/B test assignments"
      - "Session when consent is granted (no expiry set). 365 days when consent is withdrawn (Max-Age=31536000)."
      - "30 minutes (refreshed on activity)"
      - "Tracks the current browser session"
      - "Used by the legacy tracking script to identify returning visitors"
      - "Stores an A/B test assignment used for previews and testing"
      - "Stores the time difference between the visitor's browser and the server"
      - "Tracking is suppressed only when the token matches, even before cookie consent."
      - "Stores advertising visit information for conversion attribution"
      - "Stores information used to identify automated traffic"
  - url: https://script.crazyegg.com/pages/versioned/commontransformations-scripts/0abd88886525a0ca7eaa4ef7e855ce9f.js
    quotes:
      - 'a={STANDARD:"standard",DELAYED:"delayed"}'
      - "CE2.w.CE_COOKIE_MODE:a.STANDARD"
      - 'function f(e){CE2.state.consent=!!e,c.emit("consent",!!e),d.write(o,e?"1":"",e?"":"max-age=31536000;"),d.sync()'
      - "if(this.canSave&&(r||this.hasConsent()))return CE2.d.cookie=a"
      - "sync(){this.canSave&&(this.cookies.forEach((({cookie:e})=>{CE2.d.cookie=e})),this.cookies.clear())}"
      - "Not tracking: doNotTrack detected."
      - "if(!0===CE2.site?.settings?.ignoreDnt)return!1"
      - "consent:()=>m.vJ"
  - url: https://www.crazyegg.com/opt-out
    quotes:
      - "Follow the steps below to opt out of tracking."
      - "Ensure that the option labeled Send a \"Do Not Track\" request with your browsing traffic is checked."
  - url: https://support.crazyegg.com/knowledge-base/crazy-egg-privacy-data-practices/
    quotes:
      - "We set the last octet of IPv4 addresses to 0 to ensure the full IP address is never written to disk."
      - "Site visitors are assigned a unique user identifier, UUID"
      - "All data Crazy Egg collects is stored electronically in the USA on the Amazon Web Services infrastructure."
  - url: https://support.crazyegg.com/knowledge-base/crazy-egg-privacy/
    quotes:
      - "Please send us an email if you require Standard Contractual Clauses (European Union Model Clauses), our GDPR DPA"
  - url: https://support.crazyegg.com/knowledge-base/troubleshooting-missing-tracking-script/
    quotes:
      - "You might be using a cookie banner that prevents scripts from running until you have accepted the tracking."
order: 4
---

Crazy Egg's terms make this your job, wherever your visitors are. You must give notice and get consent before capturing anything, and your privacy policy must link to Crazy Egg's opt-out.[^1] The simple way to comply is to load the script from your consent tool or tag manager only after the visitor agrees.

Crazy Egg's own installation check may then report the script as missing, because the banner is holding it back.[^7] Check it by hand after accepting.

## Delayed cookie mode

The cookie policy mentions a "delayed cookie mode" and a `cec` cookie that records the choice,[^2] but we found no help article for it. The script itself shows how it works. It reads `CE_COOKIE_MODE`, and when that is `delayed` it keeps cookies in memory until `CE2.consent(true)` is called. `CE2.consent(false)` records a withdrawal for a year.[^3] An acceptance is kept only as a session cookie,[^2] so your consent tool has to make the call again on each visit.

```html
<script>window.CE_COOKIE_MODE = 'delayed';</script>
<!-- the Crazy Egg script goes here -->
```

```js
(window.CE_API || (window.CE_API = [])).push(function () {
  CE2.consent(true); // run this only when the visitor agrees
});
```

**Do not call `CE2.consent(false)` for a visitor who has never agreed.** In the script we read, both calls end by writing every held-back cookie to the browser, whichever answer was given.[^3] A refusal would therefore set the very cookies it was meant to prevent. When someone refuses, make no call. When someone withdraws an earlier yes, call it, then delete the cookies below and stop loading the script.

We worked this out from the script served in December 2026 and ran its cookie code on its own, not on a live account. Ask Crazy Egg to confirm it before you depend on it. Also note what it does not do: we saw it delay storage, and found no check that stops tracking while consent is missing. It is not a substitute for blocking the script where the law requires opt-in.

## Cookies on your site

The cookie policy, updated in December 2026, lists these for the current script:[^2]

| Name | Lasts | Purpose |
|---|---|---|
| `_ce.s` | 1 year | Visitor and session details carried across pages |
| `_CEFT` | 1 year | A/B test variants assigned |
| `ce_server_side_ab` | 1 day | Server-side A/B test variants |
| `ceft_variant_override` | Session | Variant chosen for a preview or test |
| `cebs`, `cebsp_` | Session | Current session and its pages |
| `_ce.seg.targeting` | 30 minutes, renewed on activity | Segment targeting |
| `_ce.clock_data` | 1 day | Difference between the visitor's clock and the server's |
| `cec` | Session if accepted, 365 days if withdrawn | Consent in delayed cookie mode |
| `_ce.blk` | 365 days | Opts this browser out on one site |
| `_ce.gtld` | 1 second | Finds the domain cookies can be set on |

It marks `_ceir`, `_ce.irv`, `_cer.v`, `_ce.clock_event`, `_ce.cch` and `ce_need_secure_cookie` as belonging to the legacy script.[^2]

The script also uses browser storage, which a cookie scan can miss. Two entries to declare are `_ce.av`, which keeps advertising visit details for 180 days, and `ce_bot_detector`, which stays until it is removed.[^2]

## Opt-out and Do Not Track

Crazy Egg's opt-out page tells visitors to turn on Do Not Track in their browser.[^4] The script obeys the signal: it stops with "doNotTrack detected", unless a setting named `ignoreDnt` is on for the site.[^3] Visitors who send the signal are therefore missing from your reports.

## What Crazy Egg stores

Visitors get a unique ID (a UUID), and the last part of an IPv4 address is set to 0 before it is saved. Data is held in the United States on Amazon Web Services.[^5] For visitors in the EEA, Switzerland and the UK, the terms make you the controller and Crazy Egg the processor.[^1] The data processing agreement and standard contractual clauses are sent on request by email.[^6]
