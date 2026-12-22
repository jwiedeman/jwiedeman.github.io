---
title: Add and remove users
summary: "From your user homepage, open Manage users and click Add new user, then give the sub-user read-only or admin access to each site; edit or delete them from the same list."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/faq/features/sub-users/howto
    quotes:
      - "From your user homepage, click the \"Manage users\" link near the top. On the following page any existing users are shown, which can be edited and deleted."
      - "Click the \"Add new user\" link at the top of this page to create a new sub-user."
  - url: https://clicky.com/help/faq/features/sub-users
    quotes:
      - "Each user can be assigned \"read-only\" or \"admin\" access to each site."
      - "you do not have to share your login credentials to Clicky with anyone"
  - url: https://clicky.com/help/faq/features/sub-users/cant-login
    quotes:
      - "Sub-user functionality requires a premium account"
  - url: https://clicky.com/help/faq/features/sub-users/email-username
    quotes:
      - "the username and email you enter must be unique to the entire user database, not just to your account"
  - url: https://clicky.com/help/faq/features/sub-users/how-many
    quotes:
      - "However many sites your account is allowed to track is also how many users you can create."
  - url: https://clicky.com/help/faq/common/site-id
    quotes:
      - "These are available on your site preferences page."
  - url: https://clicky.com/help/custom/manual
    quotes:
      - "Anyone with access to your admin site key will be able to log data to your stats"
  - url: https://clicky.com/help/api/account
    quotes:
      - "they will always be up to date whenever you add or delete sites, reset site keys, etc."
  - url: https://clicky.com/help/agents/limits
    quotes:
      - "User registration is human-only."
order: 3
---

Clicky calls them sub-users, and they need a paid plan.[^3]

1. On your user homepage, click **Manage users** near the top.
2. Click **Add new user** at the top of the page.[^1]
3. Enter the person's details. The username and email must be unused across all of Clicky, not only in your account.[^4] Someone who already has a Clicky account needs a different email for this one.
4. For each site, choose **read-only** or **admin**.[^2] See [Roles](doc:clicky/admin/roles).

You can create as many sub-users as your plan allows sites.[^5] There is no API for this: adding and removing people is done by hand.[^9]

## Change or remove someone

The **Manage users** page lists everyone, and each person can be edited or deleted there.[^1]

When someone with admin access leaves, deleting the login may not be enough. The sitekey and admin sitekey are on the site preferences page,[^6] and whoever copied the admin sitekey can still write data into your reports.[^7] Clicky's API documentation mentions resetting site keys,[^8] but we found no published steps. Look in the site's preferences, or ask support, and then update every script that uses the old keys.

## Agencies

Give each agency person a sub-user with access to the client's site only, rather than your own login.[^2]
