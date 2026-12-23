---
title: Why numbers differ from Analytics
summary: "Adobe Advertising and Adobe Analytics count the same ads differently because of lookback windows, view-through weighting, report dates, time zones and channel scope."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/data-variances.md
    quotes:
      - "the same data sets from different systems rarely match completely"
      - "you don't have the option to set different attribution windows for click-throughs and view-throughs"
      - "the conversion on Day 45 would be attributed to the ad within [!DNL Analytics] but not within Adobe Advertising"
      - "a 100 USD revenue order captured in [!DNL Analytics] is discounted to 40 USD in Adobe Advertising if you're using the default view-through weight"
      - "all conversions tracked in [!DNL Analytics] are reported by transaction date"
      - "Adobe Advertising doesn't have access to the [!UICONTROL Email] channel, so it would credit paid search for the conversion."
      - "reports show the search queries as identified by the referring URLs, not the keywords on which users bid"
      - "are of limited value because most query data falls under"
      - "By definition, a click can lead to multiple visits."
      - "We typically see an 85% match rate for [!DNL Search, Social, & Commerce] and a 30% match rate for [!DNL DSP] traffic"
      - "We've observed that most clicks on display ads are accidental clicks"
      - "It's not uncommon for 50-70% of clicks to not result in click-throughs."
      - "In mobile environments, the difference can be as high as 90%"
      - "-to-Clicks ratio is below 85%, then check the following"
      - "by more than 1%, however, contact your Adobe Account Team for assistance"
      - "for each page are zero (0)"
      - "The best practice is to use the same lookback windows and attribution model in both Adobe Advertising and"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-analytics.md
    quotes:
      - "If they don't match, data variances occur across the systems."
order: 2
---

The two systems rarely match, and Adobe says so.[^1] These are the causes it documents:[^1]

| Cause | What you see |
|---|---|
| **Separate windows for views** | Analytics has one window for clicks and views. Adobe Advertising has a shorter one for views. With the defaults, someone who sees an ad on day 1, visits on day 2 and buys on day 45 counts in Analytics only |
| **View-through weight** | A $100 order after a view is $100 in Analytics and $40 in Adobe Advertising by default |
| **Report date** | Adobe Advertising can report a sale on the day of the click. Analytics always uses the day of the sale |
| **Different models** | One product shares credit between ads and the other gives it all to the last |
| **Other channels** | Adobe Advertising sees only its own ads. If an email click came last, Analytics marketing channels credit email and Adobe Advertising still credits the ad |
| **Paid Search Detection** | This old Analytics report shows what people searched for, not the keywords you bid on, and most of it now falls under "unspecified" |

Time zones are one more. If Adobe Advertising, the report suite and the ad network accounts are set differently, their days do not line up.[^2]

The defaults for each window, and who can change them, are in [attribution](doc:adobe-advertising/setup/attribution).

## Check click tracking

First find out whether the gap is a tracking fault. Build this calculated metric in Analytics and limit it to click-through AMO IDs:

```text
AMO ID Instances to Clicks = AMO ID Instances / Adobe Advertising Clicks
```

Adobe typically sees about 85% for Search, Social, & Commerce and about 30% for DSP. The DSP figure is low because most clicks on display ads are accidents, and the person leaves before the page loads. Losing 50 to 70% of clicks this way is not unusual, and on mobile it can reach 90%.[^1]

In Adobe Advertising, the matching check is EF ID Instances divided by clicks. If search falls below 85%, Adobe suggests looking for:[^1]

- Tracking that is missing, or set twice, such as on both the account and the campaign.
- Landing pages that load badly or send data to another report suite.
- Redirects that drop the [tracking codes](doc:adobe-advertising/reference/click-ids).

If AMO ID Instances in Analytics and EF ID Instances in Adobe Advertising differ by more than 1%, contact your Adobe account team.[^1]

## Mistakes in the report itself

- **Comparing clicks with visits.** One click can lead to several visits. Use AMO ID Instances as the stand-in for clicks.[^1]
- **Breaking down ad clicks or cost by page.** Adobe Advertising metrics work only with its own dimensions. By page, they show zero.[^1]

## Bring them closer

Use the same windows and attribution model in both.[^1] Then agree which system answers which question. We suggest Adobe Advertising for bidding and media cost, and Analytics for what people did on the site.
