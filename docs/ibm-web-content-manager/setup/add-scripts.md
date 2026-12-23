---
title: Add scripts and tags
summary: Put a site-wide script in the theme, as a module or in the template. For Google Analytics 4 there is also an aggregator that is set per page.
status: proven
checked: 2026-12-22
applies_to: HCL Digital Experience 9.5
sources:
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/customizing_theme/theme_templates/
    quotes:
      - "When you use this entry point, your changes to the theme template are immediately reflected upon a browser refresh."
      - "the portal does not render the template file theme.html in the root directory of the theme"
      - "These files have the locale code that is appended to the end of the template name, for example theme_en.html for English."
      - "you can remove these links from the theme.html template in the root directory. If you do this, the portal renders this root template."
      - "The folder nls contains a file that is named theme.html without a locale that is associated with it. This file is not used."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/writing_module/simple_modules/
    quotes:
      - "Each sub-directory within the modules folder defines one module."
      - "you must make sure that the module is integrated with HCL DX. Add it to the profile currently set on your page."
      - "Auto invalidation recognizes your changes automatically for WebDAV based themes."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/writing_module/simple_modules/themeopt_simple_modules_head/
    quotes:
      - "Those resources appear in the head tag of the markup served to the browser."
      - "*.min.js Defines the main compressed JavaScript content. *.js Defines the main debug JavaScript content."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/customizing_theme/add_jquery_to_theme/
    quotes:
      - "The min version is used automatically by default for performance and the non-min version is used automatically when debug mode is on."
      - "Rather than modify one of the existing profile files, it is best to copy one of them and modify the copy."
      - "click Portal Analysis > Theme Analyzer. Then, click Utilities > Control Center > Invalidate Cache > Click to invalidate"
      - "Apply your profile to a page. In Edit Page Properties > Advanced, select your Profile"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/specify_profiles/themeopt_cust_changepro_default/
    quotes:
      - "/wps/mycontenthandler/dav/themelist/"
      - "Navigate to the folder for your theme and copy the metadata.properties file to your local drive."
      - "resourceaggregation.profile=profiles/profile_lightweight.json"
      - "Import the XML file using the command line or Import XML."
      - "Restart HCL DX."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/themeopt_module_defer/
    quotes:
      - "Use a client-side JavaScript module to load resources that are associated with deferred modules on demand."
      - "load deferred modules when entering edit mode for a page"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/themeopt_reso_agg/
    quotes:
      - "aggregates, or combines, them into as few URIs to link on the page as possible"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/customizing_theme/copying_theme/
    quotes:
      - "You also ensure that changes to any of the theme files in future Combined Cumulative Fixes do not affect your theme."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/site_analytics/google_analytics4/
    quotes:
      - "the GoogleAnalyticsAggregator.js file is located in the PortalServer_root/doc/js-samples directory"
      - "The theme profile used by the pages must have wp_analytics or at least wp_analytics_aggregator."
      - "asa_dependency: https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
      - "asa_aggregator: GoogleAnalyticsAggregator.js"
      - "asa_js_ga_measurement_id: GA_MEASUREMENT_ID"
      - "You cannot add an Active Site Analytics aggregator to the content root."
      - "Child pages inherit the script that is set on the parent page."
      - "but leave the value empty"
      - "In HCL DX 9.5 CF19 and higher, a new Active Site Analytics aggregator for Google Analytics is available"
      - "If using a WAR-based theme, include the GoogleAnalyticsAggregator.js file in the static theme WAR file."
      - "all child pages of the parent page inherit the new setting"
      - "Go to Administration > Site Management > Pages to access the Manage Pages interface."
      - "To expand the available choices, click the plus sign (+) icon next to Advanced Options. Click I want to set parameters."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/monitoring/analyze_portal_usage/user_behavior_by_asa/collecting_analytics_data/how_asa_data_is_represented_in_portal/sa_asa_aggr_tags/
    quotes:
      - "Visitor ID is the object ID of the user who currently logged in. If the user is anonymous, the visitor ID remains empty. Tag it as asa.visitor"
      - "Friendly URL is the URL of the current page without navigational state. Tag it as asa.url"
      - "This element is empty if no friendly URL is set for the page."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_authoring/authoring_portlet/content_management_artifacts/elements/html_element/
    quotes:
      - "You create an HTML component when you want to reuse a section of HTML in multiple places in your website."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/virtual_portal/vp_planning/advppln_scope/
    quotes:
      - "The following list shows portal resources that you cannot separate for virtual portals: Themes and skins"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/get_started/plan_deployment/traditional_deployment/wcm_env/wcm_cms_server_delivery/
    quotes:
      - "The HCL Web Content Manager servlet displays the content."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/information/integrity/content_sec_policy/cfg_csp/wp_configservice_resource_environment_parameters_rep/
    quotes:
      - "Set to the desired CSP allowlist Default: default-src 'self'; script-src 'self' 'nonce-default'"
