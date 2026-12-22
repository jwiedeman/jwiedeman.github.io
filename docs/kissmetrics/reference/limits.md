---
title: Limits
summary: Name lengths, the 65,535-name cap, value sizes, processing and alias delays, the oldest dates accepted, API rate, and how far back exports reach.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/docs/technical-notes-on-events-and-properties
    quotes:
      - "Keep event names under 255 characters."
      - "Keep property names under 255 characters."
      - "Commas (,) and colons (:) will be changed to spaces"
      - "upper limit of 65,535 unique event names"
      - "upper limit of 65,535 unique property names"
      - "The values of properties can be text or numbers: 512 characters. We do not support JSON-structured values."
      - "We keep data from 2009 on. We will not be able to store your imported data from 2008 or before."
  - url: https://support.kissmetrics.io/reference/api-specifications-1
    quotes:
      - "255 char string"
  - url: https://support.kissmetrics.io/docs/deleting-data-from-your-site
    quotes:
      - "there is not currently a way to simply edit, delete, or purge data for specific events or properties"
      - "when things are so bad that your account doesn't work anymore (too many property names)"
  - url: https://support.kissmetrics.io/docs/how-recent-is-my-data-1
    quotes:
      - "Calculated and cached every 24 hours (at midnight)"
      - "Updated around every 24 hours."
      - "As up-to-date as the last time we've processed data (about 30 minutes)."
  - url: https://support.kissmetrics.io/docs/troubleshooting-kissmetrics-live
    quotes:
      - "Within 2-6 hours from the moment an event is triggered, this data will be available in the rest of our reports"
      - "It takes a few minutes for changes in the Event Library to update your Kissmetrics JavaScript file"
  - url: https://support.kissmetrics.io/docs/live-1
    quotes:
      - "This can take a couple seconds, and shouldn't take more than a couple minutes."
  - url: https://support.kissmetrics.io/docs/identities
    quotes:
      - "it could be aliased immediately or up to 6 hours"
  - url: https://support.kissmetrics.io/docs/data-export
    quotes:
      - "you'll be able to export data for the period of last 6 months up to yesterday"
      - "We start an export cycle every 2 hours"
      - "If you remove data from your bucket, we will not automatically repopulate your bucket with old data."
  - url: https://support.kissmetrics.io/docs/data-export-setup
    quotes:
      - "Make sure to create the bucket in the \"US East (N. Virginia)\" region."
      - "please create a different bucket for each of them"
  - url: https://kissmetrics.io/product/workflows/data-export
    quotes:
      - "On Growth, download any report as a CSV with no history limit."
  - url: https://kissmetrics.io/product/workflows/api
    quotes:
      - "15 requests per minute"
      - "Use your API key as the username with an empty password."
  - url: https://support.kissmetrics.io/reference/overview
    quotes:
      - "The REST API is in beta!"
      - "These changes could result in breaking changes for developers."
  - url: https://support.kissmetrics.io/reference/authorization
    quotes:
      - "your credentials in the form username:password"
  - url: https://support.kissmetrics.io/docs/how-we-secure-your-data
    quotes:
      - "at least 8 characters and 2 numbers/symbols"
      - "a maximum of two weeks from your last login"
  - url: https://kissmetrics.io/pricing
    quotes:
      - "Three on Free. Unlimited on Growth."
  - url: https://docs.airbyte.com/integrations/sources/kissmetrics.md
    quotes:
      - 'The Kissmetrics API uses HTTP Basic authentication with your Kissmetrics sign-in credentials.'
order: 2
---

## Data

| Limit | Value |
|---|---|
| Event or property name | Under 255 characters; commas and colons become spaces[^1] |
| Distinct event names per site | 65,535[^1] |
| Distinct property names per site | 65,535[^1] |
| Property value | Text or number, up to 512 characters; no JSON[^1] |
| Identity | 255 characters[^2] |
| Oldest date accepted | 2009[^1] |

Names cannot be deleted, so a site that fills up with them, usually because IDs or addresses were built into names, cannot be cleaned in place. Kissmetrics suggests starting a new site.[^3]

## Delays

| What | Delay |
|---|---|
| Live | Seconds, at most a couple of minutes[^6] |
| Reports, metric details, person details | [[fact:kissmetrics#processing_delay]][^4] |
| Metrics dashboard and populations dashboard | Recalculated about every 24 hours[^4] |
| Identity merges (`identify`, `alias`) | Up to 6 hours[^7] |
| Event Manager changes reaching your site | A few minutes[^5] |

Another help page still gives 2 to 6 hours for reports.[^5] Allow that long before you treat an event as lost.

## Getting data out

- **Raw data export** writes every event and property as JSON files to your own Amazon S3 bucket. It covers the last six months, up to yesterday, and starts a cycle every two hours. Files you delete are not sent again.[^8] Each site needs its own bucket, in the US East (N. Virginia) region.[^9]
- **CSV export** of a report needs the Growth plan and has no history limit.[^10]
- **REST query API**: 15 requests a minute on every plan.[^11] The reference labels it beta and warns of breaking changes.[^12]

Descriptions of the API's sign-in differ. The reference says to send your username and password with HTTP Basic authentication,[^13] and Airbyte's connector does that.[^16] The product site says to send an API key as the username, with an empty password,[^11] but not whether that is the [tracking key anyone can see](doc:kissmetrics/admin/remove-users#the-tracking-key). If you must use a login, make a separate user for it, so that no person's own password ends up in a script.

The pricing page does not say which plans include the raw export. If you have it, start early: what is more than six months old when you switch it on will not be in it.

## Account

| What | Value |
|---|---|
| Seats on Free | [[fact:kissmetrics#free_seats]][^15] |
| Login remembered | Up to two weeks from last login[^14] |
| Passwords | At least 8 characters with 2 numbers or symbols[^14] |

We found no published retention period for raw data.
