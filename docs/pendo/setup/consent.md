---
title: Consent and privacy
summary: Map your consent banner to Pendo's cookie consent categories or do not initialize until consent is given, mark objectors Do Not Process, turn off IP collection, and choose the data region.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/57215017328667
    quotes:
      - "Select the Cookie consent tab"
      - "every application starts with four default consent categories: Strictly necessary, Functional, Performance, and Targeting"
      - "By default, all of these settings are turned on, so review and adjust what is in each"
      - "Pendo doesn't use consent categories. Your existing analytics, guides, and Session Replay settings continue to apply"
      - "Cookie consent settings are only available for web applications"
      - "Use the cookie consent switch in the page header to turn cookie consent on or off for the app"
  - url: https://web-sdk.pendo.io/cookies/consent-levels
    quotes:
      - "If your subscription has no consent tiers configured, consent tiers are ignored and the SDK runs without restrictions"
      - "logs a warning and ignores that tier"
      - "No data is collected and the visitor is treated as do-not-track until you call pendo.updateCookieConsent"
      - "pass their identity when you update consent"
      - "The new tiers replace the previous ones and take effect immediately"
      - "the most permissive combination of those tiers"
  - url: https://support.pendo.io/hc/en-us/articles/17541315915035-Data-collection-prevention-strategies
    quotes:
      - "The most general way to prevent Pendo from collecting data is to not initialize Pendo at all"
      - "turn off IP address and geolocation collection under Security and privacy"
      - "Turning off this setting doesn't remove data that's already collected"
      - "every page load, regardless of authentication, generates a new Visitor ID"
      - "Guides might show more than once to the same visitor"
  - url: https://support.pendo.io/hc/en-us/articles/19310195851931-Opt-out-of-tracking-with-DNP
    quotes:
      - "future events are no longer recorded for that visitor or account, guides are no longer displayed to that visitor or account, and replays aren't captured"
      - "With DNP, event history remains viewable in Pendo"
      - "Under Details, select the Do Not Process checkbox"
      - "Pendo still collects and stores this data, but Pendo users don't see that data in their analytics"
  - url: https://support.pendo.io/hc/en-us/articles/360041032971-Cookies-and-local-storage
    quotes:
      - "For versions 2.28.0 and above, we use local storage as standard and use first-party cookies as a fallback"
  - url: https://support.pendo.io/hc/en-us/articles/22367036606619
    quotes:
      - "Prevent the Pendo Web SDK from using cookies when local storage isn't available. This setting is on by default"
  - url: https://web-sdk.pendo.io/config/core
    quotes:
      - "Although the name refers to cookies, if set to true the web SDK will not persist any data in local storage or cookies"
      - "If this is set, the web SDK will not use local storage but will store all information as cookies using this domain"
      - "If set to true, the web SDK will only persist data using local storage and memory"
  - url: https://support.pendo.io/hc/en-us/articles/22832528657179-Global-data-hosting
    quotes:
      - "Pendo uses Google Cloud Platform (GCP) as the underlying platform"
      - "Pendo's default environment stores data in the United States (US)"
      - "data isn't replicated between environments"
  - url: https://support.pendo.io/hc/en-us/articles/360057485431-Migrating-Pendo-data-to-new-subscriptions
    quotes:
      - "US, EU, JP, AU, and US1 (for data that can only be accessed by US citizens)"
      - "across environments as a paid Professional Services engagement"
  - url: https://engageapi.pendo.io/api/collections/16265887/Tzm6jvKG?segregateAuth=true&versionTag=latest
    quotes:
      - "unrecoverable</strong></em>, regardless of agent version"
      - '<td><code>PUT</code></td>\n</tr>\n<tr>\n<td>URI</td>\n<td><code>/api/v1/metadata/:kind/pendo/value/:id/donotprocess'
  - url: https://support.pendo.io/hc/en-us/articles/10404697355803-Subscription-settings
    quotes:
      - "Collect IP addresses and geolocation"
      - "Pendo doesn't remove IP addresses and geolocation data that's already collected"
  - url: https://web-sdk.pendo.io/cookies/
    quotes:
      - "Per-tab/session bookkeeping (tab id, session id, clone detection)"
order: 5
---

Pendo does not show a consent banner. It can obey one, in either of two ways.

## Consent categories

Web apps have a **Cookie consent** tab at **Settings → Subscription settings → Applications → your app**. Each category says whether Pendo may identify the visitor, record analytics, show guides or record replays.[^1] Your code then passes the categories the visitor accepted:

```javascript
pendo.initialize({
  visitor: { id: user.id },
  account: { id: account.id },
  cookieConsentTiers: [],            // no choice made yet: nothing is collected
});

// when the visitor accepts in your banner
pendo.updateCookieConsent(["strictlyNecessary", "performance"], {
  visitor: { id: user.id },
  account: { id: account.id },
});
```

Not run; it follows the Web SDK documentation. Pass the identity again on the update, because Pendo drops it while consent is denied. Each update replaces the whole list, so call it with fewer categories when someone withdraws.[^2]

This feature fails open. Check four things before relying on it:

- **Every default category starts with everything on**, including Strictly necessary. Turn off what each one should not allow.[^1]
- **The tab must be saved and its switch turned on.** Without configured categories, even an empty list is ignored and Pendo collects as normal.[^2]
- **The IDs must match.** An unknown ID only logs a console warning.[^2]
- **Permissions add up.** With several categories accepted, the most permissive setting wins.[^2]

It does not exist for mobile or extension apps.[^1]

## Do not start Pendo

The simpler method needs no setup in Pendo: do not call `pendo.initialize()` until your consent tool says yes.[^3] You lose guides for people who decline, along with analytics. Whether help guides need consent at all is a legal question; the [ePrivacy Directive](doc:concepts/compliance/eprivacy-directive) covers the storage rule behind it.

## Do Not Process (DNP)

DNP is for one person or account who objects. It stops new events, guides and replays, and leaves the past data in place.[^4] To erase that too, [delete the visitor](doc:pendo/admin/data-retention#delete-a-visitor-or-account).

- **In Pendo:** open the record under **People → Visitors** or **Accounts** and tick **Do Not Process**.[^4]
- **By API:** `PUT` the value `true` to `/api/v1/metadata/visitor/pendo/value/VISITOR_ID/donotprocess`.[^10]

What is not collected in the meantime cannot be recovered.[^10] An **exclude list** is not a privacy tool: Pendo goes on collecting and only hides the data from reports.[^4]

## IP addresses and location

Turn off **Collect IP addresses and geolocation** under **Settings → Subscription settings → Security and privacy**.[^11] Addresses already stored stay until support removes them.[^3]

## Cookies and storage

Since Web SDK 2.28.0 Pendo keeps its state in localStorage,[^5] plus tab and session IDs in sessionStorage.[^12] Three settings change that:

- `cookieDomain` moves everything into first-party cookies, to share identity across subdomains.[^7]
- `localStorageOnly: true` rules cookies out.[^7]
- `disableCookies: true` stores nothing at all, localStorage included, despite its name.[^7] Without an ID from you, every page load is then a new visitor, and guides can repeat.[^3]

Pendo's articles disagree on what happens when localStorage is unavailable. One says cookies are the fallback;[^5] another says a setting that blocks that fallback is on by default.[^6] Look at **Cookies and data privacy** in your app's settings before you write your cookie policy, or set `localStorageOnly` and remove the doubt.

## Where data is stored

Pendo runs on Google Cloud. The default is the US; the EU, Japan and Australia are separate environments with no copying between them.[^8] A fifth, US1, is for data that only US citizens may access. Moving later is a paid migration.[^9]
