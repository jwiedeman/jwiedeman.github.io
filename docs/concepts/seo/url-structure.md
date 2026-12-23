---
title: "URL structure"
group: "Page elements"
order: 5
summary: "How to choose URLs that search engines can crawl, which patterns cause trouble, and when an ugly URL is best left alone."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/url-structure
    quotes:
      - "When possible, use readable words rather than long ID numbers in your URLs."
      - "we recommend using hyphens (-) instead of underscores (_) to separate words in your URLs"
      - "underscores are commonly used for denoting concepts that should be kept together"
      - "Google treats both /APPLE and /apple as distinct URLs with their own content"
      - "convert all text to the same case"
      - "Don't use fragments to change the content of a page, as Google Search generally doesn't support URL fragments."
      - "an equal sign (=) to separate key-value pairs and add additional parameters with an ampersand (&)"
      - "trimming unnecessary parameters (meaning, parameters that don't change the content)"
      - "characters in the non-ASCII range should be percent encoded"
      - "Use words in your audience's language in the URL"
      - "the number of URLs (views of data) in the sites explodes"
      - "avoid the use of session IDs in URLs and consider using cookies instead"
      - "may lead to bogus URLs"
      - "To fix, use root-relative URLs in your links (instead of parent-relative)."
      - "If your site has an infinite calendar, add a nofollow attribute to links to dynamically created future calendar pages."
      - "Consider using a robots.txt file to block Googlebot's access to these problematic URLs."
  - url: https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure
    quotes:
      - "Google generally doesn't look at the structure of URLs to work out the structure of a site."
  - url: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
    quotes:
      - "Google can learn this information and crawl the different directories at different frequencies."
      - "If you have more than a few thousand URLs on your site"
      - "Parts of the URL can be displayed in search results as breadcrumbs"
      - "search engines will likely understand your pages as they are right now, regardless of how your site is organized"
      - "the keywords in the name of the domain (or URL path) alone have hardly any effect beyond appearing in breadcrumbs"
  - url: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
    quotes:
      - "Keep the redirects for as long as possible, generally at least 1 year."
      - "the visibility of your content in Search may fluctuate temporarily during the move"
---

Use short, readable words separated by hyphens, in one letter case, and give each page a single address:

```
https://example.com/jackets/waxed-trail-jacket
```

That is for new pages. If an old URL works, its look alone is rarely a reason to change it. Google says search engines will likely understand your pages however the site is organized,[^3] and [every change needs a redirect](#change-a-url-only-for-a-reason).

## Rules that prevent real problems

These come from Google's own requirements and advice:[^1]

| Rule | Why |
|---|---|
| Pick one letter case | `/Apple` and `/apple` are two URLs to Google |
| Hyphens, not underscores | Underscores are read as joining words together |
| No content behind `#` | Google generally does not support fragments that change the content |
| Parameters as `?key=value&key=value` | Brackets, colons and other home-made separators are not recommended |
| Words in the reader's language | Percent-encode non-ASCII characters in the `href` |
| Words, not long ID numbers | People can tell what the page is |

Readable URLs also show up in results, where Google can display parts of the address as breadcrumbs.[^3]

## Folders are not hierarchy

A deep path does not make a page unimportant, and a short one does not promote it. Google generally works out the structure of a site from the links between pages, not from the URLs.[^2] To raise a page, add [internal links](doc:concepts/seo/internal-linking) to it.

Folders do help in one way. On sites with more than a few thousand URLs, Google can learn how often each directory changes and crawl it accordingly.[^3] Keeping fast-changing offers apart from policies that never change is reasonable. They also make reports easier to filter.

## Stop one page from having a thousand addresses

The costly URL faults are the ones that multiply. Google lists the common sources:[^1]

- **Filters that combine.** Each extra filter multiplies the number of addresses for the same items. See [faceted navigation](doc:concepts/seo/faceted-navigation-seo).
- **Session IDs, referral codes and sort orders** in the query string. Keep sessions in a cookie, and drop parameters that do not change the content.
- **Calendars without an end.** Add `nofollow` to links to generated future dates.
- **Relative links such as `../../category/stuff`.** Placed on the wrong page, they lead to addresses that never existed, without end if the server does not answer those with an error status. Start links with `/` instead.

Google suggests blocking such URLs in [robots.txt](doc:concepts/seo/robots-txt).[^1] For a few duplicates, a [canonical tag](doc:concepts/seo/canonical-issues) is the gentler tool, because the page has to stay crawlable for the tag to be read.

## Change a URL only for a reason

Good reasons are a merger of two sites, a new domain, or addresses that produce duplicates. "Our keyword is not in it" is not worth the cost: Google says that keywords in the path have hardly any effect on ranking.[^3]

If you do change one, redirect the old address permanently to its exact replacement and update your own links. Google advises keeping redirects for at least a year, and warns that visibility may fluctuate during a site move.[^4] Avoid adding a new redirect on top of an old one: see [redirect chains](doc:concepts/seo/redirect-chains).

Leave dates and prices out of new addresses. A guide at `/best-laptops-2026` needs either a redirect or a misleading URL in January.
