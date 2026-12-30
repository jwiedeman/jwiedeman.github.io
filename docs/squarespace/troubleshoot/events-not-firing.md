---
title: Events not firing
summary: On Squarespace, missing events usually come from the plan, Ajax loading, the cookie banner, checkout or the wrong order page. Check them in this order.
status: proven
checked: 2026-12-30
sources:
  - url: https://support.squarespace.com/hc/en-us/articles/206536797-Choose-the-right-Squarespace-plan
    quotes:
      - "Code injection is disabled. The code stays in the Code injection panel for your reference"
      - "the code will remain in the block, but it won't be functional"
  - url: https://support.squarespace.com/hc/en-us/articles/115000253288-Ajax-loading-in-version-7-0
    quotes:
      - "Ajax can also interfere with site analytics, logging hits on the first page only."
      - "Ajax is always disabled for contributors who are logged in"
  - url: https://support.squarespace.com/hc/en-us/articles/205815608-Connect-Google-Analytics-to-your-site
    quotes:
      - "non-essential cookies like Google Analytics will not be placed on site visitor devices unless the visitor consents"
      - "Statistics can take up to 24 hours to appear in Google Analytics."
      - "If you track ecommerce conversions in Google Analytics, we send this data for every order"
  - url: https://support.squarespace.com/hc/en-us/articles/206545727-Providing-cookie-consent-options-with-a-banner
    quotes:
      - "The banner doesn’t display when you’re logged in."
      - "you may want to ensure your cookie banner can interact with the code"
  - url: https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection
    quotes:
      - "You can’t add custom code to checkout pages."
      - "Customers will see either the order confirmation page or the order status page depending on the product they buy."
      - "To run a script only on the first visit, place it between {.if firstPageView} and {.end} tags."
      - "Code injection won't appear on Index landing pages."
  - url: https://support.squarespace.com/hc/en-us/articles/115015760107-Using-Meta-Pixel-with-Squarespace
    quotes:
      - "Purchase events aren't created for test orders"
      - "A visitor proceeds to the checkout page"
  - url: https://stape.io/helpdesk/documentation/squarespace-app-overview
    quotes:
      - "When visitors view products, add items to their carts, or begin checkout, the app pushes standard GA4 ecommerce events and data to the dataLayer."
      - "Squarespace can send a webhook directly from its backend to your sGTM container"
  - url: https://support.squarespace.com/hc/en-us/articles/206566737-Form-blocks
    quotes:
      - "Click Redirect, then click Attach Link to take visitors elsewhere after they submit a form."
      - "Post-submit redirects won't work while logged into your site."
      - "If you also set up a redirect, this message won't display."
  - url: https://support.squarespace.com/hc/en-us/articles/115015424067-Form-button-conversion-analytics
    quotes:
      - "To access the Form & button conversions report, you must be on a Core, Plus, Advanced"
      - "Navigation buttons ❌"
      - "Image block buttons ❌"
  - url: https://support.squarespace.com/hc/en-us/articles/205811368-Run-test-orders
    quotes:
      - "You can’t place a real order and refund yourself on Squarespace Payments."
      - "payment processing fees for real orders aren’t refundable"
      - "Test mode takes your checkout page offline so you can complete checkout using fake credit card details."
order: 2
---

Test in a private window. While you are logged in, Ajax loading is off, the cookie banner is hidden and form redirects do not work, so you are not seeing what visitors get.[^2][^4][^8]

## Nothing arrives at all

- **The plan.** Scripts need [[fact:squarespace#code_plans]]. After a move to Basic, scripts stay in the panel and in code blocks but do nothing.[^1]
- **Consent.** With the cookie banner and its Manage cookies button on, the built-in Google Analytics connection sets no cookies until the visitor agrees.[^3] Accept the banner before you decide it is broken. Pasted tags need their own link to the banner.[^4]
- **Delay.** Google Analytics can take 24 hours to show data.[^3]

## Only the first page is recorded

This is Ajax loading, which only some version 7.0 templates have.[^2] [Turn it off](doc:squarespace/setup/add-scripts#page-loads). A history-change trigger is not the answer on version 7.1, which has no Ajax loading.[^2]

If one 7.0 page is missing, check whether it is an Index landing page. Injected code does not appear there.[^5]

## Cart and checkout steps are missing

You cannot add code to checkout pages.[^5] No tag you paste will fire there, whatever the trigger. What remains:

| Route | What it reports |
|---|---|
| Built-in [Meta Pixel](doc:squarespace/with/meta-ads) | Add to cart, start of checkout, payment step, purchase[^6] |
| Built-in [Google Analytics](doc:squarespace/with/google-analytics) | Completed orders, but no cart or checkout steps[^3] |
| Your own script on order pages | Purchase |
| A connected app | Depends on the vendor. Stape says its app pushes product view, cart and checkout-start events to the data layer, and that Squarespace's servers can send completed orders to your server container[^7] |

We have not tested the Stape app. An order sent from the server and a purchase tag on the order page would count the same sale twice unless you [deduplicate](doc:concepts/tracking/duplicate-events).

## Purchases are missing or doubled

- **Missing for some products.** There are two order pages with a code field each. Which one a customer sees depends on the product.[^5] Put the script in [both fields](doc:squarespace/setup/add-scripts#checkout-and-orders).
- **Doubled.** Customers come back to the order status page and the script runs again. Wrap it in `{.if firstPageView}` and `{.end}`.[^5]
- **Missing in your test.** The built-in Meta Pixel ignores test orders.[^6] A test-mode order is still useful for seeing the order page itself. For the pixel you need a real sale. With Stripe or PayPal you can buy from yourself and refund it, minus the processing fee. Squarespace Payments does not allow that,[^10] so ask someone else to buy.

## Form submissions are missing

The dependable signal is a thank-you page. In the form block, open **Edit Post-Submit → Redirect** and attach a page.[^8] Then count views of that page, or put a conversion script in its Page Header Code Injection. Hide the page from navigation and search, or stray visits will count as leads.

The post-submit message can also hold HTML, but it is not shown when a redirect is set.[^8] Squarespace does not say whether scripts in it run, so do not build a conversion on it without testing.

For a second opinion, compare with **Form & button conversions** in Squarespace Analytics, on Core and above. It covers form, newsletter and button blocks and pop-ups, but not navigation buttons or image block buttons.[^9]
