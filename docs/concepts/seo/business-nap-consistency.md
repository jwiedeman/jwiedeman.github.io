---
title: "Name, address and phone consistency"
group: "Local"
order: 3
summary: Ensure your business name, address, and phone number are consistent across 50+ directories, citations, and data aggregators to strengthen local search.
status: imported
---

## What NAP Consistency Means for Rankings

NAP stands for Name, Address, and Phone number. NAP consistency means these three data points are identical across every online mention of your business: your website, Google Business Profile, social media profiles, directory listings, data aggregators, and any other citation source. Google uses NAP consistency as a trust signal when determining local search rankings. Inconsistent NAP data tells Google it cannot confidently associate all those listings with a single verified business entity.

Research from Moz's Local Search Ranking Factors consistently places NAP consistency among the top 5 signals for Local Pack rankings.

## How Inconsistencies Happen

NAP inconsistencies accumulate over time through business moves that leave old addresses on forgotten directory listings, phone number changes that are not propagated to all citations, abbreviation differences (Street vs St., Suite vs Ste., LLC vs L.L.C.), past employees creating profiles on platforms the business no longer monitors, and data aggregator errors propagating incorrect information to hundreds of downstream sites.

Even a single character difference counts as an inconsistency. "123 Main Street, Suite 200" and "123 Main St. Ste. 200" are technically different to citation-matching algorithms.

## The NAP Audit Process

### Step 1: Define Your Canonical NAP

Establish one official version of your business name, address, and phone number. Write it down exactly as it should appear everywhere:

- **Name**: Your legal business name (no keywords, no abbreviations unless that is your official name)
- **Address**: Full street address with consistent formatting. Choose one style and use it everywhere.
- **Phone**: Local number with area code. Use the same format everywhere (e.g., (555) 123-4567)

### Step 2: Audit Existing Citations

Scan every known listing for your business. Tools that automate this process include BrightLocal (Citation Tracker), Whitespark (Local Citation Finder), Moz Local (Listing Score), and Semrush (Listing Management). These tools crawl 50-80+ directories and flag inconsistencies against your canonical NAP.

### Step 3: Prioritize Corrections

Fix citations in this order based on authority and visibility:

1. **Google Business Profile** - your most important listing
2. **Apple Maps and Bing Places** - high authority, feed other sources
3. **Data aggregators** (Data Axle, Neustar Localeze, Foursquare) - these distribute data to hundreds of smaller directories
4. **Major directories** (Yelp, Yellow Pages, BBB, Facebook)
5. **Industry-specific directories** relevant to your business
6. **Remaining citations** found during the audit

### Step 4: Claim and Correct

For each incorrect listing, claim the profile if unclaimed, update the NAP to match your canonical version, and verify the update was saved and is displaying correctly. Some directories take 2-8 weeks to reflect changes.

## Website NAP Best Practices

Your website is the canonical source. Place your full NAP in the footer of every page so it is consistently available site-wide. Mark it up with LocalBusiness schema:

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Your Business Name",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Main Street, Suite 200",
    "addressLocality": "Phoenix",
    "addressRegion": "AZ",
    "postalCode": "85001",
    "addressCountry": "US"
  },
  "telephone": "+1-555-123-4567"
}
```

Use the `tel:` link format for your phone number so mobile users can tap to call and Google can parse it unambiguously.

## Ongoing Monitoring

NAP consistency is not a one-time fix. Run a full citation audit quarterly. Set up Google Alerts for your business name to catch new mentions. Re-audit after any address change, phone number change, or rebrand. Track your citation accuracy score over time. A score above 90% across major directories is the target benchmark.
