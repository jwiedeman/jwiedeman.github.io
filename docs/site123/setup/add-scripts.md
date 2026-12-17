---
title: Add scripts and tags
summary: "Add a plugin or custom code under Settings > Plugins, and choose one of four positions in the page."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.site123.com/support/7168957-add-plugins-or-custom-code
  - https://www.site123.com/support/1784310-how-to-add-google-tag-manager
  - https://www.site123.com/app-market/custom-code
  - https://www.site123.com/app-market/facebook-pixel
order: 1
---

## Add custom code

1. In the editor, click **Settings** (the gear icon), then **Plugins**. One help page calls this screen **Plugins and Code**.
2. Click **Add New > Add New Custom Code**.
3. Give it a name and set **Enable** to **Yes**.
4. Under **Set the code place**, choose where it loads: after the opening head tag, before the closing head tag, after the opening body tag, or before the closing body tag.
5. Paste the code with its tags, then save.

```html
<script async src="https://example.com/tag.js"></script>
```

## Or use a plugin

**Add New > Add New Plugin** opens a market with ready-made entries for common tools, including Google Tag Manager, Google Analytics 4, Facebook Pixel, Hotjar and several chat services. A plugin usually needs only an ID or code from the vendor. Use either the plugin or your own code for a tool, not both.

## Plans

SITE123's app market marks **Custom Code** and **Facebook Pixel** as not included in the free package. It marks Google Tag Manager and Google Analytics 4 as free. Check what your account offers before you rely on that.

## One page only

The instructions mention no way to limit code to a page. Test the address in your script instead:

```html
<script>
  if (location.pathname === '/contact') {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://example.com/tag.js';
    document.head.appendChild(s);
  }
</script>
```

## Check that it is live

Publish the site, open it in a private window and search the source for the script's address.
