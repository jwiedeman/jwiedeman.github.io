---
title: Add scripts and tags
summary: Create a JavaScript Resource, assign it to the head_tag or footer_js group, and choose whether it runs on all pages or named ones.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.miva.com/hc/en-us/articles/41536582867348-JavaScript-Resources
  - https://support.miva.com/hc/en-us/articles/41536398874132-Overview-of-Miva-Resources
  - https://support.miva.com/hc/en-us/articles/37874460700180-Redis-Full-Page-Caching
  - https://support.miva.com/hc/en-us/articles/37874460200084-Cache-Settings
order: 1
---

Miva manages scripts as Resources, so you rarely need to edit a template.

## Add a script

1. Go to **[[fact:miva#js_resources_path]]** and click **Add JavaScript Resource**.
2. Enter a **Code**, such as `example_tag`.
3. Set **Type** to **External File** and enter `https://example.com/tag.js`. For inline code choose the inline type and enter the JavaScript without `<script>` tags.
4. In **Attributes**, add `async` or `defer`.
5. Turn **Global** on for every page. Leave it off to pick pages, such as `INVC` for the order confirmation.
6. Turn **Active** on and save.
7. Assign the resource to a group.

| Group | Prints in |
|---|---|
| `head_tag` | The head of every page template |
| `footer_js` | The Global Footer |

These groups come with the Shadows framework. Other frameworks may name them differently or have none. The result is equivalent to:

```html
<script src="https://example.com/tag.js" async></script>
```

## If it does not appear

All three must be true, or Miva leaves the script out without a warning:

- the resource is Global or assigned to that page
- it belongs to a group
- the page's template prints that group

To print a custom group, add `<mvt:item name="head" param="your_group"/>` to the template.

**Groups are shared between branches.** Deleting one in a development branch deletes it on the live store.

## Checkout

Checkout pages are store pages, with their own page codes: `OCST` for customer details, `OSEL` for shipping, `OPAY` for payment and `INVC` for the confirmation. Their codes can have suffixes, so check the page list. A Global resource runs on all of them, including the payment page. Keep anything you do not need there off it.

## Caching

With Redis full page caching on, Miva stores finished HTML and serves it to everyone. Do not print customer or basket details into an inline script on a cached page. The `X-Miva-Cache` response header shows whether a page came from the cache.

URL parameters are part of the cache key by default, so each ad click ID can create its own copy. Review **Settings → Store Settings → Cache Settings** before a large campaign.

## Check it is live

Open the store in a private window and search the page source for the script's address. Check a product page, the basket and a test order confirmation, since each uses its own template.
