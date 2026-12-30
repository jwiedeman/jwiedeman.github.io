---
title: Data retention and deletion
summary: Ads data manager keeps uploaded and tag data for at most 13 months, Amazon Marketing Cloud keeps most ad event tables for up to five years, and deleting one person's data is possible only through the API.
status: proven
checked: 2026-12-30
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/privacy-and-security.md
    quotes:
      - "Maximum data retention period is 13 months. Data is automatically purged after this limit."
      - "Advertisers can delete datasets at any time — deletion is permanent and irreversible."
      - "all associated destinations are revoked and downstream activation stops immediately"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/faq.md
    quotes:
      - "You can set a shorter TTL per dataset."
      - "The Events API does not accept IP address as a match key."
      - "(not the UI). Dataset-level deletion (removing the entire table) is available via both the UI and API."
      - "carrying the IP address, information about the browser, the page location, the document, the referrer and the device"
      - "in some cases it is collected automatically as part of the HTTP headers and used for identity resolution"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/amazon-marketing-cloud/datasources/data-retention.md
    quotes:
      - "Extended data retention allows eligible traffic data views to retain up to 5 years of history."
      - "Instances have been backfilled so that most tables contain data back to June 2023."
      - "| audience_segments*, segment_metadata | segment_metadata_for_audiences | 13 months |"
      - "| pv_streaming_events_feed | pv_streaming_events_feed_for_audiences | 13 months |"
      - "amazon_brand_store_engagement_events(_non_endemic)_for_audiences | 13 months |"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/amazon-attribution/how-to.md
    quotes:
      - "for a complete list. | Last 13 months |"
      - "for a complete list. | Last 90 days |"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/reporting/ads-v1/dates.md
    quotes:
      - "| day.value | 24 months | 15 months |"
      - "| month.value | 6 years | 25 months |"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/release-notes/index.md
    quotes:
      - "request deletion of the conversion events an advertiser sent to Amazon Ads for a user"
      - "ad tags, and identity deletion requests are now in open beta"
      - "FIP in matchKeys for a plaintext IPv4 or IPv6 address."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/events-and-attributes.md
    quotes:
      - "The AAT library hashes all identifiers client-side (SHA-256) before transmitting to Amazon."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/events-api.md
    quotes:
      - "Send FIP as a plaintext IPv4 or IPv6 address."
order: 5
---

| Data | Kept |
|---|---|
| Ads data manager datasets, including Ad Tag and Events API data | [[fact:amazon-ads#adm_retention]] at most, then purged. You can set a shorter time per dataset[^1][^2] |
| Reports from the current reporting API | 24 months by day, 6 years by month[^5] |
| Amazon Marketing Cloud: impressions, clicks, conversions, sponsored ads traffic | Filling up to a rolling five years. Most tables start in June 2023[^3] |
| Amazon Marketing Cloud: audience segments, Store page views, Prime Video events | 13 months[^3] |
| Amazon Attribution performance reports | 13 months[^4] |
| Amazon Attribution product reports | 90 days[^4] |

The first row causes trouble for yearly comparisons: 13 months leaves almost no overlap with the same season last year. Export what you need on a schedule.

## Delete a dataset

You can delete a whole dataset in Ads data manager or through the API.[^2] It is permanent. Every destination it was shared to is cut off at once, so audiences and measurement built on it stop.[^1]

## Delete one person's data

There is no button for this. It works only through the API.[^2] The current endpoint, identity deletion requests, is in open beta and deletes the conversion events you sent for a given person.[^6] Set up API access and test this before the first privacy request arrives.

## What reaches Amazon

- **Email and phone** are hashed by the Ad Tag in the browser before they are sent.[^7] Amazon receives the hash, which it can match to its own customers. See [PII exposure](doc:concepts/consent-and-privacy/pii-exposure).
- **IP address, browser, page address and referrer** arrive with every tag request, and Amazon can use the IP address to identify the person.[^2]
- **The Events API** can also take an IP address, sent in plain text.[^8] Amazon's data manager FAQ still says it does not,[^2] but the field was added in September 2026.[^6] Send it only if your privacy notice and consent cover it.
