---
title: Layout shift
summary: On HubSpot, pages usually jump because an image module has no width and height, or because a form or post list arrives by script. Smart content is an unlikely cause.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.hubspot.com/docs/cms/best-practices/testing-staging-performance/speed
    quotes:
      - "Make sure img elements contain height and width HTML attributes."
      - "makes it so HubSpot can generate a srcset for you"
      - "Use the CSS aspect-ratio property to reserve space when img dimensions may change."
      - "By default, module.css does not load asynchronously, but you can change this by including css_render_options in the module's meta.json file."
  - url: https://knowledge.hubspot.com/forms/troubleshoot-hubspot-forms
    quotes:
      - "HubSpot forms are built with JavaScript to add features like field validation, dependent fields, and dynamic error messages."
  - url: https://developers.hubspot.com/docs/cms/reference/hubl/tags/standard-tags
    quotes:
      - "Adds a listing of most popular or top posts."
      - "This tag can only be used in blog post templates."
      - "listing_type=\"recent\""
      - "The tag's content is loaded asynchronously on the client-side."
      - "Loads a list of content from an internal or external RSS feed."
      - "This module loads asynchronously on the client-side."
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "One approach is to add a min-height CSS rule to reserve space"
      - "Both approaches can cause layout shifts."
      - "Dynamically injected content closer to the top of the viewport usually causes greater layout shifts"
  - url: https://developers.hubspot.com/docs/cms/best-practices/testing-staging-performance/prerendering
    quotes:
      - "Pages that include smart content are supported via partial prerendering."
      - "Just before returning the page to the user, HubSpot will perform a render of only those dynamic values."
  - url: https://developers.hubspot.com/docs/cms/building-blocks/module-theme-fields
    quotes:
      - "These fonts are sourced from Google Fonts, but are served by HubSpot directly on the domain that the page loads on."
      - "Set this to false, if you are already loading the font to the page, that way the font won't load twice."
  - url: https://knowledge.hubspot.com/ctas/create-ctas
    quotes:
      - "Banner: a permanent banner fixed to the top or bottom of your page."
  - url: https://knowledge.hubspot.com/domains-and-urls/ssl-and-domain-security-in-hubspot
    quotes:
      - "Calls-to-action (button; web interactives loader)"
order: 4
---

[Layout shift](doc:concepts/web-performance/cls) is content moving after it has appeared. Test in a private window, so that you see the cookie banner and pop-ups that visitors see.

## Images in custom modules

Every `img` needs `width` and `height` attributes. On HubSpot they do two jobs: the browser reserves the space, and HubSpot can generate the smaller sizes for a `srcset`.[^1] A module that prints only `src` and `alt` loses both. In a custom module, print the field's own values:

```html
<img src="{{ module.image_field.src }}" alt="{{ module.image_field.alt }}"
     width="{{ module.image_field.width }}" height="{{ module.image_field.height }}"
     style="max-width: 100%; height: auto">
```

This assumes an image field called `image_field`, and was not run on a live site. If editors can swap in images of other shapes, set `aspect-ratio` in the CSS.[^1]

## Forms

HubSpot forms are built with JavaScript,[^2] so the space can be empty until the script has run, and then everything below the form moves. Reserve the height with `min-height`[^4] on the element around the form:

```css
.form-wrap { min-height: 520px; }
@media (max-width: 767px) { .form-wrap { min-height: 640px; } }
```

Use the heights you measure, on desktop and phone. Check embedded meeting calendars and CTAs in the same way. HubSpot's CTAs also come through a script.[^8] Changing a form's fields changes its height, so measure again.

## Post lists and RSS feeds

The `post_listing` tag, for recent or popular posts on blog templates, and the RSS listing load their content in the browser after the page.[^3] In a sidebar this seldom matters. Above the article or the footer it does. Reserve the height, or have the developer build the list in HubL on the server.

## Smart content and personalization

HubSpot fills these in on the server just before it sends the page.[^5] The visitor receives the finished version, so nothing has to be swapped in the browser. They do [slow the page down](doc:hubspot-cms/troubleshoot/slow-loading#check-that-the-page-is-prerendered). A script of your own that changes text per visitor can cause a shift.

## Fonts and module CSS

Text can move when a downloaded font replaces the fallback.[^4] Fonts chosen in theme or module settings come from your own domain, not from Google.[^6] If a template also loads the same font by hand, it loads twice. Remove the manual copy, or set `load_external_fonts` to `false` on the field.[^6]

HubSpot loads a module's CSS in the normal, blocking way unless a developer changes `css_render_options`.[^1] If a module appears unstyled for a moment, check whether someone made its CSS asynchronous.

## Banners

A CTA banner is fixed to the top or bottom of the window.[^7] Something you insert at the top yourself moves more than something lower down.[^4] Lay it over the page or reserve its height. We have not measured HubSpot's cookie banner or CTA banners, so check yours.
