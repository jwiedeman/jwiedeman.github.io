---
title: Add scripts and tags
summary: Site-wide scripts go in the Code Injection panel on a Core plan or higher; checkout accepts no code, and some version 7.0 templates need Ajax loading turned off.
status: proven
checked: 2026-12-30
sources:
  - url: https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection
    quotes:
      - "Code injection is available in the Core, Plus, Advanced, and some legacy billing plans."
      - "Code added here is injected into the <head> tag on every page in your site."
      - "Code added here is injected before the closing </body> tag on every page in your site."
      - "Code injected here displays above the lock screen's password field of a password-protected site or page. You can’t inject code to the lock screen during your site's trial period."
      - "Post Blog Item Code Injection adds code to every blog post."
      - "Code injection won't appear on Index landing pages."
      - "the code displays on the blog landing page and not on individual posts"
      - "The order status page appears after a customer checks out with:"
      - "Use these six tags to add customer-specific details."
      - "To run a script only on the first visit, place it between {.if firstPageView} and {.end} tags."
      - "copy the code from the order confirmation page field and move it to the order status page field"
      - "You can’t add custom code to checkout pages."
      - "Type /safe directly after /config at the end of your secure editing URL"
      - "It doesn't affect how your site looks to visitors."
      - "you can use code injection to adjust these integrations based on whether a visitor accepts cookies"
      - "Avoid adding HTML to Page Header Code Injection."
      - "Open the Code Injection panel."
  - url: https://support.squarespace.com/hc/en-us/articles/206543167-Add-custom-code-to-a-page-with-code-blocks
    quotes:
      - "Code blocks have a 400 KB limit"
      - "To add JavaScript or an iframe to a code block, your site needs to be on the Core, Plus, or Advanced plan."
      - "Code blocks set to CSS or JavaScript display your code as text instead of rendering it."
      - "your code sometimes doesn't appear while you're logged in, even when visitors can view it"
  - url: https://support.squarespace.com/hc/en-us/articles/115000253288-Ajax-loading-in-version-7-0
    quotes:
      - "Although version 7.1 doesn't have Ajax loading"
      - "Skye - Blog landing page only"
      - "Ajax can also interfere with site analytics, logging hits on the first page only."
      - "Ajax is enabled by default for visitors."
      - "Search for the Enable Ajax loading tweak."
      - "Ajax can't be disabled in the Skye family."
      - "Ajax can't be disabled on the blog landing page for the Farro family."
      - "Ajax is always disabled for contributors who are logged in"
  - url: https://support.squarespace.com/hc/en-us/articles/206545727-Providing-cookie-consent-options-with-a-banner
    quotes:
      - "If your site has custom code injection that drops non-essential cookies, you may want to ensure your cookie banner can interact with the code."
      - "To prevent Squarespace, and some third party integrations, from placing non-essential cookies"
  - url: https://stape.io/helpdesk/documentation/how-to-set-up-squarespace-app-for-sgtm
    quotes:
      - "Open the Website → Pages."
      - "Go to Custom Code → Code Injection."
      - "Paste the snippet in the Header field."
  - url: https://support.squarespace.com/hc/en-us/articles/206536797-Choose-the-right-Squarespace-plan
    quotes:
      - "Code injection is disabled. The code stays in the Code injection panel for your reference, but it won't affect your site and it’s not possible to edit it."
  - url: https://support.squarespace.com/hc/en-us/articles/205815928-Ways-to-add-custom-code-to-your-site
    quotes:
      - "Squarespace doesn’t support server-side code, including PHP"
  - url: https://beyondspace.studio/qanda/where-is-code-injection-on-squarespace
    quotes:
      - "As of June 2025, Squarespace has once again moved the Code Injection panel."
      - "Website → Pages → Custom Code (under Not Linked navigation) → Code Injection."
  - url: https://help.pinterest.com/en/node/1271
    quotes:
      - "Click Advanced and then click Code Injection."
order: 1
---

1. Open **Website**, then go to **[[fact:squarespace#site_code_path]]**.[^5]
2. Paste the code into **Header**. It lands in the `<head>` of every page.[^1]
3. Click **Save**.

```html
<script async src="https://example.com/tag.js"></script>
```

The panel needs [[fact:squarespace#code_plans]].[^1] If you move down to Basic, the code stays visible in the panel, but it stops running and you cannot edit it.[^6]

Squarespace's own help says only to open the panel, so this path comes from two outside vendors.[^5][^8] One of them dates the move there to June 2025.[^8] Older instructions, such as Pinterest's, still send you to Settings → Advanced.[^9]

## Where code can go

Everything in this table except the last row is described on one Squarespace page.[^1]

| Place | Where it runs |
|---|---|
| Code Injection → **Header** | `<head>` of every page |
| Code Injection → **Footer** | Before `</body>` on every page |
| Code Injection → **Lock page** | Above the password field on protected pages. Not during a trial |
| Code Injection → **Order status page** | After an order for physical, download or service products |
| Code Injection → **Order confirmation page** | After an order for gift cards, memberships or subscriptions |
| Pages panel → page settings → **Advanced** → Page Header Code Injection | `<head>` of that page. Ignored on 7.0 Index landing pages. Use it for scripts, not visible HTML |
| Blog page settings → **Advanced** → Post Blog Item Code Injection | Every post in that blog. In 7.0 templates with a grid or list blog, it runs on the landing page instead |
| Code block | Inside the page content, up to [[fact:squarespace#code_block_limit]][^2] |

In a code block, set the mode to **HTML** and keep the `<script>` tags. The **JavaScript** mode prints the code as text. Scripts and iframes in code blocks need Core, Plus or Advanced.[^2]

PHP and other server-side code is not supported anywhere.[^7]

## Checkout and orders

Checkout pages accept no code.[^1] The first page you control after payment is the order status or order confirmation page. A store that sells both kinds of product needs the code in both fields.

Customers can return to the order status page, which runs its scripts again. Wrap anything that must run once:[^1]

```html
{.if firstPageView}
<script async src="https://example.com/tag.js"
  data-order="{orderId}"
  data-total-cents="{orderGrandTotalCents}"></script>
{.end}
```

Six tags exist: `{orderId}`, `{orderSubtotal}`, `{orderSubtotalCents}`, `{orderGrandTotal}`, `{orderGrandTotalCents}` and `{customerEmailAddress}`.[^1] There are none for tax, shipping, currency or the products bought. Use the `Cents` versions for arithmetic.

Older stores may still have their purchase script in the order confirmation field. A banner in the panel prompts you to move it to the order status field.[^1] Physical orders end on the order status page, so do not put it off.

## Page loads

Version 7.1 has no Ajax loading, so a script in the header runs on every page a visitor opens.[^3]

Version 7.0 loads pages with Ajax by default in these template families: [[fact:squarespace#ajax_templates]]. Analytics may then record only the first page of a visit. Open **Site styles**, search for **Enable Ajax loading** and clear it. It cannot be turned off in Skye, or on Farro's blog landing page. Ajax is always off while you are logged in, so you will not see the problem in your own editing session.[^3]

## Consent

The cookie banner can hold back Squarespace's own non-essential cookies and some built-in integrations. Injected code is your job: Squarespace says to make sure the banner can interact with it.[^4] Write that check yourself or use a consent tool that blocks scripts.

## Check that it is live

1. Open the site in a private window. Code blocks can be hidden from you while you are logged in.[^2]
2. View the page source and search for the script's address.
3. Place an order to test the order pages.

If injected code breaks the editor, type `/safe` directly after `/config` in the editing address. That turns scripts off for you, not for visitors.[^1]
