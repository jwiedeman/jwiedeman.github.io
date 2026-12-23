---
title: Campaign links (UTM)
summary: Add utm_source, utm_medium and utm_campaign to links you control so GA4 can tell where visits came from. Use lowercase, and never tag links inside your own site.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/10917952
    quotes:
      - "you should always use utm_source, utm_medium, and utm_campaign"
      - "utm_id: Campaign ID. Used to identify a specific campaign or promotion. Use the same IDs that you use when uploading campaign data."
      - "utm_source: Referrer, for example: google, newsletter4, billboard"
      - "utm_medium: Marketing medium, for example: cpc, banner, email"
      - "utm_term: Paid keyword"
      - "utm_content: Use to differentiate creatives."
      - "Missing UTM parameters will result in (not set) values being present in reporting."
      - "Parameter values are case sensitive, e.g. utm_source=google is different from utm_source=Google."
      - "This means UTM information isn't captured in these dimensions and is instead populated in the Page location dimension."
      - "You can view Session source/medium, Session medium, Session source, and Session campaign in the Acquisition > Traffic acquisition report."
  - url: https://support.google.com/analytics/answer/11242870
    quotes:
      - "If you use manual tagging and auto tagging together, Google analytics uses the auto-tagged values for source, medium, and other traffic-classification dimensions."
      - "if any UTM parameter is present on the URL, Google Analytics will derive all cross-channel traffic source dimension values from UTM parameters, exclusively"
      - "with more dimensions than you get with manual tagging"
  - url: https://support.google.com/analytics/answer/9756891
    quotes:
      - "Medium = email|e-mail|e_mail|e mail"
      - "Medium matches regex ^(.*cp.*|ppc|retargeting|paid.*)$"
      - "Source matches a regex list of social sites AND Medium matches regex"
      - "Medium is one of (\"social\", \"social-network\", \"social-media\", \"sm\", \"social network\", \"social media\")"
      - "Medium = affiliate"
      - "Medium exactly matches sms"
      - "Medium is one of (\"display\", \"banner\", \"expandable\", \"interstitial\", \"cpm\")"
      - "Google Analytics categorizes the traffic under the \"Unassigned\" channel when there are no other channel rules that match the event data."
  - url: https://support.google.com/analytics/answer/9191807
    quotes:
      - "which is 90 days by default"
      - "The attribution model for sessions stays the non-direct last click attribution model"
  - url: https://support.google.com/analytics/answer/11080067
    quotes:
      - "Sam clicks a link to view the product, which has a UTM parameter of utm_source= \"internal_promotion\"."
      - "Session 3 google / cpc Session 4 partner / affiliate"
  - url: https://support.google.com/analytics/answer/10327750
    quotes:
      - "Analytics automatically recognizes where traffic was immediately before arriving on your site"
order: 4
---

GA4 recognizes the website a visitor came from by itself.[^6] It cannot recognize your newsletter, a QR code or a paid post, unless the link says so.

```text
https://www.example.com/sale?utm_source=newsletter&utm_medium=email&utm_campaign=spring-sale-2026
```

These are the parameters GA4 reports that matter most:[^1]

| Parameter | Holds | Example |
|---|---|---|
| `utm_source` | Who sent them | `newsletter`, `linkedin` |
| `utm_medium` | What kind of link | `email`, `cpc`, `social` |
| `utm_campaign` | Which campaign | `spring-sale-2026` |
| `utm_content` | Which version of the advert or link | `top-button` |
| `utm_term` | Which keyword | `running-shoes` |
| `utm_id` | Campaign ID; use the same one in imported cost data | `1042` |

Always send the first three together. A missing one is reported as `(not set)`.[^1]

## Rules

1. **Lowercase, always.** `Email` and `email` are two rows.[^1]
2. **Choose the medium from GA4's own list.** It decides the [channel](doc:google-analytics/reference/channels). `email`, `social`, `affiliate`, `display` and `sms` each have one. `cpc` and `paid-social` count as paid, and the source then decides the kind: a social network GA4 knows gives Paid Social. An invented medium such as `blast` ends up in **Unassigned**.[^3]
3. **Never tag links between your own pages.** In Google's own example, the current visit keeps its real source, but the visitor's next direct visit is credited to the internal link.[^5] Measure those clicks with an [event](doc:google-analytics/setup/track-events).
4. **Leave Google Ads to auto-tagging.** Its `gclid` carries more detail. If both are present, auto-tagging wins. If the `gclid` cannot be used, GA4 takes everything from the UTM parameters, so a half-tagged link is worse than none.[^2]
5. **Check redirects.** If the link redirects, the parameters must survive.
6. **Keep a shared sheet** of names already used.

Tagged addresses do not create extra rows in reports by page path or landing page, because GA4 leaves UTM parameters out of those. They stay in the **Page location** dimension.[^1]

## Where to see it

**Reports → Acquisition → Traffic acquisition**, then choose **Session campaign**.[^1] A returning visitor who types the address directly keeps the last campaign for up to 90 days by default,[^4] so campaign visits can appear long after it ended.
