---
title: Add scripts and tags
summary: Paste code into the head field in Site Settings, or use a T123 block for one spot, then republish every page. Custom code needs a paid plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.tilda.cc/html
    quotes:
      - "To insert code in the head of all website pages, go to the Site Settings → More → HTML code for the head section."
      - "To insert code in the head of a particular page, go to the Page Settings → Additional → HTML code for the head section."
      - "To add the block to the page, go to the Block Library → Other → T123 (\"Embed HTML Code\")."
      - "HTML code can also be embedded as a separate element in Zero Block."
      - "In editing and preview modes, the code will appear as text only. To make it operational, publish the page."
      - "you can't insert your PHP code into the page"
      - "the support team does not provide advice on any code that you have added by yourself"
      - "Third-party solutions may stop working due to problems with third-party services or Tilda new features."
  - url: https://tilda.cc/en/answers/a/html-in-head-en/
    quotes:
      - "go to Site settings → Insert Code → HTML code for the HEAD section"
      - "Don't forget to republish all pages."
  - url: https://tilda.cc/en/answers/a/nonpayment-en/
    quotes:
      - "If you added code to the T123 or T868 blocks from the “Other” category, the website Head and/or page Head, the HTML element code in Zero Block, it will be disabled."
      - "You won't be able to edit the Head tag content."
  - url: https://help.tilda.cc/tips/javascript
    quotes:
      - "if (document.readyState !== 'loading')"
      - "document.addEventListener('DOMContentLoaded', us_clickInterception);"
  - url: https://help.tilda.cc/googletagmanager
    quotes:
      - "Copy it to the Site Settings → Analytics → Google Tag Manager ID."
      - "If you have activated Google Tag Manager and Google Analytics, do not activate the counter in the Site Settings. Otherwise, the data will be collected twice."
  - url: https://help.tilda.cc/statistic/google-analytics
    quotes:
      - "Open Site Settings → Analytics → Enter the Google tag ID (GA4) and save changes."
  - url: https://help.tilda.cc/cookies-consent
    quotes:
      - "Setting and managing cookies is only available for connections that have been activated through Site Settings"
      - "you'll need to replace the \"src\" attribute with \"data-src\" and add the data-tilda-cookie-type=\"custom\" data attribute"
      - "To add a block with a cookie notification containing selectable and customizable files, go to the Block Library → \"Other\" → Block T972"
      - "you need to add a data attribute data-tilda-cookie-type=\"analytics\" and type=\"text/plain\" for the script"
      - "you need to add the data attribute data-tilda-cookie-type=\"advertising\" and type=\"text/plain\" for the script"
order: 1
---

Custom code needs a paid plan. On the Free plan the head cannot be edited, and code in the head, in T123 blocks and in Zero Block is switched off.[^3]

## Every page

1. Open **[[fact:tilda#site_head_path]]**.[^1] Tilda's FAQ calls the middle step **Insert Code** instead of **More**, so look for either name.[^2]
2. Paste the code and save:

```html
<script async src="https://example.com/tag.js"></script>
```

3. **Republish all pages.**[^2] A page you skip keeps the old code.

Google Analytics and Google Tag Manager have their own ID fields under **Site Settings → Analytics**.[^5][^6] Use those instead of pasting the snippet. If Tag Manager already loads Google Analytics, leave the Analytics field empty, or visits count twice.[^5]

## One page or one spot

- For one page's head, open **[[fact:tilda#page_head_path]]**, then publish that page.[^1]
- For code at one point in the page, add a **T123 (Embed HTML Code)** block from **Block Library → Other**, or the HTML element in Zero Block. Both show the code as plain text in the editor and in preview, and run it only on the published page.[^1]

If your code looks for a button or form elsewhere on the page, wait until the page has loaded. Tilda's own samples do the same:[^4]

```html
<script>
  function exampleTagReady() {
    document.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { console.log(link.href); });
    });
  }
  if (document.readyState !== 'loading') exampleTagReady();
  else document.addEventListener('DOMContentLoaded', exampleTagReady);
</script>
```

## Make pasted code wait for consent

Tilda's cookie block, T972, holds back only the tools connected through Site Settings.[^7] A script you paste runs before the visitor has chosen, unless you mark it:

```html
<!-- Inline script -->
<script type="text/plain" data-tilda-cookie-type="analytics">
  console.log('runs after consent');
</script>

<!-- Script loaded from a file: data-src instead of src -->
<script data-src="https://example.com/tag.js" data-tilda-cookie-type="custom"></script>
```

The types are `analytics`, `advertising` and `custom`.[^7] We have not run these samples on a Tilda site.

## Limits

PHP cannot run in a page. Tilda support does not help with code you add, and warns that new Tilda features can break it.[^1]

## Check that it works

Open the published address in a private window, not the preview, and look for `tag.js` in the page source. Check one page you did not edit, to be sure that all pages were republished.
