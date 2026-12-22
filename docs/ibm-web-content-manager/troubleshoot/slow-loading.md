---
title: Slow loading (LCP)
summary: On HCL DX the wait is usually for the server to build the page. Cache the content and the page, then move slow portlets out of the way.
status: proven
checked: 2026-12-22
applies_to: HCL Digital Experience 9.5
sources:
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_delivery/deliver_webcontent_on_dx/customizing_content/improving_asynch_render/
    quotes:
      - "Such content increases the total time for loading a DX page because the portal needs to aggregate all portlets on a page."
      - "the portal serves the page immediately, but only with placeholder content"
      - "The portal does not use asynchronous web content rendering for requests by search crawlers."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/troubleshooting_modular_themes/themeopt_mod_reloading/
    quotes:
      - "enable development mode, which disables all caches in the system and refreshes all profile and module information for every request"
      - "Change the resourceaggregation.development.mode entry to true."
      - "Restart the HCL Digital Experience server."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/troubleshooting_modular_themes/themeopt_mod_debug/
    quotes:
      - "the decompressed versions of the resources are loaded if they are defined, and they are loaded individually instead of being aggregated"
      - "com.ibm.wps.resourceaggregator.CombinerDataSource.RemoteDebug=all"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_configuration/cfg_webcontent_delivery_env/caching_options/wcm_config_delivery_caching_web/
    quotes:
      - "Go to Resources > Resource Environment > Resource Environment Providers > WCM WCMConfigService > Custom Properties."
      - "If true, basic caching is enabled. If false or missing, advanced caching is enabled."
      - "Personalized caching: false Personalized"
      - "This property sets the default expiry for all advanced caches."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_configuration/cfg_webcontent_delivery_env/caching_options/wcm_config_delivery_caching_types/
    quotes:
      - "Basic caching is used only on static content that does not require \"real-time\" access."
      - "Performance improvement: Very High High"
      - "Advanced caching can cache pages based on different user profiles."
      - "Secured caching is used on sites where the item security features are used"
      - "This type is the same as the basic web content cache except that cache parameters in connect tags and URL requests"
      - "Web Content Viewer Portlet: No Yes"
      - "If basic caching is used as your default web content cache, custom caching cannot be used."
      - "who belong to the same group, share a single cache"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/guide_me/guides/performance_tuning/kubernetes/hcl_dx_light/portlet_fragment_cache/
    quotes:
      - "Check Enable servlet caching"
      - "Check Enable portlet fragment caching"
      - "This cache scope should be used only for rendering portlets that render Web content that is not personalized."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/guide_me/guides/performance_tuning/kubernetes/hcl_dx_light/adaptive_page_cache/
    quotes:
      - "the most restrictive cache scope and timeout will be applied to the entire page"
      - "Even caching for a few minutes can dramatically reduce the load in some cases."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/config_portal_behavior/caching/cache_scope/
    quotes:
      - "Remote cache scope is non-shared"
      - "Remote cache expiry is 0 seconds"
      - "This type of caching should be used only for pages that contain public content that is not personalized."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/guide_me/guides/performance_tuning/kubernetes/wcm_tuning/
    quotes:
      - "Cache-Control: public, max-age=600, post-check=300, pre-check=600"
      - "Cache-Control: private, max-age=600"
      - "Name: resourceserver.browserCacheMaxAge"
      - "resourceserver.browserCacheMaxAge 600 86400 600"
      - "a 32% increase in capacity was achieved with the SITE cache level setting and a 15% increase in capacity with the SECURED cache level setting"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/specify_profiles/themeopt_mod_oob_profile/
    quotes:
      - "This profile has modules necessary for viewing pages with portlets."
      - "Modules necessary for iWidgets and modules that are needed by users to change pages are not included."
      - "Assigning the lightweight profile to a page does not imply that the page can be no longer edited."
      - "you can still edit the page using the toolbar"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/guide_me/guides/performance_tuning/kubernetes/other_wcm_tuning/
    quotes:
      - "There can be a performance impact when accessing site areas without default content set."
      - "But we do not recommend applying this feature to all Web Content Viewer portlets."
      - "we measured a 7.5% increase in capacity when using this feature"
      - "This setting bypasses the access control settings on the content items and instead defers to the access control settings of the page."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_delivery/deliver_webcontent_on_dx/customizing_content/improving_asynch_render/wcm_config_asynch_rendr_nbl/
    quotes:
      - "Select Edit Shared Settings to enter the configuration mode."
      - "select the check box in the Asynchronous Web Content Rendering subsection"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/guide_me/howto/configuration/EnableImageFormats/
    quotes:
      - "HCL Digital Experience (DX) does not support certain image formats out-of-the-box."
      - "Scalable Vector Graphics (SVG), and Web Picture (WEBP)"
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. On HCL DX, look at the [time to first byte](doc:concepts/web-performance/ttfb) before anything else. The portal has to gather the output of every portlet on the page,[^1] so one slow portlet adds to the wait for the whole page.

