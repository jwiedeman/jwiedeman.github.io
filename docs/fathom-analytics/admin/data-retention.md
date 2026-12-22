---
title: Data retention and removal
summary: Fathom keeps reports for as long as you subscribe and deletes them within 60 days after the subscription ends, or at once if you delete the site or account; unwanted visits can be hidden from past reports and put back.
status: proven
checked: 2026-12-22
sources:
  - url: https://usefathom.com/pricing
    quotes:
      - "Unlimited data retention"
  - url: https://usefathom.com/docs/troubleshooting/hashes-salts
    quotes:
      - "Your historical analytics remains available while your subscription is active"
      - "It does not delete previously stored analytics records."
  - url: https://usefathom.com/docs/account/close
    quotes:
      - "Once your subscription ends, we will queue up the deletion of your sites and analytics data. This can take up to 60 days."
      - "If you return and resubscribe during that 60-day period, your sites and data will be reinstated."
      - "Deleting your account is instant and permanent."
      - "going to Settings, then Account, and clicking the Delete your account link at the bottom of the page"
      - "Payment history in Stripe (for our tax compliance)"
  - url: https://usefathom.com/docs/account/add-delete
    quotes:
      - "Deleting it means you delete all the data for that site (and all the events) instantly. We cannot recover this data"
      - "Click More, then Manage"
      - "Click the Delete site button"
      - "There is no Wipe button in the dashboard, and the API wipe endpoints return 410 Gone."
  - url: https://usefathom.com/legal/dpa
    quotes:
      - "we do not process, including storing, any personal data we process on your behalf, for longer than 24 hours"
      - "This is limited to IP address and User-Agent."
      - "provide reasonable assistance with your obligations pursuant to GDPR article 32 to 36 and for the fulfilment of your obligation to respond to requests for exercising the data subject's rights"
  - url: https://usefathom.com/data
    quotes:
      - "Visitor signatures are stored with event records; those records are not automatically erased when the salt changes at midnight."
      - "Detected bot traffic is stored separately from ordinary analytics. These records include an IP address"
      - "The ordinary analytics event record does not include dedicated raw-IP or raw-user-agent fields."
      - "avoid putting personal information in URLs or tracking values"
  - url: https://usefathom.com/docs/features/data-removals
    quotes:
      - "Open Settings and pick your site. Under More, open Manage and click Data removals."
      - "Click Create data removal."
      - "We then remove that visitor's whole day within your date range"
      - "Removed visits disappear from your dashboard, exports, email reports and the API, and their pageviews no longer count towards your usage."
      - "Removed visits are hidden, not deleted. To put them back, open Data removals in your site's Manage settings and click Undo"
      - "Only the site owner (or a team admin or editor) can remove data."
  - url: https://usefathom.com/docs/features/data-removals
    quotes:
      - "Data imported from Google Analytics or Gauges can't be removed"
      - "Two filters can't be used: Referrer Source and AI Source."
      - "One removal at a time."
      - "Each account can start up to 30 removals or undos a day."
      - "A visitor's day runs from midnight to midnight UTC"
  - url: https://usefathom.com/docs/features/exporting
    quotes:
      - "go to Settings, click on the site name you wish to export data for, and then click More, then Exports in the site menu"
      - "Select whether you want to export Pageviews or Events data."
      - "You can also export all your data by selecting \"All Time\"."
      - "Choose how you want your data aggregated"
  - url: https://usefathom.com/docs/events/overview
    quotes:
      - "Event deletion is under maintenance. You cannot delete an event or its data from the dashboard right now."
      - "If you need historical event data removed, contact us."
  - url: https://usefathom.com/docs/features/campaigns
    quotes:
      - "We don't allow personal data in UTM or URL parameters"
      - "can risk having your account deleted"
order: 5
---

## How long data is kept

Reports are kept without a time limit[^1] while the subscription is active.[^2] Fathom documents no way to shorten that. They end in one of three ways:

| What you do | What happens |
|---|---|
| Cancel the subscription | Sites and data are queued for deletion, which takes [[fact:fathom-analytics#deletion_after_cancel]]. Resubscribe within that time and they come back[^3] |
| Delete the account, at the bottom of **Settings → Account** | Everything goes at once, for good. Only the payment history at Stripe is kept, for tax[^3] |
| Delete a site, in its **More → Manage** settings | All its page views and events go at once and cannot be recovered[^4] |

A site cannot be emptied and kept. The wipe feature is gone, so a fresh start means deleting the site, making a new one and changing the Site ID in your script.[^4]

## Export before you leave

In **Settings**, click the site, then **More → Exports**. Choose page views or events, set the range to **All Time**, and get a CSV.[^9] The rows are totals per hour, day, week, month or year,[^9] not individual visits, so another tool cannot rebuild visitors from them.

## Remove unwanted visits

Test traffic, a staging site that used the live Site ID, or spam can be taken out of past reports. An Editor, an Admin or the Owner can do it:[^7]

1. In the site's settings, open **More → Manage → Data removals** and click **Create data removal**.
2. Choose the dates and filter the dashboard down to the visits to remove.
3. Check the counts in the review. A visitor who matches loses the whole day, including pages your filter did not name.
4. Confirm.

The visits leave the dashboard, exports, email reports and API, and stop counting toward your usage. They are hidden, not deleted, and **Undo** brings them back.[^7] So this is no answer to a legal demand for erasure.

Removals run one at a time, with 30 removals or undos a day per account. Days run on UTC. Imported Google Analytics data cannot be removed, and the Referrer Source and AI Source filters do not work here.[^8] A removal only cleans the past, so also [block the source](doc:fathom-analytics/setup/consent#exclude-your-own-visits).

Deleting an event is "under maintenance". Ask Fathom support to remove its history.[^10]

## Requests from individuals

Fathom's agreement says it holds personal data, meaning the IP address and user agent, for no longer than 24 hours.[^5] Its technical description adds two things worth knowing. The visitor signature stays with each stored event after the salt changes, and records of detected bots include an IP address.[^6]

Page view records have no field for the raw IP address or user agent,[^6] and [the signature changes daily](doc:fathom-analytics#how-it-counts-people), so there is normally nothing to search by when a person asks for their data. The exception is what your site sends itself: page addresses, referrers and campaign parameters can carry personal data into the records.[^6] Fathom forbids personal data in URL and UTM parameters, and can delete an account over it.[^11] The agreement commits Fathom to give reasonable help with such requests.[^5]
