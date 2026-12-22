---
title: Google Analytics on Webnode
summary: Webnode has its own GA4 field, and puts its own Google Analytics and Tag Manager IDs on your site as well.
status: proven
checked: 2026-12-22
sources:
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430807-how-to-add-your-google-analytics-code
    quotes:
      - "The Google code can be inserted on the site only if you have purchased a Standard, Profi or Business premium service plan."
      - "On the Website Settings tab, click Connect Account."
      - "Enter your Google Analytics Tracking ID and click Save."
      - "Your website includes Webnode codes for Google Analytics (G-92DTJYQXGQ) and Google Tag Manager (GTM-542MMSL). These codes are for detecting potential technical issues and do not require cookie consent."
      - "a connection to the latest version of Google Analytics, i.e. GA4, is available"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000477281-how-to-add-your-google-tag-manager-code
    quotes:
      - "click the Connect Account button in the Google Tag Manager row"
  - url: https://developers.google.com/tag-platform/tag-manager/datalayer
    quotes:
      - "Only one dataLayer object is supported per page."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430772-how-to-add-cookie-consent
    quotes:
      - "Once you have activated the cookie bar, Google Consent Mode v2 will also be active."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430912-how-to-set-up-your-online-store-with-google-analytics
    quotes:
      - "This feature is available with Standard or Profi Premium Package that allows you to get detailed information about purchased items"
      - "In the admin menu, click Ecommerce Settings."
      - "Click Google Analytics and paste your tracking ID"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430911-how-to-connect-web-to-conversion-tracking-services
    quotes:
      - "In the Online Store tab, click Set up next to Conversion Tracking."
      - "you can enter a Google Analytics code in this field to collect detailed information about orders, purchases, and products. Google Analytics must first be linked to the e-shop"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430867-how-to-connect-website-with-affilbox
    quotes:
      - "The connection is only possible with the Premium Profi or Business package, which include the e-shop conversion measurement function."
      - "send the price per order without VAT, without shipping cost, and without cost per payment"
      - "window['productsData']['items_price']"
      - "window['productsData']['transaction_id']"
      - "window['productsData']['currency']"
  - url: https://developers.google.com/tag-platform/gtagjs/routing
    quotes:
      - "If a send_to parameter is not set, events are routed to the default target group. The default group includes all products and accounts from config commands on the page"
---

Webnode has a field for your GA4 ID:[^1]

1. In the editor, click **Settings**.
2. On the **Website Settings** tab, click **Connect Account** in the Google Analytics row.
3. Enter your GA4 measurement ID, which Webnode calls the Tracking ID. Click **Save**, then publish.

This needs a Standard, Profi or Business plan.[^1] Turning on Webnode's cookie bar also turns on Google Consent Mode v2.[^4]

## The IDs you did not add

Webnode says your site also includes two tags that belong to Webnode: Google Analytics `G-92DTJYQXGQ` and Google Tag Manager `GTM-542MMSL`. It says they detect technical problems and do not need cookie consent.[^1] The container was in the HTML of both Webnode sites we read on 22 December 2026, `dauphinemulder.com` and `pracevnebi.cz`.

They matter in three situations:

- **Checking your installation.** Seeing a Google tag on the page does not mean yours is there. Look for your own ID.
- **Cookie audits.** A scanner can report Google tags even if you have connected nothing. We found no documented way to remove them, so describe them in your cookie notice. Whether they are exempt from consent is Webnode's view; take your own advice on it.
- **What you push to `dataLayer`.** Google supports only one `dataLayer` per page,[^3] so assume Webnode's container can read what you put there. Keep personal data out of it.

## Counted twice

Webnode also has a **Connect Account** button for Google Tag Manager.[^2] If your container includes a GA4 tag, leave the Google Analytics field empty.

## Store orders

Webnode says that connecting a store, on Standard or Profi, gives you details of the items sold.[^5] Do not rely on that for GA4. The article never mentions GA4, tells you to copy a "tracking ID" and switch on "Ecommerce Settings" in Google Analytics,[^5] and does not say which events are sent. Place a test order and look for `purchase` in [DebugView](doc:google-analytics/troubleshoot/debugging) before you trust the revenue.

If nothing arrives, you can send the event yourself. Go to **Settings → Online Store → Conversion Tracking → Set up**. The field for the "Order complete" page accepts Google Analytics code, once the account is connected.[^6] Conversion tracking needs Profi or Business.[^7]

Webnode's instructions for another tool, Affilbox, show that this page holds the order in `window['productsData']`. The price in it leaves out VAT, shipping and payment fees.[^7]

```html
<script>
  var order = window['productsData'];
  gtag('event', 'purchase', {
    send_to: 'G-XXXXXXX', // your own ID
    transaction_id: order['transaction_id'],
    value: order['items_price'],
    currency: order['currency']
  });
</script>
```

We have not run this on a live store. `send_to` sends the order to your property only; without it, the event goes to every Google ID configured on the page.[^8] The code sends the order total without the products; for those, see [the full purchase event](doc:google-analytics/setup/ecommerce#purchase). Do not use it if `purchase` already arrives, or you will count orders twice.
