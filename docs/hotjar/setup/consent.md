---
title: Cookies and consent
summary: Hotjar sets first-party _hj cookies and storage items, has no consent switch of its own, and skips visitors with Do Not Track on; to wait for consent, do not load the script until it is given.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/36819973371409
  - https://help.hotjar.com/hc/en-us/articles/36819990504593
  - https://help.hotjar.com/hc/en-us/articles/36820004067985
  - https://help.hotjar.com/hc/en-us/articles/36819991204881
  - https://help.hotjar.com/hc/en-us/articles/36819964544913
order: 7
---

Hotjar does not offer a consent API. If your site needs consent before recording, the only control is whether the tracking code loads. Fire it from your consent tool or tag manager only after the visitor agrees. Hotjar leaves the classification of its cookies (analytics, performance and so on) to you and your lawyers.

## Who is never recorded

- Visitors with **Do Not Track** turned on. Surveys can still appear to them.
- Browsers with cookies, `localStorage` or `sessionStorage` disabled.
- Visitors whose IP address is on the site's block list.
- Anyone who opts out at Hotjar's own Do Not Track page, which applies across every site using Hotjar.

## Cookies and storage

All cookies are first party, set by the script on your domain, so third-party cookie blocking does not affect them. They are written to the top-level domain so sessions carry across subdomains, and that cannot be narrowed to one subdomain.

| Name | Type | Lasts | Purpose |
|---|---|---|---|
| `_hjSessionUser_{site_id}` | Cookie | 365 days | Hotjar's random user ID for this site |
| `_hjSession_{site_id}` | Cookie | [[fact:hotjar#session_timeout]], extended on activity | Current session |
| `_hjHasCachedUserAttributes` | Cookie | Session | Whether stored user attributes are current |
| `_hjUserAttributesHash` | Cookie | 2 minutes, renewed every 30 seconds | Detects changed attributes |
| `_hjCookieTest`, `_hjLocalStorageTest`, `_hjSessionStorageTest`, `_hjTLDTest` | Cookie | Removed almost at once | Capability checks and finding the top-level domain |
| `_hjClosedSurveyInvites`, `_hjDonePolls`, `_hjMinimizedPolls` | Cookie | 365 days | Survey state, so surveys do not reappear |
| `_hjUserAttributes` | Local storage | No expiry | Attributes from the Identify API |
| `hjActiveViewportIds` | Local storage | Until the page closes | Open viewports |
| `hjViewportId` | Session storage | Session | Viewport details |

`{site_id}` is replaced by your numeric site ID. Hotjar's random user ID is per site, so it does not follow a person between sites.

## What to tell visitors

Hotjar asks customers to describe it in their privacy policy and publishes sample wording. Whether you need opt-in consent depends on your jurisdiction; see the [cookie consent](doc:concepts/consent-and-privacy/cookie-consent) concept page.

Accounts moved to Contentsquare get a second family of cookies (`cs*`) alongside the `_hj*` ones, and Contentsquare's tag does not read your existing consent setup. Add those cookies to your consent tool when the move starts.
