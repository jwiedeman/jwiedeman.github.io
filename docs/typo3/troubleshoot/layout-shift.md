---
title: 'Layout shift (CLS)'
summary: 'TYPO3 writes image sizes by itself, so shifts come from templates that bypass it, art-directed images, videos without a size and web fonts.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/fluid/Classes/ViewHelpers/ImageViewHelper.php
    quotes:
      - '$this->tag->addAttribute(''width'', $processedImage->getProperty(''width''));'
      - '$this->tag->addAttribute(''height'', $processedImage->getProperty(''height''));'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/fluid/Classes/ViewHelpers/MediaViewHelper.php
    quotes:
      - '$this->tag->addAttribute(''width'', $processedImage->getProperty(''width''));'
      - 'return $fileRenderer->render($file, $width, $height, $additionalConfig);'
  - url: https://docs.typo3.org/other/typo3/view-helper-reference/14.3/en-us/Global/Uri/Image.html
    quotes:
      - 'return the URL to this processed file'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Classes/Resource/Rendering/YouTubeRenderer.php
    quotes:
      - 'if ((int)$width > 0) { $attributes[''width''] = (int)$width; }'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Classes/Resource/Rendering/VideoTagRenderer.php
    quotes:
      - 'if ((int)$width > 0) { $attributes[] = ''width="'' . (int)$width . ''"''; }'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/fluid_styled_content/Resources/Private/Partials/Media/Rendering/Video.fluid.html
    quotes:
      - 'width="{dimensions.width}" height="{dimensions.height}"'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/theme_camino/Resources/Private/Templates/Partials/Atoms/Image.fluid.html
    quotes:
      - 'media="(min-width: {minWidth}px)" />'
      - 'height: sourceConfig.height'
  - url: https://docs.typo3.org/m/typo3/reference-typoscript/14.3/en-us/Functions/Imgresource.html
    quotes:
      - 'crop-scaling will be enabled.'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/theme_camino/Resources/Private/Templates/Partials/Content/Hero.fluid.html
    quotes:
      - 'width: ''479c'', height: ''270c'''
      - 'md: {width: ''640c'', height: imageHeight, cropVariant: ''md''}'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/theme_camino/Resources/Public/Css/_fonts.css
    quotes:
      - 'src: url(''../Fonts/open-sans-latin-400-normal.woff2'') format(''woff2'');'
      - 'font-display: swap;'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/theme_camino/Resources/Private/Templates/Layouts/Pages/Default.fluid.html
    quotes:
      - '<f:asset.css href="EXT:theme_camino/Resources/Public/Css/main.css"'
  - url: https://docs.typo3.org/other/typo3/view-helper-reference/14.3/en-us/Global/Page/HeaderData.html
    quotes:
      - '<link rel="preload" href="/fonts/myfont.woff2" as="font" type="font/woff2" crossorigin="anonymous">'
      - 'New in version 14.0'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ExtensionArchitecture/Extbase/Caching/NonCacheable.html
    quotes:
      - 'it is rendered fresh on every single request, after the page cache has been read'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. This page covers what TYPO3 14.3.14 and its Camino theme add to it. The samples were not run on a live site.

## Images: use the tag, not the address

For an image, `<f:image>` and `<f:media>` always write the `width` and `height` of the resized file,[^1][^2] so the browser can reserve the space. A shift from images usually means the template went around them:

- `<img src="{f:uri.image(...)}">` gets only an address.[^3] Use `f:image`, or add both attributes by hand.
- Background images set in CSS reserve nothing. Give the container an `aspect-ratio` or a `min-height`.
- HTML pasted into a Plain HTML element is printed as it is, sizes missing or not.

If the attributes are there and the page still moves, look for CSS that sets a width without `height: auto`.

## Different crops for phone and desktop

An image cropped differently per screen size uses `<picture>` with several sources. The sizes on the `<img>` describe one crop only. Unless each `<source>` has its own `width` and `height`, the browser reserves space in the wrong shape and corrects it when the file arrives.

Camino's image template has this gap. Its sources carry no size attributes,[^7] and its hero element asks for 479 by 270 pixels in the `<img>` but a different shape from 768 pixels up.[^9] Whether the page moves depends on the CSS around it, so measure before you change anything. If it does, copy the template into your site package and add the sizes:

```html
<source srcset="{f:uri.image(image: image, width: '640c', height: '640c', cropVariant: 'md')}"
        media="(min-width: 1024px)" width="640" height="640" />
```

The trailing `c` scales and crops the image to that size,[^8] so the numbers can be written by hand.

## Videos

For YouTube[^4] and for video files,[^5] TYPO3 writes a width and height only if the template passes them. The standard content elements do.[^6] A template of your own that calls `<f:media file="{video}" />` leaves them out. Pass both, or wrap the video in a container with `aspect-ratio: 16 / 9`.

## Fonts

Camino uses font files from your own server with `font-display: swap`,[^10] so text appears in a fallback font first and is redrawn when the real one arrives. Its page layout loads the stylesheet but no font in advance.[^11] Loading the main font early shortens the gap. From version 14 that can go in your page template:[^12]

```html
<f:page.headerData>
  <link rel="preload" href="/fonts/brand.woff2" as="font" type="font/woff2" crossorigin="anonymous">
</f:page.headerData>
```

The address must be exactly the one the stylesheet uses, or the browser downloads the font twice. [Font loading](doc:concepts/web-performance/font-loading) covers fallback fonts of matching width.

## What is not the cause

Uncached plugins do not shift the page. TYPO3 fills them in on the server before it sends the page,[^13] so they make it slower, not unstable. Content that a script adds in the browser, such as a consent banner, an ad or a review widget, does. Reserve its height in the template.
