---
title: Layout shift
summary: Sanity knows the size of every image, so reserve the space. Allow for the editor's crop, or the reserved box has the wrong shape.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.sanity.io/docs/apis-and-sdks/image-metadata
    quotes:
      - "These values are always available, and you do not need to ask for them."
      - "The dimensions object contains the numeric values aspectRatio, height, and width"
      - "is a 20-pixel-wide version of your image"
      - "Remember to set the height and width properties, though, or it'll be very small"
  - url: https://www.sanity.io/docs/apis-and-sdks/image-urls
    quotes:
      - "It provides the name, dimensions, and format."
  - url: https://www.sanity.io/docs/apis-and-sdks/presenting-images
    quotes:
      - "The crop is specified in fractions of the image dimensions"
      - "the builder will automatically default to respecting any crop and hot-spot settings"
  - url: https://www.sanity.io/docs/nextjs/next-sanity-image-component
    quotes:
      - "The rect crop parameter in the URL, which includes the studio crop for image objects."
      - "requires next-sanity 13.5.0 or later"
      - "pass it to Image as src together with your project ID and dataset"
      - "If you set only one of width or height, the component derives the other from the image's aspect ratio"
      - "Image and imageLoader are alpha APIs and may change."
  - url: https://github.com/sanity-io/next-sanity/blob/main/packages/next-sanity/MIGRATE-v12-to-v13.md
    quotes:
      - "they may need to refresh, or trigger a navigation event, before the new content is visible"
      - "you may do so by setting a custom action prop on <SanityLive>"
  - url: https://www.sanity.io/docs/visual-editing/troubleshooting-visual-editing
    quotes:
      - "This problem occurs only when the element also uses negative letter-spacing in its CSS, or sits inside a <Balancer> component"
      - "If the text on the page breaks out of its container, or the container is much wider than normal"
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) covers fonts, ads and banners. On a Sanity site, the parts to check are images, embedded blocks and live updates.

## Images

Sanity measures every image on upload. Width, height and aspect ratio are always in the asset's metadata.[^1] They are also in the asset's ID, as in `image-abc123-300x450-jpg`,[^2] so you do not need another query to get them. An `<img>` without a `width` and `height` is always avoidable.

### The crop changes the shape

Those numbers describe the original file. If an editor crops the image in the Studio, the `@sanity/image-url` builder applies the crop, and the picture arrives in another shape.[^3] A page that reserves space from the original dimensions then shifts, or stretches the picture, on cropped images only. That makes the fault look random.

There are three ways out:

- **Ask for a fixed shape.** Give the builder both a width and a height, and put the same numbers on the tag. This is right for cards and thumbnails.
- **Use `Image` from `next-sanity/image`** and pass it the whole image field, with your `projectId` and `dataset`. It works out the missing width or height with the crop included. This needs `next-sanity` 13.5 or later, and Sanity still calls it alpha.[^4]
- **Calculate it.** The crop is stored as a fraction cut from each edge:[^3]

```js
export function croppedRatio(image) {
  const [, w, h] = image.asset._ref.match(/-(\d+)x(\d+)-/).map(Number)
  const { left = 0, right = 0, top = 0, bottom = 0 } = image.crop ?? {}
  return (w * (1 - left - right)) / (h * (1 - top - bottom))
}
```

Use the result as the CSS `aspect-ratio`. The function needs the unexpanded reference, so query `image`, not `image.asset->`.

### Placeholders do not reserve space

Sanity's blurred preview, `lqip`, is a real picture only 20 pixels wide. Without a width and height it is drawn at that size,[^1] and the page jumps when the full image replaces it.

## Embedded blocks

Rich text can hold videos, maps and social posts. Sanity stores what your schema defines and knows nothing about how tall the result will be. Set an `aspect-ratio` or a minimum height in the component that renders each block type. If editors embed both wide and tall videos, add a field for the shape.

## Live updates

A page that changes while someone reads it can push the text down. With `next-sanity` 13 this is unlikely by default, because visitors usually get new content on the next page view or reload. If you passed a custom `action` to `<SanityLive>` to bring back instant updates,[^5] keep lists and banners at a fixed height, or show a "new posts" button instead of inserting items above the reader.

## Do not measure in a preview

In draft mode, text carries invisible characters. Where the CSS uses negative letter spacing, or the text sits in a `<Balancer>` component, they can make a heading much wider than it really is.[^6] Visitors never see this. Measure published pages in a private window.
