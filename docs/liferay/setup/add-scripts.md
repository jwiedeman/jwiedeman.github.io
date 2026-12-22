---
title: Add scripts and tags
summary: Use a JavaScript client extension, the analytics field in Site Settings, or the theme. Liferay changes pages without a reload, and each method reacts to that differently.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/workspaces/liferay-sample-workspace/client-extensions/liferay-sample-global-js-2/client-extension.yaml
    quotes:
      - "data-senna-track: permanent"
      - "type: globalJS"
      - "url: global.*.js"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/client-extension/client-extension-service/src/main/java/com/liferay/client/extension/internal/service/taglib/BaseDynamicInclude.java
    quotes:
      - 'if (!jsonObject.has("data-senna-track")) { stringBuilder.append("data-senna-track=\"temporary\" ");'
      - 'if (key.equals("async") || key.equals("defer")) { continue; }'
      - "_writeScript( globalJSCET, httpServletRequest, null, printWriter);"
      - "ContentSecurityPolicyNonceProviderUtil.getNonceAttribute("
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-js/frontend-js-spa-web/src/main/resources/META-INF/resources/screen/HtmlScreen.js
    quotes:
      - "scripts: 'script[data-senna-track]'"
      - "// Do not load permanent resources if already in document."
      - "return resource.id || resource.href || resource.src || '';"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-js/frontend-js-spa-web/src/main/java/com/liferay/frontend/js/spa/web/internal/configuration/SPAConfiguration.java
    quotes:
      - 'deflt = "true", description = "enable-spa-description"'
      - 'category = "infrastructure"'
      - ":not([data-senna-off])"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/portal-language/portal-language-lang/src/main/resources/content/Language.properties
    quotes:
      - "enable-spa-name=Enable Single Page Application"
      - "spa-configuration-name=Frontend SPA Infrastructure"
      - "category.infrastructure=Infrastructure"
      - "add-javascript-client-extensions=Add JavaScript Client Extensions"
      - "in-page-head=In Page Head"
      - "customization=Customization"
      - "js-url=JavaScript URL"
      - "category.applications_menu.applications.custom.apps=Custom Apps"
      - "enter-one-analytics-system-name-per-line=Enter one analytics system name"
      - "consent-management-platform-configuration-name=Third Party Consent Management Platform"
      - "category.privacy=Privacy"
      - "this-javascript-code-is-executed-at-the-bottom-of-the-page=This JavaScript code is executed at the bottom of the page."
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/client-extension/client-extension-web/src/main/java/com/liferay/client/extension/web/internal/application/list/ClientExtensionAdminPanelApp.java
    quotes:
      - "PanelCategoryKeys.APPLICATIONS_MENU_APPLICATIONS_CUSTOM_APPS"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/client-extension/client-extension-type-api/src/main/java/com/liferay/client/extension/type/GlobalJSCET.java
    quotes:
      - 'defaultValue = "layout", label = "scope"'
      - 'defaultValue = "head", label = "script-location"'
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-web/docroot/html/common/themes/top_js.jspf
    quotes:
      - "<%= analyticsScript %>"
      - 'key="/html/common/themes/top_js.jspf#resources"'
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-theme/frontend-theme-unstyled/src/main/resources/META-INF/resources/_unstyled/templates/portal_normal.ftl
    quotes:
      - '<@liferay_util["include"] page=top_head_include />'
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/consent-management-platform/consent-management-platform-integration-api/src/main/java/com/liferay/consent/management/platform/integration/configuration/ConsentManagementPlatformConfiguration.java
    quotes:
      - 'category = "privacy", scope = ExtendedObjectClassDefinition.Scope.GROUP'
      - "public String scriptTag();"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-js/frontend-js-spa-web/src/main/resources/META-INF/resources/screen/Screen.js
    quotes:
      - "runScriptsInElement(surfaces[sId].activeChild);"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-js/frontend-js-spa-web/src/main/resources/META-INF/resources/app/LiferayApp.js
    quotes:
      - "this.addSurfaces(new LiferaySurface(body.id));"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/layout/layout-admin-web/src/main/java/com/liferay/layout/admin/web/internal/display/context/LayoutLookAndFeelDisplayContext.java
    quotes:
      - 'LanguageUtil.get(_httpServletRequest, "javascript"));'
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/client-extension/client-extension-service/src/main/java/com/liferay/client/extension/internal/service/taglib/ClientExtensionTopDynamicInclude.java
    quotes:
      - '"/html/common/themes/top_js.jspf#resources"'
  - url: https://github.com/liferay/liferay-portal/blob/7.4.3.60-ga60/modules/apps/client-extension/client-extension-service/src/main/java/com/liferay/client/extension/internal/service/taglib/ClientExtensionTopHeadDynamicInclude.java
    quotes:
      - '"/html/common/themes/top_head.jsp#post"'
