---
title: "Layout shift (CLS)"
summary: "osCommerce 4 reserves space for banners but prints product images without width and height. In 2.3 one setting takes care of image sizes."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/boxes/product/images.tpl
    quotes:
      - "class=\"main-image\"\n                    {if $srcset}srcset=\"{$srcset}\"{/if}\n                    {if $sizes}sizes=\"{$sizes}\"{/if}\n            >"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/boxes/listing-product/element/image.tpl
    quotes:
      - "title=\"{str_replace('\"', '″', strip_tags($product.image_title))}\"\n        >"
      - "{if $settings[0].lazy_load}src=\"{Info::themeSetting('na_product', 'hide')}\""
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/design/boxes/Banner.php
    quotes:
      - "padding-top: ' . $heightPer . '%;"
      - "$heightPer = 100;"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/layouts/main.tpl
    quotes:
      - "<link rel=\"stylesheet\" href=\"{Info::themeFile('/css/style.css')}\"/>"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/modules/analytic/tagmanger.php
    quotes:
      - "document.getElementById('cookie-consent-banner').style.display = 'block';"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/install/oscommerce.sql
    quotes:
      - "('Calculate Image Size', 'CONFIG_CALCULATE_IMAGE_SIZE', 'true'"
      - "VALUES ('4', 'Images'"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/functions/html_output.php
    quotes:
      - "if ( (CONFIG_CALCULATE_IMAGE_SIZE == 'true') && (empty($width) || empty($height)) ) {"
      - "if ($image_size = @getimagesize($src)) {"
order: 4
---

Find the element that moves first, as described in [Cumulative Layout Shift](doc:concepts/web-performance/cls). These are the places to look in osCommerce, read in the code of 4.14 and 2.3.4.1.

## osCommerce 4

### Product images have no size

The basic theme prints the main product picture[^1] and the pictures in product lists[^2] without `width` and `height`. Unless your theme's styles set a height, the text below jumps when a picture arrives.

Reserve the space in the theme's CSS. If all your pictures are square, this is enough. Adjust the ratio to your own, and test it, since we have not run it in a shop:

```css
.main-image-box .main-image {
  aspect-ratio: 1 / 1;
  width: 100%;
  height: auto;
  object-fit: contain;
}
```

For lists, use the same rules on the image class your theme uses. With lazy loading on, a list shows the theme's placeholder picture first.[^2] Give that placeholder the same proportions as your product pictures, or the swap itself causes a shift.

### Banners are usually fine

The shop measures a banner and reserves its height in advance. If it cannot read the file, it reserves a square instead,[^3] which leaves a large gap. When you see one, upload the banner again.

### Styles that arrive last

The layout loads the theme's `style.css` at the very end of the page.[^4] Rules in that file can change what the visitor already sees. Put anything that affects size or position in the theme's own styles in the designer, which are printed in `<head>`.

The [cookie banner of the Tag Manager module](doc:oscommerce/with/google-tag-manager#the-consent-banner) is made visible by a script as well.[^5] Check that it lies over the page and does not push it down in your theme.

## osCommerce 2.3

Keep **Configuration → Images → Calculate Image Size** on, as it is in a new shop.[^6] The shop then reads each picture and prints its width and height.[^7] Shops sometimes turn it off to save time on the server, and get layout shift in return.

Pictures placed by hand in descriptions, and those printed by add-ons that do not use the shop's `tep_image()` function, get no size. Add `width` and `height` there yourself.
