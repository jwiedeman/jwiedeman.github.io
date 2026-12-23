---
title: How access works
summary: Editors are invited to one site and never see the rest of the account. Billing, past purchases and data downloads stay with the account's own login.
status: proven
checked: 2026-12-22
sources:
  - url: https://squareup.com/help/us/en/article/7338-site-settings-settings-tab
    quotes:
      - "invite other people to edit your website without giving them access to the rest of your account"
  - url: https://squareup.com/help/us/en/article/8525-navigate-the-weebly-dashboard
    quotes:
      - "Every site you own or have access to has its own dashboard with information specific to that site."
      - "will bring up a list of all your sites and sites shared with you"
      - "such as your personal information, saved payment methods and services. You can also view your previous purchases or download your data."
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/weebly-and-square-faq
    quotes:
      - "log in to your account from __squareup.com__ using your Square email address"
      - "one login to manage everything related to your website and accepting payments online"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/how-do-i-cancel-my-weebly-account
    quotes:
      - "This will cancel any paid services in your account, take any published websites offline, and effectively suspend your account."
      - "we can reactivate your account and restore your canceled services for you"
  - url: https://developer.squareup.com/forums/t/transferring-one-weebly-account-to-another-weebly-account/25435
    quotes:
      - "FlipCause has collapsed."
      - "FlipCause is hosting 10,000+ nonprofits websites on Weebly's platform."
      - "Because those Weebly installs are controlled entirely by FlipCause (billing, site permissions, backups, transfers, etc.), Square/Weebly Support does not have access to manage or transfer them on your behalf."
      - "February 24, 2026"
  - url: https://squareup.com/help/us/en/article/7310-user-registration
    quotes:
      - "Click Members on the Settings tab and check the box to allow people to register on your site."
  - url: https://squareup.com/help/us/en/article/7309-limiting-page-visibility-to-members
    quotes:
      - "only certain members or groups can see that page"
      - "this article describes a service available to Pro & Business customers"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/how-many-sites-can-i-have-and-how-do-i-delete-one
    quotes:
      - "You can build up to 10 websites in your account."
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/designer-platform-faq
    quotes:
      - "The ability to transfer client sites into their own Weebly.com accounts will be available soon."
      - "updatedAt\":\"2019-08-29"
order: 1
---

Weebly has two levels: the account, which one login controls, and the sites inside it, which can be shared.

| Level | Who gets in | What is there |
|---|---|---|
| Account | Whoever has the login | Personal details, saved payment methods, paid services, past purchases, data download[^2] |
| Site | The account holder and invited editors | The site's own dashboard and, depending on the [role](doc:weebly/admin/roles), its editor[^1][^2] |

An invitation covers one site and gives no access to the rest of the account.[^1] An account can hold up to 10 sites,[^8] and people invited to several find them in one list, next to their own.[^2]

## Do not share the login

If the Weebly account is linked to Square, both use the same login at squareup.com. It opens the website and the payments.[^3] Handing it to a designer hands over the money side too. [Invite them as an editor](doc:weebly/admin/add-users) instead.

The login can also do the most damage. Deactivating the account cancels its paid services and takes its sites offline. Support can reactivate it.[^4]

## Decide who owns the account before you build

We found no Weebly help article on moving a finished site to another account. For its agency product, Weebly wrote in 2019 that this "will be available soon",[^9] and we found nothing later that says it arrived. If a reseller runs the account, Square may not be able to help at all. FlipCause, a supplier to nonprofits, hosted more than 10,000 sites on Weebly and then collapsed, according to one of its customers. In February 2026 Square staff told that customer that FlipCause controlled the accounts, so Weebly support could neither manage nor transfer the site.[^5]

So a client should open the account, pay for the plan and register the domain, then invite the agency. If your site is already in someone else's account, take a [copy of the content](doc:weebly/history/timeline#what-to-do-before-access-ends) while you still can.

## Members are not editors

**Settings → Members** is for visitors who register on your site.[^6] On the Pro and Business plans, a page can be limited to certain members or groups.[^7] It is not the place to add staff.

## Analytics tools have their own access

A Google Analytics or tag manager account linked to the site has separate users. Removing someone in Weebly does not remove them there, so do both. The reverse also helps: a person who only reads reports may need no Weebly access at all.
