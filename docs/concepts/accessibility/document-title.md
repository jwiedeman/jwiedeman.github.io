---
title: "Page titles"
group: "Reading and content"
order: 5
summary: Diagnose and fix missing or non-descriptive page titles that hurt SEO, accessibility, and user experience
status: imported
---

## What This Means

The document title (displayed in the browser tab, bookmarks, and search results) provides crucial context about a webpage's content. Missing or non-descriptive titles create confusion for users, harm SEO, and violate accessibility standards.

### Common Title Problems

**Missing Titles:**
- No `<title>` tag in HTML
- Empty `<title>` tag
- Title not updated in single-page applications

**Non-Descriptive Titles:**
- Generic titles like "Home" or "Page"
- Same title across all pages
- Default framework titles ("React App", "Untitled")
- Technical names instead of user-friendly descriptions

### Impact on Your Business

**SEO Impact:**
- Title tag is one of the most important ranking factors
- Appears as the clickable headline in search results
- Poor titles = lower click-through rates from search
- Missing titles may prevent indexing
- Duplicate titles confuse search engines

**User Experience:**
- Users can't identify page in browser tabs
- Difficult to find bookmarked pages
- Confusion when navigating back/forward
- Poor browser history experience

**Accessibility:**
- Screen reader users rely on titles for context
- First thing announced when page loads
- Critical for users with cognitive disabilities
- WCAG 2.1 Level A requirement (failure = legal risk)

