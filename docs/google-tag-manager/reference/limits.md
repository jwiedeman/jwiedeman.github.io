---
title: "Limits"
summary: "Size, count and rate limits, marked by whether Google publishes them."
status: reviewed
checked: 2026-12-16
sources:
  - url: https://www.simoahava.com/gtm-tips/change-management-workspaces/
    quotes:
      - "you have three workspaces that you can use concurrently"
      - "In Google Tag Manager 360, you have an unlimited number of workspaces at your disposal."
  - url: https://web.dev/articles/tag-best-practices
    quotes:
      - "limits container size to 300 KB and warns about container size after it's reached 70% of the size limit"
  - url: https://www.analyticsmania.com/post/google-tag-manager-limits/
    quotes:
      - "The maximum size of a Google Tag Manager container is 200kb."
      - "You can have up to 400 Google Tag Manager accounts in a single Google account."
      - "A single Google Tag Manager account can contain up to 500 Google Tag Manager containers."
      - "The maximum size of that file can be 10MB (megabytes)."
      - "The longest text that you can insert in a Constant Variable is 1024 characters long."
      - "The maximum number of symbols/characters in a Custom HTML tag is 102,400."
      - "some of these limits were identified while testing GTM in 2019-2020"
  - url: https://www.zionandzion.com/google-tag-manager-container-size-limit/
    quotes:
      - "Brian indicated that the maximum size for a container is 200KB"
      - "Failed to create a container version. The container draft exceeds the maximum size allowed"
  - url: https://support.google.com/tagmanager/answer/7106144
  - url: https://developers.google.com/tag-platform/tag-manager/api/v2/limits-quotas
    quotes:
      - "10,000 requests per project per day."
      - "QPS quotas are enforced on a 100 second sliding window (i.e. 25 requests per"
      - "Daily quotas refresh at midnight PST."
  - url: https://developers.google.com/tag-platform/tag-manager/api/v2/authorization
    quotes:
      - "Each unique client-ID/account combination can have up to 25 refresh tokens."
  - url: https://developers.google.com/tag-platform/tag-manager/templates
    quotes:
      - "a brief (200 characters or less) description of what this tag does"
      - "no larger than 50 kB and at least 64px by 64px"
  - url: https://north-digital.eu/blog/gtm-tag-coverage-and-tag-diagnostics
    quotes:
      - "The summary holds up to 10,000 pages"
  - url: https://support.google.com/tagmanager/answer/9323295
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "the GTM container library also caps the length of the dataLayer structure at 300"
order: 7
---

The first table holds figures that come from Google. For the free and 360 workspace counts and the Tag coverage figure we read them in other people's guides, not on Google's site. The second table comes from other people's testing and reports, some of it from 2019 and 2020,[^3] so treat it as a guide.

## Published by Google

| Limit | Value |
|---|---|
| Workspaces, free edition | [[fact:google-tag-manager#free_workspaces]], counting the default[^1] |
| Workspaces, 360 | Unlimited[^1] |
| Container size | 300 KB, with a warning at 70%, says Google's web.dev guide of 2022.[^2] Others report less, see below |
| Deleted accounts and containers kept | [[fact:google-tag-manager#trash_retention]][^5] |
| API requests | [[fact:google-tag-manager#api_daily_quota]], reset at midnight Pacific time[^6] |
| API rate | [[fact:google-tag-manager#api_rate_quota]][^6] |
| OAuth refresh tokens per app and account | 25. Older ones stop working[^7] |
| Template description | 200 characters[^8] |
| Template icon | 50 KB, at least 64 by 64 pixels[^8] |
| Pages in the Tag coverage summary | 10,000[^9] |
| GTM's own request logs | Deleted within 14 days[^10] |

## Reported by others

| Limit | Reported value |
|---|---|
| Container size | [[fact:google-tag-manager#container_size_limit]][^3][^4] |
| Custom HTML tag | 102,400 characters[^3] |
| Constant variable | 1,024 characters[^3] |
| Containers per account | 500[^3] |
| Accounts per Google login | 400[^3] |
| Import file | 10 MB[^3] |
| Entries kept in the `dataLayer` array | 300. The oldest is dropped, but GTM still remembers its values[^11] |

There is no fixed number of tags. What counts is their total size. When you reach the limit, GTM refuses to create a version.[^4] [Size and performance](doc:google-tag-manager/troubleshoot/performance) explains how to shrink a container.

We found no published limit for environments, folders, versions or rows in a lookup table.

Limits on events, parameters and items belong to the tool that receives them, such as [Google Analytics](doc:google-analytics), not to GTM.
