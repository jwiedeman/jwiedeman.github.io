---
title: Common problems
summary: Why a change does not reach the live site, why a tag is missing on some pages or blocked, and why one page has many addresses.
status: proven
checked: 2026-12-22
applies_to: HCL Digital Experience 9.5
sources:
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_delivery/syndication/wcm_syndication_overview/
    quotes:
      - "replicate data from a web content library on one server to a web content library on another server"
      - "Draft items, projects, project templates, and items in a project are not syndicated."
      - "Items that are created on the subscriber that do not exist on the syndicator are removed from"
      - "Items that are newer on the subscriber are overwritten with the later version from the syndicator."
      - "access control settings for the libraries are not included as part of syndication"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_delivery/syndication/manage_synd_subs/wcm_syndication_monitoring/wcm_syndication_failed/
    quotes:
      - "Go to Administration > Portal Content > Syndicators."
      - "The Root and Impact columns help identify the root cause of a syndication failure and any secondary items it affects."
      - "Select Retry to initiate syndication for individual items."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_delivery/syndication/wcm_syndication_troubleshooting/
    quotes:
      - "Unable to reach host"
      - "The total transaction lifetime timeout setting of your subscriber must be at least the same as the syndicator."
      - "Time-outs during syndication are often caused by the failure of large items to be saved."
      - "it is possible to resolve the issue by restarting the syndicator server when the workload lowers again"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_delivery/syndication/wcm_config_prop_syndication/
    quotes:
      - "By default, the syndication interval is set to 30 seconds."
      - "A value of 0 prevents syndication from occurring."
      - "To disable automatic syndication, specify the following property: connect.moduleconfig.syndication.inittasks=false"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/staging_to_production/overview_of_staging_to_prod/dep_ovr/
    quotes:
      - "WAR or EAR files to the application server that might contain custom extensions or themes and skins"
      - "The Portal development environment is where the following information is developed: Portlets Extensions Themes Applications"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/customizing_theme/cfg_portal_theme_and_modules/config_res_agg/
    quotes:
      - "By default, the property is set to .*\\.json|.*/modules/.*."
      - "This feature does not work on .WAR file-based themes."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/themeopt_analyzer/utilities/clear_themes_caches/
    quotes:
      - "/wps/mycontenthandler/themeOptAnalyzerControls/invalidateCache"
      - "This API only needs to be executed on one node of the cluster."
      - "Administration permissions are required to execute this request successfully."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/customizing_theme/add_jquery_to_theme/
    quotes:
      - "click Portal Analysis > Theme Analyzer. Then, click Utilities > Control Center > Invalidate Cache > Click to invalidate"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_configuration/cfg_webcontent_delivery_env/caching_options/wcm_config_delivery_caching_expiring/
    quotes:
      - "The page remains in the cache until expired by the Web Content Manager application regardless of the Expires setting in a workflow."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/themeopt_analyzer/themeopt_an_pagepro/
    quotes:
      - "The details view displays details for the selected page as well as the theme and profile that are used on the page."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/virtual_portal/vp_reference/vp_limitations/advpref_limits_chg_theme/
    quotes:
      - "this change affects only the root page of the virtual portal"
      - "updating the theme for the virtual portal by using the Virtual portals portlet does not alter these pages"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/guide_me/howto/wcm/WCMLinksNoPortalTheme/
    quotes:
      - "Renders the direct URL to the content item without the portal context path prefix, allowing the content to render outside the theme."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/information/integrity/content_sec_policy/cfg_csp/wp_configservice_resource_environment_parameters_rep/
    quotes:
      - "Default: default-src 'self'; script-src 'self' 'nonce-default'; img-src 'self' data:"
      - "csp-enabled Set to ‘true’ if CSP is enabled."
      - "These parameters are included under the WP_ConfigService resource environment provider custom properties."
      - "Set to the desired CSP report allowlist"
      - "csp-report-enabled Set to ‘true’ if CSP reporting is enabled."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/information/integrity/content_sec_policy/cfg_csp/page_metadata/
    quotes:
      - "com.hcl.csp.enabled Set to ‘true’ if CSP is enabled for the page."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/information/integrity/content_sec_policy/nonce_values/
    quotes:
      - "the nonce value is not appended to any script tags due to the risk of marking malicious script as valid"
      - "String nonce=CSPService.getInstance().getNonce();"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/information/integrity/content_sec_policy/content_security_policy_header/
    quotes:
      - "Serves as a fallback for other directives."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/create_sites/adding_pages_content_more/editing_page_settings/toolbar_friendlyurl/
    quotes:
      - "Portal appends an encoded suffix to that friendly URL. The suffix represents the current state of the page and its components."
      - "every page or label that leads to that page or content item must have a friendly URL name"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/guide_me/howto/configuration/RemoveStateInformationFromURL/
    quotes:
      - "stateless.urls.enabled to true generate.stateless.urls to true friendly.redirect.enabled to false"
      - "change the autoNavigationalState tag to noNavigationalState"
      - "https://myportal.com:10041/wps/portal/!ut/p/z1/"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_delivery/deliver_webcontent_on_dx/customizing_content/improving_asynch_render/wcm_config_asynch_rendr_onpage_load/
    quotes:
      - "can access only the bootstrapping markup, but not the rendered web content markup"
      - "To register a function that is called after all asynchronous items on a page are rendered, use addOnPageLoad."
      - "This object becomes available with the wp_wcm_async theme modules."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/controlling_access/wcm_security/wcm_cms_access/wcm_security_items/
    quotes:
      - "You need at least user access to the library the item is stored in. You need at least user access to the presentation template used to display the current content item. There must be a valid template map."