order: 1
---

Web Content Manager supplies content, and the portal theme builds the page around it. Put a script that belongs on every page in the theme. You need WebDAV access to the theme's files, usually from a portal administrator.

| Method | Use it when |
|---|---|
| Theme module | You want the script in its own file, switched on per page or for the whole theme |
| Theme template | You need exact markup high in the `head`, such as a consent default |
| Analytics aggregator | You only need Google Analytics 4 and want page owners to control it |

Work on a copy of the supplied theme. Otherwise a later fix can change files you edited.[^8] Themes are shared by all virtual portals,[^12] so check which sites use yours first.

## As a theme module

1. In the theme's `modules` folder on WebDAV, create `example_tag/head/`. Each folder under `modules` is one module,[^2] and files in `head` are served in the page's `head`.[^3]
2. Save this loader twice, as `example_tag.js` and `example_tag.min.js`. The portal serves the `.min.js` file normally and the other one in debug mode.[^4]

```js
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://example.com/tag.js';
  document.head.appendChild(s);
})();
```

3. Copy one of the theme's profile files, give the copy its own title, and add `example_tag` to its module list.[^4] Do not put it in the deferred list. Deferred modules wait until something on the page asks for them, such as opening edit mode.[^6]
4. Choose the profile for one page under **Edit Page Properties > Advanced** and test it.[^4]
5. To use it everywhere, set `resourceaggregation.profile` in the theme's `metadata.properties` file. That file is under a different WebDAV address, `/wps/mycontenthandler/dav/themelist/`. HCL asks for a server restart when you make this change by XML import instead, and does not say whether the WebDAV route needs one.[^5] Pages with a profile of their own need the module added to that profile too.

Changes in a WebDAV theme should be picked up without help.[^2] If not, go to **[[fact:ibm-web-content-manager#clear_theme_cache]]**.[^4]

The portal combines modules into as few requests as it can,[^7] so do not expect to see `example_tag.js` in the Network panel. Look for `tag.js`.

We have not run the loader on a live HCL DX server.

## In the theme template

1. Connect to the `fs-type1` WebDAV entry point and open `themes/<theme-name>/nls/`.
2. Add the tag before `</head>` in the template for each language, such as `theme_en.html`.
3. Refresh the page. Edits made through this entry point show at once.

Two files here do nothing in a default installation: `theme.html` in the theme's root folder, which only links to the language files, and `nls/theme.html`, which is unused. The root file is rendered only if you remove those links.[^1] A site in five languages therefore needs five edits.

## Google Analytics 4 through the aggregator

From CF19, HCL DX 9.5 ships a script that connects its Active Site Analytics feature to GA4. It is set with page parameters:[^9]

1. Copy `GoogleAnalyticsAggregator.js` from `PortalServer_root/doc/js-samples` to the theme's `js` folder on WebDAV. If the theme is packaged as a WAR file, add the script to that file and deploy it.
2. Make sure the profile of every page you want to track includes `wp_analytics` or `wp_analytics_aggregator`.
3. Go to **Administration > Site Management > Pages** and open **Edit Page Properties** for the page. This is the path with Practitioner Studio installed.
4. Expand **Advanced Options**, click **I want to set parameters**, and add:

| Parameter | Value |
|---|---|
| `asa_dependency` | `https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX` |
| `asa_aggregator` | `GoogleAnalyticsAggregator.js` |
| `asa_js_ga_measurement_id` | `G-XXXXXXX` |

Child pages inherit these values, and an empty value on a child page turns tracking off from there down. The content root cannot hold them, so every top-level page needs its own set.[^9] A top-level page added later is untracked until someone remembers.

The markup this feature reads can include `asa.visitor`, the ID of the logged-in user, and `asa.url`, the address without portal state, which is empty on pages without a friendly URL.[^10] Read your copy of the script to see which fields it sends.

Do not also load GA4 from the theme or from Google Tag Manager, or each view may be counted twice.

## In web content

An HTML component is a piece of HTML reused in several places.[^11] A script in one runs wherever that content appears. That suits a script tied to one piece of content. It is wrong for site-wide tags: pages without the content are missed, and a page that shows it twice runs it twice.

The exception is a site delivered by WCM's own servlet instead of portal pages.[^13] There is no portal theme there, so the tag has to go into the presentation templates.

## Check that it works

Open a page logged out and look for `tag.js` in the Network panel. Repeat for each language, each virtual portal and one page with its own profile. If the console reports a blocked script, a content security policy may be on. HCL's default policy [allows only the site's own scripts](doc:ibm-web-content-manager/troubleshoot/common-problems#the-browser-blocks-the-script).[^14]
