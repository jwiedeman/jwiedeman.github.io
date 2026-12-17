---
title: Cross-domain tracking
summary: List every domain as an alias URL, turn on cross-domain linking so links carry a pk_vid parameter, and put the same tracking code on all domains; it does not work with cookies disabled.
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/faq/how-to/faq_23654/
  - https://github.com/matomo-org/matomo/blob/6.x-dev/js/piwik.js
order: 7
---

The visitor ID lives in a first-party cookie, which one domain cannot read from another. Without linking, a visitor who goes from `shop.example` to `pay.example` becomes two visitors and two visits, and the second visit's source is your own first domain.

Subdomains of one domain do not need this. Set the cookie domain to the parent instead (`_paq.push(['setCookieDomain', '*.example.com'])`, or the matching option on the Tracking Code screen).

## Set it up

1. In [[fact:matomo#websites_path]], edit the website and list every domain under **Alias URLs**. Linking needs at least two.
2. In [[fact:matomo#tracking_code_path]], open the advanced options and tick **Enable Cross Domain linking**. The generated code gains two lines:

   ```js
   _paq.push(['setDomains', ['*.example.com', '*.example-pay.com']]);
   _paq.push(['enableCrossDomainLinking']);
   ```

3. Put that same code on every domain in the list.
4. Test: click a link from one domain to the other. The landing URL should carry `pk_vid=...`, which holds the visitor ID and a timestamp.

With Tag Manager, tick **Enable cross domain linking** in the Matomo Configuration variable and list the domains in its **Domains** field instead.

## Where it breaks

- **Anything that is not a clicked link.** The current tracker listens for clicks on the whole page (set up by `enableLinkTracking`) and adds `pk_vid` to a link to another listed domain at the moment it is clicked, so links added by script are covered as long as link tracking is on. Matomo's FAQ still describes an older behaviour where only links present at load were changed. Forms that post to the other domain, `window.location` redirects and buttons that navigate by script get nothing; read the value with `getCrossDomainLinkingUrlParameter` and add it yourself.
- **Late clicks.** By default the parameter is valid for 180 seconds. A link copied and opened later starts a new visitor. `setCrossDomainLinkingTimeout` changes it.
- **Cookies disabled** or not yet consented. With no visitor cookie there is nothing to pass.
- **Redirects that drop query strings.** If a redirect on the receiving domain strips `pk_vid`, the link has no effect.
- **CNIL compliance mode** turns cross-domain tracking off.
