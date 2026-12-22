---
title: Layout shift (CLS)
summary: Print width and height on images from theme variations, and measure on the public instance, since the page editor adds its own bars.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.magnolia-cms.com/product-docs/Developing/Templating/Template-scripts/How-to-work-with-images/How-to-work-with-images-using-damfn/
    quotes:
      - '<img src="${myMediumRendition.getLink()}"/>'
      - 'If you define only height or width, the other property will be calculated using the aspect ratio of the original image.'
      - 'If you define both height and width, the image will be sized down to the lower of the two and the rest will be cropped if necessary.'
  - url: https://docs.magnolia-cms.com/product-docs/developing/templating/template-scripts/templating-functions/damfn/
    quotes:
      - 'width: ${myAssetMap.metadata.mgnl.width}'
      - 'The existance of the metadata submaps (see lines 7, 8) depends on the implementation'
      - 'If the Asset exists but the rendition is not defined, it returns the link to the default rendition which is the same as the original asset.'
      - 'You should always check for existence of assets or provide a fallback when using the getAssetMap method.'
  - url: https://docs.magnolia-cms.com/product-docs/developing/templating/template-scripts/directives/
    quotes:
      - 'On the author instance, the result on the page is an area bar and an end marker.'
      - 'On the author instance, the directive renders a component toolbar.'
  - url: https://docs.magnolia-cms.com/product-docs/Developing/headless/spa-development/personalization-of-headless-SPA-projects/
    quotes:
      - 'the endpoint will only return the winning variants where the Choose audience configuration matches the current request'
      - 'It does not know or have to do anything about the personalization.'
  - url: https://docs.magnolia-cms.com/product-docs/apps/list-of-apps/marketing-tags-app/
    quotes:
      - 'beginning of the body: right after the opening <body> element'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) covers the general causes and fixes. These are the parts that are particular to Magnolia.

## Images without dimensions

Magnolia's own examples print an image with `src` only.[^1] Templates copied from them give the browser no size to reserve. What to add depends on how the theme defines the variation:

| Variation sets | Size of the result | What to print |
|---|---|---|
| Width and height, cropping on | The same shape for every image[^1] | Those two numbers |
| Only width or only height | Follows the shape of the original[^1] | The original's own width and height |

For the second case, the asset's metadata has the original size.[^2] Those numbers are larger than the picture on the page, but the browser needs only the ratio, provided your CSS sets `height: auto`:

```html
[#if content.image?has_content && damfn.getAsset(content.image)?has_content]
  [#assign meta = (damfn.getAssetMap(content.image).metadata.mgnl)!{}]
  <img src="${damfn.getAssetLink(content.image, "medium")}"
       [#if meta.width?? && meta.height??]width="${meta.width?c}" height="${meta.height?c}"[/#if] alt="">
[/#if]
```

This was written from the documentation and not run on a Magnolia instance. `medium` stands for a variation in your theme. The check matters, because `getAssetMap` is not safe with a missing asset, and assets from an outside provider may have no size metadata.[^2] If the variation name does not exist, Magnolia sends the original without an error,[^2] and a fixed width and height will then have the wrong shape.

## Measure on the public instance

On the author instance, every area and component gets a bar for editors.[^3] They change the height of the page, so a CLS score from there means nothing.

## Personalization is not a cause by itself

Magnolia picks the variant on the server. In headless projects the delivery endpoint returns only the variant that matches the request, and the front end just renders it.[^4] Nothing is swapped in the browser. If personalized content does jump, look for a front end that fetches it after the first render, or for a separate testing tool.

## Banners from marketing tags

In DX Core, editors can add a tag at the beginning of the body without a developer.[^5] A tag there that inserts a banner pushes the whole page down. Ask for banners that overlay the page, or reserve their height in the template.
