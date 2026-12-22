---
title: Events not firing
summary: Work out from where the data goes missing whether checkout blocks the script, the cache hides it, the wrong file holds it, or the order total breaks it.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1000
    quotes:
      - 'Refused to load the script'
      - 'which is enforced on your store''s checkout pages'
      - 'To whitelist your script, please submit a support ticket'
  - url: https://core.3dcart.com/frame_checkout-html
    quotes:
      - 'This HTML template defines the layout of the checkout page if is a special single page'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/425
    quotes:
      - 'If you offer the multiple ship to feature and the shopper elects to use it, the checkout will automatically revert to a 3 page checkout.'
      - 'your customer will eventually reach Checkout Step 4'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/206
    quotes:
      - 'When editing or adding any type of scripting to the site, clearing the cache is recommended'
      - 'after about 2 hours'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/28
    quotes:
      - 'total without currency symbol. Also no commas for totals over $999'
      - 'some of these banners could be disabled in the website'
      - 'with the WYSIWYG mode turned off'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/281
    quotes:
      - 'The item is added to cart and the shopper remains on the product''s listing page.'
      - 'The shopper is taken directly to their ViewCart page when the item is added to cart.'
      - 'The shopper is taken directly to the checkout page(s) when the item is added to cart.'
      - 'The shopper is shown the QuickCart display for the item.'
      - 'click on the "Checkout" tab found along the top of the page'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/243
    quotes:
      - 'You can re-install the theme to overwrite any edits you may have made.'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1021
    quotes:
      - 'If you do not see this section in your Online Store Manager, please contact support so we may enable the section for your store.'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/351
    quotes:
      - 'add_to_cart - When the customer adds an item to the cart'
order: 2
---

First find where the data stops. Open the store in a private window with the browser console and Network panel showing, then go from the home page to a product, the cart, each checkout step and the confirmation page.

| What you see | Go to |
|---|---|
| Fine until checkout, then nothing | [Checkout](#it-stops-at-checkout) |
| Fires, but the purchase value is wrong | [Order values](#the-order-value-is-wrong-or-missing) |
| Nothing on any page | [Every page](#nothing-fires-on-any-page) |
| Only cart additions are missing | [Add to cart](#add-to-cart-is-missing) |
| Everything arrives twice | [Google Analytics](doc:shift4shop/with/google-analytics#counted-twice) or [Meta Ads](doc:shift4shop/with/meta-ads#events-are-not-documented) |

## It stops at checkout

Look in the console for `Refused to load the script`. Checkout has a Content Security Policy, and a script that Shift4Shop has not approved does not run there. Only support can add it, so [send a ticket](doc:shift4shop/setup/add-scripts#scripts-blocked-in-checkout).[^1]

If there is no such message and the tag sits in `frame.html`, check the checkout type. Single-page checkout uses `frame_checkout.html` as its layout.[^2] The tag may have to go there as well.

Test both routes if you allow several shipping addresses. A shopper who picks that option is moved from single-page to three-page checkout.[^3] A tag that depends on one layout misses part of your orders. The confirmation page is the same for both,[^3] so that is the safe place for a conversion.

## The order value is wrong or missing

View the source of the confirmation page after a test order.

- **You see a name in square brackets.** The store did not replace the variable. Check the spelling, then move the code to the footer of [Checkout #4](doc:shift4shop/setup/add-scripts#order-conversions).
- **The value contains a comma or a currency symbol.** Use `[total_noformat]`, which has neither.[^5] This fault shows up only on orders of 1,000 or more if you used `[total]`, so test with a large order.

## Nothing fires on any page

1. Clear the cache. An added script can take about two hours to show without it.[^4]
2. Check that the code survived. Paste it in Global Footer with the WYSIWYG editor off.[^5]
3. If it was in Global Header or a side banner, move it to Global Footer. A layout can leave the others out.[^5]
4. If it was in the theme, find out whether someone changed or reinstalled the theme. Reinstalling overwrites edits.[^7]
5. For Tag Manager, check that both the box is ticked and the container is pasted. If the section is not there, support has to turn it on.[^8]

If the code is in the page source and still does nothing, the cause is probably in the tag itself. Continue with [the general checks](doc:concepts/tracking/events-not-firing).

## Add to cart is missing

What happens after the click is a store setting, **Add to Cart Action**, on the **Checkout** tab of Store Settings. The shopper can stay on the page, go to the cart, go straight to checkout or see the QuickCart display.[^6]

A tag that counts views of the cart page as additions works only with the **View Cart** choice. Someone who changes the setting breaks the tag without touching it. Trigger on the click instead. For GA4 you need neither, because the [Google Analytics field](doc:shift4shop/with/google-analytics) sends `add_to_cart` itself.[^9]
