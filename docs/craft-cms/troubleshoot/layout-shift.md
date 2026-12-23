---
title: Layout shift (CLS)
summary: "Craft knows the size of every image, but only prints it if you ask. Use getImg(), and pass the same transform to the size as to the URL."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/elements/Asset.php
    quotes:
      - "'width' => $this->getWidth(), 'height' => $this->getHeight(),"
      - "is missing its width or height"
      - "return [$this->_width, $this->_height];"
  - url: https://craftcms.com/docs/5.x/development/image-transforms.html
    quotes:
      - "You can also apply the transform on the asset so any relevant properties are automatically manipulated by default."
      - "Note that in the first example, the height and width values are for the original image, whereas in the second example, they reflect the transformed dimensions."
      - "The Fit mode always respects the original image’s aspect ratio."
      - "Crops the image to the specified width and height."
      - "To prevent abuse, the @transform directive is disabled by default."
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/helpers/Image.php
    quotes:
      - "Since we don't want to upscale, make sure the calculated ratios aren't bigger than the actual image size."
      - "Special case for 'fit' since that's the only one whose dimensions vary from the transform dimensions"
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/services/AssetIndexer.php
    quotes:
      - "$asset->setWidth($w);"
      - "$asset->setHeight($h);"
  - url: https://craftcms.com/docs/5.x/reference/cli.html
    quotes:
      - "index-assets/one"
      - "You can optionally provide a volume sub-path"
  - url: https://craftcms.com/knowledge-base/cloud-static-caching
    quotes:
      - "Dynamic or session-dependent sections of a page can be fetched asynchronously, while allowing the bulk of a page to be cached."
      - "fetch('/ajax/components/cart-count')"
  - url: https://craftcms.com/docs/5.x/system/drafts-revisions.html
    quotes:
      - "it may omit sections of problematic markup, causing disruptions to the structure or layout of the final document"
order: 4
---

Craft adds no markup of its own to your design, so layout shift comes from the templates. The most common cause is an image printed without its size. [Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the measurement and the causes that every site shares, such as fonts and ads.

## Print the size with the image

Search the templates for `<img` tags that contain `.url` and no `width`. Replace them with `getImg()`, which writes the width and height for you:[^1]

```twig
{% set image = entry.featureImage.one() %}
{% if image %}
  {{ image.getImg({ width: 1200, height: 675 }) }}
{% endif %}
```

Then let the image scale without losing its shape:

```css
img { max-width: 100%; height: auto; }
```

## Use one transform for both URL and size

This looks right and is not:

```twig
<img src="{{ image.getUrl('card') }}" width="{{ image.width }}" height="{{ image.height }}">
```

The file is the cropped card, while the numbers describe the original upload.[^1] If the two have different proportions, the browser reserves the wrong space. Set the transform on the image first, and everything after it agrees:[^2]

```twig
{% do image.setTransform('card') %}
<img src="{{ image.url }}" width="{{ image.width }}" height="{{ image.height }}" alt="{{ image.alt }}">
```

A headless site can fall into the same trap. In GraphQL, `url @transform(...)` changes only the URL, and `width` and `height` still describe the original. Put `@transform` on the whole asset instead. Since Craft 5.9 the directive is off until you enable it for the GraphQL schema.[^2]

## Images that come out a different size

| Setting | What happens |
|---|---|
| Mode **Fit** | The image keeps its own proportions, so a row of cards gets mixed heights |
| **Allow Upscaling** off | An upload smaller than the transform stays small, so the size is not what the design expects |

For a grid, use **Crop** with both a width and a height, which gives every image the same shape.[^2] The printed attributes stay correct in all of these cases, because Craft calculates them with the same rules.[^3] What moves is a design that assumed one fixed height.

## Images with no size on record

If `getImg()` prints no width, Craft has no dimensions for that file. It logs "Asset … is missing its width or height".[^1] Index the volume again, since indexing reads the dimensions from the image:[^4]

```bash
php craft index-assets/one images
```

Replace `images` with the volume's handle.[^5]

## Fragments loaded after the page

Cached Craft sites often fetch the personal parts by JavaScript, such as a cart count, a greeting or a random carousel.[^6] The page is drawn first and the fragment pushes its way in later. Give the empty container a `min-height` equal to its finished size, for each screen width.

## Shifts that only authors see

A half-finished draft can lack fields that the template expects. With `devMode` off, Craft may skip the broken part of the markup, which upsets the layout in the preview.[^7] Test for missing fields in the template, and do not measure layout shift in a preview.
