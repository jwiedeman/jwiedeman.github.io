---
title: "Breadcrumb markup"
group: "Structured data"
order: 2
summary: Diagnose and fix breadcrumb navigation problems that hurt SEO, user experience, and rich snippet eligibility
status: imported
---

## What This Means

Breadcrumbs are navigational aids that show users their current location within a website's hierarchy (e.g., Home > Products > Shoes > Running Shoes). Proper breadcrumb implementation helps users navigate, improves SEO through internal linking, and enables Google to display breadcrumb rich snippets in search results. Missing or poorly implemented breadcrumbs waste these benefits.

### Common Breadcrumb Problems

**Missing Implementation:**
- No breadcrumbs at all
- Only on some pages
- Not visible to search engines
- JavaScript-only breadcrumbs

**Incorrect Structure:**
- Missing schema.org markup
- Wrong HTML structure
- Broken internal links
- Non-hierarchical paths

**Poor User Experience:**
- Not visible on mobile
- Incorrect hierarchy
- Broken links
- Missing key pages in path

### Impact on Your Business

**SEO Benefits:**
- **Rich snippets in search results** - breadcrumb path displays in Google
- **Better internal linking** - distributes page authority
- **Improved crawlability** - helps search engines understand site structure
- **Higher CTR from search** - breadcrumbs in SERPs are visually appealing
- **Keyword opportunities** - breadcrumbs can include target keywords

**User Experience:**
- **Easier navigation** - users know where they are
- **Lower bounce rates** - easier to explore site
- **Better mobile UX** - alternative to complex menus
- **Improved accessibility** - screen reader navigation

**Business Impact:**
- Lost search visibility without rich snippets
- Harder for users to navigate = lost sales
- Poor site architecture understanding
- Lower conversion rates

## How to Diagnose

### Method 1: Visual Inspection

1. Navigate to a deep page on your site (e.g., product or blog post)
2. Look for breadcrumb navigation
3. Check if it shows proper hierarchy

**What to Look For:**
- Breadcrumbs visible near top of page
- Showing full path (Home > Category > Subcategory > Page)
- All links working
- Appropriate visual styling

### Method 2: Google Rich Results Test

1. Visit [Rich Results Test](https://search.google.com/test/rich-results)
2. Enter your URL
3. Check for "BreadcrumbList" detection

**What to Look For:**
- "BreadcrumbList" schema detected
- All breadcrumb items shown
- Proper structure and nesting
- No errors or warnings

### Method 3: View Page Source

1. Right-click page → "View Page Source"
2. Search for "BreadcrumbList"
3. Check JSON-LD or microdata

**Example of proper implementation:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [{
    "@type": "ListItem",
    "position": 1,
    "name": "Home",
    "item": "https://example.com"
  },{
    "@type": "ListItem",
    "position": 2,
    "name": "Products",
    "item": "https://example.com/products"
  },{
    "@type": "ListItem",
    "position": 3,
    "name": "Running Shoes",
    "item": "https://example.com/products/running-shoes"
  }]
}
</script>
```

### Method 4: Google Search Console

1. Open Google Search Console
2. Search for your URLs in Google
3. Check if breadcrumbs appear in search results

**What to Look For:**
- Breadcrumb path in green text below title
- Correct hierarchy shown
- All breadcrumbs displaying

### Method 5: Chrome DevTools

1. Open DevTools (`F12`)
2. Elements tab
3. Search for `<nav aria-label="breadcrumb">` or breadcrumb classes

**What to Look For:**
- Proper HTML structure
- Semantic markup (`<nav>`, `<ol>`, `<li>`)
- Accessible labels
- Working links

## General Fixes

### Fix 1: Implement Breadcrumb HTML Structure

**Use semantic HTML:**

```html
<nav aria-label="Breadcrumb" class="breadcrumb">
  <ol itemscope itemtype="https://schema.org/BreadcrumbList">
    <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
      <a itemprop="item" href="/">
        <span itemprop="name">Home</span>
      </a>
      <meta itemprop="position" content="1" />
    </li>
    <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
      <a itemprop="item" href="/products">
        <span itemprop="name">Products</span>
      </a>
      <meta itemprop="position" content="2" />
    </li>
    <li itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
      <span itemprop="name">Running Shoes</span>
      <meta itemprop="position" content="3" />
    </li>
  </ol>
</nav>
```

**Styled breadcrumbs:**
```css
.breadcrumb {
  padding: 1rem 0;
  font-size: 0.875rem;
}

