---
title: Delete data or a property
summary: How to erase one person, erase a parameter sent by mistake, or delete a whole property. A deleted property can be restored from the Trash for 35 days.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9940393
  - https://support.google.com/analytics/answer/9305176
  - https://support.google.com/analytics/answer/1042032
  - https://developers.google.com/analytics/devguides/config/userdeletion/v3
  - https://support.google.com/analytics/answer/11526039
order: 6
---

Deleting in GA4 does not delete from your [BigQuery export](doc:google-analytics/setup/bigquery-export). Do that separately.

## One person

For a privacy request, find them in **Explore → User exploration** and delete the user there. You need their client ID (the last two numbers in their `_ga` cookie) or your User-ID. An email address is no help, because GA4 should never have received it.

For many requests, use the Admin API method `submitUserDeletion`, which was still in alpha when this page was checked.

## A value collected by mistake

Use this if an email address or other personal data got into a parameter. First stop sending it. Then, as an Editor:

1. Go to **Admin → Data collection and modification → Data deletion requests**.
2. Click **Schedule data deletion request**.
3. Choose which events and parameters, and the dates. To limit it, enter text the value must contain.
4. Submit.

The text is replaced with `(data deleted)`. The events are still counted. You have 7 days to cancel, and reports show the result as a preview. Completion takes 7 to 63 days, and data must be more than 12 days old. Numbers cannot be deleted, nor can some built-in fields such as city and link URL.

**Roll-up properties:** Google's pages disagree on whether a request on the source also clears the roll-up. Submit one in each.

## A property or account

1. Go to **Admin → Property → Property details**, or **Account details**.
2. Click **Move to Trash Can** and confirm.

It is deleted for good after [[fact:google-analytics#trash_days]]. To restore it, go to **Admin → Account → Trash**. Settings and users come back, but data sent while it was in the Trash is not processed.

A data stream has no Trash. Deleting one is immediate, and a new stream gets a new measurement ID.
