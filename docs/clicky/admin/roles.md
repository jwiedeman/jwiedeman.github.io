---
title: Roles
summary: "Clicky has the main account plus sub-users, each given read-only or admin access per site; admins can change everything except deleting the site, and sub-users need a paid plan."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/faq/features/sub-users
    quotes:
      - "you can assign each user access to view the reports for only the sites they need access to"
      - "Each user can be assigned \"read-only\" or \"admin\" access to each site. Admin access is needed to change any preferences, setup goals, etc. The only thing an admin can't do is delete the site."
  - url: https://clicky.com/help/faq/features/sub-users/how-many
    quotes:
      - "if your account is allowed to track 10 sites, then you can create 10 sub-user accounts"
  - url: https://clicky.com/help/faq/features/sub-users/cant-login
    quotes:
      - "your sub-users will see this error message when they try to login if your subscription has lapsed and you are now on the free plan"
  - url: https://clicky.com/help/pricing
    quotes:
      - "with the ability to assign each dashboard as the 'default' for any sub-user"
  - url: https://clicky.com/help/custom/manual
    quotes:
      - "Both site keys are available from the main preferences page for any site."
      - "For writing data, we have created the admin site key."
  - url: https://clicky.com/help/api/account
    quotes:
      - "hostname, nickname, site ID, sitekey, admin sitekey, timezone"
  - url: https://clicky.com/blog/sign-in-with-google
    quotes:
      - "April 1, 2026"
      - "The old token-based 2FA system is still available to those who already have it, but Google sign in will be the only system offered to both new users and existing users starting today."
      - "you don't have to worry about automated emails being delayed or hitting your spam filters"
      - "Update your Clicky email address to match your Google email address if needed."
  - url: https://clicky.com/help/faq/account/2fa
    quotes:
      - "standard password login will no longer be available for your account once you link your Google account"
      - "it cannot be enabled for accounts that don't already have it"
order: 2
---

Access is set per site, so one person can be admin on one site, read-only on another and see nothing of the rest.[^1]

| Who | Can do |
|---|---|
| **Main account** | Owns the sites, the plan and the sub-users |
| **Sub-user, admin** on a site | Change any preference, set up goals and so on. Cannot delete the site |
| **Sub-user, read-only** on a site | View reports only |

Those two levels are the only ones Clicky describes. You can choose which dashboard a sub-user sees first.[^4]

## Admin access includes the keys

A site's preferences page shows its sitekey and its admin sitekey.[^5] The first reads your data through the API and the second writes data into your reports. Since admins work in those preferences, treat admin access as handing over both keys, and give it only to people who need it.

The account owner's **userkey** is stronger: one request with it returns the sitekey and admin sitekey of every site in the account.[^6] Do not put it in a client's script.

## Limits

- The number of sub-users equals the number of sites on your plan: 10 on a 10-site plan.[^2]
- If the subscription lapses, sub-users cannot log in and see "Master account no longer has access to sub-user functionality".[^3]

## Signing in

Clicky added **Sign in with Google** on April 1, 2026. It is now the only stronger login on offer: the older email-code 2FA still works for accounts that already had it, but new and existing users can no longer turn it on. To switch an existing login, make its Clicky email match the Google one first, or Clicky will offer to create a new account.[^7] Linking Google turns off password login for that account,[^8] so do not link a login that several people share.

To add people, see [Add and remove users](doc:clicky/admin/add-users).
