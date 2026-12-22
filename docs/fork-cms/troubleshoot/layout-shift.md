---
title: Layout shift (CLS)
summary: "Fork's templates print images without a width and height, and the media slider collapses from a column of pictures to one."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Modules/Blog/Layout/Templates/Index.html.twig
    quotes:
      - '<img itemprop="image" class="img-responsive" src="{{ FRONTEND_FILES_URL }}/Blog/images/source/{{ item.image }}" alt="{{ item.title }}" />'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Modules/MediaLibrary/Layout/Widgets/Slider.html.twig
    quotes:
      - "{% for mediaItem in mediaItems %} <div itemprop=\"associatedMedia\""
      - "<img itemprop=\"thumbnail\" class=\"img-responsive\" src=\"{{ (mediaItem.getWebPath('media_library_slider_pano')) }}\" alt=\"{{ mediaItem.title }}\" />"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Modules/MediaLibrary/Js/Slider.js
    quotes:
      - "autoplay: multipleItems, adaptiveHeight: true,"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Core/Layout/Templates/Head.html.twig
    quotes:
      - '<link href="https://fonts.googleapis.com/css?family=Courgette|Roboto:300,400,500,700,900" rel="stylesheet">'
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Core/Layout/Sass/components/_privacy_dialog.scss
    quotes:
      - "#privacyConsentDialog { position: fixed;"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/app/config/config.yml
    quotes:
      - "media_library_slider_pano:"
      - "scale: { dim : [1600, 600] }"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Engine/TwigTemplate.php
    quotes:
      - "$this->themePath . '/Modules', $this->themePath, FRONTEND_MODULES_PATH,"
order: 4
---

What [layout shift](doc:concepts/web-performance/cls) is and how to measure it is covered on its own page. In Fork, look at two places first.

## Images without dimensions

The blog templates and the media library widgets print `<img>` tags with no `width` or `height`.[^1][^2] The browser cannot reserve space, so the text jumps when the picture arrives. Fork does not pass the size of a blog image to the template, so you have to reserve the space in your theme.

Copy the template from `src/Frontend/Modules/<Module>/Layout/` to the same place under `Modules/` in your theme. Fork looks in the theme first.[^7] Then give the image a box of fixed proportions:

```twig
<img class="img-responsive blog-image"
     src="{{ FRONTEND_FILES_URL }}/Blog/images/source/{{ item.image }}"
     alt="{{ item.title }}" />
```

```css
.blog-image { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
```

Choose the proportions your editors really upload, because anything else is cropped. [Clear the cache](doc:fork-cms/troubleshoot/common-problems#template-changes-do-not-show) afterwards.

## The media library slider

This can be the largest shift on the site. The template prints all the images one under the other.[^2] Only when the script at the bottom of the page runs do they collapse into a single slide, and everything below moves up.

It then goes on. The slider starts by itself, and it changes its height to fit each slide.[^3] Images are scaled to fit within 1600 by 600 pixels and keep their own proportions,[^6] so mixed shapes make the page below move with every slide.

Hide all but the first slide until the script has run, and fix the height:

```css
.widget-media-library-slider .widget-body:not(.slick-initialized) > div + div { display: none; }
.widget-media-library-slider img { width: 100%; aspect-ratio: 8 / 3; object-fit: cover; }
```

We wrote these rules from the source of 5.12.3 and have not run them on a live site. Uploading images that all have the same shape helps in any case.

## What is not the cause

The default theme's privacy dialog floats over the page[^5] and moves nothing. A custom theme may do it differently.

The default theme loads two Google fonts,[^4] which can shift text when they replace the fallback. See [font loading](doc:concepts/web-performance/font-loading).
