---
title: "Limits"
summary: "Size, count and rate limits, marked by whether Google publishes them."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/7059647
    quotes:
      - "Tag Manager 360 customers can create an unlimited number of workspaces. All other users may have up to 3 concurrent workspaces: A default workspace, and 2 custom workspaces."
  - url: https://web.dev/articles/tag-best-practices
    quotes:
      - "limits container size to 300 KB and warns about container size after it's reached 70% of the size limit"
      - "Last updated 2022-08-24 UTC."
  - url: https://www.analyticsmania.com/post/google-tag-manager-limits/
    quotes:
      - "The maximum size of a Google Tag Manager container is 200kb."
      - "You can have up to 400 Google Tag Manager accounts in a single Google account."
      - "A single Google Tag Manager account can contain up to 500 Google Tag Manager containers."
      - "The maximum size of that file can be 10MB (megabytes)."
      - "The longest text that you can insert in a Constant Variable is 1024 characters long."
      - "The maximum number of symbols/characters in a Custom HTML tag is 102,400."
      - "some of these limits were identified while testing GTM in 2019-2020"
      - "It depends on how large those tags are and how much space do they take."
  - url: https://www.zionandzion.com/google-tag-manager-container-size-limit/
    quotes:
      - "Brian indicated that the maximum size for a container is 200KB"
      - "Failed to create a container version. The container draft exceeds the maximum size allowed"
  - url: https://support.google.com/tagmanager/answer/7106144
    quotes:
      - "Accounts and containers are moved to the trash can and held for 30 days before they are permanently deleted."
  - url: https://developers.google.com/tag-platform/tag-manager/api/v2/limits-quotas
    quotes:
      - "10,000 requests per project per day."
      - "0.25 queries per second (QPS) per project."
      - "QPS quotas are enforced on a 100 second sliding window (i.e. 25 requests per 100 seconds)."
      - "Daily quotas refresh at midnight PST."
  - url: https://developers.google.com/tag-platform/tag-manager/api/v2/authorization
    quotes:
      - "Each unique client-ID/account combination can have up to 25 refresh tokens."
      - "When the number of refresh tokens exceeds the limit, older tokens become invalid."
  - url: https://developers.google.com/tag-platform/tag-manager/templates
    quotes:
      - "a brief (200 characters or less) description of what this tag does"
      - "no larger than 50 kB and at least 64px by 64px"
  - url: https://north-digital.eu/blog/gtm-tag-coverage-and-tag-diagnostics
    quotes:
      - "The summary holds up to 10,000 pages"
  - url: https://support.google.com/tagmanager/answer/9323295
    quotes:
      - "Other than data in standard HTTP request logs, all of which is deleted within 14 days of being received"
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "the GTM container library also caps the length of the dataLayer structure at 300"
      - "the first/oldest item in dataLayer is removed"
      - "this has no impact on GTM's data model"
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "Custom HTML tags: Limit increased to 100kb."
      - "this increase does not change the limits to overall container size"
      - "Constant string macro: Limit increased to 1024 characters."
  - url: https://support.google.com/tagmanager/answer/6311518
    quotes:
      - "You can set up as many environments as is required for your workflow"
  - url: https://support.google.com/tagmanager/answer/2772488
    quotes:
      - "If the Size indicator value is above 70%, you should take steps to optimize your container configuration."
order: 7
---

The first table holds figures that Google publishes. The second comes from other people's testing and reports, some of it from 2019 and 2020,[^3] so treat it as a guide.

## Published by Google

| Limit | Value |
|---|---|
| Workspaces, free edition | [[fact:google-tag-manager#free_workspaces]], counting the default[^1] |
| Workspaces, 360 | Unlimited[^1] |
| Environments | As many as you need[^13] |
| Container size | 300 KB, says Google's web.dev guide of 2022.[^2] Others report less, see below |
| Container size warning | Above [[fact:google-tag-manager#size_warning]] of the limit[^14] |
| Custom HTML tag | 100 KB since 2016. It counts towards the container's size[^12] |
| Constant variable | 1,024 characters since 2014[^12] |
| Deleted accounts and containers kept | [[fact:google-tag-manager#trash_retention]][^5] |
| API requests | [[fact:google-tag-manager#api_daily_quota]], reset at midnight Pacific time[^6] |
| API rate | [[fact:google-tag-manager#api_rate_quota]][^6] |
| OAuth refresh tokens per app and account | 25. Older ones stop working[^7] |
| Template description | 200 characters[^8] |
| Template icon | 50 KB, at least 64 by 64 pixels[^8] |
| GTM's own request logs | Deleted within 14 days[^10] |

## Reported by others

| Limit | Reported value |
|---|---|
| Container size | [[fact:google-tag-manager#container_size_limit]][^3][^4] |
| Containers per account | 500[^3] |
| Accounts per Google login | 400[^3] |
| Import file | 10 MB[^3] |
| Pages in the Tag coverage summary | 10,000[^9] |
| Entries kept in the `dataLayer` array | 300. The oldest is dropped, but GTM still remembers its values[^11] |

Analytics Mania's tests agree with Google on Constant variables and report a Custom HTML limit of 102,400 characters.[^3] Google describes the limit in kilobytes.[^12] These units can differ. For example, a single `é` takes two bytes in UTF-8. Check the actual tag in a draft before assuming a character count guarantees it will fit.

We found no fixed number of tags. What counts is how much space they take.[^3] Over the size limit, GTM refuses to create a version.[^4] [Size and performance](doc:google-tag-manager/troubleshoot/performance) explains how to shrink a container.

We also found no published limit for folders, versions or rows in a lookup table.

Limits on events, parameters and items belong to the tool that receives them, such as [Google Analytics](doc:google-analytics), not to GTM.
