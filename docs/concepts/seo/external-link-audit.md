---
title: "External links"
group: "Links"
order: 5
summary: Review outbound and inbound external links to protect domain authority and avoid toxic link penalties.
status: imported
---

External links connect your site to the broader web. Outbound links point from your pages to other domains. Inbound links (backlinks) point from other domains to yours. Both affect your SEO, and both require regular auditing to maintain a healthy link profile.

## Outbound Link Audit

### Why Outbound Links Matter
Linking to authoritative, relevant external sources signals to Google that your content is well-researched and connected to trusted information. However, linking to spammy, irrelevant, or dead sites can harm your credibility.

### What to Check
1. **Broken outbound links** - External sites change URLs, go offline, or let domains expire. A crawl tool like Screaming Frog flags outbound links returning 4xx or 5xx status codes.
2. **Links to low-quality sites** - If you link to sites that Google considers spammy, it can associate your site with that low-quality neighborhood.
3. **Relevance** - Outbound links should point to content topically related to your page. Random, off-topic links look unnatural.
4. **Affiliate and sponsored links** - These must use `rel="sponsored"` or `rel="nofollow"` to comply with Google's guidelines.

### rel Attributes for Outbound Links

```html
<!-- Standard editorial link - no special attribute needed -->
<a href="https://authoritative-source.com/study">research study</a>

<!-- Sponsored/paid link -->
<a href="https://partner.com/product" rel="sponsored">partner product</a>

<!-- User-generated content (comments, forums) -->
<a href="https://user-submitted-link.com" rel="ugc">user link</a>

<!-- Untrusted or unvetted link -->
<a href="https://unknown-site.com" rel="nofollow">external reference</a>
```

## Inbound Link (Backlink) Audit

### Why Backlinks Matter
Backlinks remain one of Google's strongest ranking factors. Each quality backlink acts as a vote of confidence for your content. However, toxic backlinks from link schemes, spam networks, or irrelevant sites can trigger manual actions or algorithmic penalties.

### Backlink Analysis Tools
- **Google Search Console** - The Links report shows your top linking sites, most linked pages, and top anchor text. This is the most authoritative source since it reflects Google's own data.
- **Ahrefs, Moz, Semrush** - Third-party tools provide deeper analysis including domain rating, spam scores, and historical link data. Use these to identify toxic links that Search Console does not flag.

### Signs of Toxic Backlinks
- Links from domains with no real content (parked domains, auto-generated pages)
- Large volumes of links from a single foreign-language domain unrelated to your niche
- Links from known link farm or private blog network (PBN) domains
- Anchor text profiles dominated by exact-match commercial keywords (e.g., 80% of anchors are "buy cheap shoes")
- Sudden spikes in backlinks that do not correlate with content publication or PR activity

## The Disavow Process

If you identify toxic backlinks that you cannot get removed by contacting the linking site, use Google's Disavow Tool as a last resort:

1. **Document toxic links** in a text file, one URL or domain per line:
```
# Spam network links
domain:spamsite1.com
domain:spamsite2.com
https://specific-page.com/spam-link
```

2. **Submit the file** through Google Search Console's Disavow Links tool.
3. **Monitor results** over the following 2-4 weeks. Disavow processing is not instant.

Use disavow sparingly. Google's algorithms are good at ignoring most spam links automatically. Only disavow when you have evidence of a manual action or a clear negative SEO attack.

## Monitoring and Maintenance

### Monthly Checks
- Run an outbound link check to catch newly broken external links.
- Review new backlinks in Google Search Console for unexpected or suspicious entries.

### Quarterly Checks
- Full backlink profile audit using a third-party tool.
- Review anchor text distribution for unnatural patterns.
- Check referring domain quality scores and flag any new low-quality sources.

### After Negative SEO Attacks
If you notice a sudden influx of thousands of low-quality backlinks, document the attack, submit a disavow file covering the offending domains, and file a reconsideration request if a manual action has been applied.

## Best Practices Summary

- Link out to relevant, authoritative sources to strengthen your content's credibility.
- Use appropriate `rel` attributes for sponsored, UGC, and untrusted outbound links.
- Audit inbound links quarterly to catch toxic backlinks before they cause ranking damage.
- Keep a running disavow file and update it only when genuinely toxic links are identified.
