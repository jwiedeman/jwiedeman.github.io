---
title: Layout shift (CLS)
summary: On HCL DX, check portlets that load their content after the page and images saved without a width and height.
status: proven
checked: 2026-12-22
applies_to: HCL Digital Experience 9.5
sources:
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_delivery/deliver_webcontent_on_dx/customizing_content/improving_asynch_render/
    quotes:
      - "the portal needs to aggregate all portlets on a page"
      - "By default, asynchronous web content rendering is disabled for all instances of the Web Content Viewer portlet."
      - "The Web Content Viewer then dynamically inserts the configured content into the DX page after the content has been completely rendered."
      - "the Web Content Viewer portlet uses it only while the portal is in View mode"
      - "The portal does not use asynchronous web content rendering for requests by search crawlers."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_delivery/deliver_webcontent_on_dx/customizing_content/improving_asynch_render/wcm_config_asynch_rendr_cust_load_markup/
    quotes:
      - "set the page parameter wcm.custom.asynchronous.rendering.loader. As the value, specify the path to the HTML component."
      - "All Web Content Viewer portlets on that page then use the custom markup from the HTML component."
      - "hook.parentNode.innerHTML = xhr.responseText;"
      - "Create an HCL Web Content Manager HTML component in a Web Content Manager library."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_authoring/authoring_portlet/content_management_artifacts/elements/image_element/wcm_dev_elements_image_props/
    quotes:
      - "Set the width of the image (in pixels). Optional."
      - "Set the height of the image (in pixels). Optional."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_authoring/authoring_portlet/content_management_artifacts/elements/element_designs/wcm_dev_elements_insert_image/
    quotes:
      - "You can also define different renditions for different media types"
      - "The correct image rendition is displayed for different devices at render time."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/build_sites/themes_skins/the_module_framework/themeopt_module_defer/
    quotes:
      - "CSS contributions to the head are deferred and then inserted into the <head> element on demand by using the <link> element."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_delivery/deliver_webcontent_on_dx/customizing_content/improving_asynch_render/wcm_config_asynch_rendr_nbl/
    quotes:
      - "Select Edit Shared Settings to enter the configuration mode."
      - "Expand the Advanced Options section if it is not expanded yet."
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric and the general fixes. The portal normally gathers all portlets on the server and puts them in the page itself,[^1] so ordinary portlets are not inserted later. Look for the exceptions below, and measure as a visitor, not in edit mode.

## Web content that loads after the page

A Web Content Viewer can be set to load its content separately. The page arrives with a placeholder, and the content replaces it when it is ready.[^1] Everything below moves if the two differ in height.

This is off by default, so someone turned it on for a particular portlet.[^1] Decide whether it still earns its place:

- **The content is fast or near the top.** Turn it off in the portlet under **Edit Shared Settings > Advanced Options**,[^6] and [cache the content](doc:ibm-web-content-manager/troubleshoot/slow-loading#cache-the-content) instead.
- **The content is slow and further down.** Keep it, and reserve the space.

The simplest way to reserve space is a rule in the theme for the container around the portlet. The class here is a placeholder for one in your theme:

```css
.my-news-column {
  min-height: 420px;
}
```

You can also replace the placeholder itself. Create an HTML component from HCL's sample and put its path in the page parameter `wcm.custom.asynchronous.rendering.loader`. It then applies to every Web Content Viewer on that page, so one height has to suit them all. In HCL's sample the content is written into the outer `div`, which means a `min-height` on that `div` stays in place after loading.[^2]

A test that identifies itself as a search crawler will not show the shift, because crawlers get the finished page.[^1]

## Images without dimensions

Width and height are optional fields when an author uploads an image.[^3] Left empty, they give the browser nothing to reserve. Look at the `img` tags in the page source, then fill in both fields for the images your templates use most.

If authors add separate renditions for desktop, tablet and smartphone, the portal picks one at render time.[^4] Keep all of them in the same proportions, or the reserved shape can be wrong on some devices.

Where you cannot rely on authors, fix the shape in the theme's CSS for each place an image appears:

```css
.my-article-teaser img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
```

`object-fit: cover` crops images of another shape. Without it they are stretched.

## Styles in deferred modules

CSS in a deferred theme module is added to the page only when the module is requested.[^5] If it styles something visitors see straight away, the page is drawn once without it and again with it. Move that module to the normal list in the theme profile.
