---
title: Google Tag Manager on Wix
summary: Connect the container by ID, then rename Wix's store fields into the ones GA4 expects.
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
    quotes:
      - "Tracking scripts for Google Analytics, Google Tag Manager, and Facebook and TikTok pixels don't work through custom code."
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/skills/add-tracking-codes-and-third-party-scripts
    quotes:
      - "Marketing Tags: a tracking ID for a supported service, shown under Marketing Integrations."
      - "A free site answers 428 with NOT_A_PREMIUM_SITE."
      - "Google Analytics, Tag Manager, heatmaps, session recording"
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/marketing-tags/introduction
    quotes:
      - "Only one marketing tag of each type is supported per Wix site."
      - "When the site owner changes the domain of a Wix site, the embedded marketing tags won’t load anymore."
      - "Tag Manager Container ID"
  - url: https://dev.wix.com/docs/sdk/host-modules/site/events/wix-stores/purchase
    quotes:
      - "orderId text Order ID. revenue text Total purchase amount. currency currency Purchase currency in ISO-4217 format. contents array All purchased products."
      - "contents.id text Product ID. contents.name text Product name. contents.category text Collection name. contents.price currency Product price."
      - "contents.quantity number Quantity of product ordered."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm&hl=en
    quotes:
      - "ecommerce.transaction_id"
      - "ecommerce.items"
      - "Each item in the items array only requires item_id or item_name"
  - url: https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/about-mpa-architecture
    quotes:
      - "MPA architecture is gradually replacing Single-Page Application (SPA) architecture across Wix sites."
  - url: https://stape.io/helpdesk/documentation/wix-app-overview-for-sgtm
    quotes:
      - "adds a web Google Tag Manager (GTM) snippet to your Wix site"
      - "the app pushes standard GA4 ecommerce events into dataLayer"
      - "You can use it on its own or together with another plugin that already injects GTM."
      - "Stape's app for Wix is free"
      - "the redirect to thank-you page didn't occur on some payment gateways"
  - url: https://stape.io/helpdesk/documentation/how-to-set-up-wix-app-for-sgtm
    quotes:
      - "adds _stape to event names so they don’t clash with existing dataLayer pushes"
      - "Add your GTM server container URL."
      - "Purchase webhook – send a purchase event when a new order is created."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtm&hl=en
    quotes:
      - "value number Yes* 30.03 The monetary value of the event."
      - "Don't include shipping or tax."
---

Enter the container ID (`GTM-XXXXXXX`) under **Marketing Integrations** in the site dashboard.[^2] Wix's documentation says the container snippet does not work when pasted into Custom Code.[^1] A free site is refused.[^2] A site holds one container, and changing the domain stops it until you reconnect it.[^3]

Wix's guide puts Tag Manager in the analytics consent category.[^2] If the visitor refuses analytics, assume the whole container may be missing, advertising tags included. Test it with the cookie banner refused.

## Wix's store events do not use GA4's names

GA4 reads a purchase from `transaction_id`, `value`, `currency` and an `items` list,[^5] and wants `value` as a number.[^9] Wix describes the same purchase with its own fields:[^4]

| Wix field | GA4 parameter |
|---|---|
| `orderId` | `transaction_id` |
| `revenue`, listed as text | `value` |
| `currency` | `currency` |
| `contents` | `items` |
| `contents[].id`, `.name`, `.category` | `item_id`, `item_name`, `item_category` |
| `contents[].price`, `.quantity` | `price`, `quantity` |

Google wants `value` without shipping or tax.[^9] Wix calls `revenue` the total purchase amount,[^4] so compare it with a test order that has both. If they are included, work out `value` from the items.

Those are the fields Wix documents for its [event system](doc:wix/reference/events). Its developer site does not describe how they are laid out in the data layer, so read that from your own site:

1. Open Tag Manager's preview on the published site and place a test order.
2. Note the event name and the path to `contents` in the data layer.
3. Create a data layer variable for each field you need.
4. Build `items` in a Custom JavaScript variable. This one expects a data layer variable named `Wix contents` and was not run on a live Wix site:

   ```javascript
   function() {
     return ({{Wix contents}} || []).map(function(p) {
       return {
         item_id: p.id,
         item_name: p.name,
         item_category: p.category,
         price: Number(p.price),
         quantity: Number(p.quantity) || 1
       };
     });
   }
   ```

Apps in the Wix App Market do the renaming for you. Stape's free one adds the container and pushes events in GA4's own format.[^7] It works beside a container that is already connected,[^7] so let either the app or Marketing Integrations load the container, not both. If you run a [server container](doc:google-tag-manager/setup/server-side), it can also send purchases from Wix's server when the order is created,[^8] which covers buyers who never reach the Thank You page.[^7] If Wix's own events stay in use, turn on its option that adds `_stape` to event names, or a tag may fire for both.[^8]

## Page views

Some Wix sites change pages without reloading, and Wix is gradually moving them to full page loads.[^6] [Find out which you have](doc:wix/setup/add-scripts#load-once-or-on-every-page). On a site that does not reload, a trigger on container load runs once per visit, so follow [single-page apps](doc:google-tag-manager/setup/single-page-apps). A History Change trigger built for that stops firing on page changes once the site moves to full loads. Use it together with the normal page view trigger, and check for doubles.

## Do not also connect Google Analytics

If the container sends GA4 page views, leave the Google Analytics integration disconnected. Both together record each page twice.
