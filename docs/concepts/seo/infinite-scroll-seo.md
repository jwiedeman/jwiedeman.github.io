---
title: "Infinite scroll"
group: "Crawling and indexing"
order: 10
summary: Implement SEO-friendly infinite scroll with paginated URL fallbacks, History API updates, and proper link architecture.
status: imported
---

Infinite scroll creates a user experience problem for search engines. Googlebot does not scroll. If your product listings, blog archives, or content feeds load via infinite scroll without proper SEO scaffolding, every item below the initial viewport is invisible to crawlers.

## Why Infinite Scroll Breaks SEO

When a user scrolls down, JavaScript fetches and appends new content. But Googlebot:

1. Loads the page and executes JavaScript (usually)
2. Does not trigger scroll events
3. Sees only the content in the initial DOM
4. Misses all dynamically loaded items

For a category page with 500 products where only 20 load initially, **96% of your products are uncrawlable** if infinite scroll is the only navigation method.

## The Hybrid Solution: Infinite Scroll + Paginated URLs

Google's recommended approach is to serve infinite scroll to users while maintaining crawlable paginated URLs underneath.

### Architecture

```
User experience:         Crawler experience:
┌──────────────┐        ┌──────────────┐
│  /shoes/     │        │  /shoes/     │  ← Page 1 (20 products)
│  [Scroll]    │        │  /shoes/?page=2 │  ← Page 2 (20 products)
│  [More items]│        │  /shoes/?page=3 │  ← Page 3 (20 products)
│  [Scroll]    │        │  ...            │
│  [More items]│        │  /shoes/?page=25│  ← Page 25 (20 products)
└──────────────┘        └──────────────┘
```

Users see seamless infinite scroll. Crawlers see paginated pages with `rel="next"` and `rel="prev"` links.

### Implementation

**Step 1: Create paginated URL endpoints**

Each page of results must have its own URL that returns content server-side:

```python
# Server-side: Return paginated content for crawlers
@app.route('/shoes/')
def category_page():
    page = request.args.get('page', 1, type=int)
    per_page = 20
    products = Product.query.offset((page - 1) * per_page).limit(per_page).all()
    total_pages = math.ceil(Product.query.count() / per_page)

    return render_template('category.html',
        products=products,
        page=page,
        total_pages=total_pages
    )
```

**Step 2: Add pagination link elements**

```html
<!-- Page 3 of 25 -->
<link rel="prev" href="/shoes/?page=2" />
<link rel="next" href="/shoes/?page=4" />

<!-- Page 1 (no prev) -->
<link rel="next" href="/shoes/?page=2" />

<!-- Last page (no next) -->
<link rel="prev" href="/shoes/?page=24" />
```

**Step 3: Update URL with History API during scroll**

As users scroll and new content loads, update the browser URL to match the current page position:

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const page = entry.target.dataset.page;
      // Update URL without page reload
      history.replaceState(null, '', `?page=${page}`);
      // Update canonical tag
      document.querySelector('link[rel="canonical"]')
        .setAttribute('href', `/shoes/?page=${page}`);
    }
  });
}, { threshold: 0.5 });

// Observe page boundary markers
document.querySelectorAll('[data-page]').forEach(el => observer.observe(el));
```

**Step 4: Ensure each paginated URL works standalone**

If a crawler (or user) lands directly on `/shoes/?page=5`, it must render correctly with:
- The correct 20 products for that page
- Proper canonical tag pointing to itself
- rel="next" and rel="prev" pointing to adjacent pages
- Full page template (header, navigation, footer)

## Alternative: Load More Button

A simpler approach replaces infinite scroll with an explicit "Load More" button:

```html
<div id="product-grid">
  <!-- Initial 20 products rendered server-side -->
</div>

<a href="/shoes/?page=2" id="load-more" data-page="2">
  Load More Products
</a>

<script>
document.getElementById('load-more').addEventListener('click', async (e) => {
  e.preventDefault();
  const page = e.target.dataset.page;
  const response = await fetch(`/api/shoes?page=${page}`);
  const html = await response.text();
  document.getElementById('product-grid').insertAdjacentHTML('beforeend', html);
  e.target.dataset.page = parseInt(page) + 1;
  e.target.href = `/shoes/?page=${parseInt(page) + 1}`;
});
</script>
```

The `href` on the button serves as a crawlable fallback. When JavaScript is disabled (or when Googlebot visits), clicking the link navigates to the next paginated page.

## Canonical Strategy for Paginated Pages

Each paginated page should be self-canonical:

```html
<!-- /shoes/?page=3 -->
<link rel="canonical" href="https://example.com/shoes/?page=3" />
```

Do NOT canonical all pages to page 1. Google has explicitly stated that each paginated page is a unique page with unique content.

## Common SEO Mistakes with Infinite Scroll

- **No paginated fallback URLs** -- The most common mistake. Without crawlable pages, most of your content is invisible.
- **Canonicalizing all pages to page 1** -- This tells Google pages 2-25 are duplicates, so those products lose index coverage.
- **Lazy loading images without proper src** -- Use `loading="lazy"` with a real `src` attribute, not a placeholder that requires JavaScript.
- **No sitemap coverage** -- Include paginated URLs in your XML sitemap so Googlebot can discover all pages.
- **Missing navigation links** -- Add HTML links to paginated pages in the footer or sidebar as a fallback for crawlers.

## Testing Crawlability

Verify Googlebot can see your content:

1. **Google Search Console URL Inspection** -- Submit a paginated URL and check "Tested live page" to see what Google renders
2. **Screaming Frog JavaScript rendering** -- Crawl with JavaScript rendering enabled and compare discovered products vs. total catalog
3. **Chrome DevTools with JavaScript disabled** -- Navigate to a category page and verify the first page of products renders in HTML

```bash
# Quick test: Fetch page as Googlebot would see it (no JS)
curl -A "Googlebot" "https://example.com/shoes/" | grep -c "product-card"
# Should return ~20 (your per-page count)

curl -A "Googlebot" "https://example.com/shoes/?page=5" | grep -c "product-card"
# Should also return ~20
```

## Performance Considerations

Infinite scroll implementations must also pass Core Web Vitals:

- **LCP** -- First batch of products must render within 2.5 seconds
- **CLS** -- New product cards loading below the viewport should not cause layout shifts above
- **INP** -- Scroll handlers and intersection observers should not block the main thread
- Keep total DOM node count reasonable -- virtualize the list if showing 500+ items simultaneously
