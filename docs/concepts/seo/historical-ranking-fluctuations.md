---
title: "Ranking drops"
group: "Measuring"
order: 5
summary: Identify causes of keyword ranking volatility by correlating algorithm updates, technical changes, and competitor activity.
status: imported
---

Ranking fluctuations are normal. Google runs thousands of algorithm updates per year, and positions shift constantly. The question is not whether your rankings fluctuate but whether you can distinguish routine volatility from meaningful drops that require action.

## Normal vs. Abnormal Fluctuations

### Routine Volatility

- Position changes of 1-3 spots day-to-day are normal for competitive keywords
- New content entering the index temporarily displaces existing results
- Google's freshness algorithms rotate results for queries with a time-sensitive component
- SERP feature changes (featured snippets appearing or disappearing) shift positions without changing your actual ranking quality

### Signals of a Real Problem

| Pattern | Likely Cause | Urgency |
|---------|-------------|---------|
| Sudden drop of 10+ positions across many keywords | Algorithm update or manual action | High |
| Gradual decline over 3-6 months | Content decay or competitor improvement | Medium |
| Drop on specific pages only | Technical issue (noindex, canonical, redirect) | High |
| Drop after a site migration | Broken redirects, lost internal links | Critical |
| Volatility spikes matching Google update dates | Algorithm sensitivity | Medium |

## Building a Ranking History Timeline

### Step 1: Gather Data Sources

Combine multiple data sources for a complete picture:

- **Google Search Console**: 16 months of impression and click data by query and page
- **Ahrefs/SEMrush**: Historical keyword position tracking (daily snapshots)
- **Google Analytics**: Organic traffic trends with landing page breakdown
- **Server logs**: Crawl frequency changes from Googlebot

### Step 2: Create an Event Timeline

Map ranking changes against known events:

```
Timeline format:
[Date] [Event Type] [Description]
---
2024-01-15  ALGO     Google core update rollout begins
2024-01-18  DROP     -15 positions on "blue widgets" cluster
2024-02-01  TECH     Deployed new URL structure, 500 redirects added
2024-02-05  DROP     -8 positions on /products/ pages
2024-02-10  FIX      Fixed 47 broken internal links from migration
2024-02-28  RECOVER  Positions restored to pre-migration levels
2024-03-12  ALGO     Google spam update
2024-03-12  STABLE   No impact detected
```

### Step 3: Correlate with Algorithm Updates

Check algorithm update trackers when you see ranking changes:

- **Google Search Status Dashboard**: Official confirmed updates from Google
- **SEMrush Sensor**: SERP volatility index showing how much results are changing globally
- **Moz Mozcast**: Temperature gauge of Google algorithm turbulence

If your drop coincides with a confirmed core update and your competitors shifted too, the cause is algorithmic. If only your site dropped, the cause is likely site-specific.

## Common Causes and Fixes

### Algorithm Update Losses

Core updates re-evaluate content quality. If you lost rankings after a core update:

1. Identify which pages dropped using Search Console's Performance report (compare date ranges)
2. Audit those pages against the top 3 results that replaced you
3. Look for content quality gaps: depth, freshness, E-E-A-T signals, multimedia
4. Improve content substantially -- minor edits do not recover core update losses
5. Wait for the next core update (typically 2-4 months) to see recovery

### Technical Regression

Check these immediately after any unexplained drop:

```bash
# Quick technical checks
# 1. Verify pages are indexable
curl -sI https://example.com/target-page | grep -E "X-Robots|noindex"

# 2. Check canonical tags
curl -s https://example.com/target-page | grep -i canonical

# 3. Verify robots.txt isn't blocking
curl -s https://example.com/robots.txt

# 4. Check HTTP status
curl -sI -o /dev/null -w "%{http_code}" https://example.com/target-page
```

### Content Decay

Pages that ranked well 18+ months ago may have decayed:

- Statistics and data points become outdated
- Competitor content surpasses yours in depth or freshness
- Search intent shifts (informational query becomes transactional)
- External links to your page rot, reducing authority

**Fix**: Update content with current data, expand sections that competitors cover better, and refresh the publication date only when substantive changes are made.

### Competitor Activity

Sometimes your rankings drop not because you got worse but because a competitor got better:

- Run a SERP history check on your target keywords to see who replaced you
- Analyze the winning pages for content length, topical depth, backlink count, and page experience scores
- Identify gaps you can close rather than trying to replicate their exact approach

## Setting Up Ranking Monitoring

### Automated Tracking

Track your top 50-100 keywords daily in a rank tracking tool. Configure alerts for:

- Any keyword dropping 5+ positions in a single day
- Average position across all tracked keywords declining 3+ positions over a week
- Any page-1 keyword falling to page 2

### Search Console Monitoring

```
# Weekly check routine:
1. Performance > Compare last 7 days vs. previous 7 days
2. Sort by "Position change" (biggest drops first)
3. Click into each dropped query to see which page lost position
4. Cross-reference with the Pages report to check index status
```

### Build Institutional Knowledge

Document every significant ranking change, its cause, and its resolution. Over time, this log becomes your most valuable SEO asset -- it tells you how your specific site responds to algorithm changes and technical issues, making future diagnosis faster and more accurate.
