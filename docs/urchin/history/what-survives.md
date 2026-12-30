---
title: What survives today
summary: utm_ parameters are Urchin's and are used everywhere. The UA- prefix and urchin.js also began there. Each claim here was checked against Urchin's own archived code.
status: reviewed
checked: 2026-12-16
sources:
  - https://web.archive.org/web/20020621172545/http://www.urchin.com/__utm.js
  - https://web.archive.org/web/20040622151446/http://www.urchin.com/download/urchin5/download/utm-2/__utm.js
  - https://web.archive.org/web/20040622150744/http://www.urchin.com/download/urchin5/download/utm-3/__utm.js
  - https://web.archive.org/web/20040622151045/http://www.urchin.com/download/urchin5/download/utm-4/__utm.js
  - https://web.archive.org/web/20040313011823/http://www.urchin.com/__utm4.js
  - https://web.archive.org/web/20040803104437/http://www.urchin.com/__utm6.js
  - https://web.archive.org/web/20050503220734/http://www.urchin.com/__utm63.js
  - https://web.archive.org/web/20051202015436/http://www.google-analytics.com/urchin.js
  - https://www.google-analytics.com/urchin.js
  - https://support.google.com/analytics/answer/10917952
  - https://support.google.com/analytics/answer/11583528
  - https://support.google.com/urchin/
order: 3
---

| Name | From Urchin? | Today |
|---|---|---|
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_id` | Yes, 2003 to 2004 | The standard way to label campaign links, in GA4 and most other tools |
| `UA-` property IDs | Yes, by March 2004 | Dead with Universal Analytics since July 2024 |
| `urchin.js` | Yes, as `__utm.js` renamed | Still downloadable from Google; its data goes nowhere |
| `__utma`, `__utmb`, `__utmc`, `__utmz`, `__utmv` cookies | Yes, 2003 to 2005 | Set only by very old tags |
| 30-minute session | Urchin's default | Still the default in GA4 |

## utm_ parameters

UTM stands for Urchin Tracking Module in the code, and Urchin Traffic Monitor in most of the help pages. The second version of the script, for Urchin 5, already read `utm_campaign`, `utm_term` and `utm_content`, along with names that did not last, such as `utm_program` and `utm_refsite`. The third replaced those with `utm_source` and `utm_medium`. The fourth added `utm_id`. Those six are still the core set. How to use them now is in [campaign links](doc:google-analytics/use/campaign-links).

## Cookie names

| Script | Cookies and other changes |
|---|---|
| UTM-1 (Urchin 4, 2002) | Three cookies, `__utm1` to `__utm3`, and the referrer |
| UTM-2 (Urchin 5, 2003) | Cookies renamed `__utma`, `__utmb`, `__utmc`, the names Google Analytics kept |
| UTM-5 and 6 (seen on Urchin's own site in 2004) | Page titles, Flash version, and a switch between local and hosted collection |

What each version of the script did, and which Urchin could read it, is in [Tracking module](doc:urchin/setup/tracking-module#versions).

## The UA- prefix

Urchin's own site used the account `UA-10004` in a script archived in March 2004, a year before the sale. The account number identified a customer to the hosted service. The comment beside it reads "set up the Urchin Account". By 2005 it had a second number, `UA-10004-1`, the shape Google kept until GA4.

People expand "UA" as Urchin Account, Urchin Analytics or Universal Analytics. We found no Urchin or Google page that says which was meant. The last cannot be the origin: the prefix is eight years older than Universal Analytics.

## urchin.js

The first Google Analytics tag was Urchin's script with a new name. The copy archived from Google's server in December 2005 has the same variables, the same `urchinTracker()` function and the comment "Urchin On Demand Settings ONLY". On 16 December 2026 Google still served the file, headed "Google Analytics Urchin Module". The properties it reports to no longer exist, so [remove it](doc:universal-analytics/troubleshoot/remove-old-code).

## Does an old campaign link still need Urchin?

Consider a newsletter link ending in `?utm_source=bulletin&utm_medium=email&utm_campaign=spring`. Those values describe the campaign. They tell you nothing about which script runs on the landing page.

When cleaning up a site, check the link and the page separately. Follow the redirect chain and confirm the campaign values reach the destination. Then inspect the page for an obsolete script or a call to `urchinTracker()`. Retiring the script is no reason to strip the campaign values from working links.

## Historical service addresses

- `support.google.com/urchin` is still online, marked as discontinued. It covers versions 4 to 7 and is the best technical record.
- `urchin.com` redirects to Google Analytics.
- `service.urchin.com`, due for retirement in 2009, still answered requests on 16 December 2026. That does not mean it records anything.
