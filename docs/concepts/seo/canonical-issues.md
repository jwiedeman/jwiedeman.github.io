---
title: "Canonical tags"
group: "Crawling and indexing"
order: 6
terms: ["canonical tag", "canonical tags"]
summary: "How to name the preferred address of a page, why Google may choose another, and the mistakes that make it ignore or misuse the tag."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
    quotes:
      - "A strong signal that the specified URL should become canonical."
      - "A strong signal that the target of the redirect should become canonical."
      - "A weak signal that helps the URLs that are included in a sitemap become canonical."
      - "these methods can stack and thus become more effective when combined"
      - "The HTTPS page has an invalid SSL certificate."
      - "none of them are required; your site will likely do just fine without specifying a canonical preference"
      - "The rel=\"canonical\" link element is only accepted if it appears in the <head> section of the HTML"
      - "Even though relative paths are supported by Google, they can cause problems in the long run"
      - "Do include a rel=\"canonical\" link on the canonical page itself"
      - "using both methods at the same time is more error prone"
      - "make sure that JavaScript doesn't change the canonical link element"
      - "leave it out and only set it with JavaScript"
      - "or the best possible substitute language if a canonical page doesn't exist for the same language"
      - "make sure to specify a canonical page in the same language"
      - "because it will completely block the page from Search"
      - "Google prefers HTTPS pages over equivalent HTTP pages as canonical"
      - "Google supports this method for web search results only."
  - url: https://developers.google.com/search/docs/crawling-indexing/canonicalization
    quotes:
      - "indicating a canonical preference is a hint, not a rule"
  - url: https://www.rfc-editor.org/rfc/rfc6596.html
    quotes:
      - "MUST identify content that is either duplicative or a superset of the content"
      - "Specify only one canonical link relation for a resource."
      - "An IRI that returns an error code, such as a 4xx response"
      - "An IRI that also specifies a canonical link relation to an IRI other than itself."
      - "The source IRI of a permanent redirect"
  - url: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading
    quotes:
      - "Don't use the first page of a paginated sequence as the canonical page."
  - url: https://developers.google.com/search/docs/crawling-indexing/canonicalization-troubleshooting
    quotes:
      - "Even if you explicitly designate a canonical page, Google might choose a different canonical"
      - "Google might hold pages in a duplicate cluster for up to two weeks"
      - "inserts a cross-domain rel=\"canonical\" link annotation"
      - "Some content management systems (CMS) or CMS plugins can make incorrect use"
      - "since this feature is subject to quotas, reserve it for your most important URLs"
      - "A server may be misconfigured to return content from example.com"
  - url: https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult
    quotes:
      - "The URL of the page that Google selected as canonical."
      - "The URL that your page or site declares as canonical."
---

A canonical tag names the address you want search engines to show when the same content is available at several. For Google it is a hint, not a rule.[^2] Most sites do fine without one, because Google picks a version by itself.[^1] It earns its place when you care which version is picked, for example when tracking parameters create copies of a page.

```html
<link rel="canonical" href="https://www.example.com/dresses/green">
```

## How strong the signal is

Google ranks a redirect and the tag as strong signals and a listing in the sitemap as a weak one. They add up when they agree.[^1] So if nobody needs the duplicate address, [redirect it](doc:concepts/seo/redirect-chains). Use the tag when both addresses must keep working.

For a PDF or another file with no HTML head, send the same information as a header. Google uses it for web search results only.[^1]

```
Link: <https://www.example.com/guide.pdf>; rel="canonical"
```

## Rules for a tag that works

Google asks for these:[^1]

- Put it in the `<head>`. Elsewhere it is not accepted, so a stray element that closes the head early can disable it.
- Write the full address. Relative paths work, but can misfire, for example if a test site gets crawled.
- Add it to the preferred page too, pointing at itself.
- Use either the tag or the header, not both.
- If JavaScript renders the page, put the right address in the HTML source and do not let scripts change it. If you cannot, leave it out of the source and set it only with JavaScript.
- With [hreflang](doc:concepts/seo/hreflang-issues), point to a page in the same language, or the closest substitute if there is none.

## Mistakes that lose pages

**Pointing at something that is not the same content.** The standard, RFC 6596, requires the target to duplicate the page or contain all of it.[^3] Page 2 of a list is not a copy of page 1, so [paginated pages](doc:concepts/seo/pagination-seo) each need their own canonical.[^4] A template that puts the home page in every tag is the extreme case.

**Pointing at a dead end.** The same standard says to avoid targets that return an error, redirect permanently, or name yet another canonical.[^3] This often follows a change of domain or address format, when the template still prints the old one.

**Two tags.** The standard says to give only one.[^3] It can happen when a theme and a plugin each print one. Search the page source for `canonical` and expect one result.

**Using `noindex` to pick a winner.** It removes the page from search entirely instead of merging it into the other.[^1]

## When Google chooses another address

Compare the two canonicals in the URL Inspection tool: the one you declared and the one Google selected.[^6] If they differ, first ask whether Google's choice is the better one. Then look for a cause:[^5]

- A plugin prints the wrong address, or a redirect contradicts the tag.
- The server answers one domain with another domain's content.
- The site was hacked and the tag or a redirect now points elsewhere. View the source as Googlebot receives it, not only as your browser does.
- The pages really are near-copies. See [duplicate content](doc:concepts/seo/duplicate-content).
- The HTTPS version has a fault. Google normally prefers it to HTTP, but not with a bad certificate or a redirect back to HTTP.[^1]

After a content fix, Google may keep the pages grouped for up to two weeks. Requests to reindex are limited, so save them for the pages that matter most.[^5]
