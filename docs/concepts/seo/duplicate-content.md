---
title: "Duplicate content"
group: "Crawling and indexing"
order: 8
terms: ["duplicate content"]
summary: Diagnose and fix duplicate content issues that dilute search rankings and confuse search engines
status: imported
---

## What This Means

Duplicate content occurs when identical or substantially similar content appears on multiple URLs, either within your own website (internal duplication) or across different websites (external duplication). Search engines struggle to determine which version to index and rank, leading to diluted SEO value and potentially lower rankings.

### Types of Duplicate Content

**Internal Duplication:**
- Same content on multiple URLs on your site
- HTTP vs HTTPS versions
- WWW vs non-WWW versions
- Trailing slash vs non-trailing slash
- URL parameters creating duplicate pages
- Print versions of pages
- Mobile vs desktop versions (if separate URLs)

**External Duplication:**
- Your content copied to other websites (scraped)
- Syndicated content without proper attribution
- Product descriptions copied from manufacturers
- Press releases on multiple sites

**Technical Duplication:**
- Session IDs in URLs
- Tracking parameters (utm_, etc.)
- Faceted navigation creating URL variations
- Pagination without proper handling
- Case-sensitive URLs treated as different pages

### Impact on Your Business

**Search Rankings:**
- Search engines don't know which version to rank
- Ranking power is diluted across duplicate URLs
- Original content may not rank if others outrank you
- Can trigger Google filters or penalties (in extreme cases)

**Crawl Budget:**
- Search engines waste time crawling duplicates
- Less time spent on unique, valuable pages
- Important pages may not get crawled
- Slower indexing of new content

**Link Equity:**
- Backlinks split across duplicate URLs
- Individual URLs have less ranking power
- Link value is diluted instead of consolidated
- Harder to build strong page authority

**User Experience:**
- Confusing to find same content on multiple URLs
- Inconsistent URLs make sharing difficult
- May encounter outdated versions
- Reduced trust in website quality

## How to Diagnose

### Method 1: Google Search Console

