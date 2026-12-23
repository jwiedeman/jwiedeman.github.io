---
title: Layout shift (CLS)
summary: Liferay's Image, Card and Slider fragments write images without width or height. Give them a fixed shape in CSS.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/fragment/fragment-collection-contributor/fragment-collection-contributor-basic-component/src/main/resources/com/liferay/fragment/collection/contributor/basic/component/dependencies/image/index.html
    quotes:
      - 'class="${configuration.imageSize}"'
      - 'data-lfr-editable-id="image-square"'
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/fragment/fragment-entry-processor/fragment-entry-processor-editable/src/main/java/com/liferay/fragment/entry/processor/editable/internal/parser/ImageEditableElementParser.java
    quotes:
      - 'replaceableElement.attr("src", HtmlUtil.unescape(value));'
      - 'replaceableElement.attr("loading", "lazy");'
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/adaptive-media/adaptive-media-image-web/src/main/java/com/liferay/adaptive/media/image/web/internal/html/AMImageHTMLTagFactoryImpl.java
    quotes:
      - 'sb.append("<source media=\"");'
      - "sb.append(originalImgTag);"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/fragment/fragment-collection-contributor/fragment-collection-contributor-basic-component/src/main/resources/com/liferay/fragment/collection/contributor/basic/component/dependencies/external-video/index.html
    quotes:
      - "aspect-ratio aspect-ratio-16-to-9"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/frontend-theme/frontend-theme-unstyled/src/main/resources/META-INF/resources/_unstyled/templates/portal_normal.ftl
    quotes:
      - 'height="${site_logo_height}" src="${site_logo}" width="${site_logo_width}"'
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/definitions/liferay-portlet-app_7_4_0.dtd
    quotes:
      - "If set to a value less than 1 when the ajaxable value is set to true, then the portlet is rendered in parallel."
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-web/docroot/html/portal/load_render_portlet.jsp
    quotes:
      - '<div class="loading-animation"'
      - "Liferay.Portlet.addHTML("
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/portal-language/portal-language-lang/src/main/resources/content/Language.properties
    quotes:
      - "Preload CSS resources before applying UI changes. This will prevent FOUC (flash of unstyled content) at the expense of making UI updates slower."
      - "spa-configuration-name=Frontend SPA Infrastructure"
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/fragment/fragment-collection-contributor/fragment-collection-contributor-basic-component/src/main/resources/com/liferay/fragment/collection/contributor/basic/component/dependencies/card/index.html
    quotes:
      - '<img alt="" class="${configuration.imageSize}" data-lfr-editable-id="01-img" data-lfr-editable-type="image" src='
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/modules/apps/fragment/fragment-collection-contributor/fragment-collection-contributor-basic-component/src/main/resources/com/liferay/fragment/collection/contributor/basic/component/dependencies/slider/index.html
    quotes:
      - '<img alt="" class="w-100" data-lfr-editable-id="${index}-01-image" data-lfr-editable-type="image" src='
  - url: https://github.com/liferay/liferay-portal/blob/2026.q3.0/portal-impl/src/com/liferay/portal/layoutconfiguration/util/velocity/TemplateProcessor.java
    quotes:
      - "if (_portletAjaxRender && (portlet.getRenderWeight() < 1)) {"
order: 4
---

On Liferay, look at images first. For what the number means and how to measure it, see [CLS](doc:concepts/web-performance/cls). This page rests on Liferay's source code for 2026.Q3.

## Images in fragments have no size

The Image, Card and Slider fragments write an `img` tag without `width` or `height`.[^1][^9][^10] When an editor picks a picture, Liferay fills in its address and alternative text, but no size.[^2] [Adaptive Media](doc:liferay/troubleshoot/slow-loading#adaptive-media-does-less-than-you-expect) then adds smaller versions around the same tag, also without sizes.[^3] So the browser learns the height only when the file arrives, and the text below jumps.

There is no switch for this. Two fixes work:

- In your own fragments, write `width` and `height` on the `img` tag, if the picture always has the same shape.
- For the built-in ones, set the shape in CSS and give the fragment a class of your own:

```css
.hero-picture img {
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
```

The picture is cropped to that shape. We have not run this against a real Liferay page.

Sliders need the same care. If the slides have different proportions, the block changes height each time one replaces another.

## What is already safe

The External Video fragment reserves a 16:9 box.[^4] The logo in Liferay's base theme has a width and a height.[^5] If your logo moves, a custom theme has probably dropped them.

## Widgets that arrive later

A widget can be set to load after the page. Liferay then prints a small loading animation and replaces it with the content.[^7] This applies only to widgets whose `render-weight` is below 1 in `liferay-portlet.xml`.[^6][^11] It is a developer's choice, so look for it in your own widgets. For one near the top, either set the weight to 1 or give its place a minimum height.

## Unstyled content after a click

If a page flashes without styles only when you follow a link inside the site, the styles arrived after the content. Under **Frontend SPA Infrastructure** in Instance Settings, Liferay has an option to load the CSS first. Its own description warns that page changes get slower.[^8]
