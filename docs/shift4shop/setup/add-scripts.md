---
title: Add scripts and tags
summary: Use Global Footer for site-wide scripts, frame.html for the head, and the Checkout #4 page for order conversions.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.3dcart.com/Knowledgebase/Article/View/28/6/can-i-add-tracking-and-conversion-scripts
  - https://support.3dcart.com/Knowledgebase/Article/View/703/5/is-it-possible-to-add-a-snippet-of-code-within-the-head-tag-of-my-pages
order: 1
---

## Every page

1. In the Online Store Manager, go to **Content → Header and Footer**.
2. Turn the WYSIWYG editor off, or it will rewrite your code.
3. Paste the script in **Global Footer** and click **Save**:

   ```html
   <script async src="https://example.com/tag.js"></script>
   ```

Shift4Shop recommends Global Footer because it appears on all pages. The Global Header and the left and right banners also accept code, but a layout can hide them.

## Inside the head tag

Global Header is page content, not the HTML `<head>`. For code that must be in the head:

1. Go to **Settings → Design → Themes & Styles** and click **Edit Template (HTML)**.
2. Open `frame.html`.
3. Paste the code directly before `</head>` and save.

This edits the theme, so repeat it after switching themes.

If you cannot edit the template, the Google Search Console verification field under **Marketing → SEO Tools → Google Tools** also prints into the head. Shift4Shop's support article suggests it as an alternative. Clear the cache afterwards at **Settings → General → Store Settings → General → Performance**.

## One page, and order conversions

**Content → Titles & Content** lists the built-in pages, each with its own footer field. The order confirmation page is called **Checkout #4**, whichever checkout layout you use. Conversion scripts go in its Footer section, where these variables are replaced with the order's values:

| Variable | Value |
|---|---|
| `[invoice-prefix][invoice-number]` | Invoice number |
| `[ototal]`, `[osubtotal]` | Total and subtotal, formatted with a currency symbol |
| `[total]`, `[ordersubtotal]` | The same without the symbol |
| `[total_noformat]` | Total with no symbol and no thousands comma |

Use `[total_noformat]` for anything that expects a number. With `[total]`, an order of 1,250.00 contains a comma, which breaks JavaScript or is read as 1.

## Check that it works

Open the store in a private window and look for `tag.js` in the Network panel on the home page, a product and checkout. Place a test order and confirm that the variables on the confirmation page turned into values. Shift4Shop support does not help with third-party scripts.
