---
title: "Accessibility and search"
group: "Site health"
order: 9
summary: "Which accessibility fixes also change what Google can read, and which have no known effect on ranking."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.searchenginejournal.com/google-accessibility-not-a-direct-ranking-factor/443784/
    quotes:
      - "it's not something that we would pick up and use as a direct ranking factor when it comes to search"
      - "Featured Image: Screenshot from YouTube.com/GoogleSearchCentral, March 2022."
  - url: https://developers.google.com/search/docs/appearance/google-images
    quotes:
      - "Google uses alt text along with computer vision algorithms and the contents of the page to understand the subject matter of the image."
  - url: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
    quotes:
      - "Google can only crawl your link if it's an <a> HTML element"
      - "For images as links, Google uses the alt attribute of the img element as anchor text"
      - "This text tells people and Google something about the page you're linking to."
  - url: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
    quotes:
      - "Having your headings in semantic order is fantastic for screen readers, but from Google Search perspective, it doesn't matter if you're using them out of order."
      - "including the words inside the <title> element"
  - url: https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
    quotes:
      - "We don't use any code-level language information such as lang attributes, or the URL."
  - url: https://github.com/GoogleChrome/lighthouse/releases/tag/v12.0.0
    quotes:
      - "reflect the priorities of Google search in 2024"
      - "The tap-targets audit is no longer a priority for SEO and has been replaced with the target-size audit in accessibility."
  - url: https://developers.google.com/search/docs/essentials/spam-policies
    quotes:
      - "Text that's only accessible to screen readers and is intended to improve the experience for those using screen readers"
  - url: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
    quotes:
      - "While it's not required to have perfectly semantic HTML"
      - "inspecting the DOM structure, and interpreting the accessibility tree"
  - url: https://developer.mozilla.org/en-US/docs/Glossary/Accessibility_tree
    quotes:
      - "to provide a representation that can be understood by assistive technologies, such as screen readers"
---

Accessibility is not a direct ranking factor. Google's John Mueller said so in March 2022, as reported by Search Engine Journal, and left open that it might change.[^1] A few fixes do help search, because they give Google text or links it could not read before. Do the rest for the people who need them, and do not promise a client better rankings.

## Which fixes reach search

| Fix | For search |
|---|---|
| [Alt text](doc:concepts/accessibility/missing-alt-text) | Helps. Google uses it to understand the image[^2] |
| Alt text on an image that is a link | Helps. It serves as the link's anchor text[^3] |
| Real `<a href>` links in place of clickable `div`s | Helps. Google can generally crawl only those[^3] |
| [Link text that names its destination](doc:concepts/accessibility/link-purpose) | Helps. It tells Google about the page being linked to[^3] |
| [A `<title>` on every page](doc:concepts/accessibility/document-title) | Helps. It is one source for the title shown in results[^4] |
| [Headings in the right order](doc:concepts/accessibility/heading-structure) | Makes no difference to Google[^4] |
| [The `lang` attribute](doc:concepts/accessibility/language-attribute) | Not used. Google reads the language from the visible text[^5] |
| [Larger tap targets](doc:concepts/accessibility/touch-target-size) | No effect documented. Lighthouse dropped its tap target check from the SEO category in 2024 and put a target size check under accessibility[^6] |

This is not the order of urgency for people. A form without labels or a menu that cannot be reached by keyboard may lock someone out, whatever it does for search.

## Hidden text for screen readers is allowed

A "skip to content" link or a visually hidden label is not hidden-text spam. Google's spam policy names text meant only for screen readers as an accepted use.[^7] The exception depends on purpose, so do not fill those labels with keywords.

## AI search does not need perfect markup

Google says its generative AI features do not require perfectly semantic HTML. It also notes that browser agents, which act on a site for a user, may read the accessibility tree.[^8] Browsers build that tree for screen readers and other assistive technology,[^9] so a button with no name is a problem for both.
