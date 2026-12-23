---
title: Layout shift (CLS)
summary: Tina stores an image as an address with no width or height, and its rich-text renderers print it that way. Record the size yourself or fix the shape in CSS.
status: proven
checked: 2026-12-22
sources:
  - url: https://tina.io/docs/reference/types/image
    quotes:
      - "A dedicated file input that stores the URL or path of an uploaded image."
  - url: https://github.com/tinacms/tinacms/blob/main/packages/tinacms/src/rich-text/index.tsx
    quotes:
      - "return <img src={sanitizeUrl(child.url)} alt={child.alt} />;"
      - "img?: { url: string; caption?: string; alt?: string };"
  - url: https://github.com/tinacms/tinacms/blob/main/packages/@tinacms/astro/src/ImageNode.astro
    quotes:
      - "<img src={sanitizeImageSrc(node.url)} alt={node.alt ?? ''} />"
  - url: https://tina.io/docs/reference/types/rendering-markdown
    quotes:
      - "The <TinaMarkdown> component takes a components field"
  - url: https://nextjs.org/docs/app/api-reference/components/image
    quotes:
      - "Since Next.js does not have access to remote files during the build process, you'll need to provide the width, height and optional blurDataURL props manually."
  - url: https://tina.io/docs/contextual-editing/react
    quotes:
      - "In production, this hook will only pass through its initial data value."
  - url: https://github.com/tinacms/tinacms/blob/main/packages/@tinacms/bridge/src/quick-edit-css.ts
    quotes:
      - "outline: 2px dashed rgba(34,150,254,0.5);"
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. On a Tina site, look at images first, because Tina never tells your page how big they are.

## Image fields

An image field stores an address and nothing else.[^1] There is no width or height to query, and Next.js cannot measure a remote file at build time either.[^5] You have two choices.

**Fix the shape in CSS** when the design calls for one shape anyway, as with cards and page headers:

```css
.card img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
```

**Store the size** when shapes vary. Group the image with two number fields in the schema, and pass them to the `<img>` tag:

```ts
{
  type: 'object',
  name: 'hero',
  label: 'Hero image',
  fields: [
    { type: 'image', name: 'src', label: 'Image' },
    { type: 'number', name: 'width', label: 'Width in pixels' },
    { type: 'number', name: 'height', label: 'Height in pixels' },
  ],
}
```

Editors have to type the numbers, and will sometimes get them wrong. If your images are in the repository, a build script that reads the files is more reliable.

## Images inside rich text

`TinaMarkdown` prints a plain `<img>` with an address and alt text, and no size. The React version[^2] and the Astro version[^3] both do this. Replace the image through the `components` prop.[^4] In React, yours receives `url`, `alt` and `caption`:[^2]

```tsx
import type { Components } from 'tinacms/dist/rich-text';

const components: Components<{}> = {
  img: ({ url, alt, caption }) => (
    <figure>
      <img src={url} alt={alt || ''} className="body-image" loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  ),
};
```

The prop is `url`, not `src`. Code copied from another Markdown library prints a broken image here. Give `.body-image` a fixed `aspect-ratio` with `object-fit: contain`, so that odd shapes get empty space at the sides and are not cropped. We have not run these samples against a live project.

## What is not the cause

`useTina` does not move the page for visitors. It returns the data it was given.[^6] Movement you see inside `/admin` is the page being redrawn as you type, and the dashed frames there are outlines,[^7] which take up no space. Measure on the public address.
