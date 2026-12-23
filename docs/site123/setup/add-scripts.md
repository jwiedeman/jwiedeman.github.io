---
title: Add scripts and tags
summary: "Add a plugin or custom code under Settings > Plugins. Some sites change pages without a reload, so code tied to one page needs a listener."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.site123.com/support/7168957-add-plugins-or-custom-code
    quotes:
      - "In the editor, click Settings (gear icon)."
      - "Select Plugins."
      - "Click Add New → Add New Custom Code."
      - "Set Enable to Yes to activate it."
      - "→ After opening the head tag\n→ Before the closing head tag\n→ After opening body tag\n→ Before closing the body tag"
      - "Paste the snippet exactly as provided, including its HTML wrapper"
      - "Click Add New → Add New Plugin."
      - "Most marketplace plugins require a unique code provided by the plugin service."
  - url: https://www.site123.com/support/1784310-how-to-add-google-tag-manager
    quotes:
      - "In the settings screen, click on Plugins and Code from the side menu"
      - "Enter your Google Tag Manager Application ID"
  - url: https://www.site123.com/support/7210798-publish-the-website
    quotes:
      - "updates saved in the Editor will not appear online until you do so"
  - url: https://www.site123.com/support/3082026-can-i-add-plugins-with-the-free-package
    quotes:
      - "it does not support the ability to connect external plugins or use custom code"
  - url: https://www.site123.com/app-market/google-tag-manager
    quotes:
      - "Free package: Yes"
  - url: https://www.site123.com/app-market/google-analytics-4
    quotes:
      - "Free package: Yes"
  - url: https://www.site123.com/app-market/custom-code
    quotes:
      - "Free package: No"
  - url: https://www.site123.com/support/5683882-add-the-custom-code-page
    quotes:
      - "The custom code page can manage code of up to 50000 characters."
      - "If you need to add code to the head or body across your entire site instead of a single page, you can use the Plugins section"
  - url: https://cdn-cms-s-8-4.f-static.net/versions/2/system_mini/js/minimize_scripts.js
    quotes:
      - "if ( $('#onepage').val() !== '0' && $('#onepage').val() !== '3') return;if ( that.pjaxSupported != '1' ) return;"
      - "elements: '.s123-fast-page-load',selectors: ['.s123-js-pjax','#s123PjaxMainContainer','#top-menu'"
      - "$('.breadcrumb-wrap .breadcrumb.container').find('a').addClass('s123-fast-page-load')"
      - "document.dispatchEvent(new CustomEvent('s123.pjax.complete', { bubbles: true }));"
  - url: https://cdn-cms-s-8-4.f-static.net/versions/2/wizard/statistics/js/generateStats-min.js
    quotes:
      - "document.addEventListener('s123.pjax.complete', stats_pjax_complete_handler_fun)"
  - url: https://www.site123.com/support/2566983-how-to-manage-your-admin-tools-in-the-ai-builder
    quotes:
      - "global/ (shared templates like header and footer)"
      - "Click Edit Code to replace the visual editor with a full code editing interface."
order: 1
---

## Add custom code

1. In the editor, click **Settings** (the gear icon), then **Plugins**.[^1] One help page calls this screen **Plugins and Code**.[^2]
2. Click **Add New > Add New Custom Code**.
3. Enter a name and set **Enable** to **Yes**.
4. Under **Set the code place**, choose where it loads: after the opening head tag, before the closing head tag, after the opening body tag, or before the closing body tag.[^1]
5. Paste the code with its tags, then click **Save**.
6. Click **Publish**. Saved changes stay offline until you do.[^3]

```html
<script async src="https://example.com/tag.js"></script>
```

## Or use a plugin

**Add New > Add New Plugin** opens a marketplace of ready-made tools. Most ask only for a code from the vendor.[^1] The field may have a generic label: the Google Tag Manager plugin calls the container ID an **Application ID**.[^2] Use either the plugin or your own code for a tool, not both.

## Plans

SITE123 contradicts itself about the free plan. Its help center says the free package supports neither plugins nor custom code.[^4] Its app market marks Google Tag Manager[^5] and Google Analytics 4[^6] as available on the free package, and custom code as not available.[^7] Plan on a paid package for custom code, and try a plugin on your own free site before you promise it to anyone.

## One page only

For a visible widget, add a **Custom Code** page. It holds up to 50,000 characters.[^8]

For an invisible tag, use site-wide code that tests the address. Testing it once is not enough. Depending on the site's settings, SITE123's own script follows some links by swapping in the next page's content without a full reload, so code in the head does not run again.[^9] After each swap it fires an event called `s123.pjax.complete`.[^9] SITE123 does not document the event, but its own statistics script depends on it.[^10]

```html
<script>
  (function () {
    var loaded = false;
    function run() {
      if (loaded || location.pathname !== '/contact') return;
      loaded = true;
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://example.com/tag.js';
      document.head.appendChild(s);
    }
    run();
    document.addEventListener('s123.pjax.complete', run);
  })();
</script>
```

We have not run this sample on a live SITE123 site. To see whether your site swaps pages, follow [this check](doc:site123/troubleshoot/events-not-firing#only-the-first-page-is-counted).

## Sites made with the AI builder

The AI builder has an **Edit Code** screen, where the shared header and footer templates are in the `global/` folder.[^11] SITE123 does not say whether the plugin marketplace works there.

## Check that it is live

Publish the site, open it in a private window and search the page source for the script's address.
