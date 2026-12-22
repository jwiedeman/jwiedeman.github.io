---
title: "Sampling"
group: "When data is missing or wrong"
order: 10
summary: "When a report is an estimate from part of your data, how far off it can be, and which kind of sampling loses data for good."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/analytics/charts/optimize-query-performance
    quotes:
      - "events based on a randomly selected 10% sample of users"
      - "It then up-samples the results"
      - "click Sampled: 10% to turn off query time sampling"
      - "Project administrators can set query time sampling as the default for all new charts in a project."
  - url: https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData
    quotes:
      - "To calculate the percentage of available data that was used in this report, compute samplesReadCount/samplingSpaceSize."
      - "if the results are not sampled, this field will not be defined"
      - "If true, indicates some buckets of dimension combinations are rolled into"
      - "If subjectToThresholding is true, this report is subject to thresholding"
  - url: https://developers.cloudflare.com/analytics/analytics-engine/sampling/
    quotes:
      - "accuracy depends on the total number of data points queried and their distribution"
      - "results get quantized"
      - "and may even be rounded to 0 entirely"
  - url: https://amplitude.com/docs/admin/account-management/manage-event-volume
    quotes:
      - "Amplitude does not sample by default."
      - "Scale is a paid add-on intended for extremely high volume customers."
      - "User-level sampling preserves data integrity better than random event-level sampling"
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "Clarity records up to 100,000 sessions per project per day."
      - "Heat maps are limited to up to 100,000 page views per heat map."
  - url: https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc331.htm
    quotes:
      - "mean and the variance of this distribution are equal to"
  - url: https://experienceleague.adobe.com/en/docs/analytics/technotes/low-traffic
    quotes:
      - "By default, a threshold of 2,000,000 unique values is set per dimension, per report suite, per calendar month."
      - "Dimension items collected after the threshold is exceeded are bucketed under Low-Traffic."
      - "individual dimension items can return to reporting their own dimension item"
  - url: https://matomo.org/no-data-sampling/
    quotes:
      - "Matomo provides unsampled reports across all plans"
  - url: https://mixpanel.com/blog/query-time-sampling/
    quotes:
      - "our query engine will select a 10% sample of users for analysis"
      - "All historical data outside of the sample set remains lost."
      - "for eligible Enterprise customers"
      - "Published: Jun 1, 2019"
---

A sampled report reads part of the data and scales the result up. For a site-wide total it is usually close enough. For a small segment it can be badly wrong, and it looks just as exact. Find out first whether the sampling happened when you asked the question or when the data was collected, because only the first can be undone.

## Sampled when you ask

All the data is stored, and the tool reads some of it to answer faster. Ask again without sampling and you get the full answer.

- **Google Analytics 4** can sample large queries. [Why the numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ) has the limits and shows how to spot it on screen. In the Data API, look at `samplingMetadatas`: divide `samplesReadCount` by `samplingSpaceSize` for the share that was read. When the field is missing, the result is not sampled.[^2]
- **Amplitude** can answer from 10% of users and scale up. To switch it off on a chart, click **Sampled: 10%** beside the lightning bolt. An administrator can make sampling the default for new charts, so look for that label even if you never turned it on.[^1]
- **Mixpanel** announced the same method in 2019 as a switch on reports for eligible Enterprise customers, also with 10% of users. It had earlier sampled at collection and dropped that approach, partly because switching it off could not bring back the lost history.[^9]
- **Matomo** says it does not sample its reports on any plan.[^8]

A script that pulls API reports should check for sampling on every call and store the share next to the numbers. Nobody can tell afterward from the figures alone.

## Sampled when it is collected

Here the rest was never kept.

- **Amplitude** offers this as a paid add-on for very large customers and does not do it otherwise.[^4]
- **Microsoft Clarity** records up to 100,000 sessions a day per project, and a heat map uses up to 100,000 page views.[^5] On a big site, a particular customer's recording may not exist.
- **Your own tag** may be doing it. Search the tag manager for a trigger that fires on a random percentage of visits, often left behind from a trial.

If you sample on purpose, keep or drop whole users, not single events. Amplitude does this because random events leave incomplete data.[^4] A funnel built from a random tenth of all events would show almost nobody finishing it.

## How wrong a sampled number can be

The percentage sampled is the wrong thing to look at. Accuracy depends on how many data points were read.[^3] Counts of independent events vary by about their own square root, since in the Poisson distribution the variance equals the mean.[^6] That gives a rule of thumb:

| Events of the kind you care about, in the sample | Likely error, 95% of the time |
|---|---|
| 100 | ±20% |
| 1,000 | ±6% |
| 10,000 | ±2% |

Suppose a report reads 10% of the data and shows 1,000 purchases from email. It found 100 and multiplied by ten, so the true figure is probably between 800 and 1,200. A 15% rise on last month means nothing at that size. If users were sampled and some buy often, the error is larger.

Rare things suffer most. In a small sample they come out in steps, or as zero.[^3]

## Reports that look sampled but are not

- **Grouped rows.** Adobe Analytics puts new values into **Low-Traffic** once a dimension passes 2,000,000 unique values in a calendar month, by default. A value that then becomes popular can get its own row back.[^7] GA4 has a similar **(other)** row, flagged as `dataLossFromOtherRow` in the API.[^2] Totals stay right and individual rows go missing. The remedy is fewer unique values.
- **Hidden rows.** GA4 can withhold rows that fall below a minimum aggregation threshold, flagged as `subjectToThresholding`.[^2]

## Get an unsampled answer

Use a standard report instead of a custom one, shorten the dates, or remove a segment. When a question comes up every month, query the raw export instead. Shorter ranges can be added together for events and revenue, but never for users: someone active in two of the periods would be counted twice.

Do not use sampled figures for finance, for the result of an A/B test, or to say that a small segment has changed.
