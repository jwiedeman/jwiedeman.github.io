---
title: "Indexing anomalies"
group: "Crawling and indexing"
order: 19
summary: Identify sudden drops in indexed pages, phantom deindexing, and crawl budget waste using GSC data, log analysis, and site audit tools.
status: imported
---

## What Counts as an Indexing Anomaly

An indexing anomaly is any unexpected change in how Google discovers, crawls, or indexes your pages. This includes sudden drops in indexed page counts, pages appearing in the index that should not be there, important pages disappearing without explanation, or a widening gap between pages submitted in your sitemap and pages actually indexed.

These anomalies rarely fix themselves. Each one represents either a technical regression, a policy change from Google, or a configuration error that is actively degrading your organic visibility.

## Common Anomaly Patterns

### Sudden Index Drop (More Than 10% in 7 Days)

Check the GSC Pages report for the date the drop began. Cross-reference with deployment logs. The most frequent causes: a robots.txt change that blocked critical sections, a noindex meta tag deployed to production templates, a canonical tag loop introduced during a CMS migration, or a server configuration change that started returning 5xx errors to Googlebot.

### Slow Index Erosion (Gradual Decline Over Weeks)

Harder to detect because it flies under alert thresholds. Usually caused by thin content pages accumulating noindex signals from Google's quality algorithms, internal links being removed during redesigns, or crawl budget being consumed by parameter URLs and faceted navigation.

### Index Bloat (More Pages Indexed Than Expected)

Run a `site:yourdomain.com` search and compare the result count against your known page count. If Google shows 50,000 pages but you only have 5,000 content pages, you have an index bloat problem. Common sources: search result pages being indexed, session ID parameters creating infinite URL variations, or paginated archives without proper canonicalization.

## Diagnostic Process

1. **Establish your baseline**: Export your sitemap URL count and compare against GSC's "Valid" page count weekly
2. **Check the Pages report timeline**: Look for step-function changes that correlate with deployments
3. **Analyze crawl stats**: GSC > Settings > Crawl stats shows requests per day, response codes, and crawl time
4. **Inspect server logs**: Filter for Googlebot and look for status code distribution changes
5. **Run a full-site crawl**: Use Screaming Frog or Sitebulb to compare your crawlable pages against what GSC reports

## Using the URL Inspection API at Scale

For sites with thousands of pages, manual inspection is impractical. Use the URL Inspection API to batch-check indexing status:

```bash
# Check indexing status for URLs from your sitemap
curl -X POST "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inspectionUrl": "https://example.com/page",
    "siteUrl": "https://example.com/"
  }'
```

Key fields to monitor in the response: `indexStatusResult.coverageState` (should be "Submitted and indexed"), `indexStatusResult.robotsTxtState`, and `indexStatusResult.indexingState`.

## Recovery Playbook

| Anomaly | First Action | Expected Recovery Time |
|---|---|---|
| Mass deindexing | Check robots.txt and noindex tags | 1-4 weeks after fix |
| Index bloat | Add noindex to junk URLs, update robots.txt | 2-8 weeks for removal |
| Crawl rate drop | Check server response times, verify Googlebot access | 1-2 weeks |
| Canonical confusion | Audit and fix canonical tags across templates | 2-6 weeks |

## Monitoring Setup

Track these metrics weekly at minimum:

- **Indexed page count** from GSC Pages report (Valid status)
- **Crawl requests per day** from GSC Crawl Stats
- **Sitemap submission ratio**: submitted URLs vs. indexed URLs (target above 85%)
- **Average response time to Googlebot** from crawl stats (keep under 500ms)

Set up alerts for any metric that deviates more than 15% from its 30-day rolling average.
