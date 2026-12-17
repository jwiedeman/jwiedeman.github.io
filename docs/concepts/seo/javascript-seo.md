---
title: "JavaScript and search"
group: "Crawling and indexing"
order: 17
summary: Diagnose and fix JavaScript rendering problems that prevent search engines from properly crawling and indexing your content
status: imported
---

## What This Means

JavaScript rendering issues occur when search engine crawlers cannot properly execute JavaScript to see your page content, or when content loads too slowly during the rendering process. Modern search engines like Google can render JavaScript, but limitations and delays can cause indexing problems, especially for critical content.

### Common JavaScript SEO Problems

**Content Not Visible to Crawlers:**
- Content only rendered via client-side JavaScript
- Content loading after Googlebot timeout
- Content behind user interactions
- Infinite scroll without proper pagination

**Rendering Performance:**
- Slow JavaScript execution
- Long Time to First Byte (TTFB)
- Large JavaScript bundles
- Multiple render-blocking scripts

**Implementation Issues:**
- Missing or delayed meta tags
- Dynamic URLs not crawlable
- Content in inaccessible JSON
- SPAs without proper routing

### Impact on Your Business

**SEO Impact:**
- **Pages not indexed** if content isn't rendered
- **Lower rankings** due to poor Core Web Vitals
- **Missing in search results** entirely
- **Rich snippets not appearing** (schema.org not rendered)
- **Lost organic traffic** and revenue

**Crawl Budget Waste:**
- Googlebot spends time rendering instead of crawling
- Fewer pages crawled and indexed
- Delays in indexing new content
- Important pages not discovered

**User Experience:**
- Slow initial page loads
- Poor Core Web Vitals scores
- Ranking penalties from page experience
- Higher bounce rates

**Business Consequences:**
- Lost search visibility = lost revenue
- Competitors outranking you
- Reduced organic traffic
- Lower conversion rates

## How to Diagnose

### Method 1: Google Search Console (Recommended)

1. Navigate to Google Search Console
2. Go to "URL Inspection" tool
3. Enter your URL
4. Click "View Crawled Page"
5. Compare:
   - "Crawled" view (what Googlebot sees)
   - "Live Test" (current rendering)
   - Your actual page

**What to Look For:**
- Missing content in crawled view
- Errors in JavaScript console
- Resources not loading
- Significant differences from live page

### Method 2: Mobile-Friendly Test

