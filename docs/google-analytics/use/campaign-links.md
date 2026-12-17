---
title: Campaign links (UTM)
summary: Add utm_source, utm_medium and utm_campaign to links you control so GA4 can tell where visits came from. Use lowercase, and never tag links inside your own site.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/10917952
  - https://support.google.com/analytics/answer/11242870
  - https://support.google.com/analytics/answer/9756891
  - https://support.google.com/analytics/answer/9191807
order: 4
---

GA4 can recognize search engines and websites by itself. It cannot recognize your newsletter, a QR code or a paid post, unless the link says so.

```text
https://www.example.com/sale?utm_source=newsletter&utm_medium=email&utm_campaign=spring-sale-2026
```

| Parameter | Holds | Example |
|---|---|---|
| `utm_source` | Who sent them | `newsletter`, `linkedin` |
| `utm_medium` | What kind of link | `email`, `cpc`, `social` |
| `utm_campaign` | Which campaign | `spring-sale-2026` |
| `utm_content` | Which version of the advert or link | `top-button` |
| `utm_term` | Which keyword | `running-shoes` |
| `utm_id` | Campaign ID, needed to match imported costs | `1042` |

Always send the first three together. If one is missing, it is reported as `(not set)`.

## Rules

1. **Lowercase, always.** `Email` and `email` are two rows.
2. **Choose the medium from GA4's own list.** It decides the [channel](doc:google-analytics/reference/channels). `email`, `cpc`, `paid-social`, `social`, `affiliate`, `display` and `sms` all work. An invented one such as `blast` ends up in **Unassigned**.
3. **Never tag links between your own pages.** It overwrites the true source. Measure those with an [event](doc:google-analytics/setup/track-events).
4. **Leave Google Ads to auto-tagging.** Ads adds its own `gclid`, which carries more detail. If both are present, auto-tagging wins.
5. **Check redirects.** If the link redirects, the parameters must survive.
6. **Keep a shared sheet** of names already used.

Tagged addresses do not create extra rows in page reports. GA4 removes UTM parameters from the page path.

## Where to see it

**Reports → Acquisition → Traffic acquisition**, then choose **Session campaign**. A returning visitor who types the address directly keeps the last campaign for up to 90 days, so campaign visits can appear long after it ended.
