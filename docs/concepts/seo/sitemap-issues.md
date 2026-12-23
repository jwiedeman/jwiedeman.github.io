---
title: "XML sitemaps"
group: "Crawling and indexing"
order: 3
terms: ["XML sitemap"]
summary: "Whether you need an XML sitemap, what belongs in it, the size and location rules, and why a listed page may still not be indexed."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
    quotes:
      - "By small, we mean about 500 pages or fewer on your site."
      - "Your site is new and has few external links to it."
      - "guarantee that all the items in your sitemap will be crawled and indexed"
      - "omitting or removing a URL from your sitemap doesn't prevent Google from"
      - "every page is linked by at least one other page on the site"
      - "Your site has a lot of rich media content (video, images) or is shown in Google News."
      - "it's likely that your CMS has already"
  - url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
    quotes:
      - "Google will attempt to crawl your URLs"
      - "Use fully-qualified, absolute URLs in your sitemaps."
      - "All supported formats limit a single sitemap to 50MB (uncompressed) or 50,000"
      - "affects only descendants of the parent directory"
      - "The sitemap file must be UTF-8 encoded."
      - "entity escaped"
      - "submitting a sitemap is merely a hint"
      - "Insert the following line anywhere in your robots.txt file"
      - "This will allow you to see when Googlebot accessed the sitemap and also potential processing"
      - "This may be useful if you want to track the search performance of each"
      - "These are the"
      - "HTML sitemap (a regular page that links to your important pages)"
      - "You don't have to worry about the order of the URLs in your sitemap"
      - "sitemaps that include URLs for all your verified sites"
      - "make sure that the robots.txt file references the sitemap for that"
  - url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/large-sitemaps
    quotes:
      - "nested sitemap index"
      - "index file may have up to 50,000 loc tags"
      - "You can submit up to 500 sitemap index files for each site in your Search Console account."
      - "directory as the sitemap index file, or lower in the site hierarchy"
  - url: https://www.sitemaps.org/protocol.html
    quotes:
      - "Note that this means that all URLs listed in the Sitemap must use the same protocol"
      - "URLs that are not considered valid are dropped from further consideration."
      - "This value must be less than 2,048"
  - url: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
    quotes:
      - "listed in a sitemap are suggested as canonicals"
      - "don't specify one URL in a"
  - url: https://developers.google.com/search/blog/2014/10/best-practices-for-xml-sitemaps-rssatom
    quotes:
      - "including URLs disallowed by robots.txt-which cannot be fetched by Googlebot, or including"
      - "A common mistake is to include URLs of duplicate pages."
  - url: https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping
    quotes:
      - "but using the endpoint will also not do anything"
      - "deprecating our support for sitemaps ping and the endpoint will stop functioning in 6 months"
  - url: https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search
    quotes:
      - "it will revisit your sitemap on a regular basis, typically at least once per day"
      - "Submit your sitemaps directly in Bing Webmaster Tools"
  - url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap
    quotes:
      - "Only include recent URLs for articles that were created in the last two days."
---

A sitemap is a list of the addresses you want in search. It helps crawlers find pages. It does not make Google crawl or index them, and leaving a page out does not keep it out of search.[^1]

## Do you need one?

Google says a site of about 500 pages or fewer, where every page can be reached by links, may not need one. It helps most when a site is large, is new with few links pointing to it, has a lot of images or video, or appears in Google News.[^1] Many content systems create one for you,[^1] so look for `/sitemap.xml` before you build anything.

If a page is in the sitemap but no other page links to it, fix the links. A sitemap is a poor substitute: see [orphan pages](doc:concepts/seo/orphan-pages).

## What to list

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/shoes?color=red&amp;size=9</loc>
    <lastmod>2026-12-01</lastmod>
  </url>
</urlset>
```

List the address you want shown in results, once, in full.[^2] Google takes a listed page as a suggestion that it is the canonical one, so a sitemap and a canonical tag that disagree send mixed signals.[^5] The common mistakes Google names are pages blocked by robots.txt, pages that do not exist, and duplicates.[^6] Leave out redirects and `noindex` pages for the same reason: you are asking for a page and refusing it at once.

The order of the addresses does not matter.[^2] What to put in `lastmod`, and why `priority` and `changefreq` can go, is in [lastmod, priority and changefreq](doc:concepts/seo/sitemap-priority-vs-crawl-rate).

## Limits

| Limit | Value |
|---|---|
| Addresses per file | 50,000[^2] |
| Size per file | 50 MB, measured before compression[^2] |
| Length of an address | Under 2,048 characters[^4] |
| Sitemaps in one index file | 50,000[^3] |
| Index files per site in Search Console | 500[^3] |
| Age of articles in a news sitemap | Two days[^9] |

An index file lists other sitemaps, and cannot list another index file.[^3] Splitting well below the limit is useful for one reason: Search Console can report on each file separately.[^2] One file per page type shows you which type is not being indexed.

## Faults that make entries disappear

- **Wrong folder.** A sitemap at `/blog/sitemap.xml` covers only addresses under `/blog/`, unless you submit it in Search Console.[^2] The root folder avoids the question. Files named in an index must be in the same folder as the index or below it.[^3]
- **Wrong protocol or host.** By the protocol, every address must match the sitemap's own protocol and host. Others are dropped.[^4] This is common after a move to HTTPS or from `www`. Google makes an exception for sites you have verified in Search Console, and for a sitemap on another host that the site's own robots.txt names.[^2]
- **Unescaped characters.** An `&` in an address must be written `&amp;`, as above, and the file must be UTF-8.[^2] One stray character can make the whole file unreadable.
- **Relative addresses.** `/page.html` is not valid. Google crawls addresses exactly as listed.[^2]
- **An HTML page in place of XML.** A page of links for visitors is not a format you can submit.[^2] Open the sitemap's address while signed out: a login page or a bot check that answers there is HTML too.

## Submit it

Add a line to robots.txt, which any search engine can read:[^2]

```text
Sitemap: https://example.com/sitemap.xml
```

Then submit it in Search Console, where you can see when Google last read it and any errors,[^2] and in Bing Webmaster Tools. Bing says it returns to a known sitemap at least once a day as a rule.[^8]

Google's old "ping" address no longer works. Google announced its end in June 2023, with six months' notice.[^7] Plugins that still call it do no harm, and no good.

## Listed but not indexed

Google calls a sitemap a hint.[^2] If the file is read without errors and pages are still missing, the sitemap is not the cause, and submitting it again will not help. Open one missing page in URL Inspection. The reason is usually the page: see [duplicate content](doc:concepts/seo/duplicate-content), [thin content](doc:concepts/seo/thin-content) and [crawlability and indexability](doc:concepts/seo/crawlability-indexability).
