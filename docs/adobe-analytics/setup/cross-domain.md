---
title: Cross-domain tracking
summary: Pass the visitor's ECID to your other domains in the adobe_mc URL parameter, with appendVisitorIDsTo for AppMeasurement or appendIdentityToUrl for the Web SDK, and send both sites to one report suite.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/id-service.en/blob/main/help/library/get-set/appendvisitorid.md
  - https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/identity/cross-domain-sharing.md
  - https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/appendidentitytourl.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/global-rs.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/cookies/cookies.md
order: 11
---

Each domain has its own first-party cookies, so a visitor who clicks from `example.com` to `example-shop.com` gets a new ECID on the second site and is counted twice. Adobe's third-party `demdex.net` cookie once bridged this, but Safari and Firefox block third-party cookies, so the reliable method is to carry the ID in the link.

Both libraries add a query parameter named `adobe_mc` to the destination URL, holding the ECID, your organization ID and a timestamp. The ID code on the destination page reads it and reuses the ECID instead of creating a new one.

## Requirements

- The same Adobe organization ID on every domain.
- The ID service (AppMeasurement) or the Web SDK (version 2.11.0 or later) on both source and destination.
- Both domains sending to the same report suite, or the visits still will not join up. A [global report suite](doc:adobe-analytics/setup/plan#choose-the-report-suite-layout) also keeps attribution when a visit starts on one site and converts on another.
- Your code controls the links or redirects between the domains.

## AppMeasurement with the ID service

Use `Visitor.appendVisitorIDsTo(url)` (VisitorAPI.js 1.7.0 or later) on links to your other domains:

```js
var visitor = Visitor.getInstance("XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg");
document.addEventListener("click", function (e) {
  var a = e.target.closest("a[href]");
  if (a && /(^|\.)example-shop\.com$/.test(a.hostname)) {
    a.href = visitor.appendVisitorIDsTo(a.href);
  }
});
```

## Web SDK

Use the `appendIdentityToUrl` command, or the **Redirect with identity** action in the tag extension:

```js
document.addEventListener("click", function (e) {
  var a = e.target.closest("a[href]");
  if (!a || !/(^|\.)example-shop\.com$/.test(a.hostname)) return;
  e.preventDefault();
  alloy("appendIdentityToUrl", { url: a.href }).then(function (result) {
    window.location.href = result.url;
  });
});
```

Both samples are adapted from Adobe's and were not run here. Replace `example-shop.com` with your own domain list.

The destination page must send its first Edge Network request within five minutes, or the parameter is treated as expired. Keep the parameter through redirects; a redirect that drops query strings silently breaks the handoff.

## Things that break it

- **Consent.** If the visitor refused the ECID earlier, the ID service will not reuse an ID passed in the URL.
- **Different report suites per domain.** The ECID matches, but each suite counts its own visitor.
- **Subdomains are not cross-domain.** `www.example.com` and `shop.example.com` share cookies on `example.com` already; no parameter is needed.
