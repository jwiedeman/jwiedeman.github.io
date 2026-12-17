---
title: "Brand and non-brand traffic"
group: "Measuring"
order: 4
summary: Separate branded and non-branded search traffic in GSC and GA4 to accurately measure SEO growth, diagnose ranking issues, and report real impact.
status: imported
---

## Why This Segmentation Is Critical

Brand traffic consists of searches containing your company name, product names, or domain. Non-brand traffic comes from generic queries ("best CRM software," "how to track website analytics") where users are not specifically looking for you. Mixing these two segments produces misleading SEO reports.

A site could show 30% organic traffic growth while non-brand traffic is actually declining 15% -- the brand traffic surge from a marketing campaign masks the SEO problem. Separating these segments is the foundation of honest SEO reporting.

## How to Segment in Google Search Console

### Manual Regex Method

In GSC Performance, click "New" filter and select "Query." Use the Regex option with a pattern like:

```
your brand|yourbrand|your-brand|yourdomain
```

Include all common misspellings, abbreviations, and product names. Apply this filter to see brand queries only. Then create a second view with the same pattern as an exclusion filter to isolate non-brand queries.

### Export and Segment Method

For more precise analysis, export the full query report from GSC. In a spreadsheet, flag each query as brand or non-brand using a formula that checks against your brand term list. This produces a clean dataset for trend analysis and reporting.

## How to Segment in Google Analytics 4

GA4 does not natively separate brand from non-brand organic traffic. Use one of these approaches:

### GSC Integration + Looker Studio

Connect GSC and GA4 to Looker Studio. Create a calculated field that classifies queries as brand or non-brand based on a regex match. This gives you the query-level intent data from GSC combined with the behavioral data from GA4.

### Landing Page Proxy Method

Identify landing pages that primarily receive brand traffic (homepage, branded product pages, login pages) versus pages that primarily receive non-brand traffic (blog posts, category pages, guides). Segment GA4 reports by landing page groups as a proxy for brand vs non-brand intent. This is less precise but works without GSC data.

## What Healthy Ratios Look Like

The ideal brand-to-non-brand ratio depends on your business maturity and SEO investment:

- **New or small sites**: 70-80% brand, 20-30% non-brand. Most traffic comes from people who already know you.
- **Growing SEO programs**: 50-60% brand, 40-50% non-brand. Content marketing is generating discovery traffic.
- **Mature SEO programs**: 30-40% brand, 60-70% non-brand. The site captures significant demand from users who have never heard of the brand.

If non-brand traffic is below 20% on a site with an active content strategy, the SEO program is underperforming.

## Diagnosing Issues by Segment

### Brand Traffic Drops

Brand traffic declines usually signal marketing or brand-level problems, not SEO issues. Check for: reduced ad spend or PR activity, competitor brand bidding in paid search, negative press, or seasonal patterns. Verify that your homepage and key branded pages still rank position 1 for brand terms.

### Non-Brand Traffic Drops

Non-brand declines indicate SEO-specific problems. Investigate: algorithm updates (cross-reference with known Google update dates), lost rankings for key non-brand keywords, new competitors entering the SERP, content decay on your top-performing pages, or technical issues affecting crawling and indexing.

### Brand Traffic Growing While Non-Brand Stalls

This pattern suggests your marketing is working but your SEO strategy needs adjustment. Review content quality, topical authority coverage, and backlink acquisition for non-brand-focused pages.

## Reporting Brand vs Non-Brand to Stakeholders

Present both segments in every monthly SEO report. Use separate trend lines on the same chart so growth patterns are visible. Calculate the non-brand share percentage monthly and track it as a KPI. Leadership cares most about non-brand growth because it represents new audience acquisition -- traffic from people who would not have found you without strong SEO.

Set quarterly targets for non-brand traffic growth. A healthy, actively publishing site should target 10-20% quarter-over-quarter non-brand traffic increases.
