---
title: "Custom HTML and image tags"
summary: "Run a script or pixel that has no template, and the risks and habits that go with it."
status: reviewed
checked: 2026-12-16
sources:
  - https://web.dev/articles/tag-best-practices
  - https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
  - https://www.simoahava.com/analytics/custom-html-tag-guide-google-tag-manager/
  - https://support.google.com/tagmanager/answer/6107167
  - https://developers.google.com/tag-platform/tag-manager/datalayer
  - https://support.google.com/tagmanager/answer/4525539
  - https://support.google.com/tagmanager/answer/2772488
  - https://support.google.com/tagmanager/answer/10718549
  - https://support.google.com/tagmanager/answer/6328489
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
order: 4
---

Custom HTML adds any markup or JavaScript to the page. Its scripts run as part of the page with no sandbox, so they can read and change anything there.

## Use something else first

Look for a built-in tag, then a [gallery template](doc:google-tag-manager/use/templates). Never use Custom HTML for:

- Google Analytics, Google Ads or any `gtag()` code. Use the [native tags](doc:google-tag-manager/setup/google-tag).
- Consent commands. They arrive [too late](doc:google-tag-manager/setup/consent).
- Large static scripts. Host them as files, where browsers can cache them, instead of making everyone download them inside the container.

## Custom HTML

1. **Tags → New → Tag Configuration → Custom HTML**.
2. Paste the code. JavaScript must be inside `<script>` tags.
3. Set **Consent Settings**. GTM does not know what your code does and will not hold it back by itself.
4. Add a trigger. Use **Once per page** for libraries.

What to expect:

- The code is added at the end of `<body>`, wherever the trigger fires. To place something elsewhere, write script that does it.
- `{{Variables}}` in scripts are inserted as JavaScript values, quotes included. Write `var id = {{Order ID}};`, not `var id = '{{Order ID}}';`.
- GTM minifies the code when you publish, which can change quote characters.
- Tick **Support document.write** only for old vendor code that needs it. Without the box, such code can wipe the page.
- Wrap your code in a function so that its variables do not collide with the site's:

```html
<script>
(function () {
  var plan = {{DLV - plan}};
  if (!plan || !window.vendor) return;
  window.vendor.track('signup', { plan: plan });
})();
</script>
```

## Custom Image

For a plain pixel address. Paste the URL, use `https://`, and leave **Enable Cache Busting** on so repeat views are counted; it adds `gtmcb` with a random number. An image can send data but cannot run code, so prefer it when the vendor offers both. Google's web.dev guide also rates pixels as the lightest kind of tag.

## Limit the risk

- Keep Publish rights to a few people, and require 2-step verification for editing Custom HTML and JavaScript. See [roles](doc:google-tag-manager/admin/roles).
- Note who asked for each tag and when it can go.
- GTM scans containers for malware and stops tags that point to infected sites. Google describes no check for scripts that are slow, collect too much, or change after you approved them.
- A site can forbid Custom HTML altogether with a [blocklist](doc:google-tag-manager/admin/restrict-tags).
