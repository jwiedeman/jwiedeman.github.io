---
title: "CMS share across 32 million domains: WordPress at 67%"
description: "WordPress has 67% of domains with one of six website platforms in the Infrasight index. A live check rejected the WooCommerce count. Data in JSON and CSV."
pubDate: 2026-12-30
tags: ["study", "cms", "wordpress", "ecommerce"]
---

<style>
  .study-bars { list-style: none; padding: 0; margin: var(--space-3) 0; }
  .study-bars li { display: grid; grid-template-columns: 7.5rem minmax(0, 1fr) 3.5rem; gap: var(--space-1); align-items: center; padding: 0.35rem 0; margin: 0; }
  .study-bars b { font-weight: 400; text-align: right; }
  .study-bars i { display: block; height: 0.9rem; background: var(--color-text); }
  .study-figure { margin: var(--space-4) 0; }
  .study-figure figcaption { font-size: var(--text-12); color: var(--color-muted); }
  .study-scroll { overflow-x: auto; }
  blockquote a { overflow-wrap: anywhere; }
  .study-scroll table { margin: var(--space-3) 0; }
  @media (max-width: 480px) {
    .study-scroll th, .study-scroll td { padding: 0.5rem; }
    .study-scroll th { letter-spacing: 0; text-transform: none; }
  }
</style>

**WordPress runs on about 67% of the domains where [Infrasight](/lab/tools/infrasight/) recorded one of six website platforms.** Wix follows with 15%, Shopify with 9% and Squarespace with 8%. Weebly and Drupal have about 1% each.

Infrasight is my own website technology scanner. It has collected far more domains than this study covers. The index used here is the part with at least one detected technology, about 32 million domains, and the shares come from a random sample of it. It finds domains through new TLS certificates, so this is not a sample of all websites.

Before writing this I loaded live home pages to test the labels. Six platforms passed. Eight did not, or could not be tested, and WooCommerce was one of those eight.

<figure class="study-figure">
<ul class="study-bars">
<li><span>WordPress</span><i style="width:100%" aria-hidden="true"></i><b>66.7%</b></li>
<li><span>Wix</span><i style="width:21.9%" aria-hidden="true"></i><b>14.6%</b></li>
<li><span>Shopify</span><i style="width:13.8%" aria-hidden="true"></i><b>9.2%</b></li>
<li><span>Squarespace</span><i style="width:11.7%" aria-hidden="true"></i><b>7.8%</b></li>
<li><span>Weebly</span><i style="width:1.5%" aria-hidden="true"></i><b>1.0%</b></li>
<li><span>Drupal</span><i style="width:1.5%" aria-hidden="true"></i><b>1.0%</b></li>
</ul>
<figcaption>Share of domains with at least one of these six platforms. Bars are drawn relative to WordPress. A domain can carry two platforms, so the shares add to slightly more than 100%.</figcaption>
</figure>

## The numbers

<div class="study-scroll" tabindex="0" role="region" aria-label="Platform share table">

| Platform | Infrasight share | Label confirmed (95% interval) | W3Techs, same six |
|---|---:|---:|---:|
| WordPress | 66.7% | 90% (85–94) | 74.2% |
| Wix | 14.6% | 94% (88–97) | 8.1% |
| Shopify | 9.2% | 91% (84–95) | 11.0% |
| Squarespace | 7.8% | 96% (90–98) | 4.7% |
| Weebly | 1.0% | 95% (90–98) | 0.8% |
| Drupal | 1.0% | 82% (74–89) | 1.2% |

</div>

