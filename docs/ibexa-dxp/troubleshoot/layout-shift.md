---
title: Layout shift (CLS)
summary: Default image templates already print width and height. Look at custom templates, single-dimension overrides and anything loaded by JavaScript after the page.
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/ibexa/core/6.0/src/bundle/Core/Resources/views/content_fields.html.twig
    quotes:
      - "height: parameters.height is defined ? parameters.height : (imageAlias ? imageAlias.height : '')"
      - "width: parameters.width is defined ? parameters.width : (imageAlias ? imageAlias.width : '')"
  - url: https://doc.ibexa.co/en/6.0/templating/twig_function_reference/image_twig_functions/
    quotes:
      - 'returns the selected variation of an image field'
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/content_aware_cache/
    quotes:
      - 'Only the content of ESIs responses is returned to the client.'
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/context_aware_cache/
    quotes:
      - 'Ajax/JS lookup to "uncached" custom Symfony controllers'
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/reverse_proxy/
    quotes:
      - 'you must enable sending Captcha data as a response to an Ajax request'
  - url: https://doc.ibexa.co/en/6.0/templating/render_content/render_page/
    quotes:
      - 'Each block must have the landing-page__block block_{{ block.type }} classes'
  - url: https://doc.ibexa.co/en/6.0/templating/twig_function_reference/field_twig_functions/
    quotes:
      - 'returns the field object'
order: 3
---

The platform's own output is mostly stable. Shifts tend to come from custom templates and from content that JavaScript adds later. For the metric and general fixes, see [CLS](doc:concepts/web-performance/cls).

## Images

`ibexa_render_field()` prints the width and height of the chosen variation,[^1] so the browser can reserve the space. Three ways to lose that:

**A custom template without dimensions.** `ibexa_field()` returns the image field[^7] and `ibexa_image_alias()` the variation,[^2] which carries its size. Print it:

```html+twig
{% set hero = ibexa_image_alias(ibexa_field(content, 'image'), content.versionInfo, 'large') %}
{% if hero %}
    <img src="{{ asset(hero.uri) }}" width="{{ hero.width }}" height="{{ hero.height }}" alt="">
{% endif %}
```

We have not run this sample. Fill in `alt` if the image carries meaning.

**Only one dimension passed.** If you pass `width` as a parameter but not `height`, the template keeps the variation's height.[^1] The two no longer belong together, so the browser reserves the wrong shape. Pass both or neither.

**CSS that sets only a width.** Add `height: auto`, so the image scales in proportion.

## Personal content

Since pages are shared from the cache, personal parts are often fetched by JavaScript after the page has loaded, which is one of the ways Ibexa recommends.[^4] Greetings, cart counters and account menus then push the rest aside. Give their container a fixed size, and show a neutral state first.

The same goes for Captcha images in forms. Behind Varnish they have to be loaded by Ajax,[^5] so set a height on that field.

## ESI is not the cause

Page Builder blocks often use [ESI](doc:ibexa-dxp/troubleshoot/slow-loading#count-the-esi-fragments), which assembles a page from separate parts. The proxy puts the fragments into the page before it sends it, and the browser gets only the result.[^3] It can make a page slow, but not make it jump.

## Find the block that moves

Ibexa tells developers to give each block the classes `landing-page__block` and `block_` plus its type.[^6] When the browser's performance tools name a shifted element, the nearest such class tells you which block it is in. If its content arrives late, reserve space for that type:

```css
.block_contentlist { min-height: 20rem; }
```

Choose the number from the real height on a phone and on a desktop. A block that is filled on the server does not need this.
