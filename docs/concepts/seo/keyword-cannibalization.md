---
title: "Keyword cannibalization"
group: "Content"
order: 6
summary: Detect pages competing for the same keyword, consolidate rankings, and recover lost organic traffic with a step-by-step cannibalization audit.
status: imported
---

## What Is Keyword Cannibalization

Keyword cannibalization occurs when two or more pages on the same domain target the same primary keyword, forcing Google to choose between them. Instead of one strong page ranking well, both pages split authority, backlinks, and click-through rate. The result is weaker rankings for both.

This is one of the most common -- and most overlooked -- causes of stalled organic growth on sites with 50+ pages.

## How to Detect Cannibalization

### Google Search Console Method

Open GSC, navigate to Performance, and filter by a single query. Switch to the Pages tab. If more than one URL appears with meaningful impressions for the same query, you have cannibalization. Pay special attention to queries where the ranking URL fluctuates between pages across different date ranges -- this "URL flipping" is a strong signal.

### Screaming Frog Method

Crawl your site and export all title tags and H1s. Sort alphabetically and look for near-duplicate titles. Then cross-reference with GSC data to confirm whether those pages compete for the same queries.

### Ahrefs / Semrush Method

In Ahrefs, use Site Explorer and go to Organic Keywords. Filter for your domain and sort by keyword. Look for the same keyword appearing with multiple URLs. In Semrush, the Cannibalization Report under Position Tracking automates this detection and flags severity.

## Severity Assessment Framework

Not all cannibalization requires action. Use this priority matrix:

- **Critical**: Two pages ranking positions 4-15 for a keyword with 1,000+ monthly searches. Consolidation could push one page into the top 3.
- **High**: URL flipping detected in GSC -- Google cannot decide which page to rank. Traffic is volatile week over week.
- **Medium**: Two pages rank but one clearly dominates (position 3 vs position 45). The weaker page is wasting crawl budget.
- **Low**: Two pages target overlapping long-tail variants but serve different intent. May not need action.

## Resolution Strategies

### 301 Redirect and Consolidate

When two pages cover the same topic with no unique value in either, pick the stronger one (more backlinks, better engagement metrics) and 301 redirect the other. Merge any unique content from the weaker page into the surviving one before redirecting.

### Differentiate Intent

If both pages have value but overlap on keywords, rewrite one to target a different search intent. For example, keep the comparison page targeting "best project management tools" and rewrite the other to target "how to choose project management software."

### Canonical Tags

Use `rel="canonical"` when you need both pages to exist (such as filtered category pages in ecommerce) but want to consolidate ranking signals to one version.

### Internal Linking Restructure

Ensure all internal links for the target keyword point to your preferred URL. Audit anchor text across the site using Screaming Frog's internal link analysis. Inconsistent internal linking is one of the most common causes of cannibalization.

## Monitoring After Fixes

After resolving cannibalization, track the consolidated URL in GSC for 4-6 weeks. Expect a temporary ranking dip in the first 1-2 weeks as Google reprocesses. Set up a Semrush Position Tracking project with cannibalization alerts enabled so you catch new instances before they cause damage.
