---
title: "Index bloat"
group: "Crawling and indexing"
order: 12
summary: Identify and remove low-value indexed pages that dilute your site authority.
status: imported
---

Index bloat occurs when search engines index thousands of low-value or duplicate pages that add no search value. These pages consume crawl budget, dilute topical authority, and drag down the average quality score of your indexed page set. A site with 50,000 indexed pages but only 5,000 worth ranking has a 90% bloat rate.

## Detecting Index Bloat

### Quick Size Check

Compare your actual indexable page count to what Google has indexed:

1. **site: operator**: Search `site:yourdomain.com` in Google. The result count is an estimate of indexed pages.
2. **Search Console**: Navigate to Pages > Indexed pages for the exact count.
3. **Screaming Frog**: Crawl the site and count pages returning 200 status with `index, follow` directives.

If Google's indexed count is more than 2x your intended indexable page count, you have index bloat.

### Common Sources of Bloat

| Source | Example | Typical Scale |
|--------|---------|---------------|
| Faceted navigation | `/shoes?color=red&size=10` | 10x-1000x product count |
| Tag/category archives | `/blog/tag/seo/page/47` | 5x-50x content count |
| Session/tracking parameters | `?utm_source=google&utm_medium=cpc` | 2x-5x page count |
| Internal search results | `/search?q=blue+shoes` | Unlimited |
| Calendar/date archives | `/2024/03/15/` | Thousands of empty pages |
| Print/PDF versions | `/article?print=true` | 2x page count |
| Pagination beyond useful depth | `/blog/page/200` | 10x-100x actual pages |

### Audit with Search Console

```
# In Search Console, check for bloat indicators:
1. Pages > Indexed pages - Note the total
2. Pages > Not indexed > "Crawled - currently not indexed"
   (Google crawled but decided not to index = quality signal)
3. Pages > Not indexed > "Discovered - currently not indexed"
   (Google found URLs but didn't bother crawling = budget signal)
```

A high count in "Crawled - currently not indexed" means Google is spending budget on pages it ultimately rejects.

## Fixing Index Bloat

### Noindex Low-Value Pages

Apply `noindex` to pages that should exist for users but not in search results:

```html
<!-- Meta robots tag -->
<meta name="robots" content="noindex, follow">
```

```
# Or via X-Robots-Tag HTTP header (better for non-HTML resources)
X-Robots-Tag: noindex, follow
```

Target these page types for noindex:
- Internal search result pages
- Paginated archives beyond page 3
- Tag pages with fewer than 3 posts
- User profile pages with no unique content
- Thank-you and confirmation pages

### Block Crawling with robots.txt

For pages that should not be crawled at all (saving budget), use robots.txt:

```
# robots.txt
User-agent: *
Disallow: /search
Disallow: /*?sort=
Disallow: /*?filter=
Disallow: /tag/*/page/
Disallow: /*?print=
```

**Important**: robots.txt prevents crawling but not indexing. If other sites link to a blocked URL, Google may still index it based on anchor text. Use `noindex` for pages that must stay out of the index.

### Consolidate with Canonicals

When multiple URLs show similar content, use canonical tags to consolidate:

```html
<!-- On the duplicate page -->
<link rel="canonical" href="https://example.com/shoes/blue-running-shoes">
```

### URL Parameter Handling

For faceted navigation, implement parameter handling at the server level:

```nginx
# Nginx: Redirect parameterized URLs to canonical versions
location / {
  if ($args ~* "^(sort|filter|page_size)=") {
    set $args "";
    return 301 $uri;
  }
}
```

## Measuring Recovery

After implementing fixes, track these metrics weekly:

- **Indexed page count** in Search Console (should decrease toward target)
- **Crawl stats** in Search Console > Settings > Crawl stats (crawl requests should shift toward important pages)
- **Average position** for target keywords (should improve as bloat is removed)
- **Crawl budget efficiency**: Calculate `valuable_pages_crawled / total_pages_crawled` from server logs

Typical timeline: 4-8 weeks for Google to fully process noindex directives across a large site. Expect a temporary dip in indexed pages followed by improvements in ranking for your core content.

## Prevention

- Set up a monthly check comparing intended indexable pages vs. actual indexed count
- Add noindex directives to CMS templates for search, tag, and archive pages at build time
- Require SEO review for any feature that generates new URL patterns
- Monitor the "Crawled - currently not indexed" count in Search Console; a rising number indicates new bloat sources
