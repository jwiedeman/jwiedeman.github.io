---
title: "Cart abandonment"
group: "Buying"
order: 2
summary: "What counts as an abandoned cart, how to calculate the rate, and why your analytics, shop and email tool each report a different one."
status: proven
checked: 2026-12-22
sources:
  - url: https://baymard.com/lists/cart-abandonment-rate
    quotes:
      - "Cart abandonment rate = (1 − completed purchases ÷ carts created) × 100."
      - "Calculated as the unweighted average of 50 studies published 2006–2025."
      - "documented rates range from 55% to 84%, averaging 70.22%"
      - "42% of US online shoppers have abandoned a cart because"
      - "It depends on your industry, device mix, traffic sources and how your analytics defines a cart."
      - "40% Extra costs too high (shipping, tax, fees)"
      - "18% The site wanted me to create an account"
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema
    quotes:
      - "The number of times users added items to their shopping carts."
      - "The number of users who added a product(s) to their cart divided by the number of users who viewed the same product(s)."
  - url: https://shopify.dev/docs/api/admin-graphql/latest/objects/AbandonedCheckout
    quotes:
      - "An incomplete checkout where the customer added items and provided contact information but didn't complete the purchase."
      - "The checkout includes a recovery URL that merchants can send to customers to resume their purchase."
  - url: https://help.klaviyo.com/hc/en-us/articles/115002779411
    quotes:
      - "a flow triggered by Added to Cart targets abandoned carts"
      - "The event will trigger once the customer has filled out their contact information and proceeded to the shipping page or the page has been reloaded, depending on the integration."
      - "if your flow filters do not exclude recent purchasers, the message can still send"
      - "Configure the filter to check for Person has Placed Order zero times since starting this flow."
---

Abandonment is a purchase that did not happen within a time you choose, so it has to be calculated from the events that did happen. The rate is one minus completed purchases divided by carts created: 1,000 carts and 300 orders make 70%.[^1]

## Fix the definition before the number

**What is a cart?** GA4's **Add to carts** metric counts every time an item is added,[^2] so a shopper who adds five products appears five times. Count people or cart IDs, not `add_to_cart` events.

**Cart or checkout?** Someone who added an item and left is a different case from someone who typed an address and left. Report both, with separate names. Drop-off inside checkout belongs to the [checkout funnel](doc:concepts/ecommerce-tracking/checkout-funnel).

**How long do they have?** A cart from this morning is not abandoned yet. Pick a window that suits what you sell, such as a day for snacks or two weeks for furniture, and leave carts younger than that out of the report.

**Who is it?** A shopper who fills a cart on a phone and buys on a laptop is one abandoned cart plus one direct sale, unless both devices share a [signed-in user ID](doc:concepts/tracking/user-id-tracking).

## Why your tools disagree

| Tool | What it counts |
|---|---|
| GA4 | Whatever you build from `add_to_cart`, `begin_checkout` and `purchase`, minus visitors it could not track |
| Shopify | Checkouts where the customer added items and gave contact details, but did not buy[^3] |
| Klaviyo | Depends on the trigger: adding to the cart, or starting checkout, which needs contact details[^4] |

The shop's and email tool's figures are smaller by design, because they need a way to reach the person. Do not expect them to equal GA4's, and do not mix them in one rate.

## Put the benchmark in its place

Baymard Institute's often-quoted average is 70.22%. It is a plain average of 50 studies published from 2006 to 2025, with results from 55% to 84%, and Baymard itself says that the rate depends on your industry, traffic and definition of a cart.[^1] Compare yourself with your own past under an unchanged definition.

Nor is the whole value of abandoned carts lost money. In the same research, 42% of US shoppers had left a cart because they were only browsing or not ready to buy. Among the other reasons, extra costs came first at 40%, and being forced to create an account was named by 18%.[^1] So before buying a recovery tool, check whether abandonment falls when [delivery costs](doc:concepts/ecommerce-tracking/shipping-tracking) are shown earlier.

## Measure recovery honestly

Reminder emails need a cart that can be restored. Shopify gives each abandoned checkout a recovery link for this.[^3] Three things go wrong:

- **Buyers get reminded anyway.** An order can arrive after the reminder is queued. Klaviyo says the message can still go out unless the flow excludes people who have ordered since it started.[^4] Feed the tool orders from the shop's server, not from a browser tag.
- **Recovery takes credit for sales that were coming.** Some people return without help. Hold back a random share of carts from the emails and compare how many of each group buy. The difference is what the emails earned.
- **Links lose the source.** Tag recovery emails as [campaign links](doc:google-analytics/use/campaign-links), so the return visit is not filed as direct.

Treat a reminder as marketing until you know otherwise, because the person never finished ordering. Check [CAN-SPAM](doc:concepts/compliance/can-spam) for the United States, [CASL](doc:concepts/compliance/casl-anti-spam) for Canada and the [ePrivacy Directive](doc:concepts/compliance/eprivacy-directive) for the EU before you capture an email address from a half-filled form.
