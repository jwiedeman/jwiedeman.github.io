---
title: "Meta description length"
group: "Page elements"
order: 2
summary: "How long a meta description should be: Google sets no limit, and SEO tools estimate that it cuts the text at about 155 to 160 characters on desktop. Plus how to control the snippet."
status: proven
checked: 2026-12-30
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
  - url: https://yoast.com/meta-descriptions/
    quotes:
      - "In it, you can use roughly 155 characters to describe what your page is about. On mobile devices, truncation happens around 120 characters."
  - url: https://moz.com/learn/seo/meta-description
    quotes:
      - "The ideal length of a meta description is 120–160 characters."
      - "or around 680 pixels"
  - url: https://www.sistrix.com/ask-sistrix/onpage-optimisation/meta-description/
    quotes:
      - "The maximum length of a meta description is 990 pixels (desktop) and 1,300 pixels (mobile). This corresponds to around 165 and 118 characters."
  - url: https://ahrefs.com/blog/meta-description-study/
    quotes:
      - "we compared hardcoded meta descriptions with the actual Google desktop snippets for 20,000 keywords"
      - "Google rewrote 61.46% of meta descriptions that were too long and 63.69% of the rest."
      - "Updated: October 9, 2020"
  - url: https://moz.com/blog/how-long-should-your-meta-description-be-2018
    quotes:
      - "The bulk of these snippets are being cut off in the 275–350 character range."
      - "I think 300 characters is a pretty safe bet"
      - "December 19, 2017"
      - "As of mid-May 2018, Google has reverted back to shorter display snippets."
      - "most meta descriptions are being cut off in the previous range of about 155-160 characters"
  - url: https://yoast.com/shorter-meta-descriptions/
    quotes:
      - "the snippets are now back to their old length (between 150 and 170 characters)"
      - "There is no fixed length for snippets. Length varies based on what our systems deem to be most useful."
      - "It has now gone back to what it was: about 155 characters."
      - "(@dannysullivan) May 14, 2018"
---

Google sets no maximum length for a meta description, but it cuts the text it shows to fit the device.[^1] SEO tools put the cut at about 155 to 160 characters on a desktop[^5][^9] and about 120 on a phone.[^5] So put the main fact in the first 120 characters and do not pad the rest.

The description is a suggestion for the text under your link in search results:

```html
<meta name="description" content="Waxed cotton trail jacket in seven sizes. Repairs are free for five years. Ships from Portland in two days.">
```

Google builds that text, the snippet, mainly from the page itself. It uses your description when it might describe the page more accurately than the page's own words.[^1] The same page can show different snippets for different searches,[^1] so seeing other text in one search does not mean that the tag is broken.

The description does not affect ranking. Google said so in 2009, in its post about the keywords tag.[^2] What it can change is whether people choose your result.

## There is no character limit

The limits built into SEO tools are estimates of where Google's cut falls:

| Source | Desktop | Phone |
|---|---|---|
| Yoast[^5] | About 155 characters | About 120 characters |
| Moz[^6] | 120 to 160 characters, or about 680 pixels | No separate figure |
| Sistrix[^7] | 990 pixels, about 165 characters | 1,300 pixels, about 118 characters |

Their pixel figures do not agree, which is one more reason not to write to an exact number. At roughly six characters a word, spaces included, 155 characters is about 25 English words.

Treat a "too long" warning as a reminder to put the main fact in the first sentence, not as a fault to fix on every page. In a 2020 Ahrefs study of 20,000 keywords, Google replaced 61% of the descriptions that were too long and 64% of the others, so staying under the limit did not make Google keep them.[^8]

### Why older guides say 300 characters

Google showed longer snippets for about six months. In December 2017 Moz measured most cuts at 275 to 350 characters and suggested writing up to 300.[^9] In May 2018 Google's Danny Sullivan confirmed that snippets were shorter again, and said that there is no fixed length. Yoast then reported 150 to 170 characters and went back to advising 155.[^10] Advice to write 300 or 320 characters dates from that period.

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
