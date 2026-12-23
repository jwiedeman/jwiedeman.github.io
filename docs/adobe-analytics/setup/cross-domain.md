---
title: Cross-domain tracking
summary: Pass the visitor's ECID to your other domains in the adobe_mc URL parameter, with appendVisitorIDsTo for AppMeasurement or appendIdentityToUrl for the Web SDK, and send both sites to one report suite.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/identity/cross-domain-sharing.md
    quotes:
      - 'a visitor who clicks from one of your domains to another is treated as a new, unknown person on the destination site'
      - 'This parameter carries the visitor''s [ECID](./overview.md), your organization ID, and a timestamp.'
      - 'the Web SDK automatically reads it'
      - 'All participating domains use the same'
      - 'version **2.11.0 or later**'
      - 'Your code controls the links or redirects between domains'
      - 'The page loads and sends its first Edge Network request within **five minutes** of the redirect'
      - 'Use the [**[!UICONTROL Redirect with identity]**]'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/cookies/cookies.md
    quotes:
      - 'Firefox and Safari started blocking third-party cookies by default'
      - 'cookie to provide a persistent identifier for visitors across different customer domains'
  - url: https://github.com/AdobeDocs/id-service.en/blob/main/help/library/get-set/appendvisitorid.md
    quotes:
      - 'Available in `VisitorAPI.js` version 1.7.0 or higher.'
      - 'appends the MID as a query parameter in the URL redirect from the original domain to the destination domain'
      - 'extracts the MID from the URL instead of sending a request to Adobe for that visitor''s ID'
      - 'you must have implemented the Visitor ID Service and own the source and destination domains'
      - 'Cross Domain tracking will not work as intended if the ECID is rejected initially (or previously).'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/global-rs.md
    quotes:
      - 'If a visit starts on one site then clicks to another of your owned sites before triggering a success event, attribution is accurately collected.'
      - 'This function merges visitor data when users click from one domain to another.'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/appendidentitytourl.md
    quotes:
      - 'If consent has not been provided, the URL from this method is returned unchanged.'
      - 'The method returns a URL with the identifier appended as a query string.'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/idmigrationenabled.md
    quotes:
      - 'on the same domain (or a subdomain of the same parent domain) where the AMCV cookie was set'
order: 11
---

Each domain has its own first-party cookies, so a visitor who clicks from `example.com` to `example-shop.com` is a new, unknown visitor on the second site.[^1] Adobe's third-party `demdex.net` cookie can bridge this, but Safari and Firefox block third-party cookies by default,[^2] so the reliable method is to carry the ID in the link.

Both libraries add the ECID to the destination URL as a query parameter.[^3][^1] The Web SDK's parameter is called `adobe_mc` and holds the ECID, your organization ID and a timestamp.[^1] The ID code on the destination page reads it and reuses the ECID instead of creating a new one.[^3][^1]

## Requirements

- The same Adobe organization ID on every domain.[^1]
- On both the source and the destination, the ID service (for AppMeasurement)[^3] or the Web SDK, version 2.11.0 or later.[^1]
- Control of the links or redirects between the domains.[^1]
- Both domains sending to the same report suite. A [global report suite](doc:adobe-analytics/setup/plan#choose-the-report-suite-layout) also credits the right source when a visit starts on one site and converts on another.[^4]

## AppMeasurement with the ID service

Use `Visitor.appendVisitorIDsTo(url)`, in `VisitorAPI.js` 1.7.0 or later, on links to your other domains:[^3]

```js
var visitor = Visitor.getInstance("XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg");
document.addEventListener("mousedown", function (e) {
  var a = e.target.closest("a[href]");
  if (a && /(^|\.)example-shop\.com$/.test(a.hostname)) {
    a.href = visitor.appendVisitorIDsTo(a.href);
  }
});
```

## Web SDK

Use the `appendIdentityToUrl` command,[^5] or the **Redirect with identity** action in the tag extension:[^1]

```js
document.addEventListener("click", function (e) {
  var a = e.target.closest("a[href]");
  if (!a || !/(^|\.)example-shop\.com$/.test(a.hostname)) return;
  e.preventDefault();
  alloy("appendIdentityToUrl", { url: a.href }).then(function (result) {
    window.open(result.url, a.target || "_self");
  });
});
```

Both samples are adapted from Adobe's and were not run here. Replace `example-shop.com` with your own domain list.

The destination page must send its first Edge Network request within five minutes, or the parameter expires.[^1] Keep the parameter through redirects: one that drops query strings silently breaks the handoff.

## Things that break it

- **Consent.** If the visitor refused the ECID earlier, the ID service does not use the ID in the URL.[^3] The Web SDK returns the URL unchanged when consent has not been given.[^5]
- **Different report suites per domain.** The ECID matches, but each suite counts its own visitor.
- **Treating subdomains as separate domains.** The `AMCV_` ID cookie can be read on every subdomain of the same parent domain,[^6] so links between `www.example.com` and `shop.example.com` do not need the parameter.