**Business Consequences:**
- Lost search traffic (lower rankings and CTR)
- Reduced conversion (users can't find right page)
- Poor brand perception
- Legal liability (ADA/accessibility lawsuits)

## How to Diagnose

### Method 1: Visual Inspection

1. **Check browser tab:**
   - Look at the tab title
   - Is it descriptive and unique?
   - Does it match page content?

2. **Navigate between pages:**
   - Does title change on each page?
   - Are titles unique and meaningful?

3. **Check single-page apps:**
   - Navigate using in-app links
   - Verify title updates on route change

**What to Look For:**
- Generic titles ("Home", "Page 1")
- Duplicate titles across pages
- Technical titles ("localhost:3000", "React App")
- Missing or empty titles

### Method 2: View Page Source

1. Right-click page → "View Page Source"
2. Look for `<title>` tag in `<head>`:
   ```html
   <head>
     <title>Your Page Title Here</title>
   </head>
   ```

**What to Look For:**
- Missing `<title>` tag
- Empty tag: `<title></title>`
- Default framework title
- Non-descriptive content

### Method 3: Lighthouse Accessibility Audit

1. Open Chrome DevTools (`F12`)
2. Navigate to "Lighthouse" tab
3. Select "Accessibility" category
4. Click "Generate report"
5. Look for "Document does not have a `<title>` element"

**What to Look For:**
- Failed audit = no title or empty title
- Passed audit = title exists but may not be descriptive

### Method 4: axe DevTools

1. Install [axe DevTools Extension](https://chrome.google.com/webstore/detail/axe-devtools-web-accessib/lhdoppojpmngadmnindnejefpokejbdd)
2. Open DevTools → "axe DevTools" tab
3. Click "Scan ALL of my page"
4. Look for "Document must have a `<title>` element"

**What to Look For:**
- Critical issues for missing titles
- Needs review for generic titles

### Method 5: SEO Tools

1. **Google Search Console:**
   - Navigate to "Coverage" report
   - Look for "Duplicate without user-selected canonical"
   - Check "Enhancements" for title issues

2. **Screaming Frog SEO Spider:**
   - Crawl your site
   - Click "Page Titles" tab
   - Filter by:
     - "Missing" (no title)
     - "Duplicate" (same title on multiple pages)
     - "Same as H1" (not necessarily bad, but check)
     - "Over 60 characters" (too long for search results)

**What to Look For:**
- Pages without titles
- Duplicate titles
- Titles that don't match content
- Overly long or short titles

### Method 6: Screen Reader Testing

1. Enable screen reader:
   - macOS: VoiceOver (Cmd + F5)
   - Windows: NVDA (free) or JAWS
2. Navigate to page
3. Listen to announcement
4. First thing announced should be page title

**What to Look For:**
- No title announced
- Generic or confusing title
- Title doesn't match page content

## General Fixes

### Fix 1: Add Descriptive Title to Every Page

**Basic HTML pages:**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Unique, descriptive title -->
  <title>Product Name - Category | Brand Name</title>
</head>
<body>
  <!-- Page content -->
</body>
</html>
```

**Best practices:**
- 50-60 characters (fits in search results)
- Unique for every page
- Front-load important keywords
- Include brand name (usually at end)
- Match user intent and page content

### Fix 2: Use Proper Title Structure

**Recommended title formats:**

1. **Homepage:**
   ```html
   <title>Brand Name - Brief Value Proposition</title>
   <!-- Example: -->
   <title>Acme Inc - Premium Web Analytics Tools</title>
   ```

2. **Product pages:**
   ```html
   <title>Product Name - Category | Brand</title>
   <!-- Example: -->
   <title>Blue Widget Pro - Widgets | Acme Inc</title>
   ```

3. **Category pages:**
   ```html
   <title>Category Name | Brand</title>
   <!-- Example: -->
   <title>Premium Widgets | Acme Inc</title>
   ```

4. **Article/blog posts:**
   ```html
   <title>Article Headline | Brand Blog</title>
   <!-- Example: -->
   <title>10 Widget Tips for Beginners | Acme Blog</title>
   ```

5. **About/informational pages:**
   ```html
   <title>Page Topic | Brand</title>
   <!-- Example: -->
   <title>About Us | Acme Inc</title>
   ```

### Fix 3: Update Titles in Single-Page Applications

**React with React Helmet:**

```javascript
import { Helmet } from 'react-helmet-async';

function ProductPage({ product }) {
  return (
    <>
      <Helmet>
        <title>{product.name} - Products | Acme Inc</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div>
        <h1>{product.name}</h1>
        {/* Page content */}
      </div>
    </>
  );
}
```

**React with useEffect:**

```javascript
import { useEffect } from 'react';

function ProductPage({ product }) {
  useEffect(() => {
    document.title = `${product.name} - Products | Acme Inc`;
  }, [product.name]);

  return (
    <div>
      <h1>{product.name}</h1>
      {/* Page content */}
    </div>
  );
}
```

**Vue.js with vue-meta:**

```vue
<template>
  <div>
    <h1>{{ product.name }}</h1>
  </div>
</template>

<script>
export default {
  metaInfo() {
    return {
      title: `${this.product.name} - Products | Acme Inc`
    };
  },
  data() {
    return {
      product: { name: 'Blue Widget' }
    };
  }
};
</script>
```

**Next.js (App Router):**

```javascript
// app/products/[id]/page.js
export async function generateMetadata({ params }) {
  const product = await getProduct(params.id);

  return {
    title: `${product.name} - Products | Acme Inc`,
    description: product.description
  };
}

export default function ProductPage({ params }) {
  return <div>{/* Page content */}</div>;
}
```

**Next.js (Pages Router):**

```javascript
import Head from 'next/head';

function ProductPage({ product }) {
  return (
    <>
      <Head>
        <title>{product.name} - Products | Acme Inc</title>
      </Head>

      <div>
        <h1>{product.name}</h1>
      </div>
    </>
  );
}
```

### Fix 4: Implement Dynamic Titles

**Template-based titles:**

```javascript
// Utility function
function generateTitle(pageName, section = null) {
  const brand = 'Acme Inc';
  const parts = [pageName];

  if (section) parts.push(section);
  parts.push(brand);

  return parts.join(' - ');
}

// Usage
document.title = generateTitle('Blue Widget Pro', 'Products');
// Result: "Blue Widget Pro - Products - Acme Inc"

document.title = generateTitle('About Us');
// Result: "About Us - Acme Inc"
```

**Context-aware titles:**

```javascript
// E-commerce example
function getProductTitle(product) {
  return `${product.name} - ${product.category} | Shop ${brand}`;
}

function getCategoryTitle(category, itemCount) {
  return `${category} (${itemCount} items) | Shop ${brand}`;
}

function getSearchTitle(query, resultCount) {
  return `Search: "${query}" - ${resultCount} results | ${brand}`;
}
```

### Fix 5: Ensure Titles are Unique

**Audit for duplicate titles:**

```javascript
// Run in console to find duplicate titles across site
async function findDuplicateTitles(urls) {
  const titles = new Map();

  for (const url of urls) {
    const response = await fetch(url);
    const html = await response.text();
    const match = html.match(/<title>(.*?)<\/title>/);
    const title = match ? match[1] : 'NO TITLE';

    if (!titles.has(title)) {
      titles.set(title, []);
    }
    titles.get(title).push(url);
  }

  // Find duplicates
  const duplicates = Array.from(titles.entries())
    .filter(([title, urls]) => urls.length > 1);

  console.table(duplicates.map(([title, urls]) => ({
    title,
    count: urls.length,
    urls: urls.join(', ')
  })));
}
```

**Make titles unique:**
```html
<!-- Bad - same title on multiple product pages -->
<title>Product Page | Acme Inc</title>

<!-- Good - unique title for each product -->
<title>Blue Widget Pro | Acme Inc</title>
<title>Red Widget Plus | Acme Inc</title>
```

### Fix 6: Optimize Title Length

**Keep titles within 50-60 characters:**

```javascript
function optimizeTitle(title, maxLength = 60) {
  if (title.length <= maxLength) {
    return title;
  }

  // Truncate and add ellipsis
  return title.substring(0, maxLength - 3) + '...';
}

// Better: Truncate at word boundary
function smartTruncateTitle(title, maxLength = 60) {
  if (title.length <= maxLength) {
    return title;
  }

  const truncated = title.substring(0, maxLength - 3);
  const lastSpace = truncated.lastIndexOf(' ');

  return truncated.substring(0, lastSpace) + '...';
}

// Usage
const title = 'This is a Very Long Product Name That Exceeds Character Limit - Category | Brand';
console.log(smartTruncateTitle(title));
// "This is a Very Long Product Name That Exceeds..."
```

### Fix 7: Include Relevant Keywords

**Front-load important information:**

```html
<!-- Bad - brand first -->
<title>Acme Inc - Blue Widget Pro - Widgets</title>

<!-- Good - product name first -->
<title>Blue Widget Pro - Widgets | Acme Inc</title>
```

**Include search intent keywords:**

```html
<!-- User searching "buy blue widgets" -->
<title>Buy Blue Widget Pro - Premium Widgets | Acme Inc</title>

<!-- User searching "widget installation guide" -->
<title>Widget Installation Guide - Step-by-Step Tutorial | Acme</title>

<!-- User searching "widget reviews" -->
<title>Blue Widget Pro Reviews - Customer Ratings | Acme Inc</title>
```

## Verification

After implementing title fixes:

1. **Run Lighthouse:**
   - Accessibility audit should pass
   - No "Document does not have title" error

2. **Check all pages:**
   - View source on each page type
   - Verify unique, descriptive titles
   - Confirm proper length (50-60 chars)

3. **Test SPAs:**
   - Navigate between routes
   - Verify title updates on each route change
   - Check browser back/forward buttons

4. **Screen reader test:**
   - Enable screen reader
   - Navigate to page
   - Verify title is announced
   - Confirm it provides context

5. **SEO verification:**
   - Run Screaming Frog crawl
   - Verify no missing or duplicate titles
   - Check Google Search Console
   - Monitor search appearance

6. **Browser testing:**
   - Open multiple tabs
   - Verify you can identify each page
   - Check bookmarks show proper titles

## Common Mistakes

1. **Same title on all pages** - Each page needs unique title
2. **Missing title in SPAs** - Forgetting to update on route change
3. **Brand name first** - Front-load important keywords
4. **Too generic** - "Home", "Products" not descriptive enough
5. **Too long** - Over 60 characters gets cut off in search results
6. **Keyword stuffing** - Unnatural, spammy titles hurt rankings
7. **Not matching content** - Title promises something page doesn't deliver
8. **Forgetting mobile** - Title should make sense in mobile search
9. **Only optimizing for SEO** - Also consider accessibility and UX
10. **Not testing** - Assuming framework handles it automatically

## Title Optimization Checklist

- [ ] Every page has a `<title>` tag
- [ ] All titles are unique
- [ ] Titles are 50-60 characters
- [ ] Important keywords front-loaded
- [ ] Brand name included (usually at end)
- [ ] Titles match page content
- [ ] Titles update in single-page apps
- [ ] Titles are descriptive and meaningful
- [ ] Screen reader tested
- [ ] No duplicate titles in search console
