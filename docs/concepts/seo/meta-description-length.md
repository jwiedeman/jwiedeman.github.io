---
title: "Meta descriptions"
group: "Page elements"
order: 2
summary: "What the meta description does in Google, why it has no length limit, and how to control the snippet when Google ignores it."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/snippet
    quotes:
      - "Snippets are primarily created from the page content itself."
      - "if it might give users a more accurate description of the page than content taken directly from the page"
      - "Search might show different snippets for different searches"
      - "There's no limit on how long a meta description can be, but the snippet is truncated in Google Search results as needed, typically to fit the device width."
      - "at the very least, create a description for the critical URLs like your home page and popular pages"
      - "Identical or similar descriptions on every page of a site aren't helpful"
      - "product pages might have the key bits of information-price, age, manufacturer-scattered throughout a page"
      - "are less likely to be displayed as a snippet"
  - url: https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag
    quotes:
      - "still don't use the description meta tag in our ranking"
  - url: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
    quotes:
      - "Use a maximum of [number] characters as a textual snippet for this search result."
      - "will also limit how much of the content may be used as a direct input for AI Overviews and AI Mode"
      - "will also prevent the content from being used as a direct input for AI Overviews and AI Mode"
      - "Do not show a text snippet or video preview in the search results for this page."
      - "on an HTML-element level with the data-nosnippet HTML attribute on span, div, and section elements"
      - "the nosnippet rule will apply"
  - url: https://html.spec.whatwg.org/multipage/semantics.html
    quotes:
      - "There must not be more than one meta element where the name attribute value is an ASCII case-insensitive match for description per document."
---

A meta description is a suggestion for the text under your link in search results:

```html
<meta name="description" content="Waxed cotton trail jacket in seven sizes. Repairs are free for five years. Ships from Portland in two days.">
```

Google builds that text, the snippet, mainly from the page itself. It uses your description when it might describe the page more accurately than the page's own words.[^1] The same page can show different snippets for different searches,[^1] so seeing other text in one search does not mean that the tag is broken.

The description does not affect ranking. Google said so in 2009, in its post about the keywords tag.[^2] What it can change is whether people choose your result.

## There is no character limit

Google sets no maximum. It cuts the snippet where needed, typically to fit the width of the device.[^1] The limits built into SEO tools are estimates of where that cut falls. Treat a "too long" warning as a reminder to put the main fact in the first sentence, not as a fault to fix on every page.

## Write it for the pages that matter

If time is short, Google suggests starting with the home page and your most popular pages.[^1] For the rest of a large site, [generate descriptions](doc:concepts/seo/auto-generated-meta-descriptions) from page data.

- Give facts that a searcher needs in order to choose. Price, age and maker are often scattered around a product page, and the description can bring them together.[^1]
- Describe this page. The same text on every page does not help.[^1]
- Write phrases, not a keyword list. Google is less likely to show long strings of keywords.[^1]
- Use one tag per page. The HTML standard forbids a second,[^4] and a theme and an SEO plugin can each add their own.

## Control a snippet you do not like

Rewriting the description may change nothing, because Google can keep quoting the page. Find the quoted sentence on the page and improve it there. If it is text that should never be quoted, such as a cookie notice, mark it.

| Goal | Use |
|---|---|
| Keep one passage out | `data-nosnippet` on a `span`, `div` or `section`[^3] |
| Cap the length | `<meta name="robots" content="max-snippet:120">`, counted in characters[^3] |
| Show no text at all | `<meta name="robots" content="nosnippet">`[^3] |

The last two reach further than the search result. `max-snippet` also limits how much of the page can feed Google's AI Overviews and AI Mode, and `nosnippet` keeps the content out of them as a direct input.[^3] If a page has both, `nosnippet` wins.[^3]
