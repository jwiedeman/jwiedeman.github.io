---
title: Layout shift (CLS)
summary: 'Contao writes image dimensions by itself. Shifts usually come from videos, custom templates and web fonts.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/templates/component/_picture.html.twig
    quotes:
      - '{% set define_proportions = img.width|default(false) and img.height|default(false) %}'
      - '.setIfExists(''width'', define_proportions ? source.width : null)'
  - url: https://raw.githubusercontent.com/contao-components/contao/HEAD/css/responsive.css
    quotes:
      - 'padding-bottom:56.25%;'
      - 'max-width:100%; height:auto;'
      - '.aspect iframe'
  - url: https://docs.contao.org/5.x/manual/en/article-management/content-elements/media-elements/
    quotes:
      - 'Here you can set the aspect ratio of the video'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/templates/content_element/_video.html.twig
    quotes:
      - 'aspect aspect--'' ~ aspect_ratio'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/tl_layout.xlf
    quotes:
      - 'Adds a meta viewport tag to the page header and scales the CSS layout based on the device width.'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/dca/tl_layout.php
    quotes:
      - '''modern'' => ''{title_legend},name,type;{image_legend:hide},lightboxSize,defaultImageDensities;{modules_legend},template,modules'''
      - '{style_legend},framework,external,combineScripts'
  - url: https://docs.contao.org/5.x/manual/en/layout/theme-manager/manage-page-layouts/
    quotes:
      - 'Here you can add one or more Google Fonts to your website.'
order: 4
---

Contao's own image output is rarely the cause of [layout shift](doc:concepts/web-performance/cls). The standard Twig templates write `width` and `height` on the image and on every `<source>` whenever the dimensions are known.[^1] Look at the following places first.

## Images in your own templates

A customized or third-party template may print the `<img>` tag by hand and leave the dimensions out. Compare the page source with a standard image element. If the attributes are missing, base the template on Contao's `component/_picture.html.twig`, which adds them.[^1]

The attributes reserve the right space only if the CSS keeps the proportions. The CSS component called **Responsive layout** has the rule for that, `max-width: 100%; height: auto`.[^2] If your theme does without the component, add the rule to its style sheet.

## YouTube and Vimeo

Set **Aspect ratio** in the content element.[^3] Contao then adds a class such as `aspect--16:9` to the video,[^4] but the CSS behind that class is in the **Responsive layout** component.[^2] That gives two cases:

- **Default layout:** check that **Responsive layout** is selected under **CSS framework**.[^5]
- **Twig layout with slots:** it has no CSS framework setting,[^6] so the class does nothing until your own style sheet covers it. For 16:9:

```css
.aspect iframe {
    aspect-ratio: 16 / 9;
    width: 100%;
    height: auto;
}
```

## Web fonts

The manual describes a Google Fonts field in the page layout,[^7] but the layout form in Contao 6 no longer has one.[^6] Load fonts from your own style sheet, where you can also choose [how the text behaves while they load](doc:concepts/web-performance/font-loading).
