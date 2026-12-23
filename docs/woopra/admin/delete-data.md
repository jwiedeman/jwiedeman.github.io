---
title: Delete data
summary: Delete one person from the menu on their profile, many from a People report, or by API with their profile ID. Imported events go when you reset the import task or delete its connection.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.woopra.com/docs/profiles
    quotes:
      - "navigate to the profile you wish to delete, then click on the ellipsis (three dots) in the profile. Here you can select to delete a profile."
      - "Bulk deleting will allow you to bulk delete visitor profiles on your selected report."
  - url: https://docs.woopra.com/docs/scheduled-batches
    quotes:
      - "Bulk Delete Users - Delete a list of profiles."
      - "the frequency for the Scheduled Batch to run (hourly, daily, weekly or monthly), and the limit for the number of users in the Report"
  - url: https://docs.woopra.com/reference/profile-delete
    quotes:
      - "https://www.woopra.com/rest/3.10 /profile/delete"
      - "The visitor's profile ID in Woopra"
  - url: https://docs.woopra.com/reference/profile-retrieve
    quotes:
      - "Unique property name to lookup by - example pid, email, id, cookie"
      - "https://www.woopra.com/rest/3.10 /profile"
  - url: https://docs.woopra.com/reference/intro-http-apis
    quotes:
      - "The Woopra RESTish APIs use the HTTP Basic Authorization Scheme."
      - "300 per minute, 600 per hour and 3000 per day."
  - url: https://docs.woopra.com/docs/data-loader-overview
    quotes:
      - "When you reset the cursor, this will remove any previously imported event data. Any new profiles that were created or user properties that were updated will remain."
      - "While it's possible to delete events, we cannot un-merge profiles."
      - "we recommend resetting the cursor to reimport all the previous data with the updated changes"
      - "When you delete a connection, this will remove the existing Tasks and remove all the imported event data from that connection."
  - url: https://docs.woopra.com/docs/global-filters
    quotes:
      - "This event will now be hidden and filtered out from any profiles or report results."
      - "Global filters are only accessible by admins"
  - url: https://docs.woopra.com/docs/configuring-your-schema
    quotes:
      - "Note that deleting a Schema will not delete any existing data that has been collected."
  - url: https://www.woopra.com/pricing
    quotes:
      - "Woopra stores your data for 24 months"
  - url: https://www.woopra.com/terms
    quotes:
      - "When you delete your account, we will purge the Tracking Data on the next data deletion/cleanup cycle."
  - url: https://www.woopra.com/privacy
    quotes:
      - "If requested by a Customer to review, correct, amend, or delete personal data, we will respond within a reasonable timeframe."
      - "Information may persist in copies made for backup"
  - url: https://docs.woopra.com/docs/exclusions
    quotes:
      - "by providing an IP address, user name, user ID, user email, user agent, or event property"
order: 4
---

## One person

Open the profile, click the three dots, and choose to delete it.[^1]

Before you do, [exclude them](doc:woopra/setup/consent) by email or user ID.[^12] Otherwise their next visit creates a new profile. An exclusion by email can only match requests that carry the email, so an anonymous visit still gets through. A deletion in Woopra also does not reach data already sent on by triggers, webhooks or integrations.

## Many people

- **From a report.** Build a People report that lists them and use its bulk delete.[^1]
- **On a schedule.** A Scheduled Batch has the target event **Bulk Delete Users**. It takes a profile report and runs hourly, daily, weekly or monthly, up to a number of people you set.[^2] This is how to enforce a shorter retention than your plan's, for example by deleting everyone not seen for a year. Check the report by hand first.

## By API

Deleting needs Woopra's internal profile ID (`pid`),[^3] so look the person up first, by email, ID or cookie:[^4]

```sh
curl -u "APP_ID:API_KEY" \
  "https://www.woopra.com/rest/3.10/profile?project=mybusiness.com&key=email&value=jane%40example.com"

curl -X DELETE -u "APP_ID:API_KEY" \
  "https://www.woopra.com/rest/3.10/profile/delete?project=mybusiness.com&pid=PROFILE_ID"
```

The API uses HTTP Basic authentication and allows 300 calls a minute, 600 an hour and 3,000 a day per project.[^5] At two calls a person, that is 300 people an hour at most. We built the samples from the reference and have not run them, and the reference does not show the first call's response, so find the `pid` in what comes back.

## Events

There is no documented call for deleting single events. What exists:

- **Imported events.** Resetting the cursor of a Data Loader task deletes the events it imported. Profiles it created and properties it changed stay. A reset is also how you import everything again, so pause the task first if you want the events gone. Deleting the connection removes its tasks and all the events they imported.[^6]
- **Unwanted events.** A global filter, which only admins can set, hides them from profiles and reports,[^7] but they are still stored.
- **Schemas.** Deleting a schema deletes no data.[^8]

Woopra says events can be deleted but gives no steps, so ask support.[^6]

## Everything else

Pro stores data for [[fact:woopra#pro_retention]].[^9] When you delete the account, Woopra purges the tracking data at its next cleanup cycle, with no date given.[^10]

For erasure requests under [GDPR](doc:concepts/compliance/gdpr), note that Woopra promises only a "reasonable timeframe" when you ask it to delete someone, and that copies can remain in backups.[^11] Your own deadline to the person does not move, so delete it yourself and keep a record.
