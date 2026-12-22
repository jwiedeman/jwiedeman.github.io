---
title: "Missing meta tags"
group: "Page elements"
order: 4
summary: "Which meta tags matter when they are missing, which ones Google ignores, and how to find the gaps across a site."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/special-tags
    quotes:
      - "In some situations, this description is used in the snippet shown in search results."
      - "The default values are index, follow and don't need to be specified."
      - "Presence of this tag indicates to Google that the page is mobile friendly."
      - "The meta-keyword tag is not used by Google Search, and it has no effect on indexing and ranking at all."
      - "Google will ignore meta tags that it doesn't support"
      - "We recommend that you avoid using JavaScript to inject or change meta tags whenever possible"
      - "To check the meta tags and attributes on your pages, use the URL Inspection Tool."
      - "the head section must be valid HTML"
      - "the more restrictive tag applies"
  - url: https://developers.google.com/search/docs/appearance/title-link
    quotes:
      - "Make sure every page on your site has a title specified in the <title> element."
      - "Other content that's large and prominent through the use of style treatments"
      - "Content in og:title meta tags"
  - url: https://developers.google.com/search/docs/appearance/snippet
    quotes:
      - "Snippets are automatically created from page content."
  - url: https://developer.chrome.com/docs/lighthouse/seo/meta-description
    quotes:
      - "Your page doesn't have a <meta name=description> element."
      - "The content attribute of the <meta name=description> element is empty."
  - url: https://html.spec.whatwg.org/multipage/semantics.html
    quotes:
      - "of which exactly one is a title element and no more than one is a base element"
  - url: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
    quotes:
      - "Do not show this page, media, or resource in search results."
      - "will respect robots meta tags in the body section of an HTML document as well"
  - url: https://developers.google.com/search/docs/crawling-indexing/valid-page-metadata
    quotes:
      - "Once Google detects one of these invalid elements, it assumes the end of the <head> element and stops reading any further elements in the <head> element"
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/core/config/default-config.js
    quotes:
      - "{id: 'is-crawlable', weight: 93 / 23, group: 'seo-crawl'}"
      - "Should be at least 31% of the score, such that this audit failing"
      - "{id: 'meta-description', weight: 1, group: 'seo-content'}"
---

Only one missing tag in the usual audit needs fixing on every page: the title. The others have a default that is often fine.

| Missing | What happens | Priority |
|---|---|---|
| `<title>` | Google makes up a title from headings, prominent text and links.[^2] The HTML standard normally requires one[^5] | Fix every page. See [title tags](doc:concepts/seo/meta-title-length) |
| `description` | Google builds the snippet from the page,[^3] as it often does anyway | Fix the home page and top landing pages. See [meta descriptions](doc:concepts/seo/meta-description-length) |
| `viewport` | Google loses its sign that the page is mobile friendly,[^1] and the page may be unreadable on a phone | Fix the template once |
| `robots` | Nothing. The default is `index, follow`[^1] | Leave it out |
| `keywords` | Nothing. It has no effect on indexing or ranking in Google[^1] | Leave it out |
| `og:` tags | Google loses `og:title` as one of its sources for the title.[^2] Shared links may preview badly on social networks | See [Open Graph](doc:concepts/social-sharing/open-graph) |

Google ignores meta tags that it does not support.[^1] `author` and `revisit-after` are not on its list, so an audit that reports them missing is not telling you anything about Google.

## A tag you should not have is worse

A missing `robots` tag is harmless. An unwanted `noindex`, left over from a staging site, takes the page out of search results.[^6] If a theme and a plugin print different robots rules, the more restrictive one applies.[^1] Look for this before counting missing descriptions.

## Find the gaps

1. Crawl the site with a tool that lists the title, description and robots value of every page.
2. Group the blanks by template. A hundred product pages with no description are one fault, not a hundred.
3. Open one page per group in Search Console's URL Inspection tool, which Google recommends for checking the tags on a page.[^1]

Lighthouse checks one page at a time. It flags a missing or empty description.[^4] In its current source code, a page blocked from indexing costs at least 31% of the SEO score, and every other scored check, the description included, has the same small weight.[^8] A missing description therefore costs as many points as a missing title, although the title matters far more.

## The tag is in the page, but the tool says it is missing

**It is added by JavaScript.** "View source" and simple crawlers see only the HTML that the server sent. Google advises against adding or changing meta tags with JavaScript where you can avoid it, and thorough testing where you cannot.[^1] Print them on the server. A tag manager is the wrong place for them.

**The `<head>` ended early.** Google asks for valid HTML in the head so that it can be read reliably.[^1] When it meets an element that does not belong there, such as an `<iframe>` or `<img>` pasted in with a tracking snippet, it assumes that the head has ended and reads nothing after it there.[^7] The robots tag is an exception, because Google also respects it in the body.[^6] Move such snippets to the body. In the browser's Elements panel, check that your tags are still inside `<head>`.
