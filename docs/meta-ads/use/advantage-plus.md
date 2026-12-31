---
title: Advantage+ campaigns
summary: Meta replaced Advantage+ shopping campaigns with Advantage+ sales campaigns. A campaign is Advantage+ when its budget, audience and placements are all automated. What changed, and what to do with an old one.
status: proven
checked: 2026-12-30
sources:
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/advantage-campaigns
    quotes:
      - "Advantage+ sales and app campaigns are the updated, streamlined versions of"
      - "These campaigns will be displayed in Ads Manager as Advantage+ sales (or app) campaign"
      - "The budget is configured at the ad campaign level using a supported bid strategy"
      - "The following behavior must be applied to **at least one** ad set in the ad campaign"
      - "All ad sets in the ad campaign must fit this criteria"
      - "Placement exclusions may be set on the ad account level"
      - "Existing ASC campaigns with this field will remain functional until v26.0, when they will be paused"
      - "create two ad sets per ad campaign that separate existing customers from new customers"
      - "`OUTCOME_LEADS`: Use this to achieve an Advantage+ leads campaign"
      - "If any of the automation levers return `DISABLED`, the `advantage_state` will reflect `DISABLED`"
      - "fields=name,objective,advantage_state_info"
      - "Make sure this is not a suggestion or relaxed"
      - "No targeting parameters set besides"
      - "Individual targeting options are allowed, but with relaxation"
      - "All legacy ASC/AAC campaigns will be blocked from edits with the release of v26.0 and will no longer be able to use the `migrate_to_advantage_plus` field to migrate"
      - "these campaigns will be editable after v25.0, but may not be duplicated"
      - "cannot be migrated into Advantage+ sales campaigns at all"
      - "will force the campaign into the learning stage"
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog/version25.0
    quotes:
      - "Applies to v25.0+. Will apply to all versions May 19, 2026."
      - "Creation, duplication, and updates to"
  - url: https://developers.facebook.com/blog/post/2025/10/08/upcoming-asc-and-aac-mapi-deprecation-migration-options-to-advantage-plus/
    quotes:
      - "This will maintain the same campaign ID"
      - "This will yield a new campaign ID"
      - "making any campaign edit such as name or budget will trigger a prompt to upgrade"
      - "can only be migrated to Advantage+ structure by duplicating the campaign in the Ads Manager"
      - "ASC Campaigns that contain more than 50 ads in the ad set"
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/reference/targeting-expansion/advantage-audience
    quotes:
      - "These constraints include location constraints, minimum age, language, and custom audience exclusions"
      - "you can pass `age_min` values ranging between 18 and 25 only"
      - "Beginning with v23.0, the"
      - "defaults to `1` or requires an explicit value of either `1` or `0`"
  - url: https://developers.facebook.com/documentation/ads-commerce/marketing-api/bidding/guides/advantage-campaign-budget
    quotes:
      - "automatically and continuously finds the best available opportunities for results across your ad sets"
      - "This target does not guarantee you spend this amount"
  - url: https://developers.facebook.com/docs/graph-api/changelog/
    quotes:
      - "/version26.0) | July 29, 2026"
order: 2
---

Advantage+ shopping campaigns no longer exist as a separate campaign type. Their replacement is the **Advantage+ sales campaign**: an ordinary sales campaign that Meta labels "Advantage+" when its budget, audience and placements are all left to automation.[^1] There are app and leads versions too.[^1]

## What makes a campaign Advantage+

All three must be on. If one is off, the campaign still runs, but as a normal campaign without the label.[^1]

| Part | On when |
|---|---|
| Budget | It is set on the campaign, not on each ad set[^1] |
| Placements | No ad set picks or excludes placements. Exclusions set for the whole ad account are allowed[^1] |
| Audience | At least one ad set uses Advantage+ audience, has no targeting except location, or lets Meta relax the targeting it has[^1] |

**Campaign budget** moves money between ad sets as results come in.[^5] A minimum spend on one ad set is a goal, not a guarantee.[^5]

**Advantage+ audience** treats most of your targeting as a suggestion. It keeps location, minimum age, language and excluded custom audiences as firm limits.[^4] The minimum age can only be between 18 and 25.[^4] If your product must not be shown to people under 30, for example, turn it off for that ad set.

## What happened to Advantage+ shopping campaigns

| Date | Change |
|---|---|
| October 8, 2025 | Marketing API v24.0 stopped creating them. Meta released migration tools[^3] |
| May 19, 2026 | No API version can create, duplicate or update them.[^2] Two kinds stayed editable for the time being: those that cap spending on existing customers, and those with more than 50 ads in the ad set[^1] |
| July 29, 2026 | v26.0 was released.[^6] Meta's guide says that from this version no old campaign can be edited or migrated through the API field, and those that cap spending on existing customers are paused[^1] |

The v26.0 row is what Meta announced beforehand. We found no later page that confirms it.

If you still have an old one:

1. **Open it in Ads Manager.** Before v26.0, any edit, such as a new name, brought up a prompt to upgrade.[^3] One that capped spending on existing customers had to be duplicated there instead.[^3]
2. **If Ads Manager refuses the edit, build a new sales campaign** with the three settings above. This is also the only way for a campaign with more than 50 ads in its ad set, which cannot be converted at all.[^1]

Older guides tell you to send `migrate_to_advantage_plus` through the API. By Meta's own schedule that stopped working with v26.0.[^1] A converted campaign goes back into the learning stage,[^1] so converting saves less than it seems to.

## Limit spending on existing customers

The old percentage setting is gone. Meta's replacement is two ad sets in one campaign:[^1]

1. Make a custom audience of existing customers.
2. Target it in the first ad set, with a daily spending cap. Turn relaxation off for custom audiences, or Meta may show the ads to other people as well.
3. Exclude it in the second ad set, which then reaches new customers.

This works only as well as the customer list is complete. A buyer who is missing from it counts as new.

## Check the status in the API

```
GET /{campaign_id}?fields=name,objective,advantage_state_info
```

`advantage_state` is `ADVANTAGE_PLUS_SALES`, `ADVANTAGE_PLUS_APP`, `ADVANTAGE_PLUS_LEADS` or `DISABLED`. The budget, audience and placement fields beside it show which part is off.[^1] We did not run this against a live account.

Since API v23.0, `advantage_audience` is either on by default for a new ad set or must be sent as `1` or `0`; send `0` to refuse it.[^4] Check this in any tool that creates ad sets for you.

## When to keep control

Automation needs correct conversion data, because it spends toward whatever you report. Fix [duplicate events](doc:meta-ads/setup/deduplication) and wrong order values first. Choose manual settings when the offer is valid only for a narrow group, when each country has a fixed budget, or when you are testing one audience against another. Judge the result against your own sales, not only Meta's count, which follows its [attribution setting](doc:meta-ads/use/attribution).
