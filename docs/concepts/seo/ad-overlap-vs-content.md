---
title: "Ads and content"
group: "Content"
order: 12
summary: Measure and fix ad-to-content ratios that trigger Google penalties.
status: imported
---

Excessive advertising that obscures or displaces page content is a direct ranking liability. Google's Page Experience signals, the Better Ads Standards, and the Intrusive Interstitial penalty all target pages where ads overwhelm the actual content users came to read.

## How Google Evaluates Ad Density

Google uses multiple signals to assess whether ads degrade user experience:

- **Better Ads Standards**: The Coalition for Better Ads defines 12 ad experiences that fall below an acceptable threshold. Chrome blocks ads on sites that repeatedly violate these standards.
- **Ad density on mobile**: Pages where ads occupy more than 30% of the vertical height of the main content area are flagged. This is measured as a ratio of ad pixels to content pixels within the viewport.
- **Intrusive interstitials**: Full-screen overlays that appear before the user can access content trigger a specific penalty. Exceptions include legally required consent banners and login dialogs for paywalled content.

### Thresholds to Know

| Metric | Safe Zone | Risk Zone | Penalty Zone |
|--------|-----------|-----------|--------------|
| Ad density (mobile) | < 15% | 15-30% | > 30% |
| Ads above the fold | 0-1 units | 2 units | 3+ units |
| Interstitial coverage | < 30% viewport | 30-50% | > 50% |
| CLS from ad injection | < 0.1 | 0.1-0.25 | > 0.25 |

## Measuring Ad-to-Content Ratio

### Manual Audit

1. Load the page on a Pixel 5 viewport (393x851) in Chrome DevTools
2. Screenshot the full page at mobile resolution
3. Measure total content height vs. total ad unit height in pixels
4. Calculate: `ad_density = ad_height / content_height * 100`

### Automated Detection

```javascript
// Detect ad elements and calculate density
function measureAdDensity() {
  const adSelectors = [
    '[id*="google_ads"]', '[class*="ad-slot"]',
    'iframe[src*="doubleclick"]', '[data-ad-unit]',
    '.advertisement', '[id*="banner"]'
  ];

  let totalAdHeight = 0;
  adSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.height > 0) totalAdHeight += rect.height;
    });
  });

  const contentHeight = document.body.scrollHeight;
  const density = (totalAdHeight / contentHeight * 100).toFixed(1);
  console.log(`Ad density: ${density}% (${totalAdHeight}px / ${contentHeight}px)`);
  return parseFloat(density);
}
```

## Fixing Ad Overlap Issues

### Reserve Space to Prevent CLS

Ads that load asynchronously and push content down cause layout shifts. Always reserve space:

```css
/* Fixed-size ad slots prevent layout shift */
.ad-slot-leaderboard { min-height: 90px; width: 728px; }
.ad-slot-rectangle { min-height: 250px; width: 300px; }
.ad-slot-skyscraper { min-height: 600px; width: 160px; }

/* Collapse gracefully if no ad fills */
.ad-slot:empty { min-height: 0; transition: min-height 0.3s; }
```

### Reduce Above-the-Fold Ad Load

- Limit to one ad unit above the fold on mobile
- Place the primary ad after the first paragraph of content, not before it
- Use lazy loading for ad units below the fold with `loading="lazy"` on iframes

### Audit with Lighthouse and CrUX

Run Lighthouse with the "Performance" category to detect CLS caused by ad injection. Cross-reference with CrUX field data in Search Console to see real-user impact. Pages with CLS > 0.1 from ad slots need immediate layout reservations.

## Monitoring and Prevention

- **Google Ad Experience Report**: Check your site status at the Ad Experience Report in Search Console. Sites marked as "Failing" have 30 days to fix violations before Chrome begins filtering ads.
- **Screaming Frog custom extraction**: Add a regex extraction to flag pages where ad-related elements exceed a count threshold during crawls.
- **Real User Monitoring**: Track CLS attribution data to identify which ad units cause the most layout instability across your production traffic.

Sites that maintain clean ad-to-content ratios see 15-25% higher engagement metrics and avoid the ranking suppression that accompanies Better Ads violations.
