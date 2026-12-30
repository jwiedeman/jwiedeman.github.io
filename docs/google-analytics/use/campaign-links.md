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
      - "utm_source_platform: The platform responsible for directing traffic to a given Analytics property"
      - "we strongly recommend that you set all relevant UTM parameters, especially utm_source, utm_medium, utm_campaign, utm_id, and utm_source_platform."
      - "Missing UTM parameters will result in (not set) values being present in reporting."
      - "Parameter values are case sensitive, e.g. utm_source=google is different from utm_source=Google."
      - "Landing page + query string"
      - "Page path + query string"
      - "This means UTM information isn't captured in these dimensions and is instead populated in the Page location dimension."
      - "You can view Session source/medium, Session medium, Session source, and Session campaign in the Acquisition > Traffic acquisition report."
  - url: https://support.google.com/analytics/answer/11242870
    quotes:
      - "If you use manual tagging and auto tagging together, Google analytics uses the auto-tagged values for source, medium, and other traffic-classification dimensions."
      - "In instances where the GCLID or DCLID cannot be used as intended, if any UTM parameter is present on the URL, Google Analytics will derive all cross-channel traffic source dimension values from UTM parameters, exclusively."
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

GA4 can recognize a referring website.[^6] To distinguish a link in your newsletter from the same link on a printed flyer, give each placement its own campaign URL.[^1]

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
| `utm_id` | Campaign ID used to match imported cost data | `1042` |
| `utm_source_platform` | Platform that sent the traffic | `Search Ads 360` |

Always send the first three together. A missing one is reported as `(not set)`.[^1]

## Two links in one email

Suppose the headline and the button both lead to the sale. Keep the source, medium and campaign identical. Change only `utm_content` to tell the two links apart.[^1]

| Placement | Append to the example URL above |
|---|---|
| Headline | `&utm_content=headline` |
| Button | `&utm_content=top-button` |

Before sending, click both links in a test email. Check that each final address still contains `utm_campaign=spring-sale-2026` and the right content value. If both say `headline`, fix the button link before comparing placements.

## Rules

1. **Lowercase, always.** `Email` and `email` are two rows.[^1]
2. **Check the source and medium together.** GA4 uses both in its [channel rules](doc:google-analytics/reference/channels). The mediums `email`, `social`, `affiliate`, `display` and `sms` each have a channel. For paid links, a recognized social network paired with `paid-social` qualifies for Paid Social. A custom medium such as `blast` leads to **Unassigned** only if no channel rule matches.[^3]
3. **Never tag links between your own pages.** In Google's own example, the current visit keeps its real source, but the visitor's next direct visit is credited to the internal link.[^5] Measure those clicks with an [event](doc:google-analytics/setup/track-events).
4. **Leave Google Ads to auto-tagging.** It gives you more dimensions than manual tags, and takes precedence for traffic classification. If GA4 cannot use the click ID and finds even one UTM parameter, it derives cross-channel traffic dimensions exclusively from the manual tags.[^2] Include all relevant fields, including campaign ID and source platform where applicable, to avoid **(not set)** values.[^1]
5. **Check redirects.** If the link redirects, the parameters must survive.
6. **Keep a shared sheet** of names already used.

## Where to see it

**Reports → Acquisition → Traffic acquisition**, then choose **Session campaign**.[^1] A returning visitor who types the address directly keeps the last campaign for up to 90 days by default,[^4] so campaign visits can appear long after it ended.

## Why are my UTM tags missing?

| What you see | What to check |
|---|---|
| Both email links show up as `/sale` | Look at **Page location**. GA4 omits UTM parameters from **Landing page + query string** and **Page path + query string**, even though both names mention the query string.[^1] |
| The campaign appears, but the medium is **(not set)** | Compare the final URL with the one you sent. Look for a missing or empty `utm_medium`.[^1] |
| The medium appears, but the channel is **Unassigned** | Check the source and medium against the [channel rules](doc:google-analytics/reference/channels). GA4 received a value, but no rule matched.[^3] |
| One campaign appears twice | Compare spelling and capitalization. GA4 treats `Spring-Sale` and `spring-sale` as different values.[^1] |
