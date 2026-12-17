---
title: "Pagination"
group: "Crawling and indexing"
order: 9
summary: Diagnose and fix pagination problems that prevent search engines from discovering all your content and cause duplicate content issues
status: imported
---

## What This Means

Pagination divides content across multiple pages (e.g., page 1, 2, 3 of search results or product listings). Poor pagination implementation can prevent search engines from discovering all your content, create duplicate content issues, dilute page authority, and confuse users and crawlers about the canonical version of paginated pages.

### Common Pagination Problems

**Crawlability Issues:**
- No links to subsequent pages
- JavaScript-only pagination
- Infinite scroll without pagination fallback
- "Load More" buttons search engines can't activate

**Duplicate Content:**
- Same content across multiple paginated pages
- Missing rel=canonical tags
- View-all pages competing with paginated pages
- Missing rel=prev/next annotations

**User Experience:**
- Deep pagination (page 47 of 50)
- Poor pagination controls
- No "view all" option
- Lost pagination state on back button

### Impact on Your Business

**SEO Impact:**
- **Content not discovered** by search engines
- **Duplicate content penalties** or confusion
- **Lost rankings** for important content
- **Crawl budget waste** on duplicates
- **Diluted page authority** across many pages

**User Experience:**
- Difficult to navigate large catalogs
- Users can't find products/content
- Poor mobile experience
- Frustration with deep pagination

**Business Consequences:**
- Products/content not showing in search
- Lower conversion rates
- Reduced organic traffic
- Lost revenue from undiscovered content

## How to Diagnose

### Method 1: Manual Site Navigation

1. Navigate to a paginated section (e.g., /products or /blog)
2. Check pagination controls
3. Navigate through pages
4. Inspect URLs and content

**What to Look For:**
- Clear next/previous links
- Page number links
- Unique URLs for each page
- Same content repeated across pages

### Method 2: View Page Source

1. Navigate to page 1 of paginated series
2. View source (right-click → View Page Source)
3. Search for:
   - `rel="next"`
   - `rel="prev"`
   - `rel="canonical"`
   - Pagination links

**Example of proper implementation:**
```html
<!-- On page 2 -->
<link rel="prev" href="/products?page=1">
<link rel="next" href="/products?page=3">
<link rel="canonical" href="/products?page=2">
```

### Method 3: Google Search Console

1. Open Google Search Console
2. Go to "Coverage" report
3. Look for issues:
   - "Excluded by 'noindex' tag"
   - "Duplicate without user-selected canonical"
   - "Crawled - currently not indexed"

4. Check "Sitemaps" section
5. Verify paginated pages discovered

**What to Look For:**
- Paginated pages indexed properly
- No duplicate content warnings
- All pages discovered by crawler

### Method 4: Screaming Frog SEO Spider

