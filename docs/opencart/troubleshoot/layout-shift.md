---
title: "Layout shift (CLS)"
summary: "The default themes print images without a size, and their category pages change columns after loading. Both are fixed in a few templates."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/template/product/thumb.twig
    quotes:
      - "<img src=\"{{ thumb }}\" alt=\"{{ name }}\" title=\"{{ name }}\" class=\"img-fluid\"/>"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/template/product/product.twig
    quotes:
      - "<img src=\"{{ thumb }}\" title=\"{{ heading_title }}\" alt=\"{{ heading_title }}\" class=\"img-thumbnail mb-3\"/>"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/view/theme/default/template/product/category.twig
    quotes:
      - "<img src=\"{{ product.thumb }}\" alt=\"{{ product.name }}\" title=\"{{ product.name }}\" class=\"img-responsive\" />"
      - "<div class=\"product-layout product-list col-xs-12\">"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/template/common/header.twig
    quotes:
      - "<img src=\"{{ logo }}\" title=\"{{ name }}\" alt=\"{{ name }}\" class=\"img-fluid\"/>"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/extension/opencart/catalog/view/template/module/banner.twig
    quotes:
      - "<img src=\"{{ banner.image }}\" alt=\"{{ banner.title }}\" class=\"img-fluid\"/>"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/system/library/image.php
    quotes:
      - "$this->image = imagecreatetruecolor($width, $height);"
      - "imagefilledrectangle($this->image, 0, 0, $width, $height, $background);"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/install/opencart-en-gb.sql
    quotes:
      - "(0, 'config', 'config_image_thumb_width', '500', 0)"
      - "(0, 'config', 'config_image_product_width', '250', 0)"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/install/opencart.sql
    quotes:
      - "(0, 'theme_default', 'theme_default_image_thumb_width', '228', 0)"
      - "(0, 'theme_default', 'theme_default_image_product_width', '228', 0)"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/stylesheet/bootstrap.css
    quotes:
      - ".img-fluid { max-width: 100%; height: auto; }"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/extension/opencart/catalog/controller/module/featured.php
    quotes:
      - "$setting['width'], $setting['height']);"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/controller/extension/module/slideshow.php
    quotes:
      - "$this->model_tool_image->resize($result['image'], $setting['width'], $setting['height'])"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/template/product/category.twig
    quotes:
      - "<div id=\"product-list\" class=\"row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-4\">"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/javascript/common.js
    quotes:
      - "} else { $('#product-list').attr('class', 'row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-3');"
      - "if (localStorage.getItem('display') == 'list') {"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/view/javascript/common.js
    quotes:
      - "} else { $('#grid-view').trigger('click');"
      - "$('#content .product-list').attr('class', 'product-layout product-grid col-lg-3 col-md-3 col-sm-6 col-xs-12');"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/template/product/search.twig
    quotes:
      - "<div id=\"product-list\" class=\"row row-cols-1 row-cols-sm-2 row-cols-md-2 row-cols-lg-4\">"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/view/theme/default/template/product/search.twig
    quotes:
      - "<div class=\"product-layout product-list col-xs-12\">"
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/view/theme/default/template/common/header.twig
    quotes:
      - "//fonts.googleapis.com/css?family=Open+Sans:400,400i,300,700\" rel=\"stylesheet\""
  - url: https://github.com/opencart/opencart/blob/3.0.5.1/upload/catalog/view/theme/default/template/product/product.twig
    quotes:
      - "$('.breadcrumb').after('<div class=\"alert alert-success alert-dismissible\">'"
  - url: https://web.dev/articles/cls?hl=en
    quotes:
      - "Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set"
  - url: https://github.com/opencart/opencart/blob/4.1.0.4/upload/catalog/view/stylesheet/stylesheet.css
    quotes:
      - "#alert { z-index: 9999; position: fixed;"
      - "#cookie { position: fixed; bottom: 0;"
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. This page covers what the default themes of 3.0.5.1 and 4.1.0.4 do. A commercial theme has causes of its own.

## Images have no width and height

The default templates print product images without a size,[^1][^2][^3] so the text below each one moves when it arrives. The same goes for the logo[^4] and the banners.[^5]

Fixing it is easier here than on most platforms. OpenCart resizes each image to the configured size and fills the rest of the canvas,[^6] so every thumbnail of one kind has the same dimensions. Write them into the template, using [the Theme Editor](doc:opencart/setup/add-scripts#opencart-4-the-theme-editor):

```twig
<img src="{{ thumb }}" width="250" height="250" alt="{{ name }}" title="{{ name }}" class="img-fluid"/>
```

| Image | Template | Default size |
|---|---|---|
| Product lists, version 4 | `product/thumb` | 250 × 250[^7] |
| Main product image, version 4 | `product/product` | 500 × 500[^7] |
| Product lists, version 3 | `product/category` and the other list templates | 228 × 228[^8] |
| Main product image, version 3 | `product/product` | 228 × 228[^8] |

The theme's CSS keeps the images flexible on small screens,[^9] so the numbers only set the shape. Check your own sizes first. Version 4 has them in the **Image** tab of the store settings, version 3 in the settings of the theme under **Extensions → Extensions → Themes**. If you change one later, change the template too.

In version 4, modules such as Featured use the same `product/thumb` template but have a width and height of their own.[^10] Set them to the same numbers as the product list, or the browser will scale their images to the width in the template.

Slideshows and banners take their size from the module's own width and height.[^11] Put those two numbers in the banner template. If one template serves modules of different sizes, reserve the space with CSS instead.

## Category pages change columns after loading

This one is built in, and easy to mistake for slow images.

- **Version 4** prints the product grid with four columns on wide screens.[^12] When the page is ready, `common.js` sets it to three.[^13]
- **Version 3** prints products as a full-width list,[^3] and a script then turns the list into a grid.[^14]

If the browser has painted before the script runs, every product moves. The search, manufacturer and special-offer pages use the same markup.[^15][^16]

Make the template match what the script sets. In version 4, change `row-cols-lg-4` to `row-cols-lg-3` in `product/category`, `product/search`, `product/special` and `product/manufacturer_info`. In version 3, replace the class `product-layout product-list col-xs-12` with the grid the script uses. On a page without side columns that is `product-layout product-grid col-lg-3 col-md-3 col-sm-6 col-xs-12`.[^14] It is different with one or two side columns, so copy the right line from `common.js`.

Visitors who chose the list view still see a shift, because that choice is stored in their browser[^13] and the server does not know it.

## The web font in version 3

The version 3 theme loads Open Sans from Google without saying how the text should behave meanwhile.[^17] The swap from the fallback font can change line breaks. [Font loading](doc:concepts/web-performance/font-loading) has the options. Removing the line and using a system font also saves a request to Google on every first visit.

## Messages

Version 3 inserts the "added to cart" message above the product, which pushes the page down.[^18] A shift within half a second of a click is not counted,[^19] but the message waits for the server, so a slow store fails where a fast one passes. Version 4 shows messages and its cookie banner in fixed boxes that move nothing.[^20]
