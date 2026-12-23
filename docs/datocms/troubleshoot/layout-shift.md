---
title: Layout shift (CLS)
summary: Which DatoCMS image, video and preview settings make a page jump, including the image operations for which the API returns the wrong size.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.datocms.com/docs/content-delivery-api/images-and-videos
    quotes:
      - "In this object you can find pre-computed image attributes"
      - "our API cannot know the true dimensions of the transformed image beforehand"
      - "using those transformations will cause our API to return the incorrect image width and height"
      - "you must manually calculate and override them on your frontend instead"
  - url: https://github.com/datocms/react-datocms/blob/master/docs/image.md
    quotes:
      - "Holds the image position so your page doesn’t jump while images load"
      - "The minimum required properties for `data` are: `src`, `width` and `height`"
      - "the image will scale the dimensions down for smaller viewports, but maintain the original dimensions for larger viewports"
      - "the image will stretch both width and height to the dimensions of the parent element"
      - "Ensure the parent element has `position: relative` in their stylesheet."
      - "the image dimensions will not change as the viewport changes (no responsiveness)"
  - url: https://github.com/datocms/react-datocms/blob/master/docs/video-player.md
    quotes:
      - "Lazy loads the video component and the video to be played"
      - "the video height and width, when available in the `data` props, are used to set"
  - url: https://www.datocms.com/docs/content-modelling/external-video-field
    quotes:
      - "we'll fetch and store the thumbnail image, the title and the dimensions of the video"
  - url: https://www.datocms.com/docs/real-time-updates-api
    quotes:
      - "Live updates can also be pushed to regular visitors"
  - url: https://github.com/datocms/content-link/blob/main/README.md
    quotes:
      - "the zero-width characters can sometimes cause unexpected letter-spacing or text overflow"
      - "This attribute is only present when `stripStega` is `false` (the default)"
order: 4
---

DatoCMS knows the size of the images and videos you upload, so a jump usually means the front end did not ask for it or did not use it. Fonts, banners and ads are covered in [layout shift](doc:concepts/web-performance/cls).

## Images

Ask for `width` and `height` in the `responsiveImage` query. The API works them out for the crop you request.[^1]

```graphql
coverImage {
  responsiveImage(imgixParams: { fit: crop, w: 1200, h: 675, auto: format }) {
    src
    srcSet
    width
    height
    alt
    base64
  }
}
```

The image components in `react-datocms` hold the space from these values.[^2] With a plain `<img>`, set both attributes yourself and add `height: auto` in CSS.

### When the API returns the wrong size

For three kinds of image operation, `width` and `height` are wrong: `trim`, padding and rotation. The API cannot know the result in advance.[^1] Trimmed logos are the usual case. Work out the real size and override it:

```jsx
<Image data={{ ...logo.responsiveImage, width: 200, height: 80 }} />
```

If the logo differs per record, trim the file before you upload it instead.

### The component's layout setting

The `layout` option of `<Image />` decides what space is held:[^2]

| `layout` | Behavior |
|---|---|
| `intrinsic` (default) | Shrinks on small screens, never grows past the image's own width |
| `responsive` | Shrinks and grows with the space |
| `fixed` | Always the same size, so it can overflow a phone |
| `fill` | Takes the size of the parent, which needs `position: relative` and a height. Without a height, no space is held |

## Videos

DatoCMS's React video player loads late. It reserves the space only if the query includes the video's `width` and `height`.[^3] Without them the page moves when the player appears.

An external video field (YouTube, Vimeo or Facebook) stores the dimensions as well.[^4] Use them for the `aspect-ratio` of the box around the embed.

## Live updates

DatoCMS can push new content to ordinary visitors as well as to editors.[^5] Text that grows while someone reads moves everything below it, and that counts as a shift. On public pages, show a "new updates" button and insert the content on click.

## It only happens in preview

Visual editing puts invisible characters in the text, which can change letter spacing or make text overflow.[^6] Visitors do not get them, so do not redesign for it. DatoCMS marks the affected elements, and one rule in your preview styles fixes the spacing:

```css
[data-datocms-contains-stega] {
  letter-spacing: 0 !important;
}
```

Measure on the public site, not in draft mode.