## Rule out a forgotten debug setting

Two switches make every page slow and are easily left on after theme work:

- `resourceaggregation.development.mode` set to `true` in WP ConfigService turns off all caches and reloads the theme's profiles and modules on each request. Changing it takes a server restart.[^2]
- Remote debugging in the Theme Analyzer, or the trace string `com.ibm.wps.resourceaggregator.CombinerDataSource.RemoteDebug=all`, sends scripts and styles uncompressed and one by one.[^3]

If the Network panel shows dozens of separate theme files, suspect the second.

## Cache the content

The web content cache is set in the WebSphere console under **Resources > Resource Environment > Resource Environment Providers > WCM WCMConfigService > Custom Properties**.[^4] The choice depends on whether everyone sees the same content:[^5]

| Your content | Cache type |
|---|---|
| The same for everyone, not shown through a Web Content Viewer | Basic |
| The same for everyone, on portal pages | Site |
| Depends on the groups a person belongs to | Secured |
| Depends on a personalization profile | Personalized |

Basic is the fastest, but it does not work with the Web Content Viewer and allows no exceptions for single components.[^5] Most portal pages therefore need one of the others. In HCL's own test with a 24-hour lifetime, Site raised capacity by 32% and Secured by 15%.[^9]

`connect.businesslogic.defaultcache` set to `true` selects basic. For the others leave it `false` and name the type in `connect.moduleconfig.ajpe.contentcache.defaultcontentcache`. The lifetime of those is `connect.moduleconfig.ajpe.contentcache.contentcacheexpires`.[^4] A shared cache on restricted content can show it to the wrong people, so test with two accounts.

You can also cache the finished output of one Web Content Viewer. Turn on servlet caching and portlet fragment caching in the console, restart, and set the scope and expiry in the portlet's settings. Use the shared scope only for content that is not personalized.[^6]

## Let a proxy or CDN keep public pages

Without settings, themes and portlets count as not shareable, with a lifetime of zero.[^8] The strictest value on a page applies to the whole page,[^7] so one portlet nobody configured keeps the page out of the shared cache. Set the scope and expiry on the page, the theme and every portlet on it.

Do this only for public pages without personal content.[^8] A few minutes is enough to take much of the load off a busy page.[^7]

## Images and files from WCM

Files stored in WCM are sent with a browser cache time of 600 seconds. HCL used 86400, one day, in its rendering tests. Change it with `resourceserver.browserCacheMaxAge`.[^9] With a long lifetime, a replaced file under the same address can stay old in browsers for that long.

If anonymous users have access to the file, the header is `public` and a proxy can keep it. Otherwise it is `private`.[^9] A hero image whose access was left restricted is therefore fetched from WCM again for every visitor.

WebP is not accepted by default. An administrator has to [add it to the allowed types](https://help.hcl-software.com/digital-experience/9.5/CF240/guide_me/howto/configuration/EnableImageFormats/).[^13] The [image optimization page](doc:concepts/web-performance/image-optimization) covers sizes and formats.

## Move a slow portlet out of the way

A Web Content Viewer with a slow source can load after the page. In edit mode, open its menu, choose **Edit Shared Settings > Advanced Options** and tick **Asynchronous Web Content Rendering**.[^12] The page then arrives with a placeholder.[^1]

Use it for content below the main part. If the largest element is inside that portlet, it now has to wait for a second request, and the late content can cause [layout shift](doc:ibm-web-content-manager/troubleshoot/layout-shift). HCL advises against turning it on everywhere.[^11]

Search crawlers get the full page without the placeholder,[^1] so a crawler's view does not show what visitors experience.

## Smaller gains

- **Use the Lightweight profile on pages people only read.** It leaves out the modules for iWidgets and for changing pages. The page can still be edited through the toolbar.[^10]
- **Set default content on every site area.** Without it WCM reads through all items in the area to find the first by title.[^11]
- **Use page security where all content on a page has the same audience.** HCL measured 7.5% more capacity. The access settings on the content items are then ignored.[^11]
