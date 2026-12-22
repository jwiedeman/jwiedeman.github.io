---
title: Events not firing
summary: Four causes that come from Tina itself. The editor swallows clicks, rich text shows scripts as text, a component has no renderer, or a tag ID is still waiting for a build.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/tinacms/tinacms/blob/main/packages/tinacms/src/react.tsx
    quotes:
      - "document.addEventListener('click', mouseDownHandler, true);"
      - "e.preventDefault(); e.stopPropagation();"
      - "if (quickEditEnabled) {"
  - url: https://github.com/tinacms/tinacms/blob/main/packages/@tinacms/mdx/src/parse/mdx.ts
    quotes:
      - "type: node.type === 'mdxJsxFlowElement' ? 'html' : 'html_inline',"
      - "if (!template) {"
  - url: https://github.com/tinacms/tinacms/blob/main/packages/tinacms/src/rich-text/index.tsx
    quotes:
      - "case 'html': case 'html_inline':"
      - "return child.value;"
      - "No component provided for"
  - url: https://tina.io/docs/reference/types/rendering-markdown
    quotes:
      - "you need to register each element as a template in your TinaCMS schema"
      - "The key should match the templates name property."
  - url: https://tina.io/docs/features/data-fetching
    quotes:
      - "SSG sites pre-build all pages at deployment time"
  - url: https://tina.io/docs/tinacloud/overview
    quotes:
      - "TinaCMS's build process will only pickup .env files (not .env.local or .env.development)"
  - url: https://tina.io/docs/reference/config
    quotes:
      - "will be undefined"
      - "setting it afterwards has no effect"
order: 2
---

Tina serves no pages to visitors, so most missing events have a cause in the front end or the tag. [Events not firing](doc:concepts/tracking/events-not-firing) covers those. The causes below belong to Tina.

First, open the page in its own tab, outside `/admin`. If the event works there, nothing is wrong for visitors.

## Clicks do nothing inside the editor

On a React page with visual editing, Tina listens for every click before your components do, as long as click-to-edit is on. If the element, or anything around it, carries a `data-tina-field` marker, Tina cancels the click and selects the field instead.[^1] A click handler on the element never runs, and a tag manager's click trigger may miss it too.

Test clicks in a normal tab. If your scripts [check for the frame](doc:tinacms/setup/add-scripts#visual-editing-runs-your-scripts), as they should, no event of any kind fires in the editor.

## A script pasted into rich text

A `<script>` in an MDX body does not run. Tina turns any tag that is not in the field's templates into a piece of HTML text,[^2] and `TinaMarkdown` in React prints that text on the page.[^3] The visitor sees the code. We read this in the source and did not test every version.

Put the script in the layout. For something that belongs in one article, such as a form or a video, make it a component.

## A component that shows no content

A custom component is registered twice: as a template in the schema, and as a renderer passed to `TinaMarkdown`. The names must match.[^4] If the second is missing, a React page prints "No component provided for" and the name,[^3] and any tracking inside the component is missing with it. Search the built site for that phrase after you add a template.

## The tag ID is empty or old

- **It is stored as content.** Static pages are built at deployment,[^5] so a new ID shows only after a build. Check the page source for the old value.
- **It is in `.env.local`.** Of the env files, Tina's build reads only `.env`.[^6] If `tina/config.ts` or a field component uses the variable, it comes out undefined.
- **It lacks a public prefix.** Code in the editor sees only variables that start with `TINA_PUBLIC_` or `NEXT_PUBLIC_`, apart from a couple of built-in ones, and only if they were set when the build ran.[^7]
