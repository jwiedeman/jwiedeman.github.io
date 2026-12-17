---
title: "Site search"
group: "Site health"
order: 3
summary: Configure internal site search to boost engagement, reduce bounce rates, and feed SEO content strategy.
status: imported
---

Internal site search is both a UX feature and an SEO intelligence tool. Users who search convert at 2-3x the rate of non-searchers, and search query data reveals exactly what your audience wants. Yet most sites treat search as an afterthought with a basic text box that produces poor results.

## Choosing a Search Engine

Your search solution directly impacts result quality and SEO compatibility:

| Solution | Best For | Indexing | Typo Tolerance | Price |
|----------|----------|---------|---------------|-------|
| Algolia | Ecommerce, SaaS docs | Real-time | Excellent | $1+ per 1K requests |
| Elasticsearch | Large catalogs, custom ranking | Near real-time | Configurable | Self-hosted or Elastic Cloud |
| Typesense | Budget-friendly alternative | Real-time | Good | Open source + hosted option |
| Meilisearch | Small-medium sites | Real-time | Good | Open source |
| Google Programmable Search | Minimal effort sites | Follows Google index | Google-level | Free (with ads) / $100/yr |

### Search Quality Benchmarks

A well-configured internal search should meet these thresholds:

- **Zero-result rate:** Below 5% of total searches
- **Click-through on first result:** Above 30%
- **Search refinement rate:** Below 20% (users should not need to re-search)
- **Average results per query:** 5-20 (too many is as bad as too few)

## SEO Configuration for Search Pages

### Preventing Crawl Bloat

Internal search generates a unique URL for every query. Without controls, this creates an unbounded number of thin pages:

```html
<!-- Add to all search result pages -->
<meta name="robots" content="noindex, follow" />
```

```
# robots.txt
User-agent: *
Disallow: /search
Disallow: /*?q=
Disallow: /*?query=
Disallow: /*?s=
```

### Canonical Strategy

All search result pages should canonicalize to the search landing page (without a query parameter):

```html
<!-- URL: /search?q=running+shoes -->
<link rel="canonical" href="https://example.com/search" />
```

This prevents any search URL from competing with your actual category and product pages in the index.

## Tracking Search for SEO Intelligence

### GA4 Site Search Tracking

Configure GA4 to capture internal search events:

```javascript
// Automatic detection (if URL contains query parameter)
// GA4 Admin > Data Streams > Enhanced Measurement > Site Search > ON
// Set query parameters: q, query, s, search, keyword

// Manual event tracking for AJAX-based search
function trackSearch(query, resultCount) {
  gtag('event', 'search', {
    search_term: query,
    search_results: resultCount
  });
}
```

### Search Query Reports to Build

Pull these reports monthly from GA4:

**1. Top search queries by volume:**
Identify the most-searched terms. If your top queries do not match your top navigation categories, your IA needs work.

**2. Zero-result queries:**
Every zero-result query is a content gap or synonym problem. See the zero-result page optimization guide for remediation.

**3. Search-to-conversion paths:**
Which search queries lead to purchases? These are your highest-intent keywords and should inform your SEO content calendar.

**4. Search exit rate:**
If users search and then immediately leave, your search results are failing them. This is a UX and content problem.

## Search UX Best Practices That Impact SEO

### Autocomplete and Suggestions

Autocomplete reduces zero-result queries by guiding users toward searchable terms:

```javascript
// Algolia InstantSearch autocomplete example
const searchClient = algoliasearch('APP_ID', 'SEARCH_KEY');

autocomplete({
  container: '#search-box',
  placeholder: 'Search products...',
  getSources({ query }) {
    return [{
      sourceId: 'products',
      getItems() {
        return getAlgoliaResults({
          searchClient,
          queries: [{
            indexName: 'products',
            query,
            params: { hitsPerPage: 5 }
          }]
        });
      },
      templates: {
        item({ item }) {
          return `<a href="${item.url}">${item.name}</a>`;
        }
      }
    }];
  }
});
```

### Search Results Page Structure

Organize search results to maximize engagement:

- **Categorized results** -- Group by type: Products, Articles, FAQ, Pages
- **Faceted filters** -- Let users narrow results by category, price, date
- **Featured results** -- Pin high-priority pages for specific queries (e.g., "returns" always shows the return policy page first)
- **Related searches** -- Suggest related queries when results are limited

### Sitelinks Search Box in SERPs

Google may display a search box directly in your SERP listing. Enable this with structured data:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "url": "https://example.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://example.com/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
</script>
```

This structured data does not guarantee a sitelinks search box, but it enables Google to display one when it determines your site qualifies.

## Performance Requirements

Search functionality must be fast:

- **Autocomplete response:** Under 100ms (perceived as instant)
- **Full search results:** Under 500ms from submit to first result displayed
- **Search index freshness:** New products should appear in search within 5 minutes of publishing
- **Mobile search UX:** Search box accessible without scrolling, results formatted for touch interaction

## Common Mistakes

- **Using database LIKE queries for search** -- Full-text search engines (Elasticsearch, Algolia) produce dramatically better results than SQL `LIKE '%term%'`
- **No synonym handling** -- Users search "TV" but your catalog says "television." Configure synonyms for common variations.
- **Ignoring mobile search UX** -- 60%+ of searches happen on mobile. Test with a phone.
- **Not tracking failed searches** -- Every untracked zero-result query is a missed insight opportunity
- **Allowing search URLs to be indexed** -- This creates thousands of thin pages that dilute site quality
