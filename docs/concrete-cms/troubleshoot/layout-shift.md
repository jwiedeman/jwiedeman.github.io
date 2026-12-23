---
title: Layout shift
summary: Concrete's Image and YouTube blocks reserve their space. Look at SVG images, theme fonts and pasted code instead, and test logged out.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/blocks/image/view.php
    quotes:
      - '// Add image dimensions'
      - '$imageTag->setAttribute(''width'', $f->getAttribute(''width''));'
      - 'if ($maxWidth > 0) { $imageTag->setAttribute("width", $maxWidth); }'
      - 'if ($f->getTypeObject()->isSVG()) { $imageTag->setAttribute("src", $f->getRelativePath());'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/blocks/image_slider/view.php
    quotes:
      - 'Follow on from PR #11871 to add height and width attributes in the image block to add the same here'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/css/features/video/frontend.css
    quotes:
      - '.youtubeBlockResponsive16by9{padding-bottom:56.25%}'
      - '.youtubeBlockResponsive16by9,.youtubeBlockResponsive4by3{height:0;position:relative}'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/css/features/imagery/frontend.css
    quotes:
      - '.ccm-block-hero-image{min-height:50vh;position:relative}'
      - '.rslides>li:first-child{display:block;float:left;position:relative}'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/themes/atomik/css/presets/default/_variables.scss
    quotes:
      - '@import url(//fonts.googleapis.com/css?family=Montserrat:500);'
      - '@import url(//fonts.googleapis.com/css?family=Bebas+Neue:400);'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/elements/page_controls_header.php
    quotes:
      - 'if ($cp->canViewToolbar())'
      - '$htmlTagClasses = ''ccm-toolbar-visible'';'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/blocks/html/view.php
    quotes:
      - '<?php echo $content; ?>'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/blocks/youtube/view.php
    quotes:
      - '$sizeargs = ''width="'' . $vWidth . ''" height="'' . $vHeight . ''"'';'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/blocks/image/controller.php
    quotes:
      - 'if ($args[''sizingOption''] != "constrain_size") { $args[''cropImage''] = 0; $args[''maxWidth''] = 0; $args[''maxHeight''] = 0; }'
order: 3
---

Test logged out. Editors get a toolbar that other visitors never see,[^6] and it can move the page.

The core blocks reserve their space in version 9.5.8, so they are rarely the cause:

| Block | How it holds its place |
|---|---|
| Image | Prints `width` and `height`, except on an SVG file with no size entered [^1] |
| Image Slider | Prints both on each slide,[^2] and shows only the first until the script starts [^4] |
| YouTube | Keeps a 16:9 or 4:3 box through its stylesheet, unless you enter a fixed size [^3][^8] |
| Hero Image | At least half the height of the window [^4] |

An older version, or a theme with its own copy of a block's template, may lack this. Look at the page source: if an Image block's `<img>` has no `width` and `height`, compare the theme's template with the core one.

## What still moves

**SVG images.** The Image block gives an SVG only the maximum width and height you enter.[^1] Set **Sizing Option** to **Constrain Size**, the only choice that keeps those two values,[^9] and enter both in the file's proportions.

**Fonts.** The Atomik theme loads its fonts from Google through `@import`,[^5] so they arrive late and the text changes width. Host them yourself and [match the fallback font](doc:concepts/web-performance/font-loading).

**Pasted code.** Concrete prints an HTML block's content as you entered it.[^7] Wrap an embed, ad or widget in an element with a height, as in this example:

```html
<div style="min-height: 250px">
  <!-- embed code -->
</div>
```

**A script in the header.** A consent banner or test tool in [Tracking Codes](doc:concrete-cms/setup/add-scripts) can insert content above the page. It should sit over the page, not push it down.

To find which element moved, follow [the CLS page](doc:concepts/web-performance/cls).
