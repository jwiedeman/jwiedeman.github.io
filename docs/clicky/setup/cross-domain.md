---
title: Subdomains and multiple sites
summary: "Clicky covers subdomains of a registered domain automatically and can share its cookie across them with cookie_domain; the third-party cookie that followed visitors between separate domains was retired in 2022."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/faq/tips/different/domain-validation
    quotes:
      - "Sub-domains are automatically supported, but any other domains also being tracked (e.g. a mirror) must be entered in the \"additional domains\" field."
  - url: https://clicky.com/help/custom
    quotes:
      - "would both get a cookie for \".yoursite.com\", which would then apply to every sub-domain of the root domain"
      - "would get a cookie for \".subdomain.yoursite.com\""
      - "This would make them appear a new unique visitor, which is not the desired result."
      - "The HTTP cookie specification states that the domain for a cookie must contain two periods."
      - "Disables all tracking cookies. Automatically set if visitor privacy is on"
      - "This allows customers with multiple websites to have a \"master\" site_id to log all data under, and then a separate unique site_id for each unique site."
      - "When set, only a single site_id will be tracked at a time."
  - url: https://clicky.com/blog/cookie-free-privacy-friendly-tracking-web-analytics
    quotes:
      - "March 21, 2022"
      - "We also had a single third-party cookie (\"cluid\") we used for cross-domain tracking, for those of you with multiple sites. We're killing third party cookies entirely now"
  - url: https://clicky.com/help/faq/features/content/domains
    quotes:
      - "If you are tracking multiple domains (including sub-domains) under a single site ID, this report will show a breakdown of the domains that were accessed."
  - url: https://clicky.com/help/faq/account/traffic-limits
    quotes:
      - "page views per month that your account can log"
  - url: https://clicky.com/help/faq/features/goals/no-worky/normal
    quotes:
      - "which will happen for sub-domains, mirror domains, downlaods, and outbound links"
order: 4
---

## Subdomains

Traffic from subdomains of the registered domain is accepted without setup.[^1] The **Domains** report, under content, splits page views by domain.[^4] In reports, pages on a subdomain carry the domain in their address, so include it when you write a goal URL for one.[^6]

With default visitor privacy there is no tracking cookie, and nothing more to configure. With privacy off, the entry point decides how far the cookie reaches:[^2]

- A visitor arriving at `example.com` or `www.example.com` gets a cookie for `.example.com`, which covers every subdomain.
- A visitor arriving first at `shop.example.com` gets a cookie for `.shop.example.com`, and becomes a new visitor on reaching the root domain.

To avoid the second case, set the cookie domain before the tracking code on every subdomain:

```js
var clicky_custom = clicky_custom || {};
clicky_custom.cookie_domain = '.example.com';
```

Keep the leading dot. Clicky says the value must contain two dots, so a bare `example.com` will not do.[^2] The sample follows Clicky's documentation; we have not run it.

## Separate domains

Clicky used to follow a person from one domain to another with a third-party cookie called `cluid`, and stopped in March 2022.[^3] We found no replacement in its documentation. What you can still do is choose where the traffic lands:

| You want | Do this |
|---|---|
| Separate reports | Register each domain as its own site |
| One combined report | Use one site ID and enter the other domains under **additional domains**[^1] |
| Both | Put two site IDs on each page: a shared master ID and the site's own. Each event is sent once per ID[^2] |

The traffic limit applies to the page views your whole account logs,[^5] so the double setup may use up the allowance twice as fast. Clicky's help does not say whether it does; ask support first if you are near the limit. If a second ID appears by accident, `clicky_custom.site_id_replace = 1` keeps only the last one declared.[^2]

For logged-in users, attaching the same `username` as [custom data](doc:clicky/setup/identify-users) on both domains lets you find the person in each.
