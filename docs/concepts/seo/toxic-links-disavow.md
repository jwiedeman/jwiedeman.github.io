---
title: "Disavowing links"
group: "Links"
order: 7
summary: Detect harmful backlinks from spam networks and PBNs, build a disavow file correctly, and submit it to Google Search Console to protect your rankings.
status: imported
---

## When to Worry About Toxic Links

Not every low-quality backlink is toxic. Google's algorithms are sophisticated enough to ignore most irrelevant links naturally. You should actively investigate toxic links only when:

- You received a manual action notification in Google Search Console for "unnatural links"
- Your site experienced a sudden ranking drop coinciding with a spike in new referring domains
- You discover evidence of a negative SEO attack (hundreds of spammy links appearing within days)
- You previously engaged in paid link schemes or PBN networks and need to clean up

If none of these apply, do not disavow links preemptively. Google's John Mueller has repeatedly stated that the disavow tool is intended for specific situations, not routine maintenance.

## Identifying Truly Toxic Links

### Characteristics of Toxic Links

- Links from known **private blog networks (PBNs)**: Sites with thin, auto-generated content, no real audience, and link profiles consisting entirely of outbound links to random sites
- Links from **hacked sites**: Legitimate sites injected with spam links, usually in footers or comment sections
- Links from **link farms**: Domains created solely to sell links, often with hundreds of outbound links per page
- Links from **foreign-language spam**: Gambling, pharma, or adult sites in languages unrelated to your market
- Links with **exact-match anchor text at scale**: 50+ links with identical keyword-rich anchors pointing to the same page

### Tools for Detection

**Ahrefs**: In Site Explorer, go to Backlinks and sort by Domain Rating (ascending). Review all links from DR 0-5 domains manually. Also check the "New" backlinks report for sudden spikes.

**Semrush Backlink Audit**: The built-in Toxic Score rates each backlink on a scale. Links scoring above 60 are worth investigating. However, do not blindly trust automated toxic scores -- they produce false positives. Always manually verify before disavowing.

**Google Search Console**: The Links report shows your top linking sites. Cross-reference any suspicious domains against Ahrefs or Semrush data.

## Building the Disavow File

The disavow file is a plain text file with a specific format. You can disavow individual URLs or entire domains:

```
# Spam network discovered 2026-01-15
domain:spamsite1.com
domain:spamsite2.com
domain:link-farm-network.net

# Individual toxic URLs from otherwise clean domains
https://example.com/hacked-page-with-spam-links
https://anothersite.com/injected-footer-link
```

### Best Practices for Disavow Files

- **Disavow at the domain level** when the entire referring domain is spam. Use `domain:example.com` syntax.
- **Disavow individual URLs** when a legitimate site has isolated spam links (such as hacked pages or comment spam).
- **Add comments** (lines starting with #) documenting why each entry was disavowed and when it was added.
- **Keep a changelog** of every disavow file version you submit. Google only processes the most recent file, so each submission must contain all previous entries plus new ones.

## Submitting to Google

1. Navigate to the Google Search Console Disavow Links tool
2. Select your property
3. Upload your .txt disavow file
4. Google confirms receipt but does not process immediately -- allow 2-6 weeks for Google to recrawl the disavowed links and reprocess your site

## Manual Removal Before Disavowing

Before submitting a disavow file, attempt to remove the worst toxic links manually. Contact webmasters of the linking sites and request removal. Document your outreach attempts -- if you later need to file a reconsideration request after a manual penalty, Google wants to see evidence that you tried manual removal first.

## Monitoring After Disavow

Track your ranking positions and organic traffic weekly for 8-12 weeks after submitting a disavow file. Recovery from a manual penalty typically takes 4-8 weeks after the reconsideration request is approved. Algorithmic recovery (no manual action, just poor link profile) takes longer -- often 2-4 months. Continue monitoring for new toxic links monthly using Ahrefs alerts set for new referring domains.
