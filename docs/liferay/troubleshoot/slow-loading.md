---
title: Slow loading (LCP)
summary: Find slow fragments with Page Audit, give Adaptive Media a resolution as wide as your largest screens, and know what Liferay does not cache or compress.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/layout/layout-reports-web/src/main/java/com/liferay/layout/reports/web/internal/struts/GetLayoutReportsDataStrutsAction.java
    quotes:
      - "if (layout.isTypeContent() || layout.isTypeAssetDisplay()) {"
      - '"id", "performance"'
      - '"id", "page-speed-insights"'
      - "if (_layoutReportsGooglePageSpeedConfigurationProvider.isEnabled("
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/portal-language/portal-language-lang/src/main/resources/content/Language.properties
    quotes:
      - "page-audit=Page Audit"
      - "Render times are approximate and subject to slight variations due to server status and load."
      - "Only check when developing a static fragment that does not use request handling, the CMS query API, or other dynamic features."
      - "enable-lazy-loading=Enable Lazy Loading"
      - "Connect with Google PageSpeed Insights from Site Settings > Pages > Google PageSpeed Insights."
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/fragment/fragment-impl/src/main/java/com/liferay/fragment/internal/renderer/FragmentEntryFragmentRenderer.java
    quotes:
      - "if (layout.isDraftLayout() || layout.isTypeAssetDisplay()) { return false; }"
      - "fragmentEntryLink.isTypeInput()"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/adaptive-media/adaptive-media-image-impl/src/main/java/com/liferay/adaptive/media/image/internal/media/query/MediaQueryProviderImpl.java
    quotes:
      - 'new Condition("max-width", _getWidth(adaptiveMedia) + "px")'
      - "int originalWidth = _getWidth(originalAdaptiveMedia) * 2;"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/adaptive-media/adaptive-media-image-web/src/main/java/com/liferay/adaptive/media/image/web/internal/html/AMImageHTMLTagFactoryImpl.java
    quotes:
      - "if (sourceElements.isEmpty()) { return originalImgTag; }"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/adaptive-media/adaptive-media-web/src/main/java/com/liferay/adaptive/media/web/internal/application/list/AMPanelApp.java
    quotes:
      - "PanelCategoryKeys.CONTROL_PANEL_CONFIGURATION"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/adaptive-media/adaptive-media-image-impl/src/main/java/com/liferay/adaptive/media/image/internal/configuration/AMImageConfiguration.java
    quotes:
      - "image/bmp|image/gif|image/jpeg|image/pjpeg|image/png|image/svg+xml|image/x-citrix-jpeg|image/x-citrix-png|image/x-ms-bmp|image/x-png"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-impl/src/portal.properties
    quotes:
      - "browser.cache.disabled=true"
      - "It will only disable the cache for the rendered HTML response."
      - "com.liferay.portal.servlet.filters.gzip.GZipFilter=false"
      - "theme.css.fast.load=true"
      - "javascript.fast.load=true"
      - "cdn.host.https="
      - "The value must always include the full protocol."
      - "Setting this to false allows the usage of CDNs that"
      - "include-and-override=portal-ext.properties"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/layout/layout-reports-web/src/main/java/com/liferay/layout/reports/web/internal/configuration/LayoutReportsGooglePageSpeedGroupConfiguration.java
    quotes:
      - '@Meta.AD(deflt = "true", name = "enable-google-pagespeed", required = false)'
      - "public String apiKey();"
order: 3
---

First find out whether the server or the browser is slow. If the [time to first byte](doc:concepts/web-performance/ttfb) is high, start with the fragments and widgets. If it is low, start with the main image. [LCP](doc:concepts/web-performance/lcp) explains the measure. What follows describes 2026.Q3 and comes from its source code.

## Find the slow fragment

Liferay has a tool for this. Open the page while logged in as someone who can edit it, and choose **Page Audit** in the toolbar at the top. On content pages and display pages it has a **Performance** tab with the server time of each fragment.[^1] Liferay calls the times approximate,[^2] so run it more than once.

A second tab shows Google's PageSpeed Insights. It is on by default,[^1][^9] but it needs a Google API key, which you enter for each site under **Site Settings → Pages → Google PageSpeed Insights**.[^2][^9]

## Let Liferay cache your fragments

Each fragment has an option to be cacheable. It is safe for a fragment that shows the same thing to everybody. Liferay warns against it for one that reads the request or runs queries.[^2]

Even a cacheable fragment is built anew on a display page, the kind of page that shows one article or product, and form fields are never cached.[^3] On those pages, the work inside the fragment has to be fast.

## Adaptive Media does less than you expect

Adaptive Media makes smaller copies of your images. You manage it in **Control Panel → Configuration → Adaptive Media**.[^6] Three things to know:

- **With no resolutions defined, nothing changes.** Visitors get the original file.[^5]
- **Wide screens can still get the original.** Each copy is offered only to windows up to its own width.[^4] If your largest resolution is 1200 pixels, a 1400-pixel window loads the full upload. Add a resolution as wide as your widest layout.
- **Sharp screens need a second size.** Liferay offers a high-density version only if you have a resolution twice as wide and twice as high.[^4]

By default it processes JPEG, PNG, GIF, BMP and SVG. WebP and AVIF are not on the list,[^7] so size those files yourself before you upload them.

An image also has the option **Enable Lazy Loading**.[^2] Leave it off for the main image at the top. See [lazy loading](doc:concepts/web-performance/lazy-loading).

## Server settings

These live in `portal.properties`. Put your changes in `portal-ext.properties`, not in the original file.[^8]

| Setting | Default | What it means |
|---|---|---|
| `com.liferay.portal.servlet.filters.gzip.GZipFilter` | `false` | Liferay does not compress its answers. Your web server or CDN must |
| `browser.cache.disabled` | `true` | Browsers are told not to keep the HTML. Other files are not affected |
| `theme.css.fast.load`, `javascript.fast.load` | `true` | Developers turn these off for debugging. Check that they are on in production |
| `cdn.host.https` | empty | The address of a CDN for static files, including `https://` |

The defaults are Liferay's.[^8] If your CDN cannot fetch files on demand, also set `cdn.dynamic.resources.enabled` to `false`.[^8]

Think twice before you let a CDN keep whole HTML pages. A portal shows different people different things, and a shared copy can show one customer's page to another. Limit it to pages that are the same for everyone.
