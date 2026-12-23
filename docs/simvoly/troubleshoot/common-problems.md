---
title: Common problems
summary: Fixes for a site that is offline, a domain without a certificate, changes that do not show, and events or orders that are counted wrong.
status: proven
checked: 2026-12-22
sources:
  - url: https://simvoly.com/terms-and-conditions
    quotes:
      - "Upon completion of those 14 days the website will become non-active (expired) until the User subscribes for the paid Simvoly services."
      - "We can delete the content of any trial or expired website without notice."
  - url: https://intercom.help/swift-websites-ai/en/articles/11788711-page-size-speed-and-bandwidth-consumption
    quotes:
      - "If your website exceeds this limit, it will go offline."
  - url: https://intercom.help/swift-websites-ai/en/articles/11802403-ssl-certificates
    quotes:
      - "it might take up to 48 hours for SSLs to install onto a newly connected domain"
      - "There cannot be two A records."
      - "see if there is an AAAA record appearing. If so, please delete it from the DNS."
      - "Website Settings -> Domain -> Gear button next to the domain name -> Toggle DNS Settings"
      - "open your domain with http instead of https"
      - "give it 30 minutes to an hour and try again using http"
  - url: https://intercom.help/swift-websites-ai/en/articles/11788397-connect-a-domain
    quotes:
      - "You should have only one A record with @ as Host/Name and only one CNAME record with www as Host/Name"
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
  - url: https://intercom.help/swift-websites-ai/en/articles/11788819-upsells-and-downsells
    quotes:
      - "A single click instantly charges them and adds the product to their order."
  - url: https://intercom.help/swift-websites-ai/en/articles/11788511-tracking-who-fills-out-forms-registers-or-checks-out-via-utm
    quotes:
      - "add a Hidden Field with name being utm_source"
      - "map that field from the dropdown to the utm_source that we just created in the Contacts as a property"
  - url: https://static.web-repository.com/scripts/common/hit.js?v=1283
    quotes:
      - "if (!WebPlatform.areSystemAnalyticsEnabled() || window.location.pathname.indexOf('/_preview') === 0 || isPreview"
order: 1
---

Some of these fixes come from [a reseller's help center](doc:simvoly#where-these-pages-get-their-facts), because Simvoly's own does not cover them.

## The whole site is offline

- **The trial or subscription ended.** A site stops working after its 14-day trial until you subscribe. Act quickly, because Simvoly may delete an expired site without notice.[^1]
- **The bandwidth is used up.** The site goes offline until you buy more or the billing period restarts.[^2] Then [make the pages lighter](doc:simvoly/troubleshoot/slow-loading).

## The domain shows "not secure"

Simvoly installs the certificate by itself, which can take up to 48 hours after you connect the domain.[^3] If it is still missing, the DNS records at your registrar are the usual reason:

1. Compare them with **Website Settings → Domain → gear button → Toggle DNS Settings**.[^3]
2. Keep exactly one A record for `@` and one CNAME for `www`.[^4] Delete a leftover A record from the previous host.
3. Delete any AAAA record.[^3]
4. If the records are right and 48 hours have passed, open the domain with `http://` in a private window, wait 30 to 60 minutes and try again. The help article gives this as a way to force the installation.[^3]

## A change does not show

Edits are saved as a draft. Visitors see them after you click **Publish**. If the published version is wrong, restore an earlier version of the page.[^5]

## Leads or orders are counted twice

Simvoly's script sends `purchase` and `generate_lead` to Google by itself.[^6] A tag on the thank-you page or on form submissions repeats them. Remove yours, or see [the full list of events](doc:simvoly/setup/add-scripts#events-simvoly-sends-by-itself).

## Upsell revenue is missing in GA4

When a buyer accepts a one-click upsell, Simvoly sends another `purchase` with an order number, the items just bought and a total.[^6] The upsell is added to the existing order,[^7] so the number is probably the same as in the first event. GA4 [ignores a second purchase](doc:google-analytics/setup/ecommerce#stop-duplicate-orders) with the same number from the same user. We worked this out from the code and have not placed a test order. Nor does the code show whether that total is the upsell alone or the whole order. Compare Simvoly with GA4 for one order that has an upsell.

## A Tag Manager trigger on `ecommerce` never fires

Simvoly's script sends that event only on pages without a `gtag` function,[^6] and the published pages we inspected had one. [Use the browser events](doc:simvoly/setup/add-scripts#with-google-tag-manager) instead.

## Contacts have no campaign source

The help center's way to record `utm_source` needs a field for it in each form. Create a contact property, add a hidden field called `utm_source` to the form or checkout, and map the field to the property.[^8]

## Simvoly's visitor count differs from GA4

The built-in statistics skip previews and visitors who turned them off in the analytics popup.[^9] GA4 follows its own tag, consent signals and filters, so the two will not match. Use one of them for a given report. General causes are in [Why numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ).
