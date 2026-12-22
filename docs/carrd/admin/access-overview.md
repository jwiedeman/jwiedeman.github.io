---
title: How access works
summary: Access is given per site. The owner can share a site at three levels or transfer it, and should protect the account's login.
status: proven
checked: 2026-12-22
sources:
  - url: https://carrd.com/docs/sites/sharing-access-to-a-site
    quotes:
      - "Requires Pro Lite or higher"
      - "Admin and Editor access can be shared with anyone - even those on the free \"Basic\" plan. Only the owner of the site is required to be on a Pro plan"
  - url: https://carrd.com/docs/sites/transferring
    quotes:
      - "Requires Pro Lite or higher"
      - "In the sidebar, click Transfer."
      - "The email must be linked to an active Carrd account with access to the plan features needed by the site (if any)."
      - "if the site uses Form elements, the account must be on Pro Standard or higher"
      - "The user must now either accept your transfer request to complete the transfer, or deny it to cancel the transfer."
      - "the user must have a free site slot to accept the transfer"
      - "if you only want to transfer a copy of the site, be sure to clone it first"
  - url: https://carrd.com/docs/account/enabling-two-factor-authentication
    quotes:
      - "Click Security."
      - "Under Two-Factor Authentication, click Enable"
      - "any other app that supports TOTP authentication"
      - "click Backup Codes to view and print your two-factor authentication backup codes"
  - url: https://carrd.com/docs/general/terms
    quotes:
      - "are fully responsible for any and all activities that occur under your password or account"
      - "If you have insufficient funds in your account balance to perform an automatic renewal and you do not have a saved payment method"
      - "your account will, after a short grace period, be automatically downgraded to the free Basic plan and your sites will lose access to any Pro features they may be using"
  - url: https://carrd.com/docs/account/deleting-your-account
    quotes:
      - "will be permanently deleted in two weeks"
      - "you can do so at any time by simply logging into the account before this date"
order: 1
---

A Carrd site belongs to one account. The owner can share that site with other people, one site at a time, from Pro Lite up. Admins and Editors can be on the free plan.[^1] So there is no need to pass around a password.

- [What each access level can do](doc:carrd/admin/roles)
- [Invite someone, or end their access](doc:carrd/admin/add-users)

## Share or transfer

Share a site when you keep paying for it and others only work on it. Transfer it when it should become someone else's, for example when an agency hands a finished site to a client.

To transfer, open the **Dashboard**, go to **Sites**, click the site's **Manage** icon, then **Transfer**, and enter the new owner's email. You need Pro Lite or higher. The new owner must accept, must have a free site slot, and must be on a plan that covers every feature the site uses.[^2] A site with a form needs Pro Standard on the receiving side,[^2] so have the client upgrade first. If you want to keep a copy, clone the site before you send it.[^2]

Whoever owns the site is the one whose plan matters. If an automatic renewal finds too little account balance and no saved payment method, the account drops to Basic after a short grace period and its sites lose their Pro features.[^4] For client work, put the site in the client's own account so that it does not depend on your payment.

## Protect the owner's login

The owner is responsible for everything done under the account's password.[^4] Turn on two-factor authentication: click the **Account** avatar, then **Security**, then **Enable**. It works with any app that makes TOTP codes. Then click **Backup Codes** on the same page and print them.[^3]

If you have been sharing a login, move those people to site sharing and then change the password.

## Deleting an account

Deletion removes the account and all its sites after two weeks. Logging in before then cancels the request,[^5] so stay logged out if you mean it. Transfer any site that must survive first.