1. Visit [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
2. Enter your URL
3. Review screenshot of rendered page
4. Check for:
   - Content visible to Google
   - Proper mobile rendering
   - JavaScript errors

**What to Look For:**
- Missing text or images
- Layout problems
- "Page loading issues" warnings
- JavaScript console errors

### Method 3: Rich Results Test

1. Visit [Rich Results Test](https://search.google.com/test/rich-results)
2. Enter your URL
3. Review:
   - Rendered HTML
   - Detected structured data
   - JavaScript errors

**What to Look For:**
- Schema.org markup detected
- Content fully rendered
- No JavaScript errors
- Structured data valid

### Method 4: View as Googlebot

**Disable JavaScript in Browser:**
1. Chrome DevTools (`F12`)
2. `Cmd/Ctrl + Shift + P`
3. Type "Disable JavaScript"
4. Refresh page

**What you see = what non-JS crawlers see**

**What to Look For:**
- Critical content missing
- Blank or broken page
- Missing navigation
- No text visible

### Method 5: PageSpeed Insights

1. Visit [PageSpeed Insights](https://pagespeed.web.dev/)
2. Enter your URL
3. Check:
   - JavaScript execution time
   - Total Blocking Time
   - Time to Interactive
   - Lighthouse SEO score

**What to Look For:**
- "Reduce JavaScript execution time"
- Large JavaScript bundle warnings
- Render-blocking resources
- Poor Core Web Vitals

### Method 6: Screaming Frog SEO Spider

1. Download [Screaming Frog](https://www.screamingfrog.co.uk/seo-spider/)
2. Configure to render JavaScript:
   - Configuration → Spider → Rendering
   - Enable "JavaScript"
3. Crawl your site
4. Compare "Text" tab with/without JS rendering

**What to Look For:**
- Content only visible with JS enabled
- Differences in title/meta tags
- Links not discovered without JS
- Internal linking structure changes

## General Fixes

### Fix 1: Implement Server-Side Rendering (SSR)

**Render content on the server first:**

**Next.js (React):**
```javascript
// pages/product/[id].js
export async function getServerSideProps({ params }) {
  const product = await fetchProduct(params.id);

  return {
    props: { product }
  };
}

export default function ProductPage({ product }) {
  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description
        })}
      </script>
    </div>
  );
}
```

**Nuxt.js (Vue):**
```vue
<template>
  <div>
    <h1>{{ product.name }}</h1>
    <p>{{ product.description }}</p>
  </div>
</template>

<script>
export default {
  async asyncData({ params }) {
    const product = await fetch(`/api/products/${params.id}`).then(r => r.json());
    return { product };
  },

  head() {
    return {
      title: this.product.name,
      meta: [
        { hid: 'description', name: 'description', content: this.product.description }
      ]
    };
  }
};
</script>
```

### Fix 2: Use Static Site Generation (SSG)

**Pre-render pages at build time:**

**Next.js Static Generation:**
```javascript
// pages/products/[slug].js
export async function getStaticPaths() {
  const products = await fetchAllProducts();

  return {
    paths: products.map(p => ({ params: { slug: p.slug } })),
    fallback: 'blocking'
  };
}

export async function getStaticProps({ params }) {
  const product = await fetchProduct(params.slug);

  return {
    props: { product },
    revalidate: 3600 // Regenerate every hour
  };
}

export default function Product({ product }) {
  return <div>{/* Product content */}</div>;
}
```

**Gatsby:**
```javascript
// gatsby-node.js
exports.createPages = async ({ actions, graphql }) => {
  const { createPage } = actions;

  const result = await graphql(`
    query {
      allProduct {
        nodes {
          id
          slug
        }
      }
    }
  `);

  result.data.allProduct.nodes.forEach(product => {
    createPage({
      path: `/products/${product.slug}`,
      component: require.resolve('./src/templates/product.js'),
      context: { id: product.id }
    });
  });
};
```

### Fix 3: Implement Progressive Enhancement

**Provide base HTML content, enhance with JavaScript:**

```html
<!DOCTYPE html>
<html>
<head>
  <title>Product Name - Your Store</title>
  <meta name="description" content="Product description here">
</head>
<body>
  <!-- Base content visible without JavaScript -->
  <article>
    <h1>Product Name</h1>
    <p>Full product description here...</p>
    <img src="product.jpg" alt="Product name">
    <p>Price: $99.99</p>
    <a href="/cart/add?id=123">Add to Cart</a>
  </article>

  <!-- JavaScript enhances with dynamic features -->
  <script>
    // Add interactive features
    enhanceWithReviews();
    enableImageZoom();
    addDynamicPricing();
  </script>
</body>
</html>
```

### Fix 4: Optimize JavaScript Loading

**Reduce and defer JavaScript:**

```html
<!DOCTYPE html>
<html>
<head>
  <!-- Critical inline styles -->
  <style>
    /* Inline critical CSS */
  </style>

  <!-- Preload critical resources -->
  <link rel="preload" href="/critical.js" as="script">

  <!-- Defer non-critical JavaScript -->
  <script src="/analytics.js" async></script>
  <script src="/tracking.js" defer></script>
</head>
<body>
  <!-- Content here -->

  <!-- Load JavaScript at end -->
  <script src="/critical.js"></script>
</body>
</html>
```

**Code splitting:**
```javascript
// Load components only when needed
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<Loading />}>
      <HeavyComponent />
    </Suspense>
  );
}
```

### Fix 5: Fix Single Page Application (SPA) Routing

**Make SPAs crawlable:**

**React Router with Metadata:**
```javascript
import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router-dom';

function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct(id).then(setProduct);
  }, [id]);

  if (!product) return <Loading />;

  return (
    <>
      <Helmet>
        <title>{product.name} - Your Store</title>
        <meta name="description" content={product.description} />
        <link rel="canonical" href={`https://example.com/products/${id}`} />
      </Helmet>

      <article>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
      </article>
    </>
  );
}
```

**Prerendering for SPAs:**
```javascript
// Use prerender.io or similar service
// Or implement your own prerendering

// Express.js example
const prerenderMiddleware = require('prerender-node');
app.use(prerenderMiddleware.set('prerenderToken', 'YOUR_TOKEN'));

// Only prerender for bots
if (req.headers['user-agent'].includes('Googlebot')) {
  // Serve prerendered version
}
```

### Fix 6: Ensure Meta Tags Load Immediately

**Don't rely on JavaScript for critical meta tags:**

```html
<!-- Bad - meta tags added by JavaScript -->
<script>
  document.querySelector('meta[name="description"]')
    .setAttribute('content', 'Dynamic description');
</script>

<!-- Good - meta tags in HTML -->
<head>
  <title>Page Title</title>
  <meta name="description" content="Page description">
  <meta property="og:title" content="Page Title">
  <meta property="og:description" content="Page description">
  <link rel="canonical" href="https://example.com/page">
</head>
```

**For dynamic content, use server-side rendering:**
```javascript
// Express.js
app.get('/product/:id', async (req, res) => {
  const product = await getProduct(req.params.id);

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${product.name} - Your Store</title>
      <meta name="description" content="${product.description}">
    </head>
    <body>
      <h1>${product.name}</h1>
      <p>${product.description}</p>
    </body>
    </html>
  `);
});
```

### Fix 7: Implement Proper Pagination for Infinite Scroll

**Make paginated content crawlable:**

```html
<!-- Provide pagination links in HTML -->
<nav aria-label="Pagination">
  <a href="/products?page=1">1</a>
  <a href="/products?page=2">2</a>
  <a href="/products?page=3">3</a>
  <a href="/products?page=4">4</a>
</nav>

<!-- Current page products -->
<div class="products">
  <!-- Products for current page -->
</div>

<!-- Add rel=next/prev for SEO -->
<link rel="prev" href="/products?page=1">
<link rel="next" href="/products?page=3">

<script>
  // Enhance with infinite scroll
  if ('IntersectionObserver' in window) {
    setupInfiniteScroll();
  }
</script>
```

## Verification

After implementing JavaScript SEO fixes:

1. **Google Search Console:**
   - Use URL Inspection tool
   - Check "View crawled page"
   - Verify all content visible
   - No JavaScript errors

2. **Mobile-Friendly Test:**
   - Run test on key pages
   - Verify content rendered
   - Check screenshots match expectation

3. **Rich Results Test:**
   - Verify schema.org markup detected
   - Check structured data validity

4. **Disable JavaScript test:**
   - Turn off JavaScript in browser
   - Critical content should still be visible
   - Or use SSR/SSG for content

5. **PageSpeed Insights:**
   - JavaScript execution time reduced
   - Core Web Vitals improved
   - SEO score 90+

6. **Monitor indexing:**
   - Check Google Search Console Coverage
   - Verify pages indexed
   - Monitor for new errors

## Common Mistakes

1. **Relying only on client-side rendering** - Use SSR or SSG
2. **Missing meta tags in initial HTML** - Add server-side
3. **Slow JavaScript execution** - Optimize and split bundles
4. **No fallback for JavaScript-disabled** - Progressive enhancement
5. **Infinite scroll without pagination** - Provide paginated URLs
6. **Large JavaScript bundles** - Code split and lazy load
7. **Blocking rendering with JavaScript** - Defer non-critical scripts
8. **Not testing with Google tools** - Always verify in Search Console
9. **Ignoring Core Web Vitals** - JavaScript impacts performance metrics
10. **Dynamic URLs not crawlable** - Use standard URL structures

## JavaScript SEO Checklist

- [ ] Critical content in initial HTML (SSR/SSG)
- [ ] Meta tags not added by JavaScript
- [ ] Reasonable JavaScript execution time (< 2s)
- [ ] Core Web Vitals in "Good" range
- [ ] Tested with JavaScript disabled
- [ ] Verified in Google Search Console
- [ ] Schema.org markup renders properly
- [ ] Internal links crawlable
- [ ] Pagination for infinite scroll
- [ ] No render-blocking JavaScript
