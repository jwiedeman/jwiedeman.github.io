---
title: Layout shift (CLS)
summary: Contentful gives you every image's width and height, but its Rich Text renderers do not use them. Ask for the size, and write your own renderer for embedded images.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/content-delivery/includes-links.md
    quotes:
      - '"details": { "size": 102400, "image": { "width": 1920, "height": 1080 } }'
      - '"url": "//images.ctfassets.net/space_id/image-1/token/hero.jpg"'
  - url: https://github.com/contentful/template-blog-webapp-nextjs/blob/main/src/lib/graphql/imageFields.graphql
    quotes:
      - "title description width height url contentType"
  - url: https://github.com/contentful/contentful.js/blob/master/lib/types/asset.ts
    quotes:
      - "image?: { width: number height: number }"
  - url: https://github.com/contentful/rich-text/blob/master/packages/rich-text-html-renderer/src/index.ts
    quotes:
      - 'return `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(imgDescription)}" loading="lazy" />`;'
      - "(node: Block | Inline, next: Next): string;"
  - url: https://github.com/contentful/rich-text/blob/master/packages/rich-text-react-renderer/src/util/nodeListToReactComponents.tsx
    quotes:
      - "if (!node.nodeType || !renderNode[node.nodeType]) { return <>{children}</>; }"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/images/overview.md
    quotes:
      - "Set width (height auto-scales)"
      - "Resize to fill dimensions, crop overflow"
      - "Resize to fit within dimensions, pad remaining space with background color"
  - url: https://nextjs.org/docs/app/api-reference/components/image
    quotes:
      - "infer the correct aspect ratio used by browsers to reserve space for the image and avoid layout shift during loading"
  - url: https://github.com/contentful/live-preview/blob/main/README.md
    quotes:
      - "Live updates allow you to make changes in your editor and see the updates in real time."
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/graphql/overview.md
    quotes:
      - "Rich text fields return a `json` property containing the document"
      - "block { sys { id } url title }"
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. On a Contentful site the usual cause is an image printed without its size, although Contentful supplies the size with every image.

## Use the size Contentful gives you

In the REST API it is in `fields.file.details.image`, as `width` and `height`.[^1] In GraphQL you get it only if you ask, so add both fields to every image query:[^2]

```graphql
heroImage { url title description width height }
```

Pass both to the `<img>` tag or to your framework's image component. They set the shape of the reserved space, not the size on screen, which stays with your CSS.[^7]

If you resize with `w` alone, Contentful scales the height with it, so the original numbers still give the right shape. If you set both `w` and `h` with `fit=fill` or `fit=pad`, the picture takes the new shape.[^6] Print those two numbers instead.

`details.image` is optional.[^3] A PDF or video uploaded as an asset has none, so check before you read it.

## Images inside Rich Text

This is the case that gets missed, because a package writes the HTML:

- `@contentful/rich-text-html-renderer` prints an embedded image with `src`, `alt` and `loading="lazy"`, and no width or height.[^4] Every one can shift the text below it.
- `@contentful/rich-text-react-renderer` has no default for embedded images and prints nothing.[^5] The renderer you add decides.

For React, with entries fetched through `contentful.js`:

```jsx
import { BLOCKS } from '@contentful/rich-text-types';
import { documentToReactComponents } from '@contentful/rich-text-react-renderer';

const options = {
  renderNode: {
    [BLOCKS.EMBEDDED_ASSET]: (node) => {
      const { file, description } = node.data.target.fields ?? {};
      const size = file?.details?.image;
      if (!size) return null;
      return (
        <img
          src={`https:${file.url}?w=800&fm=webp`}
          width={size.width}
          height={size.height}
          alt={description ?? ''}
          loading="lazy"
          style={{ maxWidth: '100%', height: 'auto' }}
        />
      );
    },
  },
};

export const Body = ({ document }) => documentToReactComponents(document, options);
```

We have not run this against a live space. The HTML renderer takes a `renderNode` option too, where the function returns a string.[^4]

With GraphQL, `node.data.target` holds only an ID. The images come separately, under `links.assets.block`.[^9] Ask for `width` and `height` there and look each one up by ID.

## Embedded entries

A video, form or product card embedded as an entry has no size in Contentful. If its component fills itself in the browser, reserve the space with `min-height` or `aspect-ratio` in your CSS. If editors can pick a format, add a field for the ratio, so that the space is known before the content loads.

## Do not measure in live preview

Live preview redraws the page while someone types.[^8] Those shifts reach editors only. Measure the public address in a private window.
