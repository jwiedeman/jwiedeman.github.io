---
title: Delete data
summary: Export or purge one person in Compliance Hub, delete event keys with their history in Data Manager or the API, and expire old raw data with TTL scripts on self-hosted servers.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.countly.com/hc/en-us/articles/30339638678556-Compliance-Hub
  - https://countly.com/learn/gdpr-data-deletion-analytics
  - https://support.countly.com/hc/en-us/articles/26976067117468-Data-Deletion-Best-Practices
  - https://support.countly.com/hc/en-us/articles/15805817131804-Data-Purge-Procedures
  - https://countly.com/pricing
order: 4
---

## One person

1. Open [[fact:countly#compliance_path]], tab **Profiles**, and check the project in the scope bar.
2. Search for the person's device ID.
3. From the row's menu:
   - **Export profile data** for an access request. Large exports run in the background; then choose **Download export**. Afterwards choose **Delete export**, so the copy does not outlive the request.
   - **Purge profile data** for erasure. It removes the profile's properties, custom events and consent records, permanently.

Each export and purge is logged under **Export & purge history**, which only Global Admins see. A purge also deletes the consent history, so download that first if you may need to prove what the person agreed to.

Countly finds people only by device ID. If you never set your own ID, you need some way to link a person to their device IDs before a request arrives. Purging in Countly does not reach exports, warehouses or tools you sent data to.

## Events

Deleting an event key in Data Manager removes its aggregated counts and its raw (Drill) data and takes it off the lists. The API does the same:

```text
/i/events/delete_events?apikey=API_KEY&appid=APP_ID&events=["event1","event2"]
```

We have not run this call. Deleting a time range of aggregated data does not touch raw data or remove keys.

## Old data

Flex and Enterprise keep data without a time limit. On a self-hosted server you can expire raw data with Countly's purge scripts, which set a MongoDB time-to-live index (for example one year) so old records are removed continuously, or delete by event time at once. Both run against the database with `mongosh`; test them, as deletion cannot be undone. TTL deletion builds indexes first and raises database load for a while.
