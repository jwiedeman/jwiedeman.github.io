---
title: "Page titles"
group: "Reading and content"
order: 5
summary: "What a page title has to do for screen reader users, and how to update it in a single-page app."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "Web pages have titles that describe topic or purpose."
  - url: https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html
    quotes:
      - "Titles identify the current location without requiring users to read or interpret page content."
      - "People with visual disabilities will benefit from being able to differentiate content when multiple web pages are open."
      - "the title of the page should also be changed dynamically to reflect the content or topic of the current view"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/general/G88
    quotes:
      - "The title of the web page first identifies the topic of the page"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F25
    quotes:
      - "A site generated using templates includes the same title for each page on the site."
      - "Filenames that are not descriptive in their own right"
  - url: https://html.spec.whatwg.org/multipage/semantics.html
    quotes:
      - "The document's title is often different from its first heading, since the first heading does not have to stand alone when taken out of context."
      - "There must be no more than one title element per document."
  - url: https://webaim.org/techniques/skipnav/
    quotes:
      - "focus management may be necessary to ensure that keyboard focus is set on content elements when they are presented"
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure each HTML document contains a non-empty &lt;title&gt; element"
---

Put what is particular to the page first and the site name last:[^3]

```html
<title>Return an order - Help - Acme</title>
```

The title lets people tell where they are without reading the page, and tell open tabs apart.[^2] A title that opens with the company name makes every tab of the site start the same. WCAG 2.4.2 (Level A) requires a title that describes the topic or purpose.[^1]

## What fails

A title that exists can still fail. The W3C lists these:[^4]

- A default such as "Untitled Document"
- A file name such as `report.html`
- One title shared by every page a template produces

A scanner catches only the empty or missing title.[^7] To find the third kind, crawl the site and sort by title.

The title does not have to match the `<h1>`. It is read on its own, in a history list or a search result, so it often needs more words than the heading.[^5] Use one `<title>` per page.[^5]

## Titles that change with the state of the page

Put the state in the title when it changes what the person should do next. The state goes first, for the same reason that the topic does:

| Page | Title |
|---|---|
| Form sent back with mistakes | Error: Delivery address - Checkout - Acme |
| Step in a process | Payment (step 3 of 4) - Checkout - Acme |
| Search results | "wool socks", 48 results - Acme |

## Single-page apps

When a script swaps the view without loading a new page, the title has to change too.[^2] Nothing does that unless the router or your code does. Move focus to the new content as well, or a keyboard user stays on the link they pressed.[^6]

```js
function afterRouteChange(title) {
  document.title = `${title} - Acme`;
  const h1 = document.querySelector('main h1');
  h1.setAttribute('tabindex', '-1'); // focusable from script, not a Tab stop
  h1.focus();
}
```

Call it after the new content is in the page. Set the title before your analytics sends the page view, or it records the old one. See [tracking in single-page apps](doc:concepts/tracking/spa-tracking).

For length and how titles appear in search results, see [title length](doc:concepts/seo/meta-title-length).
