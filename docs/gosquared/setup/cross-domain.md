---
title: Subdomains and multiple sites
summary: GoSquared sets a separate cookie per subdomain unless you set cookieDomain; separate websites belong in separate projects, and GoSquared offers no link-decoration method for crossing domains.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/support/articles/1111439-using-gosquared-on-subdomains
  - https://www.gosquared.com/support/articles/1604615-tracking-multiple-sites
  - https://www.gosquared.com/support/articles/90701212-general
  - https://www.gosquared.com/docs/javascript-tracking-code/configuration/
  - https://www.gosquared.com/docs/javascript-tracking-code/multiple-tracking-codes/
order: 4
---

## Subdomains

By default each subdomain gets its own cookie, even with the same code. A visitor moving from `www.example.com` to `app.example.com` is then counted twice, and returning visitors look new. To share one cookie, add this after the snippet on **every** subdomain and on the root domain:

```js
_gs('set', 'cookieDomain', '.example.com');
```

GoSquared's FAQ also suggests the opposite: a separate project per subdomain, each with its own code. Choose one project with `cookieDomain` if you want one visitor journey, or separate projects if each subdomain is really its own site.

## Separate domains

Each website normally gets its own project: click the project picker at the top of the sidebar, then **+**, and enter the address. Each project has its own token, dashboards and sharing, and plans include several projects.

GoSquared documents no way to carry a visitor from `example.com` to `example-shop.com`. If visitors log in on both, identifying them with the same email on each joins them in Contacts.

## Two projects on one page

You can load two tokens and name them, for example to send an app's traffic to both a product project and a company-wide project:

```js
_gs('GSN-111111-A', 'siteTracker');
_gs('GSN-222222-B', 'appTracker');
_gs('siteTracker.set', 'trackParams', false);
```

Expect both projects to record the traffic. If you put the wrong project's code on a site, remove it at once: GoSquared cannot clean the mixed data out.

Samples follow GoSquared's documentation; we have not run them.
