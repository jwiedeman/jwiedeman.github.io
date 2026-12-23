---
title: Layout shift (CLS)
summary: Which parts of the Shopware 6 storefront move while loading, mainly images without dimensions, and which parts already hold their place.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/utilities/thumbnail.html.twig
    quotes:
      - '<img {% if load %}src="{{ media|sw_encode_media_url }}"'
      - '{% for key, value in attributes %}{% if value != '''' %} {{ key }}="{{ value|striptags|trim }}"'
      - '{% block thumbnail_utility %}'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/views/storefront/element/cms-element-image.html.twig
    quotes:
      - "{% if isCover %} style=\"min-height: {{ element.translated.config.minHeight.value ?: '340px' }};\"{% endif %}"
      - "class: 'cms-image',"
      - 'element.data.media.metaData.width'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-cms/snippet/en.json
    quotes:
      - '"displayModeStandard": "Original", "displayModeCover": "Cropped", "displayModeStretch": "Scaled",'
      - '"minHeight": "Minimum height"'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/app/storefront/src/scss/component/_product-box.scss
    quotes:
      - '$box-standard-height-img: 200px;'
      - '.product-image-wrapper { height: $box-standard-height-img;'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/app/storefront/src/scss/layout/_cookie-permission.scss
    quotes:
      - 'position: fixed; bottom: 0;'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/app/storefront/src/scss/skin/shopware/vendor/_inter-fontface.scss
    quotes:
      - "font-family: 'Inter'; font-style: normal; font-weight: 400 700; font-display: fallback;"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Storefront/Resources/app/storefront/src/scss/component/_cms-element.scss
    quotes:
      - '&.is-cover, &.is-stretch { .cms-image, .cms-video { width: 100%; }'
      - '.cms-image, .cms-video { display: block; max-width: 100%; }'
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/themes/styling/add-css-js-to-theme.md
    quotes:
      - 'you need to compile your theme by running the `bin/console theme:compile` command'
order: 4
---

What the score means and how to find the element that moved is under [Cumulative Layout Shift](doc:concepts/web-performance/cls). On a standard Shopware theme, look at the images in Shopping Experiences first.

## Images without dimensions

Shopware prints its responsive images without `width` and `height`.[^1] Unless the styles fix a height, the browser reserves no space, and everything below jumps when the picture arrives.

It depends on the image element's **Display mode**:

| Display mode | Space reserved while loading |
|---|---|
| Cropped | Yes, at least the **Minimum height**, or 340px if that is empty[^2][^3] |
| Original | No |
| Scaled | No |

**Without a developer:** set images near the top to Cropped, with a minimum height that suits the picture.

**In a theme:** Shopware knows the size of each upload,[^2] so the template can pass it on. This override adds it to image elements only:

```twig
{# src/Resources/views/storefront/utilities/thumbnail.html.twig #}
{% sw_extends '@Storefront/storefront/utilities/thumbnail.html.twig' %}

{% block thumbnail_utility %}
    {% if attributes.class|default('') == 'cms-image' and media.metaData.width|default(0) and media.metaData.height|default(0) %}
        {% set attributes = attributes|merge({
            width: media.metaData.width,
            height: media.metaData.height
        }) %}
    {% endif %}

    {{ parent() }}
{% endblock %}
```

It needs one style rule, because the standard styles limit the width only[^7] and the picture would be stretched:

```scss
.cms-image-container:not(.is-cover) .cms-image {
    height: auto;
}
```

Then run `bin/console theme:compile`[^8] and clear all caches. This follows the 6.7.17.1 templates but was not run on a live shop, so try it on a copy first.

## What already holds its place

- **Product boxes.** The picture area in listings has a fixed height of 200px in the standard box.[^4] If listings jump, look at your theme or at an extension that adds badges or ratings.
- **The cookie notice.** It is fixed to the bottom of the window and pushes nothing.[^5] A consent tool that replaces it may behave differently.
- **The standard font.** Inter is loaded with `font-display: fallback`.[^6] Text can still move slightly at the swap. If your theme brings its own font, compare its settings with [the advice on fonts](doc:concepts/web-performance/font-loading).

## Extensions

Banners, countdowns and review stars that are inserted by JavaScript cause shifts that Shopware cannot prevent. Turn extensions off one at a time on a copy of the shop. Then reserve the height in your theme for the one that moves the page.
