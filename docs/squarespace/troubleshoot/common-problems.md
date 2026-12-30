---
title: Common problems
summary: Site down, editor broken, code not showing, store not taking orders. The usual Squarespace cause of each and how to fix it.
status: proven
checked: 2026-12-30
sources:
  - url: https://support.squarespace.com/hc/en-us/articles/223738767-Fix-a-site-that-s-down-or-not-loading
    quotes:
      - "Your site expires if we can't process your renewal payment or if auto-renew is turned off."
      - "Your domain can expire separately from your site"
      - "If you don't verify it within 15 days, it's temporarily suspended"
      - "If your site loads in a private window, in another browser, or on another device, the issue is with your browser, device, or network rather than your site."
      - "confirm your domain has records labeled Website Defaults"
      - "SSL certificates need correct DNS records to process"
      - "wait up to [48] hours for it to finish"
  - url: https://support.squarespace.com/hc/en-us/articles/206545697-Common-error-messages-in-Squarespace
    quotes:
      - "Either our servers blocked your IP address due to a high volume of requests, or there's a problem with your domain's DNS settings."
      - "The block on your IP address usually clears within six hours."
      - "If you can access your built-in domain but not your custom domain, there's probably an issue with your DNS settings."
      - "This error appears if you use third-party blocks or custom code to display content from sites that don't support SSL."
      - "This usually happens when two contributors work on a site at the same time, or when you edit the site in multiple browser windows."
      - "Copy any new text, screenshot your layout changes, and refresh the page."
      - "It can also appear if there are many devices on the same network visiting your site."
      - "Click Fix now in the banner at the bottom of your site."
  - url: https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection
    quotes:
      - "Custom code can sometimes prevent you from securely editing your site"
      - "Type /safe directly after /config at the end of your secure editing URL"
  - url: https://support.squarespace.com/hc/en-us/articles/205815928-Ways-to-add-custom-code-to-your-site
    quotes:
      - "As a security measure, code in a code block may not appear for you when you’re logged in, even if visitors can see it."
      - "Your code might not render if you've added it to a page within an index."
      - "Occasionally, Ajax may conflict with embedded custom code"
  - url: https://support.squarespace.com/hc/en-us/articles/205815238-Fix-store-checkout-errors-and-payment-processing-failures
    quotes:
      - "Your store can't accept real payments in test mode"
      - "Customers can't complete checkout on a private site."
      - "Check for custom code in the product's additional information and in your site's header code injection field."
      - "Express Checkout disables the shopping cart."
      - "disconnecting can pause active customer subscriptions"
      - "In most templates the cart icon appears after a customer adds a product."
      - "Stripe or PayPal unlinks automatically if an account connects to multiple sites at once or if security details change, like updating a password."
  - url: https://support.squarespace.com/hc/en-us/articles/205815528-Site-wide-passwords
    quotes:
      - "Customers can't complete the checkout process if you have a site-wide password enabled."
  - url: https://support.squarespace.com/hc/en-us/articles/206536797-Choose-the-right-Squarespace-plan
    quotes:
      - "Code injection is disabled. The code stays in the Code injection panel for your reference"
      - "Blocks not available on your new plan disappear from your live site. They’ll still appear when you're logged in."
order: 1
---

Open the site in a private window first. If it works there, the fault is in your browser, device or network, not the site.[^1]

## The site does not load

| What you see | Likely cause | Fix |
|---|---|---|
| "Website Expired" | The renewal payment failed or auto-renew is off[^1] | Click **Owner Login**, then **Fix now** in the banner, and enter a card[^2] |
| The `squarespace.com` address works, your domain does not | The domain expired separately, was never verified, or has wrong DNS records. A new Squarespace domain is suspended if not verified in 15 days[^1] | Check it in the **Domains** panel. A Squarespace domain should have the **Website Defaults** records[^1] |
| "Your connection is not private" | The SSL certificate is missing or still processing, usually after a domain change[^1] | Correct the DNS records, then wait up to 48 hours[^1] |
| "Not fully secure" | An embed or your own code loads something from a site without SSL[^2] | Change the address to `https` or remove it. See [mixed content](doc:concepts/security/mixed-content) |
| 403 or 429 | Your IP address sent too many requests, or the DNS is wrong[^2] | Pass the CAPTCHA on Squarespace's demo site. The block usually clears within six hours. If only your own domain fails and the `squarespace.com` address works, check the DNS[^2] |

A related message, "Unusual traffic detected", can appear when many devices on one network visit the site.[^2] Test from a phone with Wi-Fi off before you change any DNS records.

## The editor misbehaves

**It will not load or save.** Injected code can cause this.[^3] Type `/safe` directly after `/config` in the address, which turns scripts off for you alone.[^3] If the editor recovers, remove your code in pieces until you find the culprit.

**"Your changes conflict with a newer version of this document."** Two people, or two of your own windows, edited the same page. This version will not be saved. Copy your new text, take a screenshot of the layout and refresh.[^2]

## Custom code does not appear

Work through these in order.

1. You are logged in. Code blocks can be hidden from you while visitors see them.[^4]
2. The plan changed. On Basic, Code Injection stops running although the code is still in the panel. Blocks that need a higher plan vanish for visitors but not for you.[^7]
3. The page sits inside a version 7.0 index page.[^4]
4. Ajax loading is on, on version 7.0.[^4] See [page loads](doc:squarespace/setup/add-scripts#page-loads).

If the code shows up but no data arrives, go to [events not firing](doc:squarespace/troubleshoot/events-not-firing).

## The store takes no orders

- **The site is private or has a site-wide password.** Customers cannot check out in either case.[^5][^6]
- **Test mode is still on.** The store cannot take real payments.[^5]
- **Stripe or PayPal came unlinked.** This happens by itself when the same account is connected to several sites or its password changes. Disconnect and reconnect it. Disconnecting Stripe can pause customers' active subscriptions.[^5]
- **Nothing can be added to the cart.** Take custom code out of the header and the product's additional information, then try again.[^5]
- **The cart icon is missing.** In most templates it shows only once something is in the cart. Express Checkout turns the cart off altogether.[^5]

## Something else

A slow site and a jumping layout have their own pages: [slow loading](doc:squarespace/troubleshoot/slow-loading) and [layout shift](doc:squarespace/troubleshoot/layout-shift).