order: 1
---

| Method | Reaches | Choose it when |
|---|---|---|
| JavaScript client extension | Chosen pages, a page set, or the whole instance | The default choice on current versions |
| Analytics field in Site Settings | One site | You want to paste a snippet |
| Theme template | Every page that uses the theme | You already maintain the theme, or run an old version |

This page describes 2026.Q3. The menu names and behavior come from Liferay's published source code for that release.

## JavaScript client extension

A client extension is a small package that Liferay loads without a change to its own code. In a Liferay workspace, create `client-extensions/example-tag/client-extension.yaml`. This follows Liferay's own sample,[^1] but we have not run it against a real server:

```yaml
assemble:
  - from: assets
    into: static

example-tag:
  name: Example Tag
  type: globalJS
  url: example-tag.js
  scriptElementAttributes:
    data-senna-track: permanent
```

Put the code in `assets/example-tag.js`. **Do not leave out the last two lines.** The next section says why.

You can also do this without a developer, if the script already has an address of its own. In the Applications menu, open **Custom Apps → Client Extensions**,[^6] add a JavaScript one, and give its **JavaScript URL**.[^5]

Either way, it does nothing until you turn it on for some pages:

1. Open the configuration of a page, or of the whole page set.
2. On the **Design** tab, find **Customization → JavaScript**.
3. Choose **Add JavaScript Client Extensions**, then **In Page Head**.[^5][^13]

The setting `scope: company` skips those steps and loads the script on the whole instance. The default is `layout`, which means chosen pages.[^7] Company scope has two drawbacks for tracking. It is not limited to your public sites. And Liferay ignores `async` and `defer` there,[^2] so the script holds up the page.

## Pages change without a reload

Liferay swaps the page content instead of loading a new page. This is on by default.[^4] Whether a script in the page head runs again depends on an attribute called `data-senna-track`:[^3]

| Script tag in the head has | On each later page |
|---|---|
| `data-senna-track="temporary"` | Runs again |
| `data-senna-track="permanent"` | Does not run again, provided the tag has a `src` or an `id` |
| No such attribute | Does not run again |

Liferay recognizes a permanent script by its `id` or `src`.[^3] An inline one with neither runs on every page.

A client extension gets `temporary` unless you say otherwise.[^2] So a tag that sends a page view when it loads sends one for every page. But a script that registers a listener registers one more on every page, and the counts grow as the visitor clicks.

With `permanent`, the script runs once, and you report later pages yourself:

```javascript
Liferay.on('endNavigate', () => {
  // Tell the tool about the new page here.
});
```

**Keep tracking scripts out of the page body.** Liferay replaces the whole body on each page change and runs the scripts in it again,[^11][^12] whatever the attribute says. This covers client extensions placed at the page bottom.

Use one approach or the other, not both. Also check whether your tool watches the address by itself, as [GA4 can](doc:liferay/with/google-analytics#page-views-can-be-counted-twice). See [single-page apps](doc:concepts/tracking/spa-tracking) for the general problem.

To switch this off, go to **Instance Settings → Infrastructure → Frontend SPA Infrastructure** and clear **Enable Single Page Application**.[^5] A single link can opt out with the `data-senna-off` attribute.[^4] Tracking gets simpler and page changes get slower.

## Analytics field

**Site Settings → Analytics** has fields for Google Analytics and a box for Matomo. The box prints whatever you paste, so include the script tags.[^8] For another tool, add its name on a new line in **Instance Settings → Analytics**.[^5] Each site then has a box with that name.

A pasted snippet normally has no `data-senna-track`, and it is printed in the head, so it runs once per full load. For Google, read [the built-in fields](doc:liferay/with/google-analytics) first.

## Theme

Put the script in `portal_normal.ftl`, inside `<head>`, next to the line `<@liferay_util["include"] page=top_head_include />`.[^9] Then build and deploy the theme. Pages with a different theme do not get it.

## Consent tools

A consent banner must load before the tags it controls. 2026.Q3 has a place for it: **Site Settings → Privacy → Third Party Consent Management Platform**.[^5] It takes the script tag from your consent provider,[^10] and each site has its own setting. If your version lacks it, a client extension in the page head can do the job, because it prints before the analytics fields.[^8][^14] That was not always so: in 7.4 GA60 it printed after them.[^15] On an old version, look at the page source first.

## Check that it works

1. Open the site in a private window. Logged in, you also get administration scripts.
2. Find the request for the script in the browser's Network panel.
3. Click three links in the menu, one after another. Each should send exactly one page view.

Step 3 needs more than one click. A listener that is added again on every page looks right at first.
