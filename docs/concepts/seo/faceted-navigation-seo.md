---
title: "Faceted navigation"
group: "Crawling and indexing"
order: 11
terms: ["faceted navigation"]
summary: Prevent faceted navigation from creating millions of crawlable URLs. Covers canonical strategies, robots.
status: imported
---

Faceted navigation is the filter system on category pages -- color, size, price range, brand, rating. Each filter combination generates a unique URL. A category with 8 facets and 5 options per facet can produce over 390,000 URL combinations from a single page. Without SEO controls, search engines waste crawl budget on these near-duplicate pages while your actual product and category pages go under-crawled.

## The Scale of the Problem

A site with 50 categories, each having 6 facets with 4 options, generates:

- **50 x (4^6) = 204,800 potential URLs** from facets alone
- Add sort options (4 types) and pagination (10 pages average): **8.1 million URLs**
- Google's crawl budget for a mid-size ecommerce site: typically 10,000-50,000 pages per day

At that ratio, it takes months to crawl your real content while Googlebot chases filter combinations.

## Strategy Decision Framework

Not all faceted URLs should be treated the same. Classify each facet:

| Facet Type | Example | Search Demand? | Strategy |
|-----------|---------|---------------|----------|
| High-value | Brand + Category ("Nike running shoes") | Yes | Indexable, unique page |
| Medium-value | Color + Category ("red dresses") | Sometimes | Indexable if search volume > 100/mo |
| Low-value | Sort order, price range, rating filter | Rarely | Noindex or canonicalize |
| Multi-select | Color=red&color=blue | Almost never | Block from crawling |

## Implementation Patterns

### Pattern 1: Canonical Tags (Most Common)

Point all filter variations back to the base category page:

```html
<!-- URL: /shoes/running?color=red&size=10 -->
<link rel="canonical" href="https://example.com/shoes/running" />
```

**When to use:** For facet combinations with no unique search demand. This tells Google the filtered page is a variation of the main category, not a distinct page.

**Limitation:** Google may still crawl the URLs even if they are canonicalized. Canonical is a hint, not a directive.

### Pattern 2: Noindex with Follow

```html
<!-- URL: /shoes/running?sort=price-low -->
<meta name="robots" content="noindex, follow" />
```

**When to use:** For sort parameters, pagination, and low-value filter combinations. The `follow` directive ensures Google still discovers links to products on these pages.

### Pattern 3: Robots.txt Blocking

```
# Block multi-select and sort parameter URLs from crawling
User-agent: *
Disallow: /*?*sort=
Disallow: /*?*color=*&color=
Disallow: /*?*size=*&size=
Disallow: /*?*page=*&sort=
```

**When to use:** For URL patterns that should never be crawled. This is the strongest signal and saves crawl budget, but blocked URLs cannot pass link equity.

### Pattern 4: AJAX-Based Filtering (Best for New Builds)

Implement filters as client-side AJAX requests that do not change the URL:

```javascript
// Filter products without generating crawlable URLs
async function applyFilter(facet, value) {
  const response = await fetch(`/api/products?${facet}=${value}`);
  const products = await response.json();
  renderProductGrid(products);

  // Update URL hash for bookmarkability (not crawled)
  window.history.replaceState(null, '', `#${facet}=${value}`);
}
```

**When to use:** Ideal for filters that have zero SEO value (sort, rating, multi-select). Keep high-value facets as server-rendered URLs for indexing.

### Pattern 5: Pre-Built Landing Pages for High-Value Facets

Create dedicated, optimized pages for facet combinations with real search demand:

```
/shoes/running/nike/           # "Nike running shoes" - 18,000 searches/mo
/shoes/running/women/          # "women's running shoes" - 12,000 searches/mo
/dresses/red/                  # "red dresses" - 8,500 searches/mo
```

These pages get:
- Unique H1, title tag, and meta description
- 150-300 words of custom content
- Internal links from the parent category
- Full indexing and canonicalization to themselves

## Technical Implementation Checklist

### URL Parameter Configuration

In Google Search Console (legacy tool, still functional):
1. Navigate to URL Parameters
2. For each parameter, specify whether it changes page content
3. Set Googlebot behavior: "No URLs" for sort, pagination; "Let Googlebot decide" for high-value facets

### Sitemap Exclusion

Your XML sitemap should only include indexable facet URLs:

```xml
<!-- INCLUDE: High-value facet landing pages -->
<url><loc>https://example.com/shoes/running/nike/</loc></url>
<url><loc>https://example.com/shoes/running/women/</loc></url>

<!-- EXCLUDE: Filter parameter URLs (these should NOT appear in sitemap) -->
<!-- https://example.com/shoes/running?color=red&size=10 -->
```

### Internal Link Audit

Verify that internal links point to the canonical/indexable version:

```python
# Check for internal links pointing to filtered URLs
import re

filter_pattern = re.compile(r'\?.*(?:sort|page|color|size|rating)=')
for link in crawl_data['internal_links']:
    if filter_pattern.search(link['href']):
        print(f"WARNING: {link['source']} links to filtered URL: {link['href']}")
```

## Monitoring

Track these metrics monthly to catch faceted navigation issues:

- **Indexed page count in Search Console** -- Sudden spikes indicate filter URLs leaking into the index
- **Crawl stats** -- If "pages crawled per day" rises without new content, Googlebot is hitting filter URLs
- **Pages discovered vs. indexed ratio** -- A large gap suggests many filtered URLs are being discovered but (correctly) not indexed
- **"Crawled - currently not indexed"** in Coverage report -- Filter URLs often appear here

## Common Mistakes

- **Blocking filters in robots.txt AND adding noindex** -- Robots.txt prevents Google from seeing the noindex tag. Pick one approach per URL pattern.
- **Canonicalizing to a paginated page** -- Never canonical to `/category?page=2`. Always point to page 1 or the base URL.
- **Using JavaScript to add canonical tags** -- Google may not execute JavaScript before processing canonical hints. Always render canonical tags server-side.
- **Forgetting internal search** -- Site search result pages create the same crawl bloat problem as faceted navigation. Apply the same noindex strategy.
