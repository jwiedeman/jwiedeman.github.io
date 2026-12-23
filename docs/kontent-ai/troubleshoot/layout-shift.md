---
title: Layout shift (CLS)
summary: The API returns every image's width and height, but the HTML of a rich text element leaves them out. Add them before you print it.
status: proven
checked: 2026-12-22
sources:
  - url: https://kontent.ai/learn/docs/apis/delivery-api/content-elements
    quotes:
      - "width and height represent the image’s width and height dimensions, and the renditions object contains details about customized images"
      - "To display customized images on the website or an app, you first need to apply custom query parameters to the asset’s original URL."
      - '"query": "w=420&h=451&fit=clip&rect=0,0,420,451"'
      - "link the HTML markup to the corresponding image asset and its metadata"
      - 'data-image-id="66d73245-10e5-4478-93e7-5609fee3cdf7" alt=""'
      - "Inserted items and components are represented by <object> tags"
      - "The image's width."
  - url: https://kontent.ai/learn/docs/apis/image-transformation-api
    quotes:
      - "The resulting image will match one of the constraining dimensions, while the other dimension is altered to maintain the same aspect ratio as the input image."
      - "The resulting image will match the width and height constraints without distorting the image."
      - "The default value is clip."
      - '"images": { "04e4957f-08ed-4329-9c7a-0d7b7c6f3590": {'
      - "Scales the image to fit the constraining dimensions exactly."
  - url: https://raw.githubusercontent.com/kontent-ai/delivery-sdk-js/HEAD/migration.md
    quotes:
      - "v17 does **not** ship a rich-text-to-HTML resolver"
  - url: https://cdn.jsdelivr.net/npm/@kontent-ai/delivery-sdk@17.0.0/dist/queries/content-items/schemas/element.schemas.js
    quotes:
      - "images: z.record(z.string(), richTextImageSchema)"
      - "width: z.nullable(z.number())"
  - url: https://cdn.jsdelivr.net/npm/@kontent-ai/delivery-sdk@16.4.9/dist/cjs/elements/elements.d.ts
    quotes:
      - "images: IRichTextImage[];"
  - url: https://kontent.ai/learn/docs/preview/activate-live-preview
    quotes:
      - "while editing in real time without switching tabs"
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. On a Kontent.ai site, look first at images inside rich text.

## Images in rich text have no size

Rich text arrives as an HTML string. Its `<img>` tags carry `src`, `alt` and two ID attributes, but no width or height. The numbers are in the element's separate `images` object, under the ID in `data-image-id`.[^1][^2] If you print the string as it is, every image pushes the text below it down when it loads.

This function adds them:

```js
export function addImageSizes(html, images) {
  return html.replace(
    /<img\b[^>]*\bdata-image-id="([^"]+)"[^>]*>/g,
    (tag, id) => {
      const image = images[id];
      if (!image?.width || !image.height) return tag;
      return tag.replace('<img', `<img width="${image.width}" height="${image.height}"`);
    },
  );
}

const html = addImageSizes(item.elements.body.value, item.elements.body.images);
```

Add `img { max-width: 100%; height: auto; }` to your CSS, so that wide images shrink and keep their shape. We ran the function on rich text from the public sample project in Kontent.ai's documentation.

It expects `images` as the API and version 17 of the JavaScript SDK return it, an object with image IDs as keys. A size can be `null`, and then the tag is left alone.[^4] Version 16 turns `images` into an array,[^5] so there the function finds nothing and changes nothing.

If you render rich text with your own components, look up the same object there. Version 17 of the JavaScript SDK has no rich text renderer of its own.[^3]

## Images in asset elements

Each image in an asset element has `width` and `height` beside its `url`.[^1] Pass both to the `<img>` tag or to your framework's image component.

They describe the original file. If you change the picture through its URL, check that they still fit:[^2]

| Parameters | Shape | Size to print |
|---|---|---|
| `w` or `h` alone | Unchanged | The original numbers |
| `w` and `h` | Unchanged: the default, `fit=clip`, fits the image inside the box | The original numbers, not the box |
| `w` and `h` with `fit=crop` or `fit=scale` | The new shape | The numbers you asked for |

## Images an editor has cropped

Editors can customize an image inside Kontent.ai. The API still returns the original `url`, `width` and `height`. The customized version is under `renditions`, with its own width, height and a `query` string that you must add to the URL.[^1]

Use all three together. If you take the query but keep the original numbers, the browser reserves the wrong shape. If you ignore `renditions`, the page shows the uncropped picture.

## Components and linked items

A component in rich text arrives as an empty `<object>` tag that your code replaces.[^1] Replace it on the server. If a script fills it in the browser, the text below moves. For embeds such as videos, where Kontent.ai knows no size, reserve the space with `aspect-ratio` or `min-height`.

## Do not measure in live preview

Live preview updates the page while someone edits.[^6] Those shifts reach editors only. Measure the public address in a private window.