.breadcrumb ol {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.breadcrumb li {
  display: inline-flex;
  align-items: center;
}

.breadcrumb li:not(:last-child)::after {
  content: '›';
  margin-left: 0.5rem;
  color: #666;
}

.breadcrumb a {
  color: #0066cc;
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

/* Current page - not a link */
.breadcrumb li:last-child {
  color: #333;
  font-weight: 500;
}
```

### Fix 2: Add JSON-LD Structured Data

**Google's preferred format:**

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://example.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Products",
      "item": "https://example.com/products"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Shoes",
      "item": "https://example.com/products/shoes"
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "Running Shoes",
      "item": "https://example.com/products/shoes/running"
    }
  ]
}
</script>
```

**Dynamic generation:**
```javascript
function generateBreadcrumbSchema(path) {
  const pathParts = path.split('/').filter(Boolean);
  const baseUrl = 'https://example.com';

  const items = [
    { name: 'Home', url: baseUrl }
  ];

  let currentPath = '';
  pathParts.forEach(part => {
    currentPath += '/' + part;
    items.push({
      name: formatBreadcrumbName(part),
      url: baseUrl + currentPath
    });
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}

// Usage
const schema = generateBreadcrumbSchema(window.location.pathname);
const script = document.createElement('script');
script.type = 'application/ld+json';
script.textContent = JSON.stringify(schema);
document.head.appendChild(script);
```

### Fix 3: Implement Breadcrumbs on All Applicable Pages

**Where to add breadcrumbs:**

- Product pages
- Category pages
- Blog posts
- Documentation pages
- Service pages
- Any page 2+ levels deep

**Where NOT to add breadcrumbs:**
- Homepage (you're already there)
- Top-level landing pages (unless part of a clear hierarchy)
- Error pages (404, 500)

**React example:**
```javascript
import { Link, useLocation } from 'react-router-dom';

function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  return (
    <nav aria-label="Breadcrumb">
      <ol className="breadcrumb">
        <li>
          <Link to="/">Home</Link>
        </li>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;

          return (
            <li key={name}>
              {isLast ? (
                <span>{formatName(name)}</span>
              ) : (
                <Link to={routeTo}>{formatName(name)}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function formatName(str) {
  return str
    .replace(/-/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
}
```

### Fix 4: Create Logical Hierarchies

**Follow actual site structure:**

```html
<!-- Good - reflects actual hierarchy -->
Home > Category > Subcategory > Product
Home > Blog > Category > Post
Home > Services > Service Type > Specific Service

<!-- Bad - doesn't reflect structure -->
Home > Product (missing category)
Home > Blog > Post (missing category context)
```

**E-commerce example:**
```
Home > Men's Clothing > Shirts > Casual Shirts > Blue Oxford Shirt
```

**Blog example:**
```
Home > Blog > Web Development > JavaScript > State Management in React
```

### Fix 5: Make Breadcrumbs Mobile-Friendly

**Responsive breadcrumbs:**

```css
/* Mobile: show only last 2-3 items */
@media (max-width: 768px) {
  .breadcrumb li:not(:nth-last-child(-n+2)) {
    display: none;
  }

  /* Show ellipsis for hidden items */
  .breadcrumb li:nth-last-child(3) {
    display: inline-flex;
  }

  .breadcrumb li:nth-last-child(3)::before {
    content: '...';
    margin-right: 0.5rem;
  }

  .breadcrumb li:nth-last-child(3) a {
    display: none;
  }
}
```

**Or use horizontal scroll on mobile:**
```css
@media (max-width: 768px) {
  .breadcrumb ol {
    overflow-x: auto;
    white-space: nowrap;
    -webkit-overflow-scrolling: touch;
  }

  .breadcrumb li {
    flex-shrink: 0;
  }
}
```

### Fix 6: Ensure Accessibility

**Accessible breadcrumbs:**

```html
<nav aria-label="Breadcrumb">
  <ol>
    <li>
      <a href="/">
        <span class="visually-hidden">Navigate to </span>
        Home
      </a>
    </li>
    <li>
      <a href="/products">
        <span class="visually-hidden">Navigate to </span>
        Products
      </a>
    </li>
    <li>
      <span aria-current="page">Running Shoes</span>
    </li>
  </ol>
</nav>

<style>
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
```

### Fix 7: Handle Dynamic Breadcrumbs

**Server-side rendering:**

```php
<?php
function generateBreadcrumbs($currentPage) {
    $breadcrumbs = [];

    // Get parent pages
    $page = $currentPage;
    while ($page->parent) {
        array_unshift($breadcrumbs, [
            'name' => $page->parent->title,
            'url' => $page->parent->url
        ]);
        $page = $page->parent;
    }

    // Add home
    array_unshift($breadcrumbs, [
        'name' => 'Home',
        'url' => '/'
    ]);

    // Add current page
    $breadcrumbs[] = [
        'name' => $currentPage->title,
        'url' => null // Current page, no link
    ];

    return $breadcrumbs;
}

$breadcrumbs = generateBreadcrumbs($currentPage);
?>

<nav aria-label="Breadcrumb">
  <ol>
    <?php foreach ($breadcrumbs as $index => $crumb): ?>
      <li>
        <?php if ($crumb['url']): ?>
          <a href="<?php echo $crumb['url']; ?>">
            <?php echo $crumb['name']; ?>
          </a>
        <?php else: ?>
          <span><?php echo $crumb['name']; ?></span>
        <?php endif; ?>
      </li>
    <?php endforeach; ?>
  </ol>
</nav>
```

## Verification

After implementing breadcrumbs:

1. **Rich Results Test:**
   - Test all page types
   - Verify BreadcrumbList detected
   - Check for errors or warnings
   - Confirm proper structure

2. **Visual inspection:**
   - Check all pages have breadcrumbs
   - Verify proper hierarchy
   - Test all links work
   - Check mobile display

3. **Google Search:**
   - Search for your pages
   - Look for breadcrumbs in results
   - May take weeks to appear

4. **Accessibility test:**
   - Use screen reader
   - Verify proper announcement
   - Check keyboard navigation

5. **Mobile test:**
   - View on various screen sizes
   - Verify readable and usable
   - Check touch targets adequate

## Common Mistakes

1. **No structured data** - Visual breadcrumbs without schema.org markup
2. **JavaScript-only breadcrumbs** - Search engines may not see them
3. **Incorrect hierarchy** - Not matching actual site structure
4. **Missing on some pages** - Should be consistent across site
5. **Current page as link** - Last item shouldn't be clickable
6. **Too many levels** - Keep under 4-5 levels when possible
7. **Generic labels** - Use descriptive category names
8. **Broken links** - All breadcrumb links must work
9. **Not mobile-friendly** - Too long or small on mobile
10. **Missing accessibility labels** - Need aria-label on nav
