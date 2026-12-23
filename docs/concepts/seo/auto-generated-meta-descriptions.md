---
title: "Generated meta descriptions"
group: "Page elements"
order: 3
summary: "How to generate meta descriptions from templates or AI without publishing thousands of empty or false ones."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/snippet
    quotes:
      - "programmatic generation of the descriptions can be appropriate and are encouraged"
      - "Good descriptions are human-readable and diverse. Page-specific data is a good candidate for programmatic generation."
      - "Snippets are primarily created from the page content itself."
      - "use page-level descriptions everywhere else"
      - "uses a snippet from the specific news article"
  - url: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
    quotes:
      - "It is critical to manually factcheck and review all AI-generated content for accuracy and trustworthiness before publishing."
      - "This review also applies to metadata like <title> elements, meta description elements"
      - "AI-generated product data such as title and description attributes must be specified separately and labeled as AI-generated."
  - url: https://developers.google.com/search/docs/essentials/spam-policies
    quotes:
      - "many pages are generated for the primary purpose of manipulating search rankings and not helping users"
  - url: https://developer.chrome.com/docs/lighthouse/seo/meta-description
    quotes:
      - "The content attribute of the <meta name=description> element is empty."
      - "Lighthouse doesn't evaluate the quality of your description."
---

Google encourages generated descriptions for large, database-driven sites, where writing each one by hand is not possible. It asks that they be readable, varied and built from data specific to the page.[^1]

When there is too little data, leave the tag out. Google takes most snippets from the page content anyway,[^1] so a missing description costs less than a vague one repeated 10,000 times.

## Choose a source for each page type

| Page type | Good source |
|---|---|
| Product | Fields such as material, size range, price and warranty |
| Article | The editor's summary, or a sentence from the article |
| Location | Address, opening hours, services at that branch |
| Category | Number of items, main brands, price range |
| Home and top landing pages | [Written by hand](doc:concepts/seo/meta-description-length) |

Google's own example of a better news description is a snippet from that article, in place of one line shared by all of them.[^1] Do not blindly take the first 150 characters of the body. On many templates that is a byline, a breadcrumb or a cookie notice.

## Make the template refuse thin data

A template fails quietly: a missing field leaves "Made of , sizes to ." on the page. Build the text from the fields that exist, and return nothing if there are too few.

```js
function describe(p) {
  const facts = [
    p.material && `Made of ${p.material}`,
    p.sizes?.length > 1 && `sizes ${p.sizes[0]} to ${p.sizes.at(-1)}`,
    p.warranty && `${p.warranty} warranty`,
  ].filter(Boolean);
  if (!p.name || facts.length < 2) return null; // too little to say: leave the tag out
  const text = facts.join(', ');
  return `${p.name}. ${text[0].toUpperCase()}${text.slice(1)}.`;
}
```

For a jacket with all three fields, this gives "Trail jacket. Made of waxed cotton, sizes XS to XXL, 5-year warranty." With only a material it gives `null`. Escape the result for HTML when you print it, because one quotation mark in a product name can end the attribute early.

Prices and stock go stale in a search result until the page is crawled again. Leave them out if they change often.

## If a language model writes them

Google says to fact-check AI output by hand before publishing, and names titles and meta descriptions as part of that.[^2] A model asked for a persuasive line may invent free shipping or a guarantee. Give it only the page's own fields, tell it to add nothing, and store the result so that it can be reviewed and does not change on every build.

Descriptions alone are unlikely to be the problem under Google's rule on scaled content abuse. That rule concerns generating many pages mainly to manipulate rankings instead of helping people.[^3] Product feeds are stricter: Google Merchant Center requires AI-generated titles and descriptions to be supplied separately and labeled.[^2]

## Check before release

Generate the full set and sort it. Look for exact duplicates, the shortest and longest entries, and leftovers such as `undefined`, `null` or `{{`. Then read a random sample from each page type.

Do not rely on Lighthouse for this. It fails a page whose description is missing or empty, but does not judge the quality of the text.[^4]
