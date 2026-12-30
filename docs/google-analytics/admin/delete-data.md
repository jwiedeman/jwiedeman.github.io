---
title: Delete data or a property
summary: How to erase one person, erase a parameter sent by mistake, or delete a whole property. A deleted property can be restored from the Trash for 35 days.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9283607
    quotes:
      - "click Template Gallery"
      - "Select the User explorer template."
      - "You must be an Editor or above on the Google Analytics accountto be able to request deletion of user data."
      - "In the Effective user ID column, select the ID associated with the user data you want to delete."
      - "Click the Delete user icon at the top right of the report."
      - "will stop displaying in the exploration within 24 hours, and will be permanently removed within the next 63 days"
      - "Requesting deletion of user data is not reversible."
      - "The Effective user ID uses the User ID if one is available; otherwise, it uses the Device ID."
      - "either the app instance ID for a mobile app or the client ID for a website"
      - "When the user is logged out, that user's event data is identified by an pseudonymous ID."
      - "Select By device only."
      - "Device ID and Stream Name are required and are the only dimensions possible."
  - url: https://developers.google.com/analytics/devguides/config/admin/v1/rest/v1alpha/properties/submitUserDeletion
    quotes:
      - "Submits a request for user deletion for a property."
      - "https://analyticsadmin.googleapis.com/v1alpha/{name=properties/*}:submitUserDeletion"
      - "Google Analytics client ID."
      - "Firebase application instance ID."
      - "User-provided data. May contain either one email address or one phone number."
  - url: https://developers.google.com/tag-platform/gtagjs/reference
    quotes:
      - "Lets you get various values from gtag.js including values set with the set command."
      - "client_id Google Analytics 4"
  - url: https://support.google.com/analytics/answer/9940393
    quotes:
      - "In Admin, under Data collection and modification, click Data deletion request."
      - "You need the Editor role to make data-deletion requests for a Google Analytics property."
      - "click Schedule data deletion request"
      - "Only delete parameter values that contain the following text"
      - "The specific text data will be erased and replaced with (data deleted), but the event will still be counted"
      - "You can cancel any request within 7 days from the time it was created."
      - "A data-deletion request can take between 7 and 63 days to be processed, (depending on the amount of data to be deleted), and data must be more than 12 days old before it can be deleted."
      - "your reports and analyses omit the data that is identified in the request as though it were already deleted"
      - "Analytics deletes custom parameters that were registered as custom dimensions."
      - "Analytics does not delete numeric parameters"
      - "List of auto-collected parameters that Analytics does not delete"
      - "you may need to add seven calendar days to the end date of your data-deletion request"
      - "Once the request is completed, the deletion of the data is not reversible."
      - "All Conversion reporting data for the specified date range within a data deletion request will be deleted if the request references one or more fields used in Conversion reporting."
      - "all historical campaign information is no longer available for attribution"
      - "that request does not automatically apply to linked roll-up properties"
      - "Any data that you delete from a source property is also deleted from its subproperties."
      - "maximum of 12 (grace period/pending deletion) active requests per property"
  - url: https://support.google.com/analytics/answer/11526039
    quotes:
      - "When you make a data-deletion request for a source property, that same data is also deleted from the roll-up property."
  - url: https://support.google.com/analytics/answer/1042032
    quotes:
      - "In Admin, under Property, click Property details."
      - "Click Move to Trash Can."
      - "You must be an Editor or above"
      - "Your property will be permanently deleted 35 days after being moved to the Trash."
  - url: https://support.google.com/analytics/answer/9305176
    quotes:
      - "In Admin, under Account, select Trash."
      - "You need the Editor role on the account to access the Trash."
      - "all settings and configurations, such as filters, user permissions, links to other Google products, are preserved"
      - "Data isn't processed while accounts and properties are in the Trash."
      - "Restoring an account automatically restores the associated properties, with the exception of any properties that were individually moved to the Trash."
      - "You can't move a data stream to the Trash, you can only delete it."
  - url: https://support.google.com/analytics/answer/9358801
    quotes:
      - "When you export data to BigQuery, you own that data"
