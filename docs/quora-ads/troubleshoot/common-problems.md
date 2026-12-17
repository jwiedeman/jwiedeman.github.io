---
title: Common problems
summary: Fix Quora Ads pixel loading failures, zero-conversion reports, and audience sync problems with diagnostic walkthroughs.
status: imported
---

## Symptom Library

- Quora Pixel not loading: `qp` function undefined or `qtrack` requests absent from Network tab
- Conversion tracking showing zero conversions despite confirmed user activity
- Custom audiences stuck below the 300-user minimum required for targeting
- Event parameters not appearing in Quora Events Manager
- Domain verification failing or stuck in "Pending" state
- Reporting data delayed beyond the expected 24-48 hour processing window

## Debugging the Quora Pixel in DevTools

The Quora Pixel fires requests to `q.quora.com` that you can inspect directly:

1. Open Chrome DevTools > Network tab and filter for `qtrack` or `q.quora.com`.
2. Trigger a conversion event on your page and look for a request to `https://q.quora.com/qtrack`.
3. Examine the request payload. Key parameters to verify:

```javascript
// Base pixel installation (should fire on every page)
qp('init', 'YOUR_PIXEL_ID');
qp('track', 'ViewContent');

// Conversion event with parameters
qp('track', 'Generic', {
  revenue: 49.99,
  currency: 'USD',
  order_id: 'ORD-12345'  // Used for deduplication
});
```

4. The response should be a `200` status with a 1x1 transparent GIF. A `403` indicates the pixel ID is invalid or the domain is not verified.
5. If `qp is not defined` appears in the Console, the base pixel script (`https://a.quora.com/qevents.js`) failed to load. Check for CSP headers or ad blockers preventing the script.

## Conversion Window Settings

Quora uses a fixed attribution model that affects how conversions are counted:

- **Click-through window**: 28 days (default). A user who clicks your ad and converts within 28 days is attributed to Quora.
- **View-through window**: 1 day (default). Impressions are only credited if the user converts within 24 hours.
- These windows are configured at the campaign level under Conversion Settings. Changing them only affects future data -- it is not retroactive.
- If your sales cycle exceeds 28 days, conversions will be undercounted. Consider supplementing with UTM parameters and your own analytics for long-cycle attribution.

## Audience Size Minimum Requirements

Quora enforces strict audience size minimums:

| Audience Type | Minimum Size | Notes |
|---------------|-------------|-------|
| Website traffic (retargeting) | 300 users | Based on Quora-matched users, not total visitors |
| Lookalike audiences | 300 seed users | Seed audience must meet minimum first |
| Contact list upload | 300 matched users | Upload more contacts to increase match rate |
| Engagement audiences | 300 users | Based on users who engaged with your Quora content |

If your audience is stuck below 300 users:
1. Verify the pixel is firing on high-traffic pages, not just the conversion page.
2. Check that the pixel has been active for at least 7 days -- it takes time to accumulate matched users.
3. Quora can only match users who are logged into Quora when they visit your site. Lower match rates are expected compared to platforms like Facebook.

## Domain Verification Issues

Domain verification is required before conversion tracking works:

1. Go to Quora Ads Manager > Pixels & Events > Domain Verification.
2. Add a DNS TXT record or upload an HTML verification file to your domain root.
3. DNS propagation can take up to 72 hours. Use `dig TXT yourdomain.com` to check if the record is live.
4. If verification is stuck in "Pending" after 72 hours, try the HTML file method as a fallback.
5. Subdomains must be verified separately. If your pixel fires on `shop.example.com` but you only verified `example.com`, events from the subdomain may not be tracked.

## Reporting Delay Expectations

Quora's reporting pipeline has known processing delays:

- **Real-time data**: Impressions and clicks appear within 1-2 hours in the Ads Manager dashboard.
- **Conversion data**: Takes 24-48 hours to fully process. Do not evaluate campaign performance based on same-day conversion numbers.
- **Audience size updates**: Custom audience counts refresh every 24 hours.
- If data is missing after 72 hours, file a support ticket with the pixel ID, date range, and expected event counts.

## Escalation & Communication

- Quora Ads Support: Submit tickets via Ads Manager with your pixel ID and affected campaign IDs.
- For API issues, include the full request/response pair and your API access token (redact the secret).
- Account managers (available for spend over $10K/month) can expedite support tickets.

## Preventive Maintenance

- Weekly pixel validation: filter DevTools Network tab for `qtrack` requests on all conversion pages after deployments.
- Monthly audience size review: flag audiences approaching the 300-user minimum.
- Quarterly conversion tracking audit: compare Quora-reported conversions to your analytics platform.
- Monitor domain verification status after DNS changes or domain migrations.
