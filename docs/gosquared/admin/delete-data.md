---
title: Delete data
summary: Delete one or many Contacts profiles from the People dashboard, a whole project from its General settings, or everything by closing the account; analytics data cannot be cleaned selectively.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/support/articles/2366508-deleting-people-profiles
  - https://www.gosquared.com/support/articles/90701212-general
  - https://www.gosquared.com/support/articles/1604615-tracking-multiple-sites
  - https://www.gosquared.com/support/articles/2200451-closing-your-account-or-cancelling-your-subscription
  - https://www.gosquared.com/support/articles/1647603-how-do-i-download-my-data
order: 4
---

GoSquared keeps analytics data without a time limit, so deletion is up to you.

## One person

1. Find the profile in Contacts and open it.
2. Click the settings cog at the top left of the profile.
3. Choose **Delete** and confirm.

This erases the profile's data and chat history and cannot be undone. If the person is tracked again, a new empty profile is created; GoSquared's blacklist API can stop that.

To delete many at once, filter the People list (for example, last seen more than six months ago) or open a Smart Group, then **Actions → Delete profiles**. A filter is required.

## Wrong data in reports

Page views and events in Now and Trends cannot be removed one by one. If another site's code sent data into your project, or test transactions reached a live project, GoSquared cannot reset it. Prevent it with [blocked IPs and bot blocking](doc:gosquared/troubleshoot/common-problems#your-own-visits-or-bots-inflate-the-numbers) and a separate test project.

## A project

Only the Project Owner can. Select the project, open **Settings → Current Project → General**, and click **Permanently Delete this project** at the bottom. The data becomes inaccessible at once and cannot be recovered.

## The account

Email support@gosquared.com. Closing the account deletes your login and every project you own. Remove the snippet from your sites afterwards.

Export first if you want to keep anything: each Trends widget downloads as CSV, Contacts can be exported from the Actions menu, and the API gives the rest. GoSquared does not normally release raw data.
