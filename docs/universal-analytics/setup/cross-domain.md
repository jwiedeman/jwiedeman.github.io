---
title: Cross-domain tracking
summary: Cookies belong to one domain, so the visitor ID was passed in the link. ga.js used __utm parameters and analytics.js used a _ga parameter that expired after about two minutes.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/2795830
    quotes:
      - "Without your domain in the exclusion list, when a user goes from one subdomain to another on your site, Analytics sees that as a referral"
      - "Because each referral triggers a new session, excluding referrals (or not excluding referrals) affects how sessions are calculated"
      - "Referral exclusion is helpful when you employ cross-domain tracking"
      - "This Universal Analytics feature is only available for websites using gtag.js or analytics.js."
  - url: https://www.google-analytics.com/analytics.js
    quotes:
      - "T(\"allowLinker\",void 0,!1)"
      - "X(\"decorate\",b,b.ca,20)"
      - "X(\"autoLink\",b,b.S,25)"
      - "S(\"linkerParam\""
      - "b=\"_ga=2.\"+K(pa(c+b,0)"
      - "b!=Ic(a,0)&&b!=Ic(a,-1)&&b!=Ic(a,-2)"
  - url: https://www.google-analytics.com/ga.js
    quotes:
      - "a(\"_link\",U.prototype.link,101)"
      - "a(\"_linkByPost\",U.prototype.ua,102)"
      - "\"_setAllowLinker\""
      - "a(\"_setDomainName\""
      - "J.location.href=ce(this.a,a,b)"
  - url: https://www.google-analytics.com/urchin.js
    quotes:
      - "p=\"__utma=\"+a+\"&__utmb=\"+b+\"&__utmc=\"+c+\"&__utmx=\"+x+\"&__utmz=\"+z+\"&__utmv=\"+v+\"&__utmk=\"+k;"
  - url: https://support.google.com/analytics/answer/10071811
    quotes:
      - "via a URL parameter (_gl)"
order: 7
---
Without this, a customer who moved from `shop.example` to a checkout on `pay.example` became a new user, and the order was credited to a referral from your own site.

The details below come from reading the scripts, which Google still serves.[^2][^3] The samples have not been run against a live property, because none is left.

## analytics.js

The same code on every domain:

```javascript
ga('create', 'UA-XXXXX-Y', 'auto', { allowLinker: true });
ga('require', 'linker');
ga('linker:autoLink', ['shop.example', 'pay.example']);
ga('send', 'pageview');
```

When someone clicked a link to a listed domain, the script added a `_ga=` parameter: a version number, a check value, then the visitor's IDs. The other site read the ID and stored it. `allowLinker` was off by default, so a site without it ignored the parameter.[^2]

- The check value is based on the time and is accepted for about two minutes,[^2] so a copied link did not merge two people.
- It was added at the moment of the click. Navigation done by a script needed `linker:decorate` or the tracker's `linkerParam` value.[^2]
- Forms needed a fourth argument, `true`. Only links and forms were covered, not iframes.
- A redirect or a security rule that dropped unknown parameters broke it.
- Your own domains also had to be on the property's **Referral Exclusion List**. Otherwise each crossing started a new session.[^1]

## ga.js

```javascript
_gaq.push(['_setAccount', 'UA-XXXXX-X']);
_gaq.push(['_setDomainName', 'shop.example']);
_gaq.push(['_setAllowLinker', true]);
_gaq.push(['_trackPageview']);
```

```html
<a href="https://pay.example/" onclick="_gaq.push(['_link', 'https://pay.example/']); return false;">Pay</a>
```

`_link` put the whole set of `__utm` cookies in the address, as `urchin.js` had done,[^4] and then moved the visitor itself. Forms used `_linkByPost`.[^3]

Links written this way depend on the script. If `ga.js` does not load but the `_gaq` array is still defined, the link does nothing. See [Remove old code](doc:universal-analytics/troubleshoot/remove-old-code#4-links-and-forms-that-depend-on-it).

`ga.js` links carry `__utm` parameters and `analytics.js` links carry `_ga`,[^2][^4] and neither script reads the other's from the address. So every domain had to be upgraded together.

## In GA4

It is a setting instead of code, and the parameter is `_gl`.[^5] See [cross-domain in GA4](doc:google-analytics/setup/cross-domain).