"Label confirmed" is the share of home pages I could load that still showed clear signs of the platform. The last column is [W3Techs' share of all websites](https://w3techs.com/technologies/overview/content_management) on 30 December 2026, recalculated so that only these six platforms count.

The shares move with the scan date. WordPress was 67.1% in the June 2026 scans and 64.5% in the August to October scans. Shopify went from 9.6% to 7.3%, and Squarespace from 7.3% to 10.4%. The scans reached different sets of sites, so do not read this as a trend. Read the table to the nearest few points.

Download the data: [JSON](/data/infrasight-study.json) or [CSV](/data/infrasight-study.csv).

## Why the WooCommerce count failed

The index labels 35% of its WordPress domains as WooCommerce stores. That looked too high, and it is. There were two causes.

1. **A bad batch.** In about 7% of the index, a September scan recorded WooCommerce but missed WordPress. Without those records the figure drops to 32%.
2. **Shop styling without a shop.** Many WordPress themes and page builders ship styles for WooCommerce even when the plugin does not load. Those pages were counted too. Of 135 WordPress pages where the label was not confirmed, 119 had only this kind of styling.

Only 28% of the WooCommerce labels I could test were confirmed (95% interval 21–35%).

I then checked WordPress home pages directly. **Of 174 confirmed WordPress sites, 25 showed the WooCommerce plugin at work: 14%, with an interval of 10–20%.** Treat that as a low estimate, because I looked only at home pages and some sites hide or bundle the plugin's files. [W3Techs reports 19.6%](https://w3techs.com/technologies/details/cm-wordpress), and counts a technology found on any page of a site.

## What I left out

I kept a platform only if at least 80% of the pages I could load confirmed it. I chose that line during the analysis. These did not pass, so I give no share for them:

- Joomla: 75% confirmed
- Webflow: 72%
- Magento: 71%
- PrestaShop: 39%
- WooCommerce: 28%
- HubSpot: 18%. Most of the others had only a HubSpot script or now redirect to another domain.
- Ecwid: 4%
- GoDaddy Website Builder: not testable. Its servers did not answer most of my requests.

Some platforms are missing because the main scan did not cover them properly. Duda, Tilda, TYPO3, OpenCart, BigCommerce and Blogger are examples. Their absence says nothing about their size.

I also give no total number of sites per platform. The August to October scans recorded nearly twice as many domains as the June scans over the same share of the index, so the raw totals are too low by an unknown amount.

## What counts as a site here

One record is one domain name, not one business or one unique website.

- **Subdomains are rare.** They make up 2.6% of the records behind the table. In 133,200 records, 6 were under myshopify.com, 3 under wixsite.com and 2 under wordpress.com. Free sites on platform addresses are therefore almost absent.
- **Several domains can lead to one site.** In the WordPress check, 30 of the 193 pages that loaded (16%) had redirected to a different domain.

## Method

- **Shares.** On 30 December 2026 I read 144,000 records from 720 random places in the index. I set aside 54 of those places: 47 from the bad batch and 7 with mostly older scans. The other 133,200 records were weighted by how densely each part of the index is filled. Of these, 116,873 had one of the six platforms.
- **Dates.** About 84% of the records come from scans in June 2026. Nearly all the rest are from August to October 2026.
- **Check.** I drew 300 random WordPress domains, 250 with the WooCommerce label and 130 for each other platform. Each home page was requested once, with a 10-second limit and no retries. I looked for signs of the platform with a separate set of checks.
- **Unreachable pages.** Dead domains, timeouts, error pages and bot checks count as unreachable, not as wrong. That was 107 of 300 for WordPress, 32 of 130 for Shopify and 11 of 130 for Wix. If those labels are worse than average, the confirmed rates above are too high.
- **Changes since the scan.** A site that moved to another platform after June counts as not confirmed. The check cannot separate that from a wrong label.

## Why this differs from W3Techs

W3Techs [counts only websites it considers relevant](https://w3techs.com/technologies). It drops redirected domains, near-duplicates and sites without useful content. Infrasight keeps every domain that had a new certificate and a detected platform. That lets in many small, new and forwarded domains, which may explain the larger Wix and Squarespace shares here. I have not tested that explanation.

The two sources agree on the main point: WordPress is several times larger than any other platform. For a third view, the [2025 Web Almanac](https://almanac.httparchive.org/en/2025/cms) puts WordPress at 64.3% of mobile sites that use a CMS, Shopify at 7.3% and Wix at 5.2%.

## How to cite

> Joshua Franklin Wiedeman, "CMS share across 32 million domains", 30 December 2026. https://jfwiedeman.com/blog/cms-share-32-million-domains/

Please say "of domains in the Infrasight index with one of six platforms", not "of all websites". To see what a single site runs, use the [Infrasight lookup](/lab/tools/infrasight/).
