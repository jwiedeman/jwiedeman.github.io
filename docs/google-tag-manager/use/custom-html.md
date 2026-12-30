---
title: "Custom HTML and image tags"
summary: "Run a script or pixel that has no template, and the risks and habits that go with it."
status: proven
checked: 2026-12-23
sources:
  - url: https://web.dev/articles/tag-best-practices
    quotes:
      - "tags allow you to enter your own code with few restrictions"
      - "that downloads an external file, rather than directly copy-pasting the script's contents into the tag"
      - "Pixels are the most performant and secure type of tag because there is no JavaScript execution after it's fired."
      - "The recommended way to do this is to use a Custom Template"
  - url: https://developers.google.com/tag-platform/tag-manager/datalayer
    quotes:
      - "Don't use the Custom HTML tags to deploy gtag.js-based code."
      - "Don't use Custom HTML tags to configure consent settings in Tag Manager."
  - url: https://www.simoahava.com/analytics/custom-html-tag-guide-google-tag-manager/
    quotes:
      - "Anything you type into the Custom HTML tag will be interpreted as HTML."
      - "anything you type into a Custom HTML tag is added to the end of body, whatever that is at the time of injection"
      - "you could end up with hundreds of injected elements on the page"
      - "elements are stripped of all custom attributes before injection"
  - url: https://www.simoahava.com/analytics/consent-settings-google-tag-manager/
    quotes:
      - "Google tags (Analytics, Ads, and Floodlight) have built-in checks"
      - "Set this if the tag should only fire if consent has been granted to one or more consent types."
  - url: https://www.analyticsmania.com/post/fire-once-per-page-vs-once-per-event-vs-unlimited-in-google-tag-manager/
    quotes:
      - "is set to fire only Once per page, then the tag will fire only once on that page"
  - url: https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
    quotes:
      - "alert({{custom alert string}});"
      - "where the content will be the string returned by the variable named custom alert string"
      - "If you try to use a variable that doesn't exist (or whose name you mistyped), you won't be able to perform any operations on the container version"
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "Custom HTML tags automatically minify / uglify the JavaScript"
      - "you run the risk of the document.write command clearing the entire page of all contents"
      - "If you want to place the HTML code somewhere else, you need to write JavaScript"
  - url: https://www.analyticsmania.com/post/custom-image-tag-google-tag-manager/
    quotes:
      - "Cache Busting ensures that hits are registered from browsers that have cached versions of the image."
      - "Nothing. Leave it as it is."
      - "returns a string of numbers every time a Custom Image Tag fires and adds it as a query parameter to Image URL"
  - url: https://developers.google.com/tag-platform/tag-manager/web/security
    quotes:
      - "Administrators can enable 2-step verification to ask for verification before modifying the following: Custom JavaScript variables Custom HTML tags"
  - url: https://www.bbccss.com/malware-warning-in-google-tag-manager.html
    quotes:
      - "GTM includes a built-in malware detection system, introduced in 2016"
      - "In some cases, the affected tag will not fire"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm
    quotes:
      - "In the Tags menu, click New. In Tag Configuration, choose"
order: 4
---

Custom HTML adds any markup or JavaScript to the page, with few restrictions.[^1] Its scripts run as part of the page with no sandbox, so they can read and change anything there.

## Use something else first

Look for a built-in tag, then a [gallery template](doc:google-tag-manager/use/templates), which is also Google's advice for loading a script.[^1] Never use Custom HTML for:

- Google Analytics, Google Ads or any `gtag()` code.[^2] Use the [native tags](doc:google-tag-manager/setup/google-tag).
- Consent commands.[^2] They arrive [too late](doc:google-tag-manager/setup/consent).
- Large static scripts. Host them as files and load them with a `<script src>`, so that browsers can cache them.[^1]

## Custom HTML

1. **Tags → New → Tag Configuration → Custom HTML**.[^11]
2. Paste the code. The field is read as HTML, so JavaScript must be inside `<script>` tags.[^3]
3. Set **Consent Settings**. Google's own tags have built-in consent checks. Your code has none, so require the consent types it needs.[^4]
4. Add a trigger. Use **Once per page** for libraries, so that a repeated trigger does not load them twice.[^5]

What to expect:

- The code is added at the end of `<body>`, wherever the trigger fires.[^3] To place something elsewhere, write script that does it.[^7]
- Every firing adds the elements again. On a [single-page app](doc:google-tag-manager/setup/single-page-apps) hundreds can pile up.[^3]
- Custom attributes on a `<script>` element are removed.[^3] A vendor snippet that depends on them needs script that sets them.
- `{{Variables}}` in scripts stand for the value itself. Write `var id = {{Order ID}};`, not `var id = '{{Order ID}}';`.[^6]
- A misspelled variable name stops you from creating or publishing a version until you fix it.[^6]
- GTM minifies the code, so do not do it yourself.[^7]
- Tick **Support document.write** only for old vendor code that needs it. Without the box, such code can wipe the page.[^7]
- Wrap your code in a function so that its variables do not collide with the site's:

```html
<script>
(function () {
  var plan = {{DLV - plan}};
  if (!plan || !window.vendor || typeof window.vendor.track !== 'function') return;
  window.vendor.track('signup', { plan: plan });
})();
</script>
```

This example assumes a GTM variable called `DLV - plan` and a vendor library that exposes `track`. It has not been tested with a live vendor. If the library is still loading, the function returns without recording a signup. It does not retry.

Test one signup on a fresh page and another after the library finishes loading. If only the second works, inspect [tag ordering](doc:google-tag-manager/use/tags#order) and the vendor's readiness callback. A successful tag run alone cannot establish that the vendor received a signup.

## Custom Image

For a plain pixel address. Paste the URL, use `https://`, and leave **Enable Cache Busting** on so that repeat views are counted. It adds `gtmcb` with a changing number.[^8] An image can send data but runs no code afterwards. Google's web.dev guide calls pixels the fastest and most secure kind of tag, so prefer one when the vendor offers both.[^1]

## Limit the risk

- Keep Publish rights to a few people. An administrator can also require 2-step verification for changes to Custom HTML tags and Custom JavaScript variables.[^9] See [roles](doc:google-tag-manager/admin/roles).
- Note who asked for each tag and when it can go.
- GTM has scanned for malware since 2016 and can stop an affected tag from firing, according to a 2025 guide on the web development blog bbccss.com.[^10] Do not count on it to catch scripts that are slow, collect too much, or change after you approved them.
- A site can forbid Custom HTML altogether with a [blocklist](doc:google-tag-manager/admin/restrict-tags).
