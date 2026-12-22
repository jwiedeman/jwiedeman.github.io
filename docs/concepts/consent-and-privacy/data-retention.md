---
title: "Data retention"
group: "Personal data"
order: 2
summary: "How long to keep visitor data. Cookies, vendor reports and your own exports each run on a different clock, and a deletion request has to reach all of them."
status: proven
checked: 2026-12-22
sources:
  - url: https://gdpr-info.eu/art-5-gdpr/
    quotes:
      - "kept in a form which permits identification of data subjects for no longer than is necessary for the purposes for which the personal data are processed"
  - url: https://california.public.law/codes/civil_code_section_1798.100
    quotes:
      - "The length of time the business intends to retain each category of personal information, including sensitive personal information, or if that is not possible, the criteria used to determine that period"
      - "for longer than is reasonably necessary for that disclosed purpose"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/config
    quotes:
      - "if you use the default value time of two years (63072000 seconds), and a user visits your site every month, their cookie will never expire"
      - "Every time a hit is sent to Google Analytics, the cookie expiration time is updated"
      - "If you set the cookie to expire too quickly, you will inflate your user count"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website"
  - url: https://docs.cloud.google.com/bigquery/docs/updating-datasets
    quotes:
      - "the table never expires and you must delete the table manually"
      - "any tables that already exist in the dataset won't expire unless the expiration time was set on the table when it was created"
      - "In the Details tab, click mode_edit Edit details to edit the expiration time."
      - "select Enable table expiration and enter a value for Default maximum table age"
  - url: https://gdpr-info.eu/art-19-gdpr/
    quotes:
      - "to each recipient to whom the personal data have been disclosed, unless this proves impossible or involves disproportionate effort"
  - url: https://california.public.law/codes/civil_code_section_1798.105
    quotes:
      - "notify any service providers or contractors to delete the consumer's personal information from their records, and notify all third parties to whom the business has sold or shared the personal information"
      - "to delete the consumer's personal information unless this proves impossible or involves disproportionate effort"
      - "The business may maintain a confidential record of deletion requests solely for the purpose of preventing the personal information of a consumer who has submitted a deletion request from being sold"
  - url: https://gdpr-info.eu/art-17-gdpr/
    quotes:
      - "for compliance with a legal obligation which requires processing by Union or Member State law to which the controller is subject"
      - "the data subject withdraws consent on which the processing is based"
  - url: https://docs.cloud.google.com/bigquery/docs/sandbox
    quotes:
      - "partitions automatically expire after 60 days"
---

Neither the [GDPR](doc:concepts/compliance/gdpr) nor the [CCPA](doc:concepts/compliance/ccpa-cpra) gives a number of months. The GDPR says to keep identifiable data no longer than its purpose needs (Article 5).[^1] California says much the same, and also makes you state the period for each category of data, or how you decide it (Civil Code § 1798.100).[^2] So the period is yours to choose, justify and publish.

Start from the question the data answers. Comparing this December with last December takes a little over 12 months. If nobody can name a report that needs data older than that, delete it.

## Three clocks that run separately

**The cookie.** This is how long a browser can be recognized. In Google Analytics the default is two years, restarted at every visit, so a monthly visitor's cookie never expires.[^3] Safari cuts it short: it deletes cookies set by JavaScript after seven days without the visitor interacting with the site.[^4] You can shorten the cookie with `cookie_expires`, but too short a life counts the same people again as new users.[^3]

**The vendor's copy.** This is the retention setting in the tool, and the one most policies talk about. It often covers less than its name suggests. In Google Analytics it [removes detail from explorations but leaves the standard reports](doc:google-analytics/admin/data-retention#what-is-deleted), and it can restart at every visit too.

**Your own copies.** Warehouse exports, spreadsheets, CRM records, server logs and backups. No vendor setting reaches them, and they usually last longest.

If your privacy policy says "14 months", all three have to agree with it. France does publish figures, for [analytics that runs without consent](doc:concepts/compliance/cnil-guidelines#analytics-without-consent), with one limit for the cookie and another for the data.

## Make exports expire

A BigQuery table never expires unless someone set a limit.[^5] The exception is the free sandbox, where every table expires after 60 days.[^9] For an analytics export, set one on the dataset:

1. In BigQuery, select the dataset and open the **Details** tab.
2. Click **Edit details**.
3. Under **Default table expiration**, select **Enable table expiration** and enter the number of days in **Default maximum table age**.
4. Click **Save**.

It applies only to tables created afterwards. Tables that were already there with no limit stay until you delete them.[^5] An expired table is gone with its data, so save the totals you want for long-term trends in another dataset first. Totals that cannot be traced to a person are not covered by the limit on identifiable data.

## When someone asks to be deleted

The deadlines are in [GDPR](doc:concepts/compliance/gdpr#what-you-owe-and-by-when) and [CCPA](doc:concepts/compliance/ccpa-cpra#what-the-site-must-do). The hard part is reach:

- **Companies you passed the data to must hear about it.** The GDPR requires you to tell each recipient, unless that is impossible or takes disproportionate effort (Article 19).[^6] California requires you to notify your service providers, and the third parties you sold or shared the data with, with a similar exception for the third parties (§ 1798.105).[^7]
- **Analytics needs an ID, not an email.** A properly set up tool never received the email. You need the visitor's cookie ID or your own user ID, so keep the link between account and ID somewhere you can look it up.
- **Withdrawn consent can count too.** Under the GDPR it is a ground for erasure when nothing else justifies keeping the data (Article 17).[^8]
- **Some records stay.** The GDPR exempts data that a law obliges you to keep.[^8] California lets you hold a confidential record of the request itself, so that the person's data is not sold later.[^7]

Deletion from the live system does not touch last month's backup. Write down how long backups last, and keep a list of deleted IDs to apply again if you restore one.

## Write it down once

One table is enough: the type of data, where every copy lives, the purpose, the period, and what does the deleting. Give each row an automatic mechanism where the tool has one. A period that depends on someone remembering will not be met. Test it once a year by looking for a record older than the limit.
