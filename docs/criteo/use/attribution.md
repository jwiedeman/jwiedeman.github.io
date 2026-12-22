---
title: Attribution and deduplication
summary: Criteo credits a sale by default if it follows a click within 30 days; custom reports offer click, view and combined windows, last click through UTM parameters, and your own attribution through the deduplication parameter.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.criteo.com/kb/guide/en/about-attribution-models-for-custom-reports-Vt7gYo86wi.md
    quotes:
      - "The default attribution model at Criteo is Post-click 30 days."
      - "A sale is attributed to your campaign when a user views your ad and purchases a product within the following 14 days."
      - "within the following 30 days or if they view your ad and purchase a product within the next 24 hours"
      - "To enable this, campaigns should include UTM parameters"
      - "Criteo relies on HTTP referrer data collected via tracking to identify the last click before conversion."
      - "This can be done using the Criteo Deduplication Parameter in transaction events to indicate whether the transaction is attributed to Criteo or not."
      - "we utilize this data for both reporting and as input for the engine"
      - "Google Analytics now uses a Data Driven Attribution (DDA) model as its default attribution type"
      - "Ensure that you have at least one live campaign to access a custom report."
  - url: https://help.criteo.com/kb/guide/en/conversion-events-reporting-Gu0uL606gZ.md
    quotes:
      - "Last click and Client Attribution are not supported for Conversion Events."
  - url: https://help.criteo.com/kb/guide/en/all-criteo-onetag-events-and-parameters-vZbzbEeY86.md
    quotes:
      - "This tag should fire for ALL conversion events regardless of attribution."
      - "deduplication: ##Deduplication##"
  - url: https://help.criteo.com/kb/guide/en/validating-criteo-onetag-for-transactions-KQ5L4jN9Py.md
    quotes:
      - "we optimize the content of your banners by excluding the purchased product from retargeting"
  - url: https://help.criteo.com/kb/guide/en/third-party-attribution-report-Bjoe67DGog.md
    quotes:
      - "Currently, only Google Analytics is supported on Commerce Growth."
      - "compares them with Criteo attribution and costs"
      - "both utm\\_source and utm\\_id are required"
      - "utm\\_source=criteo&utm\\_id={{adsetid}}"
      - "The format of Transaction IDs must be equal for Google Analytics and Criteo to enable the matching."
      - "will only show data up to 3 days in the past"
      - "Parameters set at the **Ad level override** those set at the **Adset level.**"
      - "conversions may appear as **Unknown** or may not be reported"
  - url: https://help.criteo.com/kb/guide/en/connections-7mH0yNkkc4.md
    quotes:
      - "it does require action by a user who has Administrator access to your Google Analytics account"
      - "Open the ad set editing menu for your desired ad set and choose **Name, bid, budget, and schedule**"
      - "Regardless of the attribution method you choose, it will not affect your Analytics."
      - "you may see a decrease in efficiency as measured by Criteo"
      - "Make sure the event is named exactly purchase."
      - "Criteo OneTag sends Transaction\\_1234, Google Analytics sends 1234"
order: 1
---

The default is **[[fact:criteo#default_attribution]]**: a sale counts if the person clicked a Criteo ad in the 30 days before buying.[^1] That is generous to Criteo, because it ignores whatever else the person clicked in those 30 days.

## Models in custom reports

Custom reports can show other models. They need at least one live campaign.[^1]

| Model | Counts a sale after |
|---|---|
| 30 days click (default) | A click in the past 30 days |
| 7 days click, 1 day click | A click in that period |
| 1, 7, 14 or 30 days view | An ad view in that period |
| 30 days click + 1 day view | Either |
| 7 days click + 1 day view | Either |
| Last click | Criteo was the last click before the sale |
| Client attribution | You told Criteo the sale was its own |

[Conversion Events](doc:criteo/setup/track-events#leads), such as leads and add-to-carts, support the click, view and combined windows, but not last click or client attribution.[^2]

## Use last click

Tag Criteo's ad links with `utm_source`, `utm_medium`, `utm_campaign` and `utm_id`. Criteo combines these with the referrer to find the last click before the sale.[^1] A click that reaches your site with neither is invisible to this model, so it is only as good as the tagging of your other channels.

## Report your own attribution

If you run your own attribution, pass the result in the sales tag's `deduplication` parameter. Criteo uses it for reports and as an input to bidding.[^1] Its public guide shows the parameter without listing the accepted values,[^3] so ask your Criteo contact before you build it.

Keep firing the sales tag for **every** order, including those you credit elsewhere.[^3] Criteo also uses it to stop advertising a product that the person has just bought.[^4]

## Compare with Google Analytics

Google Analytics uses data-driven attribution by default, so its totals can differ sharply from Criteo's.[^1] If you connect your GA4 account, the Third Party Attribution report shows both side by side.[^5] Connecting needs an administrator of the GA4 account.[^6] The report depends on five things:[^5]

- Every ad set carries the suffix `utm_source=criteo&utm_id={{adsetid}}`. If either is missing, sales can land under "Unknown" or vanish.
- Tracking set on a single ad replaces the tracking set on its ad set, so an ad with its own settings needs both parameters too.
- Order IDs are identical in GA4 and the OneTag. `Transaction_1234` and `1234` count as two different sales.[^6]
- The GA4 purchase event is named exactly `purchase`.[^6]
- You wait: the newest data is three days old.

You can also choose what an ad set optimizes toward: open its **Name, bid, budget, and schedule** menu and set **Attribution method**. This changes bidding, not how reports count sales.[^6] If you pick Google Analytics, results may look worse in Criteo's own reports, because the ad set now aims for sales that GA4 credits.[^6]

If Criteo and your shop disagree on the number of sales, rather than on who earned them, that is a tagging problem: see [fewer sales than your shop records](doc:criteo/troubleshoot/common-problems#fewer-sales-than-your-shop-records).
