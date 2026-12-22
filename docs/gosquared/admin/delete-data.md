---
title: Delete data
summary: Delete Contacts profiles from the dashboard or the API, a whole project from its General settings, or everything by closing the account; GoSquared documents no way to delete report data yourself, so raw data goes through its team.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.gosquared.com/support/articles/2366508-deleting-people-profiles
    quotes:
      - "Click the settings cog button at the top left of their profile."
      - "erase all of their data and message history. This action cannot be undone."
      - "this will create a new blank person profile for them"
      - "Select 'Delete profiles'."
      - "You cannot perform a delete action without first having at least one filter applied."
  - url: https://www.gosquared.com/docs/people/people/http/
    quotes:
      - "DELETE https://api.gosquared.com/people/v1/people/{personID}"
      - "When deleting a profile with this set to true"
      - "deleted data cannot be recovered"
      - "This endpoint requires an API key with Write People permission."
      - "avoids the profile re-appearing in GoSquared by ignoring any data received for the profile"
      - "prevents the profile from being sent to any services connected to GoSquared"
  - url: https://www.gosquared.com/support/articles/2966596-the-information-gosquared-collects
    quotes:
      - "The data we receive from visitors' browsers is logged in raw form and archived to secure storage on Amazon S3."
      - "should you wish to work with our team to obtain or delete some or all of this data on request"
      - "along with the corresponding event names and data that was sent along with the event"
  - url: https://www.gosquared.com/support/articles/1604615-tracking-multiple-sites
    quotes:
      - "remove it as quickly as you can as we cannot reset the data for you"
  - url: https://www.gosquared.com/support/articles/1647685-manually-install-ecommerce-transaction-tracking
    quotes:
      - "test transactions cannot be cleared out from your dashboards"
  - url: https://www.gosquared.com/support/articles/90701212-general
    quotes:
      - "Only the project owner (the person who originally added the project) has permission to delete it."
      - "Then head to Settings > Current Project > General. Scroll to the bottom"
      - "Permanently Delete this project"
      - "the data collected is immediately inaccessible and cannot be retrieved again"
  - url: https://www.gosquared.com/support/articles/1591971-general-project-settings
    quotes:
      - "Deleting a project will not automatically change your GoSquared subscription or cancel your account."
      - "Deleting a project will automatically remove it from all team members with access."
  - url: https://www.gosquared.com/support/articles/2200451-closing-your-account-or-cancelling-your-subscription
    quotes:
      - "delete your account login details, and delete any projects that your account owns"
      - "remove the GoSquared code from your site so that you stop sending us new data"
  - url: https://www.gosquared.com/support/articles/1647603-how-do-i-download-my-data
    quotes:
      - "This will trigger a CSV file containing the widgets data to download."
      - "hitting the 'Export' option from the Actions menu in the People dashboard"
  - url: https://www.gosquared.com/gdpr-ready/
    quotes:
      - "please email privacy@gosquared.com"
  - url: https://www.gosquared.com/plans/
    quotes:
      - "Unlimited Data Retention."
order: 4
---

Plans come with unlimited data retention,[^11] so reports and profiles stay until you remove them. Sessions of visitors who never identify themselves are the exception: see [Limits](doc:gosquared/reference/limits).

## One person

1. Search for the person in Contacts and open the profile.
2. Click the settings cog at the top left of the profile.
3. Choose **Delete** and confirm.

This erases the profile and its message history for good.[^1] If the person is tracked again, a new blank profile appears.[^1] For an erasure request, use the API instead with `blacklist` set to `true`: GoSquared then ignores later data for that person and stops passing it to connected services.[^2]

```sh
curl -X DELETE \
  "https://api.gosquared.com/people/v1/people/PERSON_ID?blacklist=true&api_key=YOUR_API_KEY&site_token=GSN-123456-A"
```

The key needs Write permission for People.[^2] The sample is built from the reference, and we have not run it. Try it on a test profile first: a deleted profile cannot be recovered.[^2]

GoSquared also archives the raw data it receives, and stores the data sent with events for its historical reports.[^3] Its deletion articles do not say whether removing a profile reaches those copies. For a formal erasure request, ask privacy@gosquared.com, the address it gives for removing personal information.[^10]

## Many people

Filter the Contacts list, for example to people last seen more than six months ago, or open a Smart Group. Then choose **Actions → Delete profiles**. GoSquared requires at least one filter.[^1]

## Wrong data in reports

GoSquared documents no button for this. If another site's traffic went into your project, GoSquared says it cannot reset the data.[^4] Test transactions cannot be cleared either.[^5] It does say its team can delete some or all of the archived raw data on request,[^3] but not that this changes the reports.

Prevention is the real answer: a separate test project, and [blocked addresses and bots](doc:gosquared/troubleshoot/common-problems#your-own-visits-or-bots-inflate-the-numbers).

## A project

Only the owner can. Select the project, open **Settings → Current Project → General**, and click **Permanently Delete this project** at the bottom. The data is gone at once.[^6] The project also disappears for everyone it was shared with, and your subscription carries on until you change it.[^7]

## The account

Closing the account removes your login and every project you own. Email support, then take the snippet off your sites so they stop sending data.[^8]

Export first. Each Trends widget downloads as CSV, and Contacts has **Export** in the Actions menu.[^9]
