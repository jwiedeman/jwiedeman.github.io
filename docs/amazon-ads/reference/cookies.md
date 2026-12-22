---
title: Click ID and cookies
summary: Amazon ads add an aref token to landing page URLs, and the Ad Tag sets first-party cookies for that token, a session ID, hashed user data and consent; in Europe, and wherever a consent signal is set, the click cookie is not used.
status: proven
checked: 2026-12-22
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share.md
    quotes:
      - "a measurement token is appended to the clickthrough URL as the aref query parameter"
      - "The measurement token is a 10-character alphanumeric identifier associated with the ad group, creative, and ad server source. It is not a user identifier"
      - "stores the token in a first-party cookie (amznAref)"
      - "AAT must fire at least one event on the landing page to capture the token."
      - "The cookie persists for 30 days. All subsequent AAT events include the stored token(s)."
      - "If a user clicks multiple ads within 30 days, all tokens are stored and sent with events."
      - "Availability: Worldwide (all regions)"
      - "Cookie duration: 30 days from creation"
      - "EEA and UK: AAT sets the cookie only when consent is explicitly granted."
      - "AAT does not set the cookie for visitors who opt out."
      - "Marks each event to show you turned the cookie off."
      - "Passing false does not turn the cookie back on for a page where it was already turned off."
      - "The setting applies to the current page only."
      - "List aatSession in your cookie notice as a first-party cookie set by Amazon Ad Tag"
      - "Other AAT features, such as events and hashed identity signals, keep working."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/release-notes/index.md
    quotes:
      - "Amazon Ad Tag session identifier cookie now available worldwide December 21, 2026"
      - "In North America, the Amazon Ad Tag (AAT) now sets a first-party cookie, aatSession, on your website."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/events-and-attributes.md
    quotes:
      - "The setUserData method stores hashed emails in a cookie named aatToken. To remove it"
      - "Token TTL must not exceed 7 days (604800 seconds)."
  - url: https://c.amazon-adsystem.com/aat/amzn-consent.js
    quotes:
      - "COOKIE_NAME:amzn_consent,COOKIE_TTL_MS:24192e5"
  - url: https://c.amazon-adsystem.com/aat/amzn.js
    quotes:
      - "MEASUREMENT_TOKEN_FULLY_ENABLED_REGIONS:[NA,FE]"
      - "if(t||-1===G.MEASUREMENT_TOKEN_FULLY_ENABLED_REGIONS.indexOf(e)||this.alreadySavedMeasurementToken)return"
      - "this.consentHandler.isConsentSet()){r=!0"
      - "this.tokensHandler.saveMeasurementTokenInURLToCookieIfPresent(i,r)"
      - "if(n||EU===t||o)return function(e,t){if(!t)return"
      - "return p(u,a,E?T:null)"
      - "let i=t;n&&Z(n)&&(i=EU)"
      - "t.setAmazonConsent({tcf:e.tcString})"
      - "EU:https://aax-eu.amazon-adsystem.com/s/iu3"
  - url: https://raw.githubusercontent.com/amzn/ads-pao-amznjs-gtm-template/main/README.md
    quotes:
      - "expand First-party session cookie and check Disable first-party aatSession cookie"
order: 2
---

## The click ID: `aref`

When someone clicks an Amazon ad that leads to your site, Amazon adds `aref` to the landing address, for example `https://www.example.com/?aref=AbCdE12345`. The value is a 10-character token for the ad group, creative and ad server. It does not identify the person.[^1]

The tag has to be on the landing page and send at least one event there to pick the token up.[^1] The base code's `PageView` is enough. Redirects and link shorteners must keep the query string, because a token dropped before the page loads is lost.

Links from [Amazon Attribution](doc:amazon-ads/setup/attribution-tags) to Amazon listings use other parameters, starting with `maas`.

## Cookies the tag sets

All are first-party, on your domain.

| Cookie | Holds | Lasts |
|---|---|---|
| `amznAref` | Every `aref` token from the last 30 days | [[fact:amazon-ads#aref_cookie_days]][^1] |
| `aatSession` | A session ID that links one visitor's events | 30 days from creation[^1] |
| `aatToken` | Hashed email from `setUserData` | The `ttl` you set, at most seven days[^3] |
| `amzn_consent` | The country code and consent signal | 28 days, set in the consent library's code[^4] |

Scripts write these cookies, and Safari deletes such cookies sooner. See [attribution windows](doc:concepts/tracking/attribution-windows).

## When the click cookie is not used

Amazon's guide says every later event carries the stored tokens.[^1] The code of `amzn.js`, as we read it on 22 December 2026, does less:[^5]

- **Region EU**, whether you set it or the script detects a visitor there: the token is never written to `amznAref`. An event carries it only if `aref` is in the address of the page that sends the event.
- **Any region, once a consent signal is present:** the same, even for a token stored before the signal arrived. The signal can be the `amzn_consent` cookie from Amazon's consent library, or come from a TCF or GPP platform that the tag finds on the page.

In both cases a visitor who lands with `aref` and buys three pages later sends a purchase without it. We read the script and did not test it in a browser, so check your own site: open a page with `?aref=AbCdE12345`, move to another page, and look for `arefs` in the event request (`s.amazon-adsystem.com`, or `aax-eu.amazon-adsystem.com` for Europe). If it is missing, rely on [hashed email or phone](doc:amazon-ads/setup/track-events#give-amazon-something-to-match), or store the token yourself and send it [from the server](doc:amazon-ads/setup/server-side#pass-the-ad-click), with the visitor's consent.

## The session cookie

`aatSession` began in North America in November 2026 and went worldwide on 21 December 2026.[^2] It needs no setup, so it may have appeared on your site without anyone deciding to add it. In the EEA and UK the tag sets it only after consent is granted. Elsewhere it is set unless the visitor has opted out through a consent signal you send.[^1] Amazon expects you to list it in your cookie notice.[^1]

To turn it off, add this to the base code on every page, before the first event:

```javascript
amzn("disableAATSessionCookie", true);
```

Not run. It deletes the existing cookie, stops new ones and marks each event as opted out. Events and hashed identifiers keep working. It applies only to the page it runs on. Passing `false` later does not undo it; remove the line instead.[^1] The GTM template has a checkbox for it under **First-party session cookie**.[^6]

## Delete the user-data token

Call `deleteToken()` to remove `aatToken`,[^3] for example when someone signs out or withdraws consent.
