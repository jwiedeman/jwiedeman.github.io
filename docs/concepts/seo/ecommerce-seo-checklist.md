---
title: "Ecommerce checklist"
group: "Start here"
order: 4
summary: "What a store has to get right in search that other sites do not: variants, filters, stock, product data and links to every product."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure
    quotes:
      - "Googlebot generally doesn't try to submit searches into a search box"
      - "It's strongly recommended to link to all products that you wish indexed."
      - "the more links a page has to it within a site, the higher the relative importance of the page"
      - "Google generally doesn't look at the structure of URLs to work out the structure of a site."
  - url: https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading
    quotes:
      - "Google's crawlers don't \"click\" buttons"
      - "Don't use the first page of a paginated sequence as the canonical page."
      - "Google no longer uses these tags"
  - url: https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites
    quotes:
      - "make sure that each variant can be identified by a separate URL"
      - "If you use optional query parameters to identify variants, use the URL with the query parameter omitted as the canonical URL."
      - "Google does not use fragment identifiers in indexing."
      - "the platform has most likely already considered these issues for you"
      - "consider returning a 404 (not found) HTTP status code for the page"
      - "If a category has no items, use a noindex robots meta tag."
  - url: https://developers.google.com/search/docs/crawling-indexing/crawling-managing-faceted-navigation
    quotes:
      - "Use robots.txt to disallow crawling of faceted navigation URLs."
      - "there's no good reason to allow crawling of filtered items"
      - "these methods are generally less effective in the long term"
      - "Return an HTTP 404 status code when a filter combination doesn't return results."
  - url: https://developers.google.com/search/docs/crawling-indexing/pause-online-business
    quotes:
      - "People can still find your products, read reviews, or add wishlists so they can purchase at a later time."
      - "we recommend that you keep your site online and limit the functionality"
      - "reflecting the current product availability"
  - url: https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget
    quotes:
      - "Return a 404 or 410 status code for permanently removed pages."
      - "soft 404 pages will continue to be crawled, and waste your budget."
  - url: https://seroundtable.com/google-timeframe-out-of-stock-product-soft-404-30777.html
    quotes:
      - "out-of-stock or not available pages generally tend to end up as soft 404 pages"
      - "the landing page disappears from search"
      - "There's no fixed timeframe"
  - url: https://developers.google.com/search/docs/appearance/structured-data/merchant-listing
    quotes:
      - "we recommend putting Product structured data in the initial HTML for best results"
      - "can make Shopping crawls less frequent and less reliable"
      - "https://schema.org/OutOfStock: The item is currently out of stock."
  - url: https://developers.google.com/search/docs/specialty/ecommerce/share-your-product-data-with-google
    quotes:
      - "Participation in Google Merchant Center is required to appear in the Google Shopping tab."
      - "Web crawling is not guaranteed to find all products on your site."
      - "if a product sells out, your website would typically immediately mark it as unavailable for purchase, but Google Merchant Center may not be updated until some time later"
      - "to automatically update its copy of your product data"
  - url: https://developers.google.com/search/docs/appearance/structured-data/product-variants
    quotes:
      - "use the ProductGroup class with associated properties variesBy, hasVariant, and productGroupID"
  - url: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
    quotes:
      - "Does the content provide substantial value when compared to other pages in search results?"
---

A store has the same [technical checks](doc:concepts/seo/seo-best-practices) as any site, plus five problems of its own: products nothing links to, one product at many URLs, filters that multiply pages, stock that runs out, and prices that change faster than Google crawls.

Google says an ecommerce platform has most likely taken care of URL structure for you.[^3] Look at what your store does before you change it.

## Link to every product you want found

- Reach every product through ordinary links from its category. Googlebot generally does not type into search boxes, so a product found only by searching the site may never be crawled.[^1]
- Give "load more" and infinite scroll lists real page links as well, because Google's crawlers do not click buttons.[^2]
- Let page 2 and later be their own canonical URL. Do not point them all at page 1. Google no longer uses `rel="next"` and `rel="prev"`.[^2] See [pagination](doc:concepts/seo/pagination-seo).
- Link to best sellers from the home page and other content. Google reads importance from the links, not from the folders in the URL.[^1]

## Give each variant an address

Each size or color needs a URL that identifies it, by path or by query parameter. If the parameter is optional, make the URL without it the canonical one. A `#` fragment does not count, because Google ignores fragments when indexing.[^3]

Tie the variants together with `ProductGroup` markup, using `variesBy`, `hasVariant` and `productGroupID`.[^10]

## Keep filters out of the crawl

If you do not need filtered lists in search, block their URLs in robots.txt. Google says there is often no good reason to let them be crawled, and that canonical tags and `nofollow` work less well over time. A filter combination with no results should return a 404.[^4] Check the pattern against your variant URLs first: a rule that blocks `?color=` can also block product pages. More in [faceted navigation](doc:concepts/seo/faceted-navigation-seo).

## Decide what happens when stock runs out

| Situation | What to do |
|---|---|
| Many products are out for weeks or months | Keep the pages up, so that people can still find products and read reviews. Update the availability in the markup[^5] |
| One product is out for now | Same approach. Mark it `OutOfStock`[^8] |
| The product is gone for good | Return a 404 or 410.[^6] Redirect only if a true replacement exists |
| A category is empty | `noindex` while it is empty, 404 once it has been removed from the store's navigation[^3] |

There is a catch in the second row. Google's John Mueller has said that out-of-stock pages tend to end up treated as [soft 404s](doc:concepts/seo/crawl-errors#soft-404-on-a-page-that-works), which drops them from results, and that there is no fixed time for it. Search Engine Roundtable reported this in 2021; we found no such statement in Google's documentation.[^7] A page that still offers something, such as specifications, reviews, a restock date or alternatives, gives Google less reason to read it as an error.

## Send product data two ways

[Product markup](doc:concepts/seo/product-schema-validation) belongs in the HTML the server sends. Google warns that markup added by JavaScript can make Shopping crawls less frequent and less reliable, which hurts most for price and availability.[^8]

You have to take part in Merchant Center to appear in the Shopping tab, and a feed uploaded there covers products that crawling misses. The feed can lag behind the site when something sells out, so turn on automatic updates in Merchant Center to let it correct itself from your pages.[^9]

## Add something the supplier did not write

One of the questions Google gives site owners is whether a page offers substantial value compared with the others in the results.[^11] A supplier's description, used by every shop that sells the item, adds nothing by that test. With thousands of products, start with the ones that earn the most, and add what only you have: measurements, photos, fit notes, answers to customers' questions. There is no word count to reach; see [thin content](doc:concepts/seo/thin-content).