order: 1
---

Find out first which part is at fault: the content, the theme or a cache. Content and theme changes travel to the live site by different routes, so a fix for one does nothing for the other.

## The change is on the authoring server but not on the live site

**If it is content**, look at syndication, which copies web content libraries from one server to another.[^1]

1. On the syndicating server, go to **Administration > Portal Content > Syndicators** and open the number in the **Failed Items** column.
2. Fix the items marked as the root cause. The **Root** and **Impact** columns separate them from items that failed as a consequence.
3. Click **Retry**.[^2]

If nothing failed, check these:

- **The item is still a draft or part of a project.** Neither is copied when the library uses "Published items" syndication.[^1]
- **Syndication is off.** It runs every 30 seconds by default. `deployment.itemChangedTaskDelay` set to `0` or `connect.moduleconfig.syndication.inittasks=false` stops it.[^4]
- **The status hangs on "Pending".** HCL points to heavy load, an unreachable host, or large items that time out. The subscriber's transaction timeout must be at least as long as the syndicator's.[^3]

Be careful with **Rebuild with mirror**. It overwrites newer items on the receiving server and removes items that exist only there.[^1]

**If it is a theme change**, syndication will never deliver it. Themes are moved with the portal's own staging process.[^5] A tag added to the theme on the authoring server has to be deployed to the live server separately.

## The theme was changed but the page is the same

By default the portal notices changes to `.json` files and to files under `modules` in a WebDAV theme and clears its theme caches. It does not do this for themes packaged in a WAR file.[^6]

To clear them by hand, go to **[[fact:ibm-web-content-manager#clear_theme_cache]]**.[^8] A deployment script can do the same with an empty POST request, which needs administrator rights and only has to reach one node of a cluster:[^7]

```bash
curl -X POST -u "$DX_ADMIN" https://portal.example.com/wps/mycontenthandler/themeOptAnalyzerControls/invalidateCache
```

A 204 response means it worked.[^7] We have not run this command, and your login setup may not accept a user name and password this way.

If you edited a template and see nothing, check that you edited [the file the portal renders](doc:ibm-web-content-manager/setup/add-scripts#in-the-theme-template).

## Expired content is still visible

An expiry date in a workflow does not clear the web content cache. A cached page stays until the cache entry itself expires.[^9] Set [the cache lifetime](doc:ibm-web-content-manager/troubleshoot/slow-loading#cache-the-content) to the longest delay you can accept.

## The tag is missing on some pages

Open **Portal Analysis > Theme Analyzer > Examine page profile information**. It shows the theme and profile each page really uses.[^10] The usual causes are:

- **A different profile.** The module is only in the profile you edited.
- **A different theme.** Changing the theme of a virtual portal affects its root page. Pages with their own theme keep it.[^11]
- **No theme at all.** Links can open content outside the portal theme.[^12] Such pages carry only what the presentation template prints.
- **An empty parameter.** With the GA4 aggregator, a blank value on a parent page [turns tracking off below it](doc:ibm-web-content-manager/setup/add-scripts#google-analytics-4-through-the-aggregator).

## The browser blocks the script

HCL DX can send a [content security policy](doc:concepts/security/csp-violations). The property `csp-enabled` turns it on, and the default policy allows scripts only from the site itself.[^13] Each page also has its own switch, `com.hcl.csp.enabled`,[^14] so a tag can work on one page and be blocked on the next. Requests that send data are blocked as well, because everything not listed falls back to `default-src 'self'`.[^16]

Add the vendor's hosts to `csp-header`, a custom property of the WP ConfigService provider in the WebSphere console. Test the new list in `csp-header-report` first, with `csp-report-enabled` on.[^13]

Inline scripts need a nonce, and the portal does not add one to `script` tags by itself. Custom code can request it with `CSPService.getInstance().getNonce()`.[^15] Moving the script to a file in a [theme module](doc:ibm-web-content-manager/setup/add-scripts#as-a-theme-module) removes the need for a nonce, but the hosts it loads from must still be listed.

## One page appears under many addresses in reports

By default the portal adds an encoded suffix that starts with `!ut/p/` and holds the state of the page. It does so even after a friendly URL.[^17] Reports then count one page many times.

To remove it, set `stateless.urls.enabled` and `generate.stateless.urls` to `true` and `friendly.redirect.enabled` to `false` in WP ConfigService. Links built by the theme with `autoNavigationalState` must be changed to `noNavigationalState`.[^18] Portlets may depend on that state, so test forms and paging afterwards.

A friendly URL works only if every page above it has a friendly name too.[^17] If you cannot change the portal, cut everything from `/!ut/` onward out of the address before you send it. Do this only for pages with a friendly URL. Without one the address is just `/wps/portal/!ut/p/...`,[^18] and cutting it would merge all such pages into one.

## A script cannot find an element in the content

The Web Content Viewer may be set to load its content after the page. Code that runs on page load then sees only a placeholder. With the `wp_wcm_async` module in the profile, register your function with `wp_wcm_async.addOnPageLoad` instead, which runs once all such content is in place.[^19]

## Visitors see nothing where editors see content

A visitor needs User access to the library, to the item and to the presentation template, and there must be a valid template map.[^20] Check [the roles on the library](doc:ibm-web-content-manager/admin/roles#set-access-on-a-library) for the anonymous user on the live server itself, because syndication does not copy library access settings.[^1]
