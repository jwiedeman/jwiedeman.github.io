---
title: "Limits"
summary: "Size, count and rate limits, marked by whether Google publishes them."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.zionandzion.com/google-tag-manager-container-size-limit/
  - https://support.google.com/tagmanager/answer/7059647
  - https://support.google.com/tagmanager/answer/2772488
  - https://support.google.com/tagmanager/answer/7106144
  - https://support.google.com/tagmanager/answer/4620708
  - https://developers.google.com/tag-platform/tag-manager/api/v2/limits-quotas
  - https://developers.google.com/tag-platform/tag-manager/templates
  - https://developers.google.com/tag-platform/tag-manager/templates/gallery
  - https://support.google.com/tagmanager/answer/12270036
  - https://support.google.com/tagmanager/answer/9323295
  - https://developers.google.com/tag-platform/tag-manager/api/v2/authorization
  - https://www.analyticsmania.com/post/google-tag-manager-limits/
order: 7
---

Google has no single page for these. The second table comes from other people's testing, some of it years old, so treat it as a guide.

## Published by Google

| Limit | Value |
|---|---|
| Workspaces, free edition | [[fact:google-tag-manager#free_workspaces]], counting the default |
| Workspaces, 360 | Unlimited |
| Size warning on the Versions page | Clean up above [[fact:google-tag-manager#size_warning]] |
| Custom HTML tag | 100 KB |
| Constant variable | 1,024 characters (stated in 2014) |
| Deleted accounts and containers kept | [[fact:google-tag-manager#trash_retention]] |
| API requests | [[fact:google-tag-manager#api_daily_quota]] |
| API rate | [[fact:google-tag-manager#api_rate_quota]] |
| OAuth refresh tokens per app and account | 25; older ones stop working |
| Template description | 200 characters |
| Template icon | 50 KB, at least 64 by 64 pixels |
| Pages in the Tag coverage summary | 10,000 |
| GTM's own request logs | Deleted within 14 days |

## Not published

| Limit | Reported value |
|---|---|
| Container size | [[fact:google-tag-manager#container_size_limit]] |
| Containers per account | 500 |
| Accounts per Google login | 400 |
| Import file | 10 MB |

There is no fixed number of tags. What counts is their total size. When you reach the limit, GTM refuses to create a version. [Size and performance](doc:google-tag-manager/troubleshoot/performance) explains how to shrink a container.

We found no published limit for environments, folders, versions or rows in a lookup table.

Limits on events, parameters and items belong to the tool that receives them, such as [Google Analytics](doc:google-analytics), not to GTM.
