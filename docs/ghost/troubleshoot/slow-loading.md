---
title: Slow loading (LCP)
summary: 'A self-hosted Ghost site builds every page anew until you cache it. After that, check lazy-loaded images in the theme and image sizes.'
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.ghost.org/config
    quotes:
      - '“frontend” - with "maxAge": 0, controls responses coming from public Ghost pages (like the homepage)'
      - 'maxAge property that controls the max-age value in Cache-Control header'
      - 'The script and stylesheet can be relocated by changing the URLs, or disabled entirely by setting "url": false. "sodoSearch": {'
  - url: https://docs.ghost.org/faq/clustering-sharding-multi-server
    quotes:
      - 'put a cache and/or CDN in front of your blog'
  - url: https://ghost.org/help/can-i-run-a-headless-site-with-ghost-pro/
    quotes:
      - 'Ghost(Pro)’s CDN, provided via Fastly'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/frontend/web/middleware/frontend-caching.js
    quotes:
      - 'Never cache if the request is made by a member and the site is not configured to cache members content'
      - 'return shared.middleware.cacheControl(''private'')(req, res, next);'
      - 'content with no member cookie, so the edge would otherwise serve it to'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/services/members/service.js
    quotes:
      - 'cookieName: ''ghost-members-ssr'','
  - url: https://github.com/TryGhost/Source/blob/v1.7.7/partials/feature-image.hbs
    quotes:
      - 'class="gh-feature-image" fetchpriority="high"'
  - url: https://github.com/TryGhost/Casper/blob/v5.12.5/post.hbs
    quotes:
      - 'fetchpriority="high" loading="eager"'
      - '{{#foreach more_posts}} {{> "post-card"}} {{/foreach}}'
  - url: https://github.com/TryGhost/Casper/blob/v5.12.5/partials/post-card.hbs
    quotes:
      - 'loading="lazy" />'
      - '{{#has index="0"}} post-card-large{{/has}}'
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - 'Never lazy-load your LCP image'
  - url: https://docs.ghost.org/themes/helpers/functional/has
    quotes:
      - 'The {{#has}} helper will let you check which number/index of the iteration you are on'
      - '{{#has}} supports adding an {{else}} block'
  - url: https://docs.ghost.org/themes/assets
    quotes:
      - 'Images are generated on the first request for each image at a particular size.'
      - 'Dynamic image sizes are not compatible with externally hosted images (except inserted images from Unsplash).'
      - 'This only works in combination with the size parameter.'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/frontend/web/middleware/handle-image-sizes.js
    quotes:
      - 'if (typeof storageInstance.saveRaw !== ''function'') { return redirectToOriginal(); }'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/frontend/helpers/ghost_head.js
    quotes:
      - 'membersHelper += `<script async src="https://js.stripe.com/v3/"></script>`;'
      - 'if (!excludeList.has(''search'')) { head.push(getSearchHelper(frontendKey));'
      - 'if (!excludeList.has(''comment_counts'')'
      - 'Do not load Portal if both Memberships and Tips & Donations and Recommendations are disabled'
      - 'generateCustomFontCss(fontSelection)'
  - url: https://ghost.org/help/can-i-disable-memberships/
    quotes:
      - 'Head to Settings → Membership → Access and change the subscription access level to Nobody.'
  - url: https://cdn.jsdelivr.net/npm/@tryghost/custom-fonts@1.0.17/build/esm/index.js
    quotes:
      - '<link rel="stylesheet" href="https://fonts.bunny.net/css?family='
  - url: https://docs.ghost.org/themes/helpers/functional/get
    quotes:
      - 'These requests are made server-side before your templates are rendered.'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/shared/config/defaults.json
    quotes:
      - '"getHelper": { "timeout": { "threshold": 5000, "level": "error" }, "notify": { "threshold": 200, "level": "warn" } }'
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/frontend/helpers/get.js
    quotes:
      - '{{#get}} took longer than ${threshold}ms and was aborted'
order: 3
---

First see which half is slow. If the first byte takes most of the time, cache the pages or fix the theme's queries. If the server answers quickly, look at the images. [Largest Contentful Paint](doc:concepts/web-performance/lcp) covers the measure and how to read it. Code was read from Ghost 6.85.1 and Casper 5.12.5.

## Cache the pages on your own server

Ghost sends its pages with a cache lifetime of zero,[^1] so a CDN set to respect that header fetches each page from your server again. Ghost's advice for speed and scale is a cache or CDN in front of the single server.[^2] Ghost(Pro) already includes one.[^3]

Set the lifetime in the CDN, not in Ghost. Raising `caching.frontend.maxAge` in the config also makes browsers keep the page,[^1] and then a reader who has just signed in may still see the signed-out version.

Leave signed-in members out of the cache. Ghost marks their pages as private,[^4] but a CDN rule that caches everything can ignore that, and one member's view would go to everyone. Bypass the cache when the request has a cookie named `ghost-members-ssr`,[^5] and when the address has a `gift` parameter, because a gift link opens a locked post without any cookie.[^4]

Expect edits to show up late, by as long as the lifetime you set, unless you clear the CDN when you publish.

## Do not lazy-load the first image

Feature images on posts are right in both official themes, which ask for them with high priority.[^6][^7] Post lists in Casper are not. Every card has `loading="lazy"`, the first included,[^8] and Google says never to do that to the main image.[^9] This matters if your home page has no cover image, so that the first card is the largest thing on the screen.

In a copy of Casper, open `partials/post-card.hbs` and replace `loading="lazy"` with:[^10]

```handlebars
{{#is "post"}}loading="lazy"{{else}}{{#has index="0"}}fetchpriority="high"{{else}}loading="lazy"{{/has}}{{/is}}
```

The outer check is there because Casper uses the same card for the list under each post,[^7] where the first image should stay lazy.

We have not run this change on a live site. If you use another theme, look for the same line in its post card.

## Check that images are resized

A theme asks for smaller copies with `{{img_url feature_image size="m" format="webp"}}`. The format is ignored without a size.[^11] In these cases the visitor gets the full original instead:

- The image is hosted somewhere else. Unsplash images inserted through Ghost are the exception.[^11]
- The site stores images through an adapter that cannot save resized copies.[^12] Test this after moving images to S3 or a similar service: open an address with `/size/w600/` in it and see if it redirects.

Copies are made at the first request,[^11] so the first visitor after a theme change waits longer. Load the page once before you measure.

## Remove what you do not use

`{{ghost_head}}` adds scripts for features you may not have:[^13]

| What | When it loads | How to stop it |
|---|---|---|
| Portal | Memberships, tips or recommendations are on | Set access to **Nobody** under **Settings → Membership → Access**,[^14] and turn the other two off |
| Stripe | Paid memberships are on, on every page | No setting. It goes when paid memberships do |
| Search | Always | `{{ghost_head exclude="search"}}` in the theme, or `"url": false` under `sodoSearch` in the config[^1] |
| Comment counts | Comments are on | `{{ghost_head exclude="comment_counts"}}` |

The `exclude` option is in Ghost's code but not in its theme documentation, so check it after major updates. These scripts do not block the page from appearing, so removing them helps [responsiveness](doc:concepts/web-performance/inp) more than LCP.

A font chosen in the design settings does block it: Ghost adds a style sheet from `fonts.bunny.net`.[^15] The theme's own font avoids that extra connection.

## Slow theme queries

Each `{{#get}}` in a theme runs on the server before the page is sent.[^16] Ghost logs a warning when one takes over 200 ms, and gives up after five seconds.[^17][^18] Look for `{{#get}}` in the files in `content/logs/`. Lists of related posts or popular tags are the usual place.
