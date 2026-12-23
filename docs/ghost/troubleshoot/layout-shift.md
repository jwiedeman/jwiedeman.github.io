---
title: Layout shift
summary: 'On Ghost, look first at the announcement bar, then at feature images, video embeds and fonts chosen in the design settings.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/frontend/helpers/ghost_head.js
    quotes:
      - 'head.push(getAnnouncementBarHelper(options.data));'
      - 'const helper = `<script defer src='
      - 'generateCustomFontCss(fontSelection)'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/announcement-bar/src/index.tsx
    quotes:
      - 'document.body.prepend(elem);'
      - 'if (document.getElementById(ROOT_DIV_ID)) { return; }'
      - 'const ROOT_DIV_ID = ''announcement-bar-root'';'
      - 'clear anything a theme left in the root'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/announcement-bar/src/components/announcement-bar.css
    quotes:
      - '.gh-announcement-bar { position: relative;'
      - 'min-height: 48px;'
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - 'Always include width and height size attributes on your images and video elements. Alternatively, reserve the required space with CSS aspect-ratio or similar.'
      - 'font-display: optional can avoid a re-layout as the web font is only used if it is available by the time of initial layout.'
      - 'Dynamically injected content closer to the top of the viewport usually causes greater layout shifts'
  - url: https://ghost.org/help/announcement-bar/
    quotes:
      - 'select the visibility of your announcement'
      - 'go to Settings → Site → Announcement bar'
  - url: https://github.com/TryGhost/Source/blob/v1.7.7/partials/feature-image.hbs
    quotes:
      - 'class="gh-feature-image" fetchpriority="high" srcset='
      - 'sizes="(max-width: 1200px) 100vw, 1120px" src="{{img_url feature_image size="xl"}}" alt='
  - url: https://github.com/TryGhost/Casper/blob/v5.12.5/post.hbs
    quotes:
      - 'sizes="(min-width: 1400px) 1400px, 92vw" src="{{img_url feature_image size="xl"}}" alt='
  - url: https://github.com/TryGhost/Source/blob/v1.7.7/assets/css/screen.css
    quotes:
      - '.gh-article-image img { width: 100%; }'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/koenig/kg-default-nodes/src/nodes/image/image-renderer.ts
    quotes:
      - 'if (node.width && node.height) { img.setAttribute(''width'', String(node.width));'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/koenig/kg-default-nodes/src/nodes/embed/embed-renderer.ts
    quotes:
      - 'figure.innerHTML = node.html;'
  - url: https://github.com/TryGhost/Source/blob/v1.7.7/assets/js/main.js
    quotes:
      - 'reframe(document.querySelectorAll(sources.join('','')));'
      - '.gh-content iframe[src*="youtube-nocookie.com"]'
      - '.gh-content iframe[src*="player.vimeo.com"]'
  - url: https://github.com/TryGhost/Source/blob/v1.7.7/partials/typography/sans.hbs
    quotes:
      - 'font-display: optional;'
      - '<link rel="preload" as="font" type="font/woff2"'
  - url: https://cdn.jsdelivr.net/npm/@tryghost/custom-fonts@1.0.17/build/esm/index.js
    quotes:
      - '<link rel="preconnect" href="https://fonts.bunny.net">'
  - url: https://fonts.bunny.net/css?family=lora:400,700
    quotes:
      - 'font-weight: 400; font-stretch: 100%; src: url(https://fonts.bunny.net/lora/files/lora-math-400-normal.woff2) format(''woff2'')'
order: 4
---

Four things in Ghost itself move the page while it loads. They are listed with the most likely first. [Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the measure. Code was read from Ghost 6.85.1 and the themes Source 1.7.7 and Casper 5.12.5, and the fixes below have not been tested on a live site.

## The announcement bar

The announcement bar arrives by script,[^1] is placed at the very top of the page[^2] and takes up at least 48 pixels.[^3] Everything below it moves down. Something inserted at the top shifts more than anything lower on the page.[^4]

Ghost looks for an element with the bar's id before it makes one, and uses yours if it exists.[^2] So reserve the space in the theme's `default.hbs`, as the first thing inside `<body>`:

```html
<div id="announcement-bar-root" style="min-height: 48px"></div>
```

Long text wraps to more lines on phones, so measure your own bar there. The space stays when there is nothing to show, for instance after a reader closes the bar or if you show it only to [some groups of readers](https://ghost.org/help/announcement-bar/).[^5] Take the line out when the campaign ends. If the theme cannot be edited, put the message in the page itself instead.

## Feature images

Source and Casper print the large image at the top of a post without a width and height,[^6][^7] and Source's style sheet sets only the width.[^8] The text below jumps when the image loads. Give all feature images one shape with CSS in Site Header, under **[[fact:ghost#site_code_path]]**:

```html
<style>
  .gh-article-image .gh-feature-image,
  .article-image .gh-feature-image {
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }
</style>
```

This crops images of another shape, so choose the ratio you use most. CSS `aspect-ratio` is a proper substitute for missing sizes.[^4]

Images inside the post are not the problem. Ghost adds width and height to them when it knows the size.[^9] Images in an HTML card are your own markup, so add both attributes yourself.

## Video and other embeds

Ghost prints a video embed exactly as the other service supplies it.[^10] Source then resizes YouTube and Vimeo frames with a script after the page has loaded,[^11] which changes their height. Set the shape in Site Header so it is right from the start:

```html
<style>
  .gh-content iframe[src*="youtube"],
  .gh-content iframe[src*="player.vimeo.com"] {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
  }
</style>
```

Posts from social networks have no fixed height. Keep them away from the top of a post.

## Fonts chosen in the design settings

Source's own fonts are preloaded and marked `font-display: optional`,[^12] which avoids a shift, because a font that comes too late is not used.[^4] A font picked in Ghost's design settings is different. Ghost loads it from `fonts.bunny.net`,[^13] whose style sheet does not set `font-display`,[^14] so the text can change shape when the font arrives. If fonts are your problem, go back to the theme's own font.
