---
title: 'Layout shift (CLS)'
summary: 'Image fields print no width or height, a relative address can leave deeper pages unstyled, and uncached snippets are not a cause.'
status: proven
checked: 2026-12-22
applies_to: MODX Revolution 3
sources:
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/Processors/Element/TemplateVar/Renders/web/output/image.class.php
    quotes:
      - '''src'' => $src,'
      - '''style'' => $params[''style''] ];'
      - '$attributes .= '' ''.$params[''attributes''];'
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - 'Always include width and height size attributes on your images and video elements. Alternatively, reserve the required space with CSS aspect-ratio or similar.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/elements/template-variables/output-types/image.md
    quotes:
      - 'any other HTML-attributes you want to add to the tag'
      - 'horizontal space'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extras/phpthumbof/index.md
    quotes:
      - 'Make a 300x300 size thumbnail, with zoom cropping.'
      - 'the Output Type for the TV **must** be ''text'''
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modResource.php
    quotes:
      - '# 3. Parse uncacheable elements.'
      - '$this->xpdo->parser->processElementTags('''', $this->_output, true, true, ''[['', '']]'', [], $maxIterations);'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modResponse.php
    quotes:
      - 'echo $this->modx->resource->_output;'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/friendly-urls.md
    quotes:
      - 'Put this in the `<head>` of every Template serving HTML:'
      - 'Relative asset URLs then resolve from the site root, even on nested paths.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/getting-started/what-is-modx.md
    quotes:
      - 'MODX does not generate one single line of HTML - it leaves the front-end design up to you.'
  - url: https://github.com/modxcms/pThumb
    quotes:
      - 'pThumb is a drop-in replacement for phpThumbOf.'
      - 'pThumb includes two snippets: phpthumbof and pthumb.'
order: 4
---

MODX writes no HTML of its own,[^8] so anything that jumps comes from your templates, an Extra or the page content. [Cumulative Layout Shift](doc:concepts/web-performance/cls) explains how to find the element that moves.

## Image fields print no size

The browser needs a `width` and `height` on each image, or a CSS `aspect-ratio`, to keep its place free while it loads.[^2]

An image template variable with the output type **Image** prints only `src`, `id`, `class`, `alt` and `style`. The options for spacing, border and alignment are still documented,[^3] but the 3.2.5 code ignores them. There is no field for width or height. Whatever you type under **Attributes** is added to the tag as it is,[^1] so if every image has the same shape, enter:

```text
width="1600" height="900"
```

You have more control with the output type set to text and the tag written in the template:

```html
<img src="[[*heroImage]]" width="1600" height="900" alt="[[*heroAlt]]" class="hero">
```

```css
.hero { width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; }
```

The CSS keeps the box the same when an editor uploads a different shape. The pThumb Extra, which replaces phpThumbOf[^9] and takes the same options, can crop the file itself with `w`, `h` and `zc=1`.[^4] The size in the tag is then always true. [Slow pages](doc:modx/troubleshoot/slow-loading#images) has the tag.

Images inside the page text are up to the editor and the rich-text editor in use. Search the source of a few pages for `<img` without a width.

## Pages below the first level lose their styles

If the home page looks right and `/about/team/` flashes or stays unstyled, the template links its CSS or fonts with a relative address. The MODX documentation asks for this line in the `<head>` of every template. It makes relative addresses start at the site root:[^7]

```html
<base href="[[!++site_url]]" />
```

Put it above the first stylesheet link.

## What is not the cause

Uncached snippets are often blamed, but they cannot move anything. MODX finishes the uncached tags on the server[^5] and only then sends the page.[^6] They make the page later, not unstable, so look under [slow pages](doc:modx/troubleshoot/slow-loading#tags-that-run-on-every-request).

Content that the browser fetches after the page has loaded does move things: a cart count, a "load more" list, a consent banner. Reserve its height in the CSS.
