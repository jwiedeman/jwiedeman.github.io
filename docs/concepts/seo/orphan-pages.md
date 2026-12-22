---
title: "Orphan pages"
group: "Links"
order: 3
summary: "How to find pages that no internal link leads to, by comparing a crawl with the URLs you already know, and what to do with each."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
    quotes:
      - "Every page you care about should have a link from at least one other page on your site."
  - url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
    quotes:
      - "it doesn't guarantee that all the items in your sitemap will be crawled and indexed"
      - "on large sites it's more difficult to make sure that every page is linked by at least one other page on the site"
  - url: https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure
    quotes:
      - "As a general rule, the more links a page has to it within a site, the higher the relative importance of the page to other pages on your site."
  - url: https://support.sitebulb.com/en/articles/9866351-how-to-find-orphan-pages-on-your-website
    quotes:
      - "They will only appear in your audit if you connect other crawl sources, such as XML Sitemaps or Google Analytics."
      - "although they are also not inherently bad"
  - url: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
    quotes:
      - "Use your content management system, which can typically provide a straightforward way to get a listing of all URLs that host content."
      - "Check your server logs or analytics software for the URLs that get the most traffic"
  - url: https://ahrefs.com/blog/orphan-pages/
    quotes:
      - "Orphan pages may also be intentional, as with promotional and paid advertising landing pages"
      - "If you have orphan pages not included in sitemaps and without backlinks, Ahrefs won't be able to find them."
---

An orphan page exists on your site, but no other page of the site links to it. A crawler cannot show you one, because crawlers move by following links. You find orphans by comparing the pages a crawl reached with a list of pages from somewhere else.

A sitemap does not solve the problem. It can tell Google that the page exists, without a guarantee that it will be crawled or indexed.[^2] The page also misses the signal that internal links give, since Google treats pages with more of them as more important within the site.[^3] Its advice is that every page you care about should have at least one.[^1]

## Find them

Collect known URLs from as many of these as you can, because each misses something:

| Source | Misses |
|---|---|
| Export from the CMS or database | Static files and pages made by other systems |
| XML sitemap | Whatever the sitemap leaves out |
| Analytics landing pages | Pages that nobody visits |
| Server logs | Pages that nobody, and no bot, requested in the period |

Google recommends the CMS and server logs for the similar job of listing URLs before a site move.[^5]

Then crawl the site from the home page, following links only, and export the addresses. With both lists as plain text, one URL per line:

```sh
grep -o '<loc>[^<]*' sitemap.xml | sed 's/<loc>//' | sort -u > known.txt
sort -u crawled.txt > linked.txt
comm -23 known.txt linked.txt
```

The last line prints the known URLs that the crawl never reached. The first line needs a sitemap of pages, not a sitemap index, and it leaves `&amp;` in addresses as it is. Save the crawl export with Unix line endings, or no line will match.

Site audit tools do the same comparison, and have the same limit. Sitebulb reports orphans only if you connect another source, such as sitemaps or Google Analytics.[^4] Ahrefs says that it cannot find those that are in no sitemap and have no backlinks.[^6]

## Rule out false alarms

Before fixing anything, open a few of the results. A long list often means that the comparison is wrong:

- The lists differ in `http`, `www`, letter case or a trailing slash.
- The crawl stopped at a page limit, or was blocked by robots.txt.
- The menu or the "Load more" button works only with JavaScript, and the crawler did not run it. The pages are linked for people, but [the links may not be crawlable](doc:concepts/seo/internal-linking).

## Decide page by page

| The page | Do |
|---|---|
| Is useful and current | Link to it from its category and from related pages |
| Repeats another page | Redirect it to the better one |
| Is obsolete, with no replacement | Delete it and return 404 or 410 |
| Is a landing page for ads or email | Leave it. Add `noindex` if it should not appear in search |

Being an orphan is not a fault in itself. Campaign pages are often unlinked on purpose.[^6]

## Stop new ones

Orphans appear when a menu is redesigned, a category is deleted, or an old article drops off the last page of a list. Large sites find it hard to keep every page linked.[^2] Make the template do the work, so that publishing a page puts it in a category list with [pagination](doc:concepts/seo/pagination-seo) that reaches the oldest entry. Rerun the comparison after each redesign.
