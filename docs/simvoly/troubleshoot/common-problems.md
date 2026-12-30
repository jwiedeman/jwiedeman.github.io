---
title: Common problems
summary: Fixes for a site that is offline, a domain without a certificate, changes that do not show, and events or orders that are counted wrong.
status: proven
checked: 2026-12-30
sources:
  - url: https://simvoly.com/terms-and-conditions
    quotes:
      - "Upon completion of those 14 days the website will become non-active (expired) until the User subscribes for the paid Simvoly services."
      - "We can delete the content of any trial or expired website without notice."
  - url: https://help.easyfunnels.io/en-us/article/youve-reached-the-bandwidth-limit-for-your-website-1qlmgwl/
    quotes:
      - 'If you exceed your bandwidth limit, your site will be shown as inactive to any visitors until you upgrade or the limit resets.'
  - url: https://help.easyfunnels.io/en-us/article/ssl-certificates-1mm79jq/
    quotes:
      - 'All certificates are installed automatically'
      - 'it might take up to 48 hours for SSLs to install onto a newly connected domain'
      - 'If your SSL is not working, check that you have set up your DNS records properly.'
  - url: https://help.funnelrun.com/connect-a-domain/
    quotes:
      - 'click on Website/Funnel Settings and then Domains'
      - 'a screen with 2 DNS records will show'
      - 'You should have only one A record with @ as Host/Name and only one CNAME record with www as Host/Name.'
  - url: https://simvoly.com/website-builder
    quotes:
      - "Edits are saved as a draft first, so you can review every page. Visitors only see the changes after you press Publish."
      - "Compare earlier versions of a page and restore one in a click"
  - url: https://static.web-repository.com/scripts/platform.client.min.js?v=1283
    quotes:
      - 'window.gtag?gtag("event","purchase",{transaction_id:'
      - 'window.gtag?gtag("event","generate_lead"):window.dataLayer'
      - 'gtag("event","begin_checkout",{currency:n||WebPlatform.Store.currency,items:WebPlatform.Store._getOrderProductsForGA(t.items)}):window.dataLayer'
      - 'WebPlatform.Store.reportPurchase(r.uid,i.order.id,i.purchasedItems,i.total'
  - url: https://simvoly.com/funnel-builder
    quotes:
      - 'Offer an upgrade buyers accept in one click after purchase'
  - url: https://help.funnelrun.com/tracking-who-fills-your-form-registers-or-checkouts-via-utm/
    quotes:
      - 'create a property called utm_source'
      - 'add a Hidden Field with the name utm_source'
      - 'map that field from the dropdown to the utm_source we just created in the Contacts as a property'
  - url: https://static.web-repository.com/scripts/common/hit.js?v=1283
    quotes:
      - "if (!WebPlatform.areSystemAnalyticsEnabled() || window.location.pathname.indexOf('/_preview') === 0 || isPreview"
  - url: https://letsencrypt.org/docs/ipv6-support/
    quotes:
      - 'Let''s Encrypt will always'
      - 'prefer the IPv6 addresses for the initial connection'
      - 'or to remove the AAAA record if the'
order: 1
---

Some of these fixes come from [resellers' help centers](doc:simvoly#where-these-pages-get-their-facts), because Simvoly's own does not cover them.

## The whole site is offline

- **The trial or subscription ended.** A site stops working after its 14-day trial until you subscribe. Act quickly, because Simvoly may delete an expired site without notice.[^1]
- **The bandwidth is used up.** Visitors see the site as inactive until you upgrade or the limit resets.[^2] Then [make the pages lighter](doc:simvoly/troubleshoot/slow-loading).

## The domain shows "not secure"

The platform installs the certificate by itself, which can take up to 48 hours after you connect the domain.[^3] If it is still missing, the DNS records at your registrar are the usual reason:

1. Compare them with the two records shown under **Website Settings → Domains**.[^4]
2. Keep exactly one A record for `@` and one CNAME for `www`.[^4] Delete a leftover A record from the previous host.
3. Delete any AAAA record left over from the previous host. On 2026-12-30 the certificates of `moved.simvoly.com` and two reseller sites came from Let's Encrypt, which checks the IPv6 address first when a domain has one.[^10]
4. If the records are right and 48 hours have passed, ask support.

## A change does not show

Edits are saved as a draft. Visitors see them after you click **Publish**. If the published version is wrong, restore an earlier version of the page.[^5]

## Leads or orders are counted twice

Simvoly's script sends `purchase` and `generate_lead` to Google by itself.[^6] A tag on the thank-you page or on form submissions repeats them. Remove yours, or see [the full list of events](doc:simvoly/setup/add-scripts#events-simvoly-sends-by-itself).

## Upsell revenue is missing in GA4

When a buyer accepts a one-click upsell after the purchase,[^7] Simvoly sends another `purchase` with an order number, the items just bought and a total.[^6] We could not tell whether the number is the same as in the first event. If it is, the upsell is lost: GA4 [ignores a second purchase](doc:google-analytics/setup/ecommerce#stop-duplicate-orders) with the same number from the same user. We read this in the code and have not placed a test order. Nor does the code show whether that total is the upsell alone or the whole order. Compare Simvoly with GA4 for one order that has an upsell.

## A Tag Manager trigger on `ecommerce` never fires

Simvoly's script sends that event only on pages without a `gtag` function,[^6] and the published pages we inspected had one. [Use the browser events](doc:simvoly/setup/add-scripts#with-google-tag-manager) instead.

## Contacts have no campaign source

The help center's way to record `utm_source` needs a field for it in each form. Create a contact property called `utm_source`, add a hidden field with the same name to the form or checkout, and map the field to the property.[^8]

## Simvoly's visitor count differs from GA4

The built-in statistics skip previews and visitors who turned them off in the analytics popup.[^9] GA4 follows its own tag, consent signals and filters, so the two will not match. Use one of them for a given report. General causes are in [Why numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ).
