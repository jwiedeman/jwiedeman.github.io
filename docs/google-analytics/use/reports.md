---
title: Reports
summary: Which standard report answers which question, how to change what a report shows, and when to leave reports for Explore.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9212670
  - https://support.google.com/analytics/answer/10460557
  - https://support.google.com/analytics/answer/9271392
  - https://support.google.com/analytics/answer/11080067
  - https://support.google.com/analytics/answer/17217303
  - https://support.google.com/analytics/answer/10737381
  - https://support.google.com/analytics/answer/12195621
order: 1
---

Standard reports are the quickest way to a number, and they are the least likely to be sampled. Use them first.

## Which report

| Question | Report |
|---|---|
| Is the tag working now? | Realtime |
| Where do visits come from? | Traffic acquisition |
| Where did new people first come from? | User acquisition |
| Which pages are read? | Pages and screens |
| Which pages do visits start on? | Landing page |
| How often did an event happen? | Events |
| What sold? | Ecommerce purchases |
| Where do people leave the checkout? | Checkout journey |
| Which Google searches led here? | Search Console reports, once [linked](doc:google-analytics/admin/link-products) |

The left menu differs between properties, because it is built from the answers given at setup. If a report is missing, use the search box at the top, or ask an editor to add it.

## Read one properly

1. **Set the date range first.** Leave out today and yesterday; they are incomplete.
2. **Check the scope of the traffic dimension.** "First user source" is how a person first arrived, ever. "Session source" is how this visit began. Plain "Source" is who gets credit for a key event. Mixing them is the most common reading mistake.
3. **Choose one key event** in the Key events column's menu. The default adds all of them together.
4. **Look at the icon beside the title.** It says if data is sampled, hidden or grouped. See [Why the numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ).
5. **"Users" means active users**, not everyone. See [Metrics](doc:google-analytics/reference/metrics).

To compare groups side by side, click **Add comparison**. To break a table down further, click the **+** beside the first column.

## Change a report

Editors and administrators can click **Customize report** to add metrics, remove columns or save a filtered copy. Bounce rate and engagement rate are often missing and can be added here.

The menu is managed in **Reports → Library**. Reports sit in topics, and topics sit in collections. A collection must be published before others see it. Limits: 7 collections, 5 topics in each, 10 reports in each topic. Changes affect everyone who uses the property.

A collection made from a Google template is linked, so Google can change it. Click **Unlink** to freeze it; you cannot link it again.

## Dashboards

Since September 2026, editors can build a one-page dashboard: **Reports → Create → Dashboard**. It holds 15 charts in the free version and 30 in 360. Published dashboards are visible to everyone with access. They do not support segments and cannot be read by API.

For a report that mixes GA4 with other sources, use Looker Studio, or the [BigQuery export](doc:google-analytics/setup/bigquery-export).

## Realtime

It shows the last 30 minutes. Use it to check that tags work or a campaign has started. Its traffic source card covers only people GA4 already knew, so a new campaign may look as if it brought nobody.
