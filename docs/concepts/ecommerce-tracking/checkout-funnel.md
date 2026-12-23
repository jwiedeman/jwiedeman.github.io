---
title: "Checkout funnel"
group: "Buying"
order: 1
summary: "Which event marks each checkout step in GA4, Meta and Shopify, when to fire it, and how to read the gaps between steps."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
    quotes:
      - "When a user subsequently views the cart, send the view_cart event with all items in the cart."
      - "Measure the first step in a checkout process by sending a begin_checkout event"
      - "When a user proceeds to the next step in the checkout process and adds shipping information, send an add_shipping_info event."
      - "Send the add_payment_info event when a user submits their payment information."
      - "Measure a purchase by sending a purchase event"
  - url: https://developers.facebook.com/docs/meta-pixel/reference/
    quotes:
      - "When a person enters the checkout flow prior to completing the checkout flow."
      - "When payment information is added in the checkout flow."
      - "When a purchase is made or checkout flow is completed."
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events
    quotes:
      - "event logs an instance where a customer visited the cart page"
      - "event logs an instance of a customer starting the checkout process"
      - "event logs an instance of a customer submitting their mailing address"
      - "event logs an instance where the customer chooses a shipping rate"
      - "event logs an instance of a customer submitting their payment information"
      - "event logs when a visitor completes a purchase"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_started
    quotes:
      - "For Checkout Extensibility, this event is triggered every time a customer enters checkout."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "This metric counts the occurrence of the begin_checkout event."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/set-up-ecommerce
    quotes:
      - "You can trigger the purchase event when the purchase page loads or when a \"Purchase\" button is clicked."
      - "you could add the event on the confirmation page that appears when someone makes a purchase"
  - url: https://baymard.com/lists/cart-abandonment-rate
    quotes:
      - "if we ignore the “just browsing” segment, and instead look at the remaining reasons"
      - "10% The credit card was declined"
      - "17% Website had errors / crashed"
  - url: https://docs.stripe.com/checkout/fulfillment
    quotes:
      - "it's not guaranteed customers visit that page"
  - url: https://shopify.dev/docs/storefronts/themes/pricing-payments/accelerated-checkout
    quotes:
      - "Shopify dynamically recommends a single button to help customers quickly buy the product that they're viewing"
      - "Any styling or event tracking that targets the HTML structure of these buttons won't work."
---

A checkout funnel is one event per step, sent when the step is completed. The gap between two events is where people leave. Most broken funnels come from events fired at the wrong moment, or from a payment route that skips steps.

## The steps and their names

| Step | GA4[^1] | Meta[^2] | Shopify[^3] |
|---|---|---|---|
| Looks at the cart | `view_cart` | | `cart_viewed` |
| Starts checkout | `begin_checkout` | `InitiateCheckout` | `checkout_started` |
| Gives address or delivery choice | `add_shipping_info` | | `checkout_address_info_submitted`, `checkout_shipping_info_submitted` |
| Gives payment details | `add_payment_info` | `AddPaymentInfo` | `payment_info_submitted` |
| Order placed | `purchase` | `Purchase` | `checkout_completed` |

An empty Meta cell means that its standard events have no match for the step. You can send a custom event, but few ad accounts need it. Parameters are listed under [GA4 events](doc:google-analytics/reference/events) and [Meta events](doc:meta-ads/reference/events).

## Fire on completion, not on arrival

If `add_shipping_info` fires when the shipping form appears, everyone who opens the form counts as having filled it in. The drop then shows up one step too late. Fire it after the form is accepted. Google defines `add_payment_info` the same way: when the person submits the details.[^1]

On a one-page checkout, all steps share an address, so page views cannot stand in for them. Tie each event to the moment its section is validated.

`purchase` deserves the most care. Google's tutorial lets you send it when the confirmation page loads or when a "Purchase" button is clicked.[^6] Use the confirmation. A click also counts declined cards and errors, and those are common: in Baymard's survey of US shoppers who abandoned a purchase, setting aside those who were only browsing, 10% named a declined card and 17% a site that failed.[^7] The confirmation page has the opposite weakness: some buyers pay and never reach it.[^8] See [revenue that does not match](doc:concepts/ecommerce-tracking/revenue-discrepancies) for closing that gap.

## Buttons that skip steps

Wallet and buy-now buttons let someone buy straight from the product page.[^9] Those buyers may have no cart view, and no separate shipping or payment step on your pages. A funnel that demands every step in order drops them, and the missing steps look like a leak.

Treat fast checkout as its own path. Send `begin_checkout` when the button is used, with a parameter that names the button, and report the two routes apart. Test how to detect the click, too. On Shopify themes, for example, tracking that relies on the HTML inside the accelerated buttons does not work, and Shopify lists the elements to listen to instead.[^9]

## Count people, not events

Shoppers go back and forth. Shopify's current checkout triggers `checkout_started` every time a customer enters it,[^4] and GA4's **Checkouts** metric counts every `begin_checkout`.[^5] Dividing purchases by checkouts then makes completion look worse than it is. Use a funnel built on users, or count each cart ID once in your own data.

Also decide how long someone may take. A shopper who starts on Monday and pays on Wednesday is lost in a same-session funnel and a success in a weekly one.

## Find out why a step loses people

A funnel shows where, not why. Three additions make it useful:

- **Errors.** Send an event for each validation or payment failure with a fixed code, such as `card_declined`. Never send what the person typed.
- **Splits.** Compare the same step by device, browser, country and payment method. A drop on one browser is a bug; a drop everywhere is a design or price problem.
- **Orders.** Compare `purchase` with the shop's order count for the same days before trusting the last step.

If the checkout runs on another domain, [cross-domain tracking](doc:concepts/tracking/cross-domain-tracking) has to work first, or the funnel splits one shopper into two. Keep the tags on payment pages few, and read what [PCI DSS](doc:concepts/compliance/pci-dss) asks about scripts there.
