---
title: "Site search"
group: "Site health"
order: 3
summary: "Keep your site's own search results out of Google: why, whether to use robots.txt or noindex, and what to do about category pages."
status: proven
checked: 2026-12-22
sources:
  - url: https://traffic.libsyn.com/secure/search-off-the-record/Search_Off_the_Record_episode_113_transcript.pdf
    quotes:
      - "it's still something that I think just purely for technical reasons makes sense"
      - "Nowadays, we don't have that listed in the search policies"
      - "Google basically finding an infinite number of URLs on your website"
      - "try to recognize common CMSs that don't have their search results pages blocked"
      - "we might flag that as hacked"
      - "robots.txt and say everything in search is blocked"
      - "With a noindex, though, we would still crawl the page."
      - "you avoid this potential state of a robotted URL being shown in search"
      - "I think it's very unlikely that if someone searches for something where you actually have content that we would show a robotted URL"
      - "that way you're not blocking things like search-for-cheese.php"
      - "I would try to have one rule that covers everything."
      - "using the removal tool will hide them in search, which is maybe okay, but it won't prevent crawl"
      - "then we will reduce crawling overall"
      - "you could do a better job if you just created a real category page"
      - "Blogger does this"
      - "category pages in general are very valuable"
      - "especially search pages tend to be something that are not cached"
  - url: https://search-off-the-record.libsyn.com/should-you-block-your-search-result-pages-transcript
    quotes:
      - "Jul 30, 2026"
  - url: https://developers.google.com/search/docs/crawling-indexing/block-indexing
    quotes:
      - "For the noindex rule to be effective, the page or resource must not be blocked by a robots.txt file"
  - url: https://developers.google.com/search/blog/2024/10/sitelinks-search-box
    quotes:
      - "we'll be removing this visual element starting on November 21, 2024"
      - "Unsupported structured data like this won't cause issues in Search"
      - "site names also uses a variation of WebSite structured data, which continues to be supported"
  - url: https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec
    quotes:
      - "Matches any path that starts with /fish."
      - "Only one group is valid for a particular crawler."
      - "the group with the most specific user agent"
  - url: https://developer.wordpress.org/reference/functions/wp_robots_noindex_search/
    quotes:
      - "Adds noindex to the robots meta tag if a search is being performed."
      - "5.7.0 Introduced."
  - url: https://raw.githubusercontent.com/WordPress/wordpress-develop/trunk/src/wp-includes/default-filters.php
    quotes:
      - "add_filter( 'wp_robots', 'wp_robots_noindex_search' );"
---

Block your internal search results from Google, with one rule, before anyone abuses them. Google's rules no longer demand it, but John Mueller of Google still recommended it on the company's podcast in July 2026.[^1][^2]

## What goes wrong if they stay open

**Endless addresses.** Any word typed into a search box can become a page. Filters and sort orders multiply them, and Google may try to crawl the lot. Search pages are often not cached, so each request also costs your database a lookup.[^1]

**Spam under your name.** Spammers look for sites with open search pages and link to them by the thousand, with a drug name and a phone number as the search term. If your page repeats the term in its heading, that text can appear in Google under your domain. Google may then flag the site as hacked, although nobody broke in.[^1]

## robots.txt or noindex

| | `robots.txt` | `noindex` |
|---|---|---|
| Stops crawling | Yes | No. Google still has to fetch the page[^1] |
| Keeps the address out of results | Not fully. A blocked address can appear, though rarely[^1] | Yes |
| Choose it when | The site is large, or search is slow | Search pages are already in Google |

Do not use both at once. If robots.txt blocks a page, Google never sees its `noindex`.[^3] To clear out pages that are already indexed, serve `noindex` first, wait until they are gone, and then add the block if you need it.

Mueller's advice for robots.txt is one rule that covers every search address, but no broader, so that a page such as `search-for-cheese.php` stays open.[^1] For a site whose searches look like `/search?q=shoes`:

```text
User-agent: *
Disallow: /search?
```

A rule matches every path that starts with it.[^5] If your searches look like `/search/shoes`, use `Disallow: /search/` instead.

If your robots.txt already has a group for `Googlebot`, add the rule there too, because Google follows only the group that names it most specifically.[^5]

WordPress is a special case. Since version 5.7 it can mark its search pages `noindex`,[^6] and does so by default.[^7] A robots.txt block on top would hide that tag, so on a small WordPress site you can leave things as they are.

## Two fixes that do not work

The removal tool in Search Console hides pages from results but does not stop the crawling. Answering search addresses with a 500 error is worse: Google takes it as a sign that the server is failing and crawls the whole site less.[^1]

## Check that you are not blocking categories

Some systems build category or tag pages out of search results; Blogger is one. Those pages are valuable to Google, so look at your category links before you block a pattern.[^1] If they contain `/search`, leave that part open.

If a certain search deserves to rank, build a real category page for it. Mueller's view is that this beats opening up a search page, since you can add context.[^1]

## The search box in Google's results is gone

Google stopped showing the sitelinks search box in November 2024. The `SearchAction` markup for it does no harm, but it no longer produces anything in Google. Do not delete the whole `WebSite` block along with it, because Google still uses that type for site names.[^4]

## Use what people type

Searches on your site are requests in the visitor's own words. In [GA4](doc:google-analytics/reference/events#enhanced-measurement) and [Matomo](doc:matomo/setup/track-events#site-search) they can be recorded without code if the term is in the address. People also [type personal data into search boxes](doc:concepts/consent-and-privacy/pii-exposure), so filter that first. Searches that find nothing are the most useful ones: see [empty search results](doc:concepts/seo/zero-search-results-page).
