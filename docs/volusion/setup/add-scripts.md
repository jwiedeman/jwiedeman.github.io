---
title: Add scripts and tags
summary: Classic themes take scripts in the template file, Site Designer themes in a block, order scripts go in Article 130, and Premium Checkout takes a GTM ID.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.volusion.com/s/settingupgoogleanalytics
  - https://help.volusion.com/s/google-tag-manager
  - https://help.volusion.com/s/howtoinstallroitrackingconversioncodeonyoursite
  - https://help.volusion.com/s/premium-checkout
  - https://help.cartstack.com/article/59-volusion
order: 1
---

Where the code goes depends on how the storefront is built. Find out first: if **Design → Site Designer** is how the live theme is edited, use the second section.

## Classic theme: every page

1. Go to **Design → File Editor**.
2. Under **Shortcuts**, open `Template_xx.html`, where `xx` is your template's name or number.
3. Copy the whole file somewhere safe. A mistake here affects every page.
4. Paste the script above `</head>` or above `</body>`, and save.

```html
<script src="https://example.com/tag.js" async></script>
```

There is one main template for the store, so there is no file for a single product or page. To limit a script, test `location.pathname` in JavaScript.

## Site Designer theme: every page

Open the **Tags, Services & External Files** block at the top of the home page. If it is missing, add it from **Reusable Components**. It has fields for Google Analytics, Google Tag Manager and external files. Click **Done**, then **Publish**. If the block offers a new version, take it first.

Publishing a Site Designer theme for the first time replaces the live classic theme. Do not publish only to add a tag.

## After an order

Put conversion scripts in **[[fact:volusion#order_script_article]]**. If article 130 does not exist, search the list for `ROI_Javascripts`. Click the HTML icon before pasting.

Volusion fills two JavaScript arrays on the order finished page:

| Value | Meaning |
|---|---|
| `Order[0]` | Order ID |
| `Order[2]` | Payment amount |
| `Order[4]`, `Order[5]` | Tax, shipping |
| `OrderDetails[i][2]`, `[3]` | Product code, name |
| `OrderDetails[i][5]`, `[6]` | Price, quantity |

```html
<script>
  if (window.Order && Order[0]) {
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://example.com/tag.js?order=' + encodeURIComponent(Order[0]) +
      '&total=' + encodeURIComponent(Order[2]);
    document.head.appendChild(tag);
  }
</script>
```

Volusion's article says the content appears throughout the store, so always test that `Order` exists.

## Premium Checkout

Premium Checkout is a separate, optional checkout, switched on at **Settings → Checkout**. The only tag integration Volusion lists for it is Google Tag Manager. Scripts in the theme should not be expected to run there. See [Google Tag Manager](doc:volusion/with/google-tag-manager). Test Article 130 with a real order before relying on it with this checkout; Volusion's help does not say whether it still applies.

## Check it is live

Open the store in a private window and search the page source. Then place a test order with a low-value product and watch the Network tab through checkout to the confirmation page. Navigation is a normal page load.
