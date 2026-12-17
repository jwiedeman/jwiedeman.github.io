---
title: Add scripts and tags
summary: Site-wide scripts go in the Code Injection panel on a paid plan; checkout accepts no code, and some version 7.0 templates need Ajax loading turned off.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.squarespace.com/hc/en-us/articles/205815908-Customize-parts-of-your-site-with-code-injection
  - https://support.squarespace.com/hc/en-us/articles/205815928-Ways-to-add-custom-code-to-your-site
  - https://support.squarespace.com/hc/en-us/articles/206543167-Add-custom-code-to-a-page-with-code-blocks
  - https://support.squarespace.com/hc/en-us/articles/115000253288-Ajax-loading-in-version-7-0
  - https://support.squarespace.com/hc/en-us/articles/206545727-Providing-cookie-consent-options-with-a-banner
order: 1
---

1. Go to **[[fact:squarespace#site_code_path]]**.
2. Paste the code into **Header**. It lands in the `<head>` of every page.
3. Click **Save**. It is live at once.

```html
<script async src="https://example.com/tag.js"></script>
```

The panel is available on [[fact:squarespace#code_plans]]. Without one of those plans you can only use Squarespace's built-in integrations.

## Where code can go

| Place | Where it runs |
|---|---|
| Code Injection → **Header** | `<head>` of every page |
| Code Injection → **Footer** | Before `</body>` on every page |
| Code Injection → **Lock page** | Above the password field on protected pages. Not during a trial |
| Code Injection → **Order status page** | After an order for physical, download or service products |
| Code Injection → **Order confirmation page** | After an order for gift cards, memberships or subscriptions |
| Pages panel → page settings → **Advanced** → Page Header Code Injection | `<head>` of that page. Ignored on Index landing pages |
| Blog page settings → **Advanced** → Post Blog Item Code Injection | Every post in that blog |
| Code block | Inside the page content, up to [[fact:squarespace#code_block_limit]] |

In a code block, set the mode to **HTML** and keep the `<script>` tags. The **JavaScript** mode prints the code as text. Scripts and iframes in code blocks need the same plans as Code Injection.

Nothing runs on the server: PHP and other server-side code is not supported.

## Checkout and orders

Checkout pages accept no code on any plan. The first page you control after payment is the order status or order confirmation page. A store that sells both kinds of product needs the code in both fields.

Customers return to the order status page to check on a delivery, so wrap anything that must run once:

```html
{.if firstPageView}
<script async src="https://example.com/tag.js"
  data-order="{orderId}"
  data-total-cents="{orderGrandTotalCents}"></script>
{.end}
```

Six tags exist: `{orderId}`, `{orderSubtotal}`, `{orderSubtotalCents}`, `{orderGrandTotal}`, `{orderGrandTotalCents}` and `{customerEmailAddress}`. There are none for tax, shipping, currency or the products bought. Use the `Cents` versions for arithmetic.

If your purchase script sits in the old order confirmation field, a banner in the panel prompts you to move it. Until you do, orders for physical goods do not run it.

## Page loads

Version 7.1 loads a full page on every click. Scripts need no special handling.

Version 7.0 can load pages with Ajax, in these template families: [[fact:squarespace#ajax_templates]]. A script then runs on the first page only. Open **Site styles**, search for **Enable Ajax loading** and clear it. It cannot be turned off in Skye, or on Farro's blog landing page. Ajax is always off while you are logged in, so the problem never shows up in your own testing.

## Consent

Turning on the cookie banner holds back Squarespace's own non-essential cookies and its built-in integrations. It does not hold back injected code. You have to write that check yourself or use a consent tool that does.

## Check that it is live

1. Open the site in a private window. Code blocks can be hidden from you while you are logged in.
2. View the page source and search for the script's address.
3. Place a real order to test the order pages.

If injected code breaks the editor, add `/safe` after `/config` in the editing address. That disables scripts for you, not for visitors.
