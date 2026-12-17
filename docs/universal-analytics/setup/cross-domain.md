---
title: Cross-domain tracking
summary: Cookies belong to one domain, so the visitor ID was passed in the link. ga.js used __utm parameters and analytics.js used a _ga parameter that expired after two minutes.
status: reviewed
checked: 2026-12-16
sources:
  - https://web.archive.org/web/20230118142632/https://developers.google.com/analytics/devguides/collection/analyticsjs/linker
  - https://web.archive.org/web/20170228220230/https://developers.google.com/analytics/devguides/collection/upgrade/reference/gajs-analyticsjs
  - https://web.archive.org/web/20050503220734/http://www.urchin.com/__utm63.js
  - https://support.google.com/analytics/answer/2731565
order: 7
---

Without this, a customer who moved from `shop.example` to a checkout on `pay.example` became a new user, and the order was credited to a referral from your own site.

## analytics.js

The same code on every domain:

```javascript
ga('create', 'UA-XXXXX-Y', 'auto', { allowLinker: true });
ga('require', 'linker');
ga('linker:autoLink', ['shop.example', 'pay.example']);
ga('send', 'pageview');
```

When someone clicked a link to a listed domain, the script added `_ga=1.199239214.1624002396.1440697407`. The other site read the ID and stored it.

- The value expired after two minutes, so a copied link did not merge two people.
- It was added at the moment of the click. Navigation done by a script needed `linker:decorate` or the tracker's `linkerParam` value.
- Forms needed a fourth argument, `true`. Iframes were not covered.
- A redirect or a security rule that dropped unknown parameters broke it.
- Your own domains also had to be on the property's **Referral Exclusion List**. Otherwise each crossing started a new session.

## ga.js

```javascript
_gaq.push(['_setDomainName', 'shop.example']);
_gaq.push(['_setAllowLinker', true]);
```

```html
<a href="https://pay.example/" onclick="_gaq.push(['_link', 'https://pay.example/']); return false;">Pay</a>
```

`_link` put the whole set of `__utm` cookies in the address and then moved the visitor itself. Forms used `_linkByPost`.

Links written this way depend on the script. If `ga.js` does not load but the `_gaq` array is still defined, the link does nothing. See [Remove old code](doc:universal-analytics/troubleshoot/remove-old-code#4-links-and-forms-that-depend-on-it).

`ga.js` and `analytics.js` could not pass IDs to each other, so every domain had to be upgraded together.

## In GA4

It is a setting instead of code, and the parameter is `_gl`. See [cross-domain in GA4](doc:google-analytics/setup/cross-domain).
