---
title: Layout shift (CLS)
summary: Bundled themes print cover images without a size, and the editor does the same inside posts. Add the size in the theme, and watch for web fonts in Flavor and Alternative.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/alternative/php/page.php
    quotes:
      - '<img class="page-cover-image img-fluid rounded" src="<?php echo $page->coverImage(); ?>" alt="<?php echo $page->title(); ?>" loading="lazy" itemprop="image" />'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/blogx/php/page.php
    quotes:
      - '<img class="card-img-top" alt="<?php echo $page->title(); ?>" src="<?php echo $page->coverImage(); ?>"/>'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/flavor/php/page.php
    quotes:
      - '<img class="w-full h-auto" alt="<?php echo $page->title(); ?>" src="<?php echo $page->coverImage(); ?>" loading="lazy" />'
  - url: https://www.php.net/manual/en/function.getimagesize.php
    quotes:
      - 'Index 3 is a text string with the correct height="yyy" width="xxx" string that can be used directly in an IMG tag.'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/pagex.class.php
    quotes:
      - 'If the user defined an external cover image the function returns it'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-plugins/tinymce/plugin.php
    quotes:
      - 'tinymce.activeEditor.insertContent("<img src=\""+filename+"\">");'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/flavor/php/head.php
    quotes:
      - 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-plugins/alternative/plugin.php
    quotes:
      - "'googleFonts' => false,"
      - "$L->get('Enable or disable Google fonts.')"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/popeye/css/01-style.css
    quotes:
      - 'img { max-width: 100%; }'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/admin/views/themes.php
    quotes:
      - "'configure-plugin/' . $theme['plugin'] . '\">' . $L->g('Settings')"
  - url: https://www.tiny.cloud/docs/tinymce/latest/image/
    quotes:
      - 'Optionally the user can also enter the image description, dimensions'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/site.class.php
    quotes:
      - '''imageRestrict'' => true,'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. In Bludit 3.22.0 the usual cause is an image with no size.

## Give the cover image a size

Alternative,[^1] Blog X[^2] and Flavor[^3] print the cover image without `width` and `height`. The browser cannot reserve room for it, so the text jumps down when it arrives. Popeye shows no cover image.

[Copy the theme](doc:bludit#copy-a-theme-before-you-edit-it) first, since an upgrade overwrites the bundled one. In `php/page.php`, replace the cover image's `<img>` tag with this. It is written for Alternative. For another theme, keep that theme's `class`.

```php
<?php
$folder = IMAGE_RESTRICT ? PATH_UPLOADS_PAGES . $page->uuid() . DS : PATH_UPLOADS;
$file = $folder . $page->coverImage(false);
$size = is_file($file) ? getimagesize($file) : false;
?>
<img class="page-cover-image img-fluid rounded" src="<?php echo $page->coverImage(); ?>" alt="<?php echo $page->title(); ?>" <?php echo $size ? $size[3] : ''; ?> fetchpriority="high" itemprop="image" />
```

`$size[3]` is the finished `width` and `height` text.[^4] We ran this on 3.22.0 with an uploaded image and with an external one. A cover image can be an outside address,[^5] and then the code adds no size, because the file is not on your server. Upload the image instead.

Blog X and Flavor also show covers on the home page. Change `php/home.php` there in the same way, but give only the first image `fetchpriority="high"`.

## Images inside posts

When you insert an image from Bludit's image window, the TinyMCE plugin adds only its address.[^6] Open the image's settings in the editor and fill in the width and height.[^11] Markdown has no way to write a size, so use an HTML tag. By default every page has its own image folder,[^12] so copy the address that the image window inserted:

```html
<img src="/bl-content/uploads/pages/PAGE-ID/photo.jpg" alt="Harbor at dusk" width="1200" height="800">
```

The theme's CSS must contain `img { max-width: 100%; height: auto; }`, or the image is stretched on small screens. Popeye has only the first half,[^9] so add `height: auto` there.

## Google Fonts

Flavor always loads the Inter font from Google, with `display=swap`.[^7] The text appears in a fallback font first and can move when Inter arrives. There is no setting for it, so change `php/head.php` in a copy of the theme.

In Alternative, Google Fonts are off by default.[^8] If somebody switched them on, open **Themes**, click **Settings** under Alternative[^10] and switch them off, or [host the font yourself](doc:concepts/web-performance/font-loading).
