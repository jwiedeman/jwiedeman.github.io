---
title: Layout shift (CLS)
summary: Miva knows each image's width and height, but older themes and custom components can leave them out. Where to look and what to print.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.miva.com/developer/developer-resources/page-builder-flex-component/responsive-images/
    quotes:
      - 'The width and height attributes still come from the original upload, so the page doesn''t shift while images load.'
      - 'As of Miva 26.03.00, these Shadows flex components output srcset and sizes on their images'
  - url: https://docs.miva.com/developer/developer-training/working-with-theme-components/images/
    quotes:
      - '<img src="graphics/00000002/slide1.gif" alt="Homepage Banner" />'
  - url: https://docs.miva.com/developer/developer-resources/page-builder-flex-component/properties/content-media/image/
    quotes:
      - 'Width and height fields are only hints for admin context — they do not resize or validate dimensions.'
      - '<img src="&mvte:instance:hero_image:value;"'
  - url: https://docs.miva.com/developer/additional-resources/code-samples/load-product-images/
    quotes:
      - 'ProductImageDataList_Load_Product'
      - '&mvt:data:image:height;'
      - '&mvt:data:image:width;'
      - '&mvt:data:image:image;'
  - url: https://docs.miva.com/mm5/merchant.mvc?Screen=PROD&Product_Code=commonly-used-items
    quotes:
      - 'img id="main_image"'
      - 'The image will be displayed in the main image bounding box at whatever size was uploaded.'
      - 'Images smaller than the bounding box are untouched.'
      - 'The Image Machine is JavaScript code that helps to implement features such as Images'
  - url: https://docs.miva.com/developer/developer-training/admin-overview/user-interface/branch-management/
    quotes:
      - 'Always use the preview URL to verify changes before merging into the primary branch'
  - url: https://raw.githubusercontent.com/mivaecommerce/shadows/HEAD/flex-components/mmx-category-list/src/templates/instance.mvt
    quotes:
      - '<img slot="title" src="&mvte:category_cattitle:image;" alt="&mvte:category_cattitle:alt_text;" />'
  - url: https://raw.githubusercontent.com/mivaecommerce/shadows/HEAD/flex-components/mmx-hero/src/templates/instance.mvt
    quotes:
      - 'width="&mvte:instance:image:img:width;"'
      - 'height="&mvte:instance:image:img:height;"'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the score and how to find what moved. On Miva the first thing to check is whether the image code prints `width` and `height`. It depends on where the image comes from.

| Source of the image | Width and height |
|---|---|
| Miva's hero, slider, banner and image components in Page Builder | Printed, from the original upload[^1] |
| Category title image in Miva's category list component | Not printed[^7] |
| ReadyTheme image item | Not in Miva's sample output[^2] |
| Custom Flex Component | Only if its developer added them[^3] |
| Product image loaded in a template | Available, but you have to print them[^4] |

## ReadyTheme images

Miva's example prints only `src` and `alt`:[^2]

```html
<img src="graphics/00000002/slide1.gif" alt="Homepage Banner" />
```

For a hero or banner, reserve the space in the theme's stylesheet, using the proportions of the uploaded file:

```css
.homepage-banner img {
  width: 100%;
  height: auto;
  aspect-ratio: 1600 / 600;
}
```

Use your theme's own class name. The rule sets the shape for good, so an image of another shape is stretched to fit. Agree on one size, or add `object-fit: cover` to crop instead.

## Custom Flex Components

A component's settings can include a width and height for an image. They are hints for the person in the admin and nothing enforces them.[^3] Miva's example templates do not print them. Miva's own hero component does, with `&mvte:instance:image:img:width;` and the matching `height`.[^8] There `img` is the code of the image field and `image` the group it sits in, so for an ungrouped field named `hero_image` the variable should be `&mvte:instance:hero_image:width;`. We have not run that. Use it, or set an `aspect-ratio` in the component's CSS.

## Product images in templates

Miva's `ProductImageDataList_Load_Product` function returns the size of each image with its path.[^4] Following Miva's sample, inside the loop:

```html
<img src="&mvte:data:image:image;"
     width="&mvte:data:image:width;"
     height="&mvte:data:image:height;"
     alt="&mvte:product:name;">
```

Pair it with `height: auto` in CSS so the image still scales. We have not run this on a store, so test it in a branch and look at the preview address before you merge.[^6]

## The product page's main image

On older themes a script called the Image Machine fills in the main image, an `img` with the ID `main_image`. Set to **No Constraints**, it shows each image at whatever size was uploaded. Set to fit a bounding box, it shrinks large images but leaves small ones as they are.[^5] So the area can change height as the first image arrives, and again when a shopper picks another. Give the element around it a fixed proportion in CSS, as above.
