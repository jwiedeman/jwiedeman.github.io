---
title: "robots.txt"
group: "Crawling and indexing"
order: 2
terms: ["robots.txt"]
summary: "What robots.txt can and cannot do, how Google picks the rule that applies, and what happens when the file itself fails to load."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/robots/intro
    quotes:
      - "it is not a mechanism for keeping a web page out of Google"
      - "Google could still index the URL without visiting the page"
      - "The instructions in robots.txt files cannot enforce crawler behavior to your site"
  - url: https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec
    quotes:
      - "apply only to the host, protocol, and port number where the robots.txt file is hosted"
      - "Crawlers don't check for robots.txt files in subdirectories."
      - "User agent specific groups and global groups (*) are not combined."
      - "crawlers use the most specific rule based on the length of the rule path"
      - "Google uses the least restrictive rule"
      - "other fields such as crawl-delay aren't supported"
      - "Matches any path that starts with /fish. Note that the matching is case-sensitive."
      - "Google's crawlers treat all 4xx errors, except 429, as if a valid robots.txt file didn't exist."
      - "For the first 12 hours, Google stops crawling the site"
      - "Google will behave as if there is no robots.txt file"
      - "for up to 30 days Google uses the last good version"
      - "If there's no cached version available, Google stops crawling the site."
      - "Google generally caches the contents of a robots.txt file for up to 24 hours"
      - "Google enforces a robots.txt file size limit of 500 kibibytes"
  - url: https://www.rfc-editor.org/rfc/rfc9309.html
    quotes:
      - "The Robots Exclusion Protocol is not a substitute for valid content security measures."
      - "exposes them publicly and thus makes the paths discoverable"
      - "MUST assume complete disallow"
  - url: https://blogs.bing.com/webmaster/May-2012/To-crawl-or-not-to-crawl,-that-is-BingBot-s-questi/
    quotes:
      - "BingBot will ignore all the other directives in the robots.txt file"
      - "it defines the size of a time window"
      - "whether it is defined in the most specific set of directives or in the default one"
      - "BingBot honors the Crawl-delay directive"
  - url: https://developers.google.com/search/blog/2019/07/a-note-on-unsupported-rules-in-robotstxt
    quotes:
      - "we're retiring all code that handles unsupported and unpublished rules (such as noindex) on September 1, 2019"
  - url: https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
    quotes:
      - "Google-Extended doesn't have a separate HTTP request user agent string."
  - url: https://developers.google.com/crawling/docs/crawlers-fetchers/verify-google-requests
    quotes:
      - "They always respect robots.txt rules for automatic crawls."
      - "these fetchers ignore robots.txt rules"
  - url: https://www.seroundtable.com/google-search-console-robots-txt-report-36400.html
    quotes:
      - "we're sunsetting the robots.txt tester"
      - "which robots.txt files Google found for the top 20 hosts on your site"
  - url: https://developers.google.com/crawling/docs/robots-txt/submit-updated-robots-txt
    quotes:
      - "use the Request a recrawl function"
  - url: https://github.com/google/robotstxt
    quotes:
      - "we included a small binary in the project that allows testing a"
---

robots.txt asks crawlers not to fetch certain addresses. It does not hide a page: Google can list a blocked address it finds through links, without having read the page.[^1] To keep a page out of results, use [`noindex` and leave the page crawlable](doc:concepts/seo/crawlability-indexability#choose-the-control-for-the-stage).

It is not a lock either. Crawlers choose whether to obey,[^1] and the standard, RFC 9309, warns that listing a path makes it public.[^3] Put private areas behind a password and leave them out of the file.

## Where the file applies

One file covers one host, protocol and port. `https://example.com/robots.txt` says nothing about `www.example.com`, `shop.example.com` or the `http://` version, and a file in a subfolder is never read.[^2] Check each host separately.

## Which rule wins

```
User-agent: *
Disallow: /cart
Disallow: /search

User-agent: Googlebot
Disallow: /search
Allow: /search/guides

Sitemap: https://example.com/sitemap.xml
```

Google reads this as follows:[^2]

- **A crawler follows its own group only.** Googlebot may fetch `/cart` here, because the `*` group no longer applies to it. Bingbot works the same way,[^4] so repeat shared rules in every named group.
- **The longest matching path wins, not the first.** `/search/guides` can be fetched. If an `Allow` and a `Disallow` conflict and neither is more specific, Google takes the one that permits more.
- **Paths are prefixes and case-sensitive.** `Disallow: /cart` also blocks `/cartoons` but not `/Cart`. Use `/cart/` for the folder and `$` to mark the end of an address.

## Lines that do nothing in Google

`Crawl-delay` is not supported by Google.[^2] Bing honors it, even from the `*` group when Bingbot has its own. The number is a time window in seconds in which Bing fetches at most one page. That comes from a 2012 post by Bing, the latest account we could read.[^4] `Noindex:` in robots.txt stopped working in Google on September 1, 2019.[^5]

`Google-Extended` is a robots.txt name, not a visitor. It never appears in server logs, because the crawling is done under Google's other user agents.[^6] Fetches that a person sets off through a Google tool ignore robots.txt altogether.[^7]

## When the file fails to load

The status code of robots.txt matters as much as its text.[^2]

| Response | What Google does |
|---|---|
| 404, 403 or another 4xx, except 429 | Behaves as if there were no rules and may crawl everything |
| 5xx or 429 | Stops crawling the site for 12 hours, then uses its last good copy for up to 30 days. With no copy, crawling stays stopped. After about 30 days it acts as if there were no rules, provided the site itself is reachable |
| Larger than 500 KiB | Ignores everything past the limit |

The 5xx case is the dangerous one. A firewall or failing app that breaks only this file can halt crawling of a site whose pages all work. The standard asks other crawlers to treat an unreachable file as a complete block as well.[^3]

## Test and release a change

Google generally caches the file for up to 24 hours,[^2] so neither a mistake nor its repair shows at once. The old robots.txt tester is gone. Search Console now has a robots.txt report, which lists the files Google found for a property's top 20 hosts.[^8] Use its "Request a recrawl" function after an urgent fix.[^9] To test rules before release, Google publishes its own parser with a small command-line tool.[^10]

The costliest mistake is a staging file with `Disallow: /` that goes live with the new site. Add a check for that line to the release process.
