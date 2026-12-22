---
title: Layout shift (CLS)
summary: "On Blogger the usual causes are post images without dimensions, and ads or gadgets that fill in late."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - "Images without dimensions."
      - "Dynamically injected content such as ads, embeds, and iframes without dimensions."
  - url: https://template-data.blogspot.com/2017/05/featuredimage.html
    quotes:
      - "width: Width of the image, if specified explicitly, or null."
      - "height: Height of the image, if specified explicitly, or null."
      - "ratio (optional): New width:height ratio for the image to be cropped to."
  - url: https://too-clever-by-half.blogspot.com/2025/12/blogger-highlights-of-2025.html
    quotes:
      - "when images are inserted when in HTML mode of post editor, the height parameter is omitted. It may also be omitted when full size image is opted."
order: 3
---

For how the score works and how to record the shifts, see [Cumulative Layout Shift](doc:concepts/web-performance/cls).

## Post images without a size

A post image with no width and height in its HTML moves the text below it when it loads.[^1] Whether Blogger writes them seems to depend on the size picked in the editor. In the posts we read on December 22, 2026, images with a chosen size usually had both attributes. Images shown at original size (`/s16000/` in the address) had neither, only `data-original-width` and `data-original-height`, which the browser ignores. A Blogger user also reports that images inserted while the editor is in HTML view get no height.[^3]

To fix a post, switch the editor to HTML view and copy the two numbers into real attributes:

```html
<img data-original-width="1200" data-original-height="800"
     width="1200" height="800" src="..." alt="..."/>
```

Then add this to the theme's CSS, so large images still shrink on phones without losing their shape:

```css
.post-body img { max-width: 100%; height: auto; }
```

`.post-body` is a common class for the post text, but check the name in your theme. Start with the posts that get the most visits.

## Thumbnails in the theme

Do not rely on the theme to know a picture's size. The width and height of a featured image are empty unless someone set them.[^2] Crop to a fixed ratio with [`resizeImage`](doc:blogger/troubleshoot/slow-loading#ask-for-the-right-size-in-the-theme),[^2] and write the matching `width` and `height` on the `<img>` tag.

## Ads and gadgets

Ads, embeds and other content added by a script cause shifts when no space is held for them.[^1] Wrap the code in the HTML/JavaScript gadget in a box with a minimum height:

```html
<div style="min-height:280px"><!-- ad or widget code --></div>
```

Use the height the finished block usually has. Gadgets above the posts matter most, because everything below them moves. If a block can stay empty, put it in the sidebar or under the post.
