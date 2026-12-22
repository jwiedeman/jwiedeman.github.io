---
title: Layout shift (CLS)
summary: "Kentico's image helper prints no width or height unless you ask for them, and tags added after consent can push the page down."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.kentico.com/documentation/developers-and-admins/development/reference-tag-helpers
    quotes:
      - 'Renders markup of the width and height attributes with the image dimensions as their values.'
      - "If used in conjunction with kxp-img-variant, the variant's dimensions are used instead."
      - 'Renders markup of the src (inside of'
      - 'Best used with smart-crop variants to address art direction scenarios'
      - 'Kentico.Content.Web.Mvc.ContentItemAssetPictureSourceTagHelper'
  - url: https://docs.kentico.com/documentation/developers-and-admins/development/content-types
    quotes:
      - 'Image dimensions are resized based on input while maintaining the original aspect ratio.'
      - 'To ensure the image meets the specified dimensions, the system may upscale or downscale the final variant as needed.'
      - 'open the Asset configurations → Image variants tab'
  - url: https://docs.kentico.com/documentation/developers-and-admins/configuration/media-library-configuration
    quotes:
      - 'media libraries cannot calculate the size of avif images and their resolution is displayed as "0x0 px"'
  - url: https://docs.kentico.com/documentation/developers-and-admins/digital-marketing-setup/content-personalization
    quotes:
      - 'Page Builder renders the widgets on the page and evaluates their personalization variants'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/src/Kentico.Xperience.TagManager/Admin/FrontEnd/src/index.js
    quotes:
      - 'insertFunc = (e) => document.body.prepend(e);'
  - url: https://docs.kentico.com/13/developing-websites/retrieving-content/displaying-content-from-media-libraries
    quotes:
      - 'img src="@url" alt="@mediaFile.FileTitle"'
      - 'The extension methods add query string parameters that change the URL behavior'
      - 'Note, however, that this parameterization never upscales the image.'
      - 'Size(100, 120) – resizes the image to the specified width and height. Does not maintain aspect ratio.'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric and the general fixes. Kentico does not write your templates, so most shifts come from the project's own code. These are the places where the platform makes one likely.

## Content hub images without a size

`kxp-img` on its own prints only the image address. The width and height come from a second attribute, `kxp-img-dimensions`:[^1]

```cshtml
@addTagHelper Kentico.Content.Web.Mvc.ContentItemAssetImageTagHelper, Kentico.Content.Web.Mvc

<img kxp-img="@Model.Image" kxp-img-dimensions kxp-img-variant="Hero" alt="@Model.Alt" />
```

With a variant, it prints the variant's size.[^1] In a `picture` element, put it on every `source` as well, because each crop can have another shape. That needs a second helper, `ContentItemAssetPictureSourceTagHelper`, added to the view.[^1]

Search your views for `kxp-img` without `kxp-img-dimensions`, and for `img` tags that print an asset's URL directly.

## Images of different shapes in one place

There are two kinds of variant, and only one gives you a fixed shape:[^2]

- A **smart crop variant** is cut to the exact size you define. Use it for cards and banners, where every item should have the same height.
- A **scaled variant** keeps the shape of the original, so its height depends on what the editor uploaded.

You define them in **Content types**, under **Asset configurations → Image variants**.[^2] If your CSS sets a fixed `aspect-ratio`, use a smart crop variant of the same ratio.

## AVIF files in media libraries

Media libraries cannot read the size of an AVIF image and report it as 0x0.[^3] A template that prints the stored size then reserves no space. Store these images in the Content hub, or write the size in the template.

## Tags added after consent

When a consent banner calls `updateCodeSnippets()`, [Kentico's tag package](doc:kentico/setup/add-scripts) adds the missing tags to the open page. Those set to the top of the body go in front of all content.[^5] A snippet that shows something, such as a notice bar, pushes the page down. Place visible snippets at the bottom of the body and position them with CSS so that they lie over the page.

## Not the cause: personalized widgets

Page Builder chooses the variant while it renders the page,[^4] so the visitor receives one finished version. Swaps come from tools that work in the browser, such as A/B testing scripts.

## Xperience 13

Kentico's own example for media library images prints `src` and `alt` only.[^6] Code based on it has no size on any image. Add `width` and `height` in the view.

Adding a size limit to the image's URL does not help by itself, because it changes the address and not the tag. It also never enlarges an image,[^6] so a small upload stays smaller than the size you asked for. Do not copy the requested size into the tag without checking the file.
