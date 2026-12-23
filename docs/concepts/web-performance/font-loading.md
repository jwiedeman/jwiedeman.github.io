---
title: "Fonts"
group: "Loading"
order: 7
summary: "How to stop web fonts from hiding text or moving the layout: fewer files, the right font-display, and a matched fallback."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/font-best-practices?hl=en
    quotes:
      - "and Firefox browsers block text rendering for up to 3 seconds if the associated"
      - "Safari blocks text rendering indefinitely."
      - "https://fonts.gstatic.com/s/poppins/v20/"
      - "HTTP/2. Without use of these technologies, it's much less likely that self-hosted fonts deliver"
      - "the web font won't be used if it arrives late"
      - "delayed for no longer than"
      - "WOFF2 is now supported everywhere."
      - "WOFF2 compresses 30% better than WOFF"
      - "differences between these two options is less clear cut."
      - "preload ignores unicode-range declarations"
      - "this is an optimization that can be missed and lead"
      - "have larger file sizes than individual non-variable fonts that only contain one"
      - "doesn't trigger font download. Rather, a font is downloaded only if it's"
      - "don't work as well for icon fonts."
      - "its characters may convey a completely different meaning"
      - "When possible, replace icon fonts with SVGs"
  - url: https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display
    quotes:
      - "Gives the font face a short block period and an infinite swap period."
      - "Gives the font face an extremely small block period and an infinite swap period."
      - "Gives the font face an extremely small block period and a short swap period."
      - "Gives the font face an extremely small block period and no swap period."
  - url: https://developer.chrome.com/docs/performance/insights/font-display
    quotes:
      - "Consider setting font-display to swap or optional to ensure text is consistently visible."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload
    quotes:
      - "these have to be fetched using anonymous-mode CORS"
  - url: https://web.dev/articles/css-size-adjust
    quotes:
      - "size-adjust. It also demonstrates a few ways to correct and normalize font sizes"
      - "The ascent-override, descent-override, and line-gap-override properties"
      - "local(Arial) may not be available on all your user's devices"
  - url: https://raw.githubusercontent.com/mdn/browser-compat-data/main/css/at-rules/font-face.json
    quotes:
      - "\"web-features:font-metric-overrides\" ], \"support\": { \"chrome\": { \"version_added\": \"87\" }"
      - "\"safari\": { \"version_added\": \"27.3\" }"
  - url: https://raw.githubusercontent.com/mdn/browser-compat-data/main/browsers/safari.json
    quotes:
      - "\"27.3\": { \"release_date\": \"2026-12-14\""
---

A web font causes two problems: text that stays invisible while the font loads, and text that moves when it arrives. Without instructions, Chrome and Firefox hide the text for up to 3 seconds. Safari hides it until the font arrives, however long that takes.[^1]

## Choose what happens while the font loads

| `font-display` | Effect | Use for |
|---|---|---|
| `optional` | Fallback almost at once. A late font is not used on that view[^2] | Body text, and any page where nothing may move |
| `swap` | Fallback almost at once, replaced whenever the font arrives[^2] | Headings and brand type |
| `fallback` | Like `swap`, but the font has only a short time to arrive[^2] | A middle course |
| `block` | Text stays hidden for a short time first[^2] | Icon fonts, where the fallback shows wrong characters |

Lighthouse suggests `swap` or `optional`.[^3] Better still, replace icon fonts with SVG, because the settings that suit text do not suit them.[^1]

## Load fewer, smaller files

- Serve WOFF2 only. Every current browser reads it, and it compresses about 30% better than WOFF.[^1]
- Count weights and styles. Each is normally a separate file. A variable font replaces several, but one variable file is larger than one static file,[^1] so it pays only if you use many weights.
- Split by script with `unicode-range`, so a visitor reading English does not download Cyrillic. Google Fonts does this for you. The step is easily missed when a site moves to its own copies.[^1]

## Find the font sooner

A font is fetched only once the browser knows that text on the page uses it,[^1] which means after the stylesheet has loaded. For the one or two fonts on the first screen, preload the file:

```html
<link rel="preload" href="/fonts/text-latin.woff2" as="font" type="font/woff2" crossorigin>
```

`crossorigin` is needed even on your own domain, because fonts are always fetched in CORS mode.[^4] A preload ignores `unicode-range`,[^1] so name the file for the right script. Do not preload addresses copied from the Google Fonts stylesheet: they carry a version number,[^1] so your hint can go stale without warning.

## Stop the text from moving

Text shifts when the fallback has different proportions from the web font. Declare a fallback face scaled to match:

```css
@font-face {
  font-family: "Text fallback";
  src: local("Arial");
  size-adjust: 104%; /* example value: calculate it for your font */
}
body { font-family: "Text", "Text fallback", sans-serif; }
```

`size-adjust` evens out the width. `ascent-override`, `descent-override` and `line-gap-override` adjust the line height.[^5] MDN's data lists those three in Chrome since 87, but in Safari only from 27.3,[^6] released on December 14, 2026.[^7] Older versions ignore them, so test there. Arial is missing on some devices, so name more than one local font if that matters to you.[^5]

## Google Fonts or your own server

The speed difference is not clear cut.[^1] Hosting the files yourself saves a connection to another domain, but only do it if your site is on a CDN with HTTP/2; without them the gain is much less likely.[^1] The old argument for Google's copy, that visitors already have it from another site, no longer holds: [browsers keep a separate cache per site](doc:concepts/web-performance/caching). If you do use Google Fonts, load it with `<link>`, not `@import`, and [preconnect](doc:concepts/web-performance/resource-hints) to `fonts.gstatic.com`.
