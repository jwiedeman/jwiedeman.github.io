---
title: Add scripts and tags
summary: OpenCart 3 ships an analytics extension whose box takes any head code; OpenCart 4 does not, so use the Theme Editor or an extension.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/opencart/opencart/tree/3.0.5.1/upload
  - https://github.com/opencart/opencart/tree/4.1.0.4/upload
order: 1
---

Versions 3 and 4 are both maintained and differ here. The version number is shown at the bottom of every admin page.

## OpenCart 3: the analytics extension

The bundled **Google Analytics** extension is a plain text box. It prints whatever you paste just before `</head>` on every page, so it works for any script.

1. Go to **Extensions → Extensions** and choose the type **Analytics**.
2. Install **Google Analytics**, then click edit next to your store. Each store in a multi-store setup has its own box.
3. Paste the code, set **Status** to **Enabled** and save.

```html
<script async src="https://example.com/tag.js"></script>
```

Several scripts can share the box, one after another.

## OpenCart 4: the Theme Editor

Version 4 kept the Analytics extension type but ships no extension for it. Install one from the marketplace, or edit the header:

1. Go to **[[fact:opencart#theme_editor_path]]**.
2. Choose the store and the template `common/header`.
3. Paste the code just above `</head>` and save.

The Theme Editor also works in version 3. It saves a copy of the template in the database and uses that **instead of the file**. After an update, the store keeps showing your old copy and misses any fix to the original. Note what you changed, and redo it after each update.

To put code at the end of the body, edit `common/footer` in the same way.

## One page or one template

Choose another template in the Theme Editor, such as `product/product` or `common/success`. The header is shared, so code for a single page belongs in that page's own template.

## Checkout

Nothing is locked. Cart, checkout and the success page all load the same header, so a site-wide script runs there too. Be deliberate about that: chat widgets and heatmaps on the checkout page can see personal data.

By the time the success page is drawn, OpenCart has already removed the order number from the session. A script there cannot read the order without [an event handler](doc:opencart#order-data-on-the-success-page) that saves it first.

## Cookie banner in version 4

If a page is chosen under **Cookie Policy** in the store settings, version 4 loads Analytics extensions only after the visitor accepts. Code added with the Theme Editor ignores that choice. Version 3 has no such check.

## Page loads and caching

Every click loads a full page. Adding to the cart does not: it is a background request.

If a template change does not show, clear the theme cache from the developer settings (the gear icon on the admin dashboard). On version 3, refresh **Extensions → Modifications** too if an OCMOD extension changes the same template. A CDN needs its own purge. OpenCart sends no Content-Security-Policy. If your host adds one, allow the script's domain there.

## Check that it is live

Open the store in a private window, view the page source and search for the address. On version 4 with a cookie policy, accept the banner first.
