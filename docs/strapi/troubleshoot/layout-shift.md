---
title: Layout shift (CLS)
summary: "Strapi stores the width and height of every image, but its rich text fields and its own React renderer do not put them on the page."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/upload/server/src/services/upload.ts
    quotes:
      - '// Store width and height of the original image'
      - 'keep a constant hash and extension so the file url doesn''t change when the file is replaced'
  - url: https://docs.strapi.io/cms/api/rest/populate-select
    quotes:
      - 'does not populate any relations, media fields, components, or dynamic zones'
      - 'Combine fields and populate parameters to select specific fields on both the main entry and its relations.'
  - url: https://github.com/strapi/blocks-react-renderer/blob/v1.0.2/src/BlocksRenderer.tsx
    quotes:
      - 'image: (props) => <img src={props.image.url} alt={props.image.alternativeText || undefined} />'
      - 'width: number; height: number;'
  - url: https://github.com/strapi/blocks-react-renderer/blob/v1.0.2/README.md
    quotes:
      - 'You can provide your own React components to the renderer, both for blocks and modifier.'
      - 'image (receives `image`)'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/content-manager/admin/src/pages/EditView/components/FormInputs/Wysiwyg/utils/utils.ts
    quotes:
      - 'editor.current.replaceSelection(`![${file.alt}](${file.url})`);'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/content-manager/admin/src/pages/EditView/components/FormInputs/BlocksInput/Blocks/Image.tsx
    quotes:
      - '/** A Media Library asset as an image block stores it. */'
      - '''width'', ''height'', ''formats'','
  - url: https://docs.strapi.io/cms/features/media-library
    quotes:
      - 'Enabling this option will automatically rotate the image according to EXIF orientation tag. False'
      - 'Path to configure the feature: Settings > Global Settings > Media Library.'
  - url: https://sharp.pixelplumbing.com/api-input/
    quotes:
      - 'width: Number of pixels wide (EXIF orientation is not taken into consideration, see example below)'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/upload/server/src/services/image-manipulation.ts
    quotes:
      - 'const { width = null, height = null } = await getMetadata(file);'
      - 'import sharp, { type Metadata, type ResizeOptions, type SharpOptions } from ''sharp'';'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. Strapi draws no pages, so every shift happens in your front end. What Strapi contributes is the image data, and the size is easy to lose on the way. This page describes Strapi 5.67.0.

## Images in a media field

Strapi measures each image when it is uploaded and stores `width` and `height` with it.[^1] They reach your code only if you ask. A media field needs `populate`,[^2] and if you also trim the response with `fields`, as you should, name both:

```text
/api/articles?fields[0]=title&populate[cover][fields][0]=url&populate[cover][fields][1]=width&populate[cover][fields][2]=height&populate[cover][fields][3]=alternativeText
```

Put the two numbers on the `img` tag and set `height: auto` in CSS. The browser then reserves a box of the right shape at any screen width.

## Images in a Blocks field

Strapi's React package, `@strapi/blocks-react-renderer`, prints images with a `src` and an `alt` and nothing else.[^3] Every picture in an article therefore pushes the text down when it loads. The size is in the data the component receives,[^3] so replace the default image component:[^4]

```jsx
<BlocksRenderer
  content={article.body}
  blocks={{
    image: ({ image }) => (
      <img
        src={image.url}
        width={image.width}
        height={image.height}
        alt={image.alternativeText || ''}
        loading="lazy"
        style={{ maxWidth: '100%', height: 'auto' }}
      />
    ),
  }}
/>
```

This was read from version 1.0.2 of the package and not run.

The block keeps its own copy of the image's details from the moment it was inserted.[^6] If someone later replaces the file in the Media Library with one of a different shape, the address stays the same[^1] and the article still holds the old numbers. Remove the image from the article and insert it again.

## Images in a Markdown field

The Markdown editor inserts `![alt text](address)`.[^5] That format has no place for a size, so nothing in the response tells you the shape of the picture. You have three ways out:

- Use a Blocks field for new content types with long text.
- Look up the size while the page is built, by matching the address against the Media Library, and write it into the HTML.
- Give all article images one shape in CSS, with `aspect-ratio` and `object-fit`. This is the quickest, and it crops pictures that do not fit.

## Phone photos with the wrong shape

A phone often saves a photo unturned, with a note that says how to rotate it. Strapi reads the size with the sharp library,[^9] whose width and height ignore that note.[^8] The reserved box can then be landscape for a portrait picture, or the picture can appear on its side.

Turn on **Auto orientation** under **Settings > Global Settings > Media Library**. It is off by default.[^7] Upload affected photos again, because the setting acts at upload. This follows from the documentation of both products. We did not test it on a live project.

## Content fetched in the browser

If the page loads first and then asks Strapi for a banner or a dynamic zone, everything below moves when the answer arrives. Fetch anything near the top on the server or at build time. If that is impossible, reserve a fixed height for it.
