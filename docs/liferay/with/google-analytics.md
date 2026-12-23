---
title: Google Analytics on Liferay
summary: Liferay has a built-in Google Analytics 4 field since 7.4 GA60. Since GA110 its code runs again on every page change, so check for double page views.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-web/docroot/html/common/themes/top_js.jspf
    quotes:
      - "gtag('config', '<%= HtmlUtil.escapeJS(googleAnalytics4Id) %>');"
      - "ga('send', 'pageview');"
      - "//www.google-analytics.com/analytics.js"
      - "<%= googleAnalytics4CustomConfiguration %>"
      - "<%= analyticsScript %>"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/portal-language/portal-language-lang/src/main/resources/content/Language.properties
    quotes:
      - "google-analytics-4-id=Google Analytics 4 ID"
      - "google-analytics-4-custom-configuration=Google Analytics 4 Custom Configuration"
      - "google-analytics-id=Google Analytics ID"
      - "category.analytics-cloud=Analytics Cloud"
      - "enter-one-analytics-system-name-per-line=Enter one analytics system name"
  - url: https://github.com/liferay/liferay-portal/blob/7.4.3.59-ga59/portal-impl/src/portal.properties
    quotes:
      - 'admin.analytics.types=google\nmatomo'
  - url: https://github.com/liferay/liferay-portal/blob/7.4.3.60-ga60/portal-impl/src/portal.properties
    quotes:
      - 'admin.analytics.types=googleAnalytics4\ngoogle\nmatomo'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications?hl=en
    quotes:
      - "you can enable enhanced measurement in Google Analytics to automatically track page views based on browser history events"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-js/frontend-js-spa-web/src/main/resources/META-INF/resources/app/App.js
    quotes:
      - "window.history.pushState(state, title, path);"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/site/site-admin-web/src/main/java/com/liferay/site/admin/web/internal/configuration/admin/display/AnalyticsSiteSettingsConfigurationScreenWrapper.java
    quotes:
      - 'return "analytics";'
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/analytics/analytics-web/src/main/resources/META-INF/resources/dynamic_include/top_head.jsp
    quotes:
      - "https://analytics-js-cdn.liferay.com"
  - url: https://github.com/liferay/liferay-portal/blob/7.4.3.109-ga109/portal-web/docroot/html/common/themes/top_js.jspf
    quotes:
      - '<script async src="https://www.googletagmanager.com/gtag/js?id='
  - url: https://github.com/liferay/liferay-portal/blob/7.4.3.110-ga110/portal-web/docroot/html/common/themes/top_js.jspf
    quotes:
      - '<aui:script async="<%= true %>" src='
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/util-taglib/src/com/liferay/taglib/aui/ScriptTag.java
    quotes:
      - "WebKeys.AUI_SCRIPT_DATA, scriptData);"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-web/docroot/html/common/themes/bottom.jsp
    quotes:
      - "ScriptTag.flushScriptData(pageContext);"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views?hl=en
    quotes:
      - "config command that sends a pageview by default"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-js/frontend-js-web/src/main/java/com/liferay/frontend/js/web/internal/servlet/taglib/aui/PortletDataRendererImpl.java
    quotes:
      - 'writer.write(" type=\"module\">\n");'
---

Liferay can place the Google tag itself, from **Site Settings → Analytics**.[^7]

| Field | Use |
|---|---|
| Google Analytics 4 ID | Your `G-` measurement ID |
| Google Analytics 4 Custom Configuration | Extra JavaScript, run after the tag is configured |
| Google Analytics ID | Leave empty. It loads the old Universal Analytics script. |

The last field is a trap.[^1] A `G-` ID there loads the wrong script, and [Universal Analytics](doc:universal-analytics) no longer collects data.

## The GA4 field is missing

The field came with Liferay 7.4 GA60. GA59 offered only the old Google field and Matomo.[^3][^4] The best fix is to upgrade.

If you cannot, open **Instance Settings → Analytics** and add a name of your own, such as `ga4`, on a new line.[^2] Each site then gets a plain box with that name in its analytics settings. Paste the complete Google tag there, script tags included. Liferay prints it as it is.[^1]

## Page views can be counted twice

Liferay changes pages without a reload. What the GA4 field does then depends on the version. This section comes from reading the source code. We have not measured it on a live site.

**7.4 GA60 to GA109.** The tag is printed in the page head[^9] and runs once per full load. Later page views come only from GA4's enhanced measurement, which watches the browser history.[^5] Liferay writes to that history on each page change,[^6] so keep [Page changes based on browser history events](doc:google-analytics/setup/single-page-apps) on.

**7.4 GA110 and later.** GA110 changed how the tag is printed.[^10] As a result, the block with the `config` command moves from the head to the bottom of the page body,[^11][^12] and [scripts in the body run again](doc:liferay/setup/add-scripts#pages-change-without-a-reload) on each page change. That command sends a page view by default.[^13] So one click can count twice: once from the block, once from enhanced measurement.

Test it before you trust the numbers. Open [DebugView](doc:google-analytics/troubleshoot/debugging) and click three links in the menu. If each click sends two `page_view` events, turn the browser history option off. If each sends one, change nothing. In no version do you need an `endNavigate` page view of your own.

## The custom configuration runs too late for some settings

It runs after `gtag('config', ...)`,[^1] when the first page view has already been queued. Use it for events, or for `gtag('set', ...)` values that later events need. From GA110 on, it also runs again on every page change, so a listener you add here is added each time. It cannot turn off the first page view or set [consent defaults](doc:concepts/consent-and-privacy/consent-mode-v2).

For consent defaults, put them in something that prints earlier: the [consent slot or a client extension in the page head](doc:liferay/setup/add-scripts#consent-tools). To change the first page view, leave the GA4 field empty and load the whole tag from a client extension.

## `gtag` is not defined in your own script

In 2026.Q3 Liferay merges the block with other scripts, often into a JavaScript module,[^14] where the `gtag` function is private. Define it yourself before you send events from another script:

```javascript
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
```

## Scope

The setting belongs to one site. If you run several, fill it in for each.

Liferay's own product, Analytics Cloud, is separate and loads its own script.[^2][^8] Both can run together. Their visitor numbers will not match.
