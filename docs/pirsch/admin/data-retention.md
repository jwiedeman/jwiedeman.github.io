---
title: Data retention and deletion
summary: "Statistics are kept without a time limit and user agents for up to 30 days. You can delete by date range, export aggregates as CSV, and get raw data only on request."
status: proven
checked: 2026-12-22
sources:
  - url: https://pirsch.io/pricing
    quotes:
      - "Data Retention Unlimited Unlimited Unlimited"
  - url: https://docs.pirsch.io/privacy
    quotes:
      - "User-Agent header (separate from a page view for up to 30 days)"
      - "The visitor's IP address is never stored or logged!"
      - "You can delete all or part of your data from the settings"
      - "The fingerprint for a visitors is reset after 24 hours"
  - url: https://docs.pirsch.io/api-sdks/api-v1
    quotes:
      - "This endpoint deletes data asynchronously for given domain ID and dates."
      - "all to delete statistics collected by Pirsch (excluding imported statistics)"
      - "This endpoint deletes the entire user account after a one week grace time"
  - url: https://docs.pirsch.io/get-started/export
    quotes:
      - "To export your aggregated statistics as CSV files, go to the Import / Export Settings page."
      - "We offer raw data exports and custom formats upon request."
  - url: https://docs.pirsch.io/billing
    quotes:
      - "If you mark your account for deletion on the Account Settings page, your subscription will be canceled."
      - "while your account is marked for deletion, the deletion will be canceled"
  - url: https://docs.pirsch.io/advanced/events
    quotes:
      - "You must ensure that no Personally Identifiable Information (PII) is sent within a metadata field."
order: 5
---

| Data | Kept |
|---|---|
| Statistics | No time limit, on every plan[^1] |
| User agents | Up to 30 days, apart from the page views[^2] |
| IP addresses | Not stored, says Pirsch.[^2] There is a [logging option to check](doc:pirsch/setup/consent#the-ip-logging-option) |

Pirsch has no setting we could find that deletes old statistics on a schedule. If your policy sets a limit, you have to delete the data yourself.

## Delete data

You can delete all or part of a site's data from its settings.[^2] The API does the same with `DELETE /api/v1/statistics`: it takes a start and end date and a `kind`, which limits the deletion to events, to imported statistics, or to everything except imports. It runs in the background, so numbers do not drop at once.[^3] A scheduled call to it is the way to enforce a retention period.

## Export

Open the **Import / Export** settings page, click **Export data to CSV**, and choose the period and the data. The files hold aggregated statistics, not single visits. Raw data and other formats are available from support on request.[^4]

## Close the account

Mark the account for deletion on the **Account Settings** page. That cancels the subscription. Changing your plan afterwards cancels the deletion.[^5] The account and all its dashboards are deleted after a one-week grace period,[^3] so export first.

## Requests from one person

A visitor's hash is reset after 24 hours,[^2] so there is normally no way to find one person's records. The exception is what you put there yourself. Pirsch forbids personal data in event metadata,[^6] and if some slips in, the documented deletion works by date range, not by person.
