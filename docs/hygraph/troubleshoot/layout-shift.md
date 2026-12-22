---
title: Layout shift (CLS)
summary: Why images and Rich Text from Hygraph make a page jump, and which fields to add to the query.
status: proven
checked: 2026-12-22
sources:
  - url: https://hygraph.com/docs/api-reference/schema/system-fields
    quotes:
      - "The height of the file (for images only)."
      - "The width of the file (for images only)."
  - url: https://hygraph.com/docs/api-reference/assets/transformations
    quotes:
      - "Resizes the image to fit within the specified parameters without distorting, cropping, or changing the aspect ratio."
      - "Resizes the image to fit the specified parameters exactly by removing any parts of the image that don't fit within the boundaries."
      - "The default value for this parameter is clip."
  - url: https://raw.githubusercontent.com/hygraph/rich-text/main/packages/react-renderer/README.md
    quotes:
      - "`id`, `mimeType` and `url` are required in your `Asset` query."
      - "References are required on the `RichText` component to render embed assets."
  - url: https://raw.githubusercontent.com/hygraph/rich-text/main/packages/react-renderer/src/elements/Image.tsx
    quotes:
      - "{...(shouldIncludeWidth && { width })}"
      - "loading=\"lazy\""
  - url: https://raw.githubusercontent.com/hygraph/rich-text/main/packages/react-renderer/src/elements/Video.tsx
    quotes:
      - "height={height || '100%'}"
  - url: https://raw.githubusercontent.com/hygraph/rich-text/main/packages/react-renderer/src/elements/IFrame.tsx
    quotes:
      - "paddingTop: '56.25%'"
  - url: https://hygraph.com/docs/api-reference/content-api/rich-text-field.md
    quotes:
      - "A block embed is returned as `div`"
      - "The `HTML` response will return `gcms-embed-type` and `gcms-embed-id` data attributes for the embedded types."
      - "You should use the `references` field when querying `JSON` to get the URL"
  - url: https://hygraph.com/docs/developer-guides/visual-editing/click-to-edit
    quotes:
      - "Applies live field changes to the preview as the editor types. Defaults to false."
order: 4
---

Hygraph stores the size of every image, but sends it only if the query asks. A jump usually means that `width` and `height` are missing. Fonts, banners and ads are covered in [layout shift](doc:concepts/web-performance/cls).

## Images in their own field

Add both fields wherever you ask for an image address:[^1]

```graphql
coverImage {
  url(transformation: { image: { resize: { width: 1200 } } })
  width
  height
}
```

They describe the file, not the resized copy.[^1] That is fine with the default resize mode, `clip`, which keeps the proportions.[^2] Put the two numbers on the `<img>` tag and `height: auto` in the CSS, and the browser holds the right space.

With `fit: crop`, the picture is cut to exactly the size you asked for.[^2] Use the numbers from your transformation instead, or the space has the wrong shape.

## Images inside Rich Text

This is the easy one to miss. Hygraph's React renderer needs the embedded files listed under `references`. Its instructions ask for `id`, `mimeType` and `url`,[^3] and the image appears with only those. But the renderer sets `width` and `height` only when it receives them.[^4] Add both:

```graphql
content {
  json
  references {
    ... on Asset {
      id
      url
      mimeType
      width
      height
    }
  }
}
```

The renderer also loads every image late.[^4] Without a size, each one pushes the text down as the reader scrolls to it.

Both queries on this page follow Hygraph's reference and were not run against a live project.

Embedded files behave differently by type:

| Type | Space held by the React renderer |
|---|---|
| Image | Only with `width` and `height` |
| Video | None. Both are set to `100%`,[^5] because Hygraph has sizes for images only[^1] |
| Iframe | Always, at 16:9.[^6] A form or map of another shape gets the wrong box |

For a video, or an iframe that is not 16:9, pass your own renderer with the right shape.

## Rich Text as HTML

If you use the `html` version of a field, an embedded image is not in it. Hygraph returns a `div` that carries only the type and ID of the embed.[^7] If a script in the browser fills it in, everything below moves. Use `json` with `references` and build the image on the server.

## It only happens in preview

Hygraph's Click to Edit package can update the page while an editor types. That is off by default.[^8] If your team turned it on, text will move in the preview, and visitors will never see it. Measure on the public site.
