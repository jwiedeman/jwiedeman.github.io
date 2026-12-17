---
title: Add scripts and tags
summary: Site-wide code goes in the Site Settings app under Code Injection, needs a paid plan and a custom domain, and does not cover the store's own fields.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.ucraft.com/hc/ucraft-knowledge-base/articles/site-settings-app
  - https://support.ucraft.com/hc/ucraft-knowledge-base/articles/how-to-set-up-event-tracking-codes
  - https://support.ucraft.com/hc/ucraft-knowledge-base/articles/add-the-facebook-pixel-to-your-website
  - https://www.ucraft.com/pricing
order: 1
---

These steps are for the classic Ucraft builder, documented in Ucraft's knowledge base. Most of those articles date from 2023 and 2024. Ucraft Next is a newer product with a different dashboard, and we could not confirm its steps.

## Every page

1. Open **[[fact:ucraft#code_path]]**.
2. Paste the code into the field for the head or the body. Include the tags themselves; bare JavaScript or CSS does not work.
3. Click **Save**. If **Site Versioning** is on, also use **Publish**, or the live domain keeps the old version.

```html
<script src="https://example.com/tag.js" async></script>
```

**The code runs only on a custom domain.** On the free `ucraft.site` address, saved code does not go live. This is the first thing to check when a tag seems to do nothing.

The pricing page lists embedding HTML, CSS and JavaScript for the paid plans and not for the free one.

## One page

Code Injection applies to the whole site. To limit a script, test the address:

```html
<script>
  if (location.pathname.replace(/\/$/, '') === '/thank-you') {
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://example.com/tag.js';
    document.head.appendChild(tag);
  }
</script>
```

On a multilingual site, check how the address changes for each language and allow for it.

## The store has its own fields

The online store keeps separate tracking settings, at **Dashboard → eCommerce App → Settings → General → Tracking & Analytics**. It has fields for a Google Analytics ID and a Facebook pixel ID.

| You added the ID to | What is tracked |
|---|---|
| The site only, through Integrations or Code Injection | Site pages; store activity may be missing |
| The store only | Store activity |
| Both | Both, with a risk of counting page views twice |

Ucraft does not say how the two interact. Set up both, then load one product page and count the page views sent. If there are two, keep the store field and limit the site code to other pages. Ucraft's instructions also still describe Universal Analytics, so test that the store field accepts a GA4 `G-` ID before you rely on it.

## Caching

**Site Caching** is a switch in the Site Settings app. If a saved change does not show, turn it off, test, and turn it on again.

## Check it is live

Open the custom domain in a private window and search the page source for the script's address. Do not test in the editor or on the `ucraft.site` address.
