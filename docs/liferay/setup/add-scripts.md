---
title: Add scripts and tags
summary: Use a global JavaScript client extension, the analytics field in Site Settings, or the theme. Liferay changes pages without a reload, which affects all three.
status: imported
sources:
  - https://learn.liferay.com/w/dxp/development/customizing-liferays-look-and-feel/using-a-javascript-client-extension
  - https://learn.liferay.com/w/dxp/development/customizing-liferays-look-and-feel/using-a-javascript-client-extension/javascript-yaml-configuration-reference
  - https://learn.liferay.com/w/dxp/sites/site-settings/site-settings-ui-reference
  - https://learn.liferay.com/w/dxp/sites/site-settings/adding-a-new-analytics-service
  - https://github.com/liferay/liferay-portal/blob/master/portal-web/docroot/html/common/themes/top_js.jspf
  - https://github.com/liferay/liferay-portal/blob/master/modules/apps/layout/layout-admin-web/src/main/resources/META-INF/resources/layout/javascript.jsp
  - https://github.com/liferay/liferay-portal/blob/master/modules/apps/frontend-js/frontend-js-spa-web/src/main/java/com/liferay/frontend/js/spa/web/internal/configuration/SPAConfiguration.java
order: 1
---

| Method | Reaches | Choose it when |
|---|---|---|
| **JavaScript client extension** | Chosen pages, a page set, or the whole instance | Default on DXP 7.4 and later |
| **Analytics field in Site Settings** | One site | You want to paste a snippet and have no developer at hand |
| **Theme template** | Every site that uses the theme | You already maintain the theme, or run an older version |

## JavaScript client extension

In a Liferay workspace, create `client-extensions/example-tag/client-extension.yaml`:

```yaml
assemble:
  - from: assets
    into: static

example-tag:
  name: Example Tag
  type: globalJS
  url: example-tag.js
  scriptLocation: head
```

Put the code in `assets/example-tag.js`. To load an outside script, let that file add it:

```javascript
const script = document.createElement('script');
script.async = true;
script.src = 'https://example.com/tag.js';
document.head.appendChild(script);
```

Deploy it with `blade gw deploy`. It does nothing until you turn it on:

1. Open the configuration of a page, or of the whole page set.
2. On the **Design** tab, find **Customization → JavaScript**. Some versions show this under **Advanced**.
3. Choose **Add JavaScript Client Extensions** and pick page head or page bottom.

Setting `scope: company` loads it on all pages of the instance without step 2. That **includes the administration pages**, so avoid it for tracking.

## Analytics field

**Site Settings → Analytics** (in the Platform group) has fields for Google Analytics and a box for Matomo. The box prints whatever you paste into the page head, including the script tags.

To get a box for another tool, add its name as a new line in **Instance Settings → Analytics**. It then appears in each site's settings. Older versions show these under **Site Settings → Advanced**.

For Google Analytics, read [the built-in fields](doc:liferay/with/google-analytics) first.

## Theme

Add the script to `portal_normal.ftl`, inside `<head>`, next to the existing `<@liferay_util["include"] page=top_head_include />` line. Then build and deploy the theme. Pages with a different theme, including most administration pages, do not get it.

A setting declared in the theme's `liferay-look-and-feel.xml` lets administrators change an ID without a new build.

## Pages change without a reload

Liferay's single-page navigation is on by default. It swaps the page content and fires its own event. A script that loads once counts only the first page. Use the event to tell the tool about the others:

```javascript
Liferay.on('endNavigate', () => {
  // Tell the tool about the new page here.
});
```

Register it once, in the page head. If it is inside content that gets swapped, each navigation adds another listener and the counts grow.

To switch this navigation off, look for **Enable SPA** in the instance's infrastructure settings. A single link can opt out with `data-senna-off="true"`. Turning it off makes tracking simpler and page changes slower.

## Check that it works

1. Open the site in a private window. Logged in, you also get administration scripts.
2. Find the request for the script in the Network panel.
3. Click a link in the menu and confirm that a second page view is sent, and only one.