order: 6
---

The [BigQuery export](doc:google-analytics/setup/bigquery-export) is your own copy.[^8] Google's deletion pages do not say that a request reaches it, so delete the same data there yourself.

## Choose the scope first

| What went wrong? | Start here |
|---|---|
| One person's activity needs to be removed | [Identify the user's records](#one-person) before submitting a request.[^1] |
| A form sent an unwanted text value for many visitors | [Review the affected parameter and dates](#a-value-collected-by-mistake). The event counts can remain after the text is removed.[^4] |
| An entire test property is being retired | [Check the property and its recovery window](#a-property).[^6][^7] |

If the goal is to keep office visits out of future reporting, review [traffic filters](doc:google-analytics/setup/filter-traffic) instead. For a recurring limit on detailed historical data, review [retention](doc:google-analytics/admin/data-retention).

## One person

For a privacy request, you need the Editor role.[^1]

1. In **Explore**, open the **Template Gallery** and choose **User explorer**.
2. In the **Effective user ID** column, click the person's ID.
3. Click the **Delete user** icon at the top right, then **Delete**.[^1]

The person disappears from the exploration within 24 hours and is removed for good within 63 days. This cannot be undone.[^1]

The ID is your own User-ID if you send one, and otherwise the client ID of their browser or the instance ID of their app.[^1] To learn a client ID, read it in that browser with [`gtag('get', ...)`](doc:google-analytics/reference/tag-settings).[^3] The exploration lists people by ID only, so you cannot look someone up by email address.[^1]

Someone with a User-ID can also have data from visits when they were logged out. That is stored under a device ID, and matching the two is up to you. To list device IDs, set **Reporting identity** to **By device only** first.[^1]

For many requests, use the Admin API method `submitUserDeletion`. It is in the alpha version of the API. It takes a User-ID, client ID or app instance ID, or one email address or phone number, which Google calls user-provided data.[^2]

## A value collected by mistake

Use this if an email address or other personal data got into a parameter. First stop sending it. Then, as an Editor:[^4]

1. Go to **Admin → Data collection and modification → Data deletion requests**.
2. Click **Schedule data deletion request**.
3. Choose which events and parameters, and the dates. To limit it, enter text the value must contain.
4. Click **Schedule Request**.

The text is replaced with `(data deleted)`. The events are still counted. You have 7 days to cancel, and reports show the result as a preview. Completion takes 7 to 63 days and cannot be undone. Data must be more than 12 days old.[^4]

What it cannot do, and what it costs:[^4]

- Your own parameters can be picked only if they were registered as custom dimensions.
- Numbers cannot be deleted, nor can some built-in fields such as `city` and `link_url`.
- Deleting campaign fields also removes them from attribution, so later credit can move to other campaigns or to Direct.
- If the request touches any field used in conversion reports, those reports lose all their data for the dates you chose.
- With consent mode on, you may need to add 7 days to the end date, because modeled data can use the value for that long.
- A property can have 12 requests open at once.

**Subproperties** are cleared along with the source.[^4] **Roll-up properties:** Google's pages disagree. One says a request on the source also clears the roll-up,[^5] the other says it does not.[^4] Submit one in each.

## A property

1. As an Editor, go to **Admin → Property → Property details**.
2. Click **Move to Trash Can**.[^6]

It is deleted for good after [[fact:google-analytics#trash_days]].[^6] To restore it, go to **Admin → Account → Trash**, which needs the Editor role on the account. Settings and users come back, but data is not processed while the property is in the Trash.[^7]

Whole accounts can go to the Trash too. Restoring one brings back its properties, except any that were put in the Trash separately.[^7]

A data stream cannot be moved to the Trash by itself, only deleted.[^7]