1. Log into [Google Search Console](https://search.google.com/search-console)
2. Navigate to "Coverage" report
3. Look for:
   - "Duplicate without user-selected canonical"
   - "Duplicate, Google chose different canonical than user"
   - Multiple versions of same page indexed
4. Review "Page Indexing" report for duplicates
5. Check "Sitemaps" for URLs submitted vs indexed

**What to Look For:**
- Pages flagged as duplicates
- Canonical tag conflicts
- Multiple versions of homepage indexed
- Parameter-based duplicates

### Method 2: Site: Search Operator

1. Google: `site:yourwebsite.com "exact page title"`
2. Review how many results appear
3. Check if multiple URLs have same content
4. Look for HTTP/HTTPS and WWW variations

**What to Look For:**
- Multiple results for same title
- Different URLs with identical content
- Protocol variations (http/https)
- Subdomain variations (www/non-www)

### Method 3: Screaming Frog SEO Spider

1. Download [Screaming Frog](https://www.screamingfrog.co.uk/seo-spider/)
2. Crawl your website
3. Navigate to "Content" → "Duplicate" tab
4. Review:
   - Duplicate pages (exact match)
   - Near duplicates (similar content)
   - Duplicate titles
   - Duplicate meta descriptions

**What to Look For:**
- Pages with 100% content similarity
- Pages with >90% similarity (near duplicates)
- Duplicate title tags
- URL patterns creating duplicates

### Method 4: Copyscape or Similar Tools

1. Visit [Copyscape](https://www.copyscape.com/)
2. Enter your page URL
3. Search for duplicate content online
4. Review results for:
   - External sites with your content
   - How much content is duplicated
   - Whether proper attribution exists

**What to Look For:**
- Content scrapers copying your pages
- Syndicated content without canonical
- Competitor sites with your content
- Product descriptions on multiple sites

### Method 5: Check URL Variations

**Manually test common duplicates:**

```bash
# Test these URL variations for your homepage:
https://www.example.com
https://example.com
http://www.example.com
http://example.com
https://www.example.com/
https://www.example.com/index.html
https://www.example.com/index.php
https://www.example.com/?
```

**What to Look For:**
- Multiple variations loading successfully
- 200 OK status on all variations
- No redirects to preferred version
- Different URLs serving same content

## General Fixes

### Fix 1: Set Preferred Domain with Canonical Tags

**Tell search engines which version is the original:**

1. **Add canonical tag to all pages:**
   ```html
   <head>
     <link rel="canonical" href="https://www.example.com/page/">
   </head>
   ```

2. **Point all duplicate versions to canonical:**
   ```html
   <!-- On https://example.com/page/ -->
   <!-- On http://www.example.com/page/ -->
   <!-- On http://example.com/page/ -->
   <link rel="canonical" href="https://www.example.com/page/">
   ```

3. **Self-referencing canonical on preferred version:**
   ```html
   <!-- On https://www.example.com/page/ -->
   <link rel="canonical" href="https://www.example.com/page/">
   ```

4. **Canonical for URL parameters:**
   ```html
   <!-- On https://www.example.com/page/?utm_source=email -->
   <link rel="canonical" href="https://www.example.com/page/">
   ```

### Fix 2: Implement 301 Redirects

**Permanently redirect duplicates to preferred version:**

1. **Redirect HTTP to HTTPS:**
   ```nginx
   # Nginx
   server {
       listen 80;
       server_name example.com www.example.com;
       return 301 https://www.example.com$request_uri;
   }
   ```

   ```apache
   # Apache .htaccess
   RewriteEngine On
   RewriteCond %{HTTPS} off
   RewriteRule ^(.*)$ https://www.example.com/$1 [L,R=301]
   ```

2. **Redirect non-WWW to WWW (or vice versa):**
   ```nginx
   # Nginx - non-WWW to WWW
   server {
       listen 443 ssl;
       server_name example.com;
       return 301 https://www.example.com$request_uri;
   }
   ```

   ```apache
   # Apache .htaccess - non-WWW to WWW
   RewriteEngine On
   RewriteCond %{HTTP_HOST} ^example\.com [NC]
   RewriteRule ^(.*)$ https://www.example.com/$1 [L,R=301]
   ```

3. **Redirect trailing slash inconsistencies:**
   ```nginx
   # Nginx - add trailing slash
   rewrite ^([^.]*[^/])$ $1/ permanent;
   ```

4. **Redirect old URLs to new URLs:**
   ```apache
   # Apache .htaccess
   Redirect 301 /old-page.html https://www.example.com/new-page/
   Redirect 301 /old-category/ https://www.example.com/new-category/
   ```

### Fix 3: Use URL Parameters Tool in Search Console

**Tell Google how to handle parameters:**

1. Log into Google Search Console
2. Navigate to legacy "Crawl" → "URL Parameters"
3. Add parameters and specify behavior:
   - **Passive** - Doesn't change page content (e.g., utm_source)
   - **Active** - Changes content (e.g., color, size)
4. For passive parameters: Select "No: Doesn't change page content"
5. For active parameters: Specify representative URL

**Common parameters:**
- `utm_*` - Passive (tracking)
- `sessionid` - Passive (tracking)
- `sort` - Active (changes content)
- `page` - Active (pagination)
- `color`, `size` - Active (filters)

### Fix 4: Implement Rel="Next" and Rel="Prev" for Pagination

**Handle paginated content properly:**

1. **On paginated series:**
   ```html
   <!-- Page 1 (https://example.com/blog/) -->
   <head>
     <link rel="canonical" href="https://example.com/blog/">
     <link rel="next" href="https://example.com/blog/page/2/">
   </head>

   <!-- Page 2 (https://example.com/blog/page/2/) -->
   <head>
     <link rel="canonical" href="https://example.com/blog/page/2/">
     <link rel="prev" href="https://example.com/blog/">
     <link rel="next" href="https://example.com/blog/page/3/">
   </head>

   <!-- Page 3 (https://example.com/blog/page/3/) -->
   <head>
     <link rel="canonical" href="https://example.com/blog/page/3/">
     <link rel="prev" href="https://example.com/blog/page/2/">
   </head>
   ```

2. **Or use "View All" page approach:**
   ```html
   <!-- On paginated pages -->
   <link rel="canonical" href="https://example.com/blog/all/">
   ```

### Fix 5: Fix Faceted Navigation

**E-commerce and filtered pages:**

1. **Use canonical tags for filtered URLs:**
   ```html
   <!-- https://example.com/shoes?color=red&size=10 -->
   <link rel="canonical" href="https://example.com/shoes/">
   ```

2. **Or use noindex for filter combinations:**
   ```html
   <!-- On filtered pages -->
   <meta name="robots" content="noindex, follow">
   ```

3. **Use clean URLs for important filters:**
   ```html
   <!-- Instead of: /shoes?color=red -->
   <!-- Use: /shoes/red/ -->
   <link rel="canonical" href="https://example.com/shoes/red/">
   ```

4. **AJAX-based filters (don't change URL):**
   ```javascript
   // Filter content without changing URL
   // No duplicate URL created
   ```

### Fix 6: Handle Print and Mobile Versions

**Separate print/mobile URLs:**

1. **Print versions:**
   ```html
   <!-- On print version page -->
   <link rel="canonical" href="https://example.com/article/">

   <!-- Or use CSS print styles instead of separate URL -->
   <style>
     @media print {
       /* Print styles */
     }
   </style>
   ```

2. **Mobile versions (if using separate m. subdomain):**
   ```html
   <!-- On desktop version (www.example.com) -->
   <link rel="alternate" media="only screen and (max-width: 640px)"
         href="https://m.example.com/page/">

   <!-- On mobile version (m.example.com) -->
   <link rel="canonical" href="https://www.example.com/page/">
   ```

3. **Preferred approach: Responsive design (no separate URLs):**
   ```html
   <!-- Single URL serves both desktop and mobile -->
   <!-- No duplicate content issue -->
   ```

### Fix 7: Handle Syndicated Content

**When publishing content on multiple sites:**

1. **Add canonical tag on syndicated versions:**
   ```html
   <!-- On partner site publishing your content -->
   <link rel="canonical" href="https://www.yoursite.com/original-article/">
   ```

2. **Wait before syndicating:**
   - Publish on your site first
   - Wait 1-2 weeks for indexing
   - Then syndicate to other sites
   - Include canonical tag or "originally published" link

3. **Add attribution:**
   ```html
   <p>Originally published on
      <a href="https://www.yoursite.com/article/">YourSite.com</a>
   </p>
   ```

4. **Use excerpt or modified version:**
   - Don't publish 100% duplicate
   - Syndicate excerpt with link to full article
   - Or create unique version for syndication

## Verification

After implementing fixes:

1. **Check redirects:**
   ```bash
   curl -I https://example.com
   curl -I http://example.com
   curl -I http://www.example.com
   # All should 301 redirect to preferred version
   ```

2. **Verify canonical tags:**
   - View source on all pages
   - Confirm canonical tag present
   - Verify pointing to correct URL
   - Check consistency across site

3. **Google Search Console:**
   - Wait 2-4 weeks for re-crawling
   - Check "Coverage" report
   - Verify duplicate warnings reduced
   - Monitor indexed pages count

4. **Site: search test:**
   - Google: `site:yourwebsite.com "page title"`
   - Should see only one result
   - Verify preferred version appears
   - Check other versions redirect

5. **Screaming Frog re-crawl:**
   - Run new crawl
   - Check duplicates tab
   - Verify duplicates eliminated
   - Confirm redirects in place

## Common Mistakes

1. **No canonical tags** - Letting search engines guess
2. **Inconsistent canonical tags** - Different tags on same content
3. **Canonical to non-canonical URL** - Self-referencing wrong version
4. **No 301 redirects** - Relying only on canonical (use both)
5. **Ignoring URL parameters** - Creating unlimited duplicates
6. **Multiple domains with same content** - Splitting authority
7. **Not handling WWW vs non-WWW** - Common duplicate source
8. **HTTP and HTTPS both accessible** - Protocol duplication
9. **Trailing slash inconsistencies** - Both versions accessible
10. **Syndicating without canonical** - External duplicates hurting SEO

## Duplicate Content Checklist

**Technical Setup:**
- [ ] Preferred domain set (WWW or non-WWW)
- [ ] HTTPS enforced site-wide
- [ ] 301 redirects from non-preferred versions
- [ ] Canonical tags on all pages
- [ ] Self-referencing canonical on originals
- [ ] URL parameters handled properly

**Content Management:**
- [ ] No identical content on multiple URLs
- [ ] Pagination handled with rel="next"/"prev"
- [ ] Filtered/faceted navigation uses canonical
- [ ] Print versions point to canonical
- [ ] Mobile versions handled (or responsive design)
- [ ] Syndicated content has canonical attribution

**Monitoring:**
- [ ] Google Search Console checked for duplicates
- [ ] Regular site: searches performed
- [ ] Screaming Frog crawls for duplicates
- [ ] External duplicate content monitored
- [ ] New content checked for duplication
