---
title: Remove a user
summary: In Admin, open Access management, tick the person and click Remove. Do it at account level to remove them from every property.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9305788
  - https://support.google.com/analytics/answer/7579450
  - https://support.google.com/analytics/answer/9305587
  - https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference
order: 4
---

1. Go to **Admin → Account access management**. You must be an Administrator on the account.
2. Search for the person's email.
3. Tick the box beside them and click **Remove**.

Their data and settings stay. Only their access ends.

If they were added to a property only, check **Property access management** there too. The last Administrator cannot remove themselves.

## When someone leaves the company

- Before removing them, copy any explorations you need. Only the creator can delete or edit those.
- Remove them from linked **Google Ads** accounts and **Firebase** projects, which give separate access.
- Remove them from the **BigQuery** project. GA4 access does not control it.
- Remove them from **Google Tag Manager**, where they could still change the tag.
- If they knew a **Measurement Protocol secret**, create a new one, switch your server to it, then delete the old one.
- Check that at least two Administrators remain.