1. Download [Screaming Frog](https://www.screamingfrog.co.uk/seo-spider/)
2. Crawl your site
3. Check "Pagination" tab
4. Review:
   - rel=next/prev implementation
   - Canonical tags on paginated pages
   - Pagination patterns

**What to Look For:**
- Missing rel=next or rel=prev
- Incorrect canonical URLs
- Orphaned paginated pages
- Pagination depth

### Method 5: Test JavaScript Pagination

1. Disable JavaScript in browser
2. Navigate to paginated section
3. Check if pagination still works

**What to Look For:**
- Links still present without JavaScript
- Can navigate to all pages
- URLs change on navigation
- Content accessible

## General Fixes

### Fix 1: Implement rel=next and rel=prev

**Indicate paginated series to search engines:**

```html
<!-- Page 1 -->
<link rel="next" href="/products?page=2">
<link rel="canonical" href="/products?page=1">

<!-- Page 2 -->
<link rel="prev" href="/products?page=1">
<link rel="next" href="/products?page=3">
<link rel="canonical" href="/products?page=2">

<!-- Last page (page 5) -->
<link rel="prev" href="/products?page=4">
<link rel="canonical" href="/products?page=5">
```

**Dynamic implementation:**
```php
<?php
$currentPage = (int) $_GET['page'] ?? 1;
$totalPages = 10;

// Previous page
if ($currentPage > 1) {
    echo '<link rel="prev" href="/products?page=' . ($currentPage - 1) . '">';
}

// Next page
if ($currentPage < $totalPages) {
    echo '<link rel="next" href="/products?page=' . ($currentPage + 1) . '">';
}

// Canonical
echo '<link rel="canonical" href="/products?page=' . $currentPage . '">';
?>
```

### Fix 2: Use Clean, Crawlable URLs

**Make pagination URLs accessible:**

```html
<!-- Good - clean URLs -->
<nav aria-label="Pagination">
  <a href="/products?page=1">1</a>
  <a href="/products?page=2">2</a>
  <a href="/products?page=3">3</a>
</nav>

<!-- Also good - path-based -->
<nav aria-label="Pagination">
  <a href="/products/page/1">1</a>
  <a href="/products/page/2">2</a>
  <a href="/products/page/3">3</a>
</nav>

<!-- Bad - JavaScript only -->
<button onclick="loadPage(2)">2</button>

<!-- Bad - hash fragments -->
<a href="#page-2">2</a>
```

### Fix 3: Implement View All Option (With Caution)

**Provide consolidated view for users and search engines:**

```html
<!-- On paginated pages -->
<link rel="canonical" href="/products?page=2">

<!-- On view-all page -->
<link rel="canonical" href="/products/all">

<!-- Link to view all from paginated pages -->
<a href="/products/all">View All Products</a>
```

**Considerations:**
- Use only if view-all page performs well
- Canonicalize paginated pages to view-all if appropriate
- Or don't index view-all (use noindex) if paginated pages preferred

**Example decision matrix:**
```html
<!-- Option 1: Prefer view-all page -->
<!-- On /products?page=2 -->
<link rel="canonical" href="/products/all">

<!-- Option 2: Prefer paginated pages -->
<!-- On /products/all -->
<meta name="robots" content="noindex, follow">
```

### Fix 4: Provide Infinite Scroll with Pagination Fallback

**Make infinite scroll SEO-friendly:**

```html
<!-- Always provide pagination links in HTML -->
<div class="products">
  <!-- Products for current page -->
</div>

<nav class="pagination" aria-label="Pagination">
  <a href="/products?page=1" rel="prev">Previous</a>
  <a href="/products?page=2">1</a>
  <a href="/products?page=3" class="current">2</a>
  <a href="/products?page=4">3</a>
  <a href="/products?page=5" rel="next">Next</a>
</nav>

<script>
// Progressive enhancement - add infinite scroll
if ('IntersectionObserver' in window) {
  setupInfiniteScroll();
}
</script>
```

**Infinite scroll implementation:**
```javascript
let currentPage = 2; // Start from page 2
const sentinel = document.querySelector('.pagination');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      loadNextPage();
    }
  });
});

async function loadNextPage() {
  const response = await fetch(`/products?page=${currentPage}`);
  const html = await response.text();
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const newProducts = doc.querySelectorAll('.product');

  // Append new products
  const container = document.querySelector('.products');
  newProducts.forEach(product => {
    container.appendChild(product.cloneNode(true));
  });

  // Update URL without reload
  history.replaceState(null, '', `/products?page=${currentPage}`);

  currentPage++;
}

observer.observe(sentinel);
```

### Fix 5: Handle Load More Buttons Properly

**Make "Load More" crawlable:**

```html
<!-- Provide standard pagination links -->
<nav class="pagination">
  <a href="/products?page=2" id="load-more">Load More</a>

  <!-- Hidden links for crawlers -->
  <div class="pagination-links" style="display: none;">
    <a href="/products?page=2">Page 2</a>
    <a href="/products?page=3">Page 3</a>
    <a href="/products?page=4">Page 4</a>
  </div>
</nav>

<script>
// Enhance with AJAX
document.getElementById('load-more').addEventListener('click', async (e) => {
  e.preventDefault();
  const nextPage = getCurrentPage() + 1;
  const products = await fetchProducts(nextPage);
  appendProducts(products);
  updateLoadMoreLink(nextPage + 1);
});
</script>
```

### Fix 6: Optimize Pagination for Mobile

**Mobile-friendly pagination:**

```html
<nav class="pagination" aria-label="Pagination">
  <!-- Mobile: show fewer page numbers -->
  <a href="/products?page=1" rel="prev" aria-label="Previous page">
    ← Previous
  </a>

  <a href="/products?page=1">1</a>
  <span aria-hidden="true">...</span>
  <a href="/products?page=5">5</a>
  <a href="/products?page=6" aria-current="page">6</a>
  <a href="/products?page=7">7</a>
  <span aria-hidden="true">...</span>
  <a href="/products?page=20">20</a>

  <a href="/products?page=7" rel="next" aria-label="Next page">
    Next →
  </a>
</nav>
```

```css
/* Mobile-optimized styles */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.pagination a {
  min-width: 44px;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  text-decoration: none;
}

/* Hide some page numbers on mobile */
@media (max-width: 768px) {
  .pagination a:nth-child(n+5):nth-last-child(n+5) {
    display: none;
  }
}
```

### Fix 7: Include Pagination in XML Sitemap

**Help search engines discover all pages:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Page 1 (highest priority) -->
  <url>
    <loc>https://example.com/products</loc>
    <priority>0.8</priority>
    <changefreq>daily</changefreq>
  </url>

  <!-- Subsequent pages (lower priority) -->
  <url>
    <loc>https://example.com/products?page=2</loc>
    <priority>0.5</priority>
    <changefreq>weekly</changefreq>
  </url>

  <url>
    <loc>https://example.com/products?page=3</loc>
    <priority>0.5</priority>
    <changefreq>weekly</changefreq>
  </url>

  <!-- Continue for all pages -->
</urlset>
```

**Or use sitemap index for large catalogs:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://example.com/sitemap-products-1.xml</loc>
  </sitemap>
  <sitemap>
    <loc>https://example.com/sitemap-products-2.xml</loc>
  </sitemap>
</sitemapindex>
```

## Verification

After implementing pagination fixes:

1. **Check HTML source:**
   - Verify rel=next/prev on all pages
   - Check canonical tags are correct
   - Confirm pagination links present

2. **Test with JavaScript disabled:**
   - Can still navigate through pages
   - URLs change properly
   - Content accessible

3. **Google Search Console:**
   - Monitor Coverage report
   - Check for duplicate content issues
   - Verify pages being indexed

4. **Screaming Frog crawl:**
   - Verify pagination discovered
   - Check rel=next/prev implementation
   - No orphaned pages

5. **User testing:**
   - Easy to navigate pagination
   - Works on mobile
   - Back button maintains state

## Common Mistakes

1. **JavaScript-only pagination** - Search engines can't follow
2. **No rel=next/prev tags** - Search engines don't understand relationship
3. **Wrong canonical tags** - Pointing all pages to page 1
4. **Duplicate content across pages** - Same products/content repeated
5. **Deep pagination** - 100+ pages hard to navigate
6. **No view-all option** - Users want to see everything
7. **Broken pagination links** - Page 50 doesn't exist
8. **Not including in sitemap** - Pages not discovered
9. **Poor mobile experience** - Too many page numbers
10. **Hash-based URLs** - Not crawlable
