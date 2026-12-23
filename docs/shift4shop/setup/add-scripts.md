---
title: Add scripts and tags
summary: Use Global Footer for site-wide scripts, frame.html for the head, and Checkout #4 for order conversions. Scripts in checkout may need approval.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.3dcart.com/Knowledgebase/Article/View/28
    quotes:
      - 'go to Content >Header and Footer'
      - 'Add the script to the Global Footer field with the WYSIWYG mode turned off.'
      - 'the Global Footer works best since it appears in all pages'
      - 'some of these banners could be disabled in the website'
      - 'Regardless of whether you are using single or multi-page checkout, your completed orders will eventually hit Checkout 4.'
      - 'Add the script to the Footer section.'
      - 'you can use the variables [invoice-prefix][invoice-number] for the Invoice number, [ototal] for the Order Total, or [osubtotal] for the Subtotal'
      - 'total without currency symbol. Also no commas for totals over $999'
      - 'subtotal without currency symbol'
      - 'is not something that Shift4Shop support will be able to assist with'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/703
    quotes:
      - 'go to Settings >Design >Themes & Styles'
      - 'click on the "Edit Template (HTML)" button'
      - 'Place the code immediately before the closing </head>'
      - 'you can also sometimes use the Google Search Console Verification feature which also places code within the head tags'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1000
    quotes:
      - 'Shift4Shop''s Content Security Policy (CSP) which is enforced on your store''s checkout pages'
      - 'it merely prevents the added script from running during checkout'
      - 'To whitelist your script, please submit a support ticket'
  - url: https://core.3dcart.com/frame_checkout-html
    quotes:
      - 'This HTML template defines the layout of the checkout page if is a special single page'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/243
    quotes:
      - 'You can re-install the theme to overwrite any edits you may have made.'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/206
    quotes:
      - 'When editing or adding any type of scripting to the site, clearing the cache is recommended'
      - 'The cached information refreshes automatically after about 2 hours.'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/375
    quotes:
      - 'go to Content > Site Content. Once there, you can scroll to the bottom to locate the Titles & Content section'
      - 'Adding content to the Header and Footer sections of individual pages'
  - url: https://raw.githubusercontent.com/3dcart/THEME-veniam-core/master/veniam-core/frame.html
    quotes:
      - '<div class="col-md-6 pull-right hidden-sm hidden-xs">'
      - '<div class="global-footer">[GLOBAL_FOOTER]</div>'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/226
    quotes:
      - 'Aside from your selected theme''s frame.html file, the majority of your store''s HTML templates are served from a default folder'
  - url: https://raw.githubusercontent.com/3dcart/THEME-swimschool-core/master/swimschool-core/frame.html
    quotes:
      - '<div class="col-md-6 pull-right hidden-sm hidden-xs">'
order: 1
---

[Google Analytics](doc:shift4shop/with/google-analytics), [Google Tag Manager](doc:shift4shop/with/google-tag-manager) and the [Meta pixel](doc:shift4shop/with/meta-ads) have their own settings. Use those first.

## Every page

1. In the Online Store Manager, go to **Content → Header and Footer**.
2. In **Global Footer**, turn the WYSIWYG editor off and paste the script.
3. Click **Save**.[^1]

   ```html
   <script async src="https://example.com/tag.js"></script>
   ```

4. [Clear the cache](doc:shift4shop/troubleshoot/common-problems#a-change-does-not-show). Otherwise the change can take about two hours to appear.[^6]

Shift4Shop recommends Global Footer because it appears on all pages. The Global Header and the side banners also accept code, but a layout can leave them out.[^1]

Use this field for code, not for a badge or button people should see. Some Core themes, such as `veniam-core`[^8] and `swimschool-core`,[^10] put the footer content in a block that is hidden on phones and tablets. The script still runs there, but what it draws in that spot is invisible.

## Inside the head tag

Global Header is page content, not the HTML `<head>`. For the head:

1. Go to **Settings → Design → Themes & Styles** and click **Edit Template (HTML)**.
2. Open `frame.html`.
3. Paste the code directly before `</head>` and save.[^2]

Two things undo this. The file belongs to the theme,[^9] so switching to another one leaves the edit behind. Reinstalling the same theme overwrites it.[^5] Keep a copy of the code.

Single-page checkout has its own layout file, `frame_checkout.html`.[^4] If a tag from `frame.html` is missing there, add it to that file too.

If you cannot edit the template, Shift4Shop says you can sometimes use the Search Console verification field under **[[fact:shift4shop#google_tools_path]]**. It prints into the head too.[^2]

## Order conversions

The confirmation page is **Checkout #4**, with single-page and multi-page checkout alike.[^1]

1. Go to **Content → Site Content** and open **Titles & Content** at the bottom of the page.[^7]
2. Edit **Checkout #4** and paste the code in its **Footer** section, using these variables:[^1]

| Variable | Value |
|---|---|
| `[invoice-prefix][invoice-number]` | Invoice number |
| `[ototal]`, `[osubtotal]` | Order total; subtotal before shipping and tax |
| `[total]`, `[ordersubtotal]` | Total and subtotal without the currency symbol |
| `[total_noformat]` | Total without the symbol or the thousands comma |

Use `[total_noformat]` wherever a number is expected. With `[total]`, an order of 1,250.00 keeps its comma, which breaks JavaScript or is read as 1.

Other built-in pages in the same list have their own header and footer fields,[^7] so use them for code that belongs on one page.

## Scripts blocked in checkout

Checkout pages have a Content Security Policy, a list of the script sources the browser may load. A script that is not on it does not run there, though checkout itself still works. The console says `Refused to load the script`. You cannot change the list yourself: send support a ticket with the script's details and ask for it to be whitelisted.[^3]

Do this before launch. A tag can work on every other page and still miss every order.

## Check that it works

Open the store in a private window and look for `tag.js` in the Network panel on the home page, a product and each checkout step. Then place a test order and confirm that the variables turned into values. Shift4Shop support does not help with third-party scripts.[^1]
