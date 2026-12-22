---
title: Layout shift (CLS)
summary: The image field records width and height. Shift comes from not asking for them, from a fault in the Cloudinary field, from phone photos stored sideways, and from images inside document fields.
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/fields-media-multipart/src/image/index.ts
    quotes:
      - 'width: g.field({ type: g.nonNull(g.Int) }), height: g.field({ type: g.nonNull(g.Int) }),'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/cloudinary/src/index.ts
    quotes:
      - 'width: val?._meta.width, height: val?._meta.width,'
      - 'transformation: g.arg({ type: CloudinaryImageFormat })'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/fields-media-multipart/src/file/index.ts
    quotes:
      - 'filename: g.field({ type: g.nonNull(g.String) }), filesize: g.field({ type: g.nonNull(g.Int) }), url: g.field({ type: g.nonNull(g.String) }), },'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/fields-media-multipart/src/image/utils.ts
    quotes:
      - "SUPPORTED_IMAGE_EXTENSIONS = ['jpg', 'png', 'webp', 'gif']"
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/fields-media-multipart/src/image/internal-utils.ts
    quotes:
      - 'return { width: result.width, height: result.height, extension: type, }'
  - url: https://unpkg.com/image-size@2.3.0/dist/esm/types/jpg.js
    quotes:
      - 'return { height, orientation, width, }'
  - url: https://developer.mozilla.org/en-US/docs/Web/CSS/image-orientation
    quotes:
      - 'Default initial value. The EXIF information contained in the image is used to rotate the image appropriately.'
  - url: https://keystonejs.com/docs/guides/document-fields
    quotes:
      - 'Define your own custom editor blocks based on React Components'
      - 'they will be hydrated with this selection if hydrateRelationships: true is provided when fetching'
      - "selection: 'id name posts { title }'"
      - 'In both these cases the data.label and data.data values will be undefined'
  - url: https://unpkg.com/@keystone-6/cloudinary@11.0.0/dist/keystone-6-cloudinary.js
    quotes:
      - 'height: val === null || val === void 0 ? void 0 : val._meta.width'
order: 4
---

[CLS](doc:concepts/web-performance/cls) happens in your front end. Keystone's part is to supply the size of each image, and it does so for some fields and not for others.

## Ask for the size

The `image` field returns `width` and `height`,[^1] but only if your query names them:

```graphql
{
  posts(take: 10) {
    title
    hero { url width height }
  }
}
```

Put both on the `<img>` tag and let CSS set the displayed width with `height: auto`. The browser then reserves the right shape before the file arrives.

An image uploaded to a `file` field has no size, only a name, a file size and an address.[^3] That is where SVG files tend to end up, because the `image` field accepts only JPG, PNG, WebP and GIF.[^4] For those, add two `integer` fields for the size, or give the container a fixed `aspect-ratio`.

## Cloudinary images report the wrong height

The `cloudinaryImage` field also has `width` and `height`, but its code fills both with the width.[^2] Every image is reported as square, so a box built from those numbers is the wrong shape. The fault is also in the released package, version 11.0.0.[^9] We read the code and did not test it on a live project.

Do not use that `height`. Request a fixed size instead, with `width`, `height` and `crop: "fill"` in [`publicUrlTransformed`](doc:keystone/troubleshoot/slow-loading#images-come-out-at-the-size-they-went-in), and put the same two numbers on the `<img>` tag.

## Phone photos with the wrong shape

Phones often save a photo sideways with a note that says how to turn it. Keystone reads the size with the image-size library, which returns the stored width and height and the note separately.[^6] Keystone keeps the width and height and drops the note.[^5] Browsers do follow the note.[^7] A portrait photo can therefore be recorded as landscape, and the box you reserved is the wrong shape.

Save such photos upright before the upload, or turn them in your own upload step. We read this from the source code of both projects and did not test it on a live site.

## Images inside a document field

In a document field, images come from blocks you define.[^8] If a block points to an item in an image list, the document stores just the ID. Name the size in the block's `selection`, and ask for the document with `hydrateRelationships: true`:[^8]

```ts
image: fields.relationship({
  label: 'Image',
  listKey: 'Image',
  selection: 'alt file { url width height }',
}),
```

```graphql
{
  post(where: { slug: "example" }) {
    content { document(hydrateRelationships: true) }
  }
}
```

If the image item was deleted, or the visitor may not read that list, the block's data is `undefined`.[^8] Have the component render nothing in that case, not an empty frame.
