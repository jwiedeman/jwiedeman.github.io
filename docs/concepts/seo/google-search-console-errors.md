---
title: "Search Console errors"
group: "Measuring"
order: 1
summary: Diagnose and resolve the most damaging GSC coverage errors including server errors, redirect chains, soft 404s, and crawl anomalies with actionable fixes.
status: imported
---

## Why GSC Coverage Errors Deserve Immediate Attention

Google Search Console's Index Coverage report is the closest thing to a direct line from Googlebot to your engineering team. Every error listed there represents pages Google tried to crawl and failed to process. Left unresolved, these errors compound: crawl budget gets wasted, internal link equity dissipates, and pages that should rank simply vanish from the index.

The coverage report groups issues into four buckets: Error, Valid with warnings, Valid, and Excluded. Focus on Errors first, then Valid with warnings. Excluded pages are often intentional (noindexed, canonicalized), but audit them quarterly to catch drift.

## The 8 Most Damaging Error Types

### Server Errors (5xx)

A spike in 5xx errors signals infrastructure problems. Googlebot retries 5xx pages, but if errors persist beyond 48-72 hours, pages get dropped from the index. Check your server logs filtered to Googlebot's user agent. Common causes: overloaded application servers during crawl spikes, misconfigured CDN edge rules, or database connection timeouts under load.

### Redirect Errors

Redirect loops, chains exceeding 5 hops, or redirects to non-200 pages all land here. Audit with Screaming Frog's redirect chain report. The fix is always the same: every redirect should resolve in a single hop to a 200-status destination.

### Soft 404 Errors

Google detected pages returning 200 status codes but displaying error-like content. This happens when your CMS renders empty product pages, search result pages with zero results, or thin category pages. Either return a proper 404 status code or add substantive content to the page.

### Submitted URL Not Found (404)

Pages listed in your sitemap that return 404. This is a trust signal problem. Clean your sitemap by removing dead URLs, and set up automated sitemap generation that only includes live, indexable pages.

### Blocked by robots.txt

Pages Google wants to crawl but cannot access. Cross-reference your robots.txt disallow rules against the URLs flagged. The most common mistake: blocking CSS or JS files that Googlebot needs to render your pages properly.

## Diagnostic Workflow

1. **Export the full error list** from GSC > Pages > select error type > export
2. **Categorize by URL pattern** to identify systemic issues (e.g., all `/product/` pages returning 5xx)
3. **Check server logs** for Googlebot crawl attempts using `grep "Googlebot" access.log`
4. **Test with URL Inspection tool** to see exactly what Google sees for each affected URL
5. **Validate fixes** using the "Validate Fix" button in GSC after deploying changes

## Automated Monitoring

Set up alerts so errors never accumulate silently:

- **GSC email alerts**: Enabled by default, but verify under Settings > Email preferences
- **Google Search Console API**: Pull coverage stats programmatically for dashboards
- **Crawl monitoring**: Run weekly Screaming Frog crawls diffed against the previous week

## Priority Matrix

| Error Type | Impact | Typical Fix Time | Priority |
|---|---|---|---|
| Server errors (5xx) | Critical - pages deindexed in days | Hours | P0 |
| Redirect errors | High - link equity lost | Hours | P1 |
| Soft 404s | Medium - wasted crawl budget | Days | P2 |
| Submitted URL not found | Medium - sitemap trust eroded | Days | P2 |
| Blocked by robots.txt | Varies - depends on page value | Minutes | P1 |

## Benchmarks

A healthy site keeps Error count below 0.5% of total submitted URLs. If your error rate exceeds 2%, treat it as a site-wide incident. After fixing errors, expect Google to re-crawl and revalidate within 3-14 days depending on your site's crawl frequency.
