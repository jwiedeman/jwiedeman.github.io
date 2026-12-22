---
title: Account structure
summary: How manager accounts, ad accounts, campaigns and ad groups nest, how an agency link works, and why your account must not be created under the agency's own manager account.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutaccts
    quotes:
      - "A Manager account contains one or more accounts."
      - "include information about currency, time zone, whether you want to pay in advance (prepay) or pay later (postpay)"
      - "Campaigns contain one or more ad groups, which share a campaign budget."
      - "Ad groups contain one or more closely related ads and the keywords associated with those ads."
      - "Generally, one account is all you will need."
  - url: https://learn.microsoft.com/en-us/advertising/guides/account-hierarchy-permissions?view=bingads-13
    quotes:
      - "In the context of hierarchies a Customer is also known as a"
      - "When signing up as a new customer, the first user is the Super Admin."
      - "you can use one set of Microsoft Advertising credentials to access advertiser accounts across multiple customers, potentially with different user roles and permissions"
      - "only 5 levels of depth are supported for manager account to manager account links"
      - "There is no set limit to the amount of client accounts that can be linked to an agency"
  - url: https://learn.microsoft.com/en-us/advertising/guides/universal-event-tracking?view=bingads-13
    quotes:
      - "A UET Tag can only be shared at the customer level, also known as the manager account level."
      - "you can share UET tags and remarketing lists with other customers"
      - "you would need to share the UET tag and audience with Manager Account L4 explicitly"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2howctworks
    quotes:
      - "it is possible that conversions that happen on Website2 can be attributed to clicks coming from A1"
      - "Note that once selected, this property can't be changed."
  - url: https://learn.microsoft.com/en-us/advertising/campaign-management-service/conversiongoal?view=bingads-13
    quotes:
      - "you need to create a new conversion goal and pause the old one"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutagencyclientprocess
    quotes:
      - "Only a user with Super Admin permissions can accept or decline a linking request."
      - "You give the agency your Microsoft Advertising account number."
      - "We've temporarily placed a limit on the number of accounts you can link."
      - "your account will not be able to be unlinked from that agency"
      - "you'll have to re-create your account"
      - "After 30 days, the request will be declined automatically."
      - "Select the Requests tab, and then select Received."
      - "hover over Settings and select Direct managers"
      - "Under Actions, select Unlink next to the direct manager whose account access you want to remove."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_multiaccount
    quotes:
      - "there is a 6 hour delay between when an invite is sent and when it can be accepted"
      - "You can grant access for up to five direct managers on your account."
      - "a direct manager has the power to remove existing direct managers or add new direct managers"
      - "a direct manager can't remove other users on the account they're linked to"
      - "you'll become the bill-to customer"
      - "Be sure to have a payment method ready to keep your account from going on hold."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_ssuserroles
    quotes:
      - "Approve and reject requests to link a manager account to an account ✓ ✓ — —"
      - "Approve and reject requests to link a manager account to another manager account ✓ — — —"
order: 1
---

| Level | Holds |
|---|---|
| **Manager account**, called a *customer* in the API[^2] | One or more ad accounts, and the users |
| **Account** (ad account) | Campaigns, currency, time zone, prepay or postpay, payment method |
| **Campaign** | A budget and its ad groups |
| **Ad group** | Closely related ads and their keywords |

Most advertisers need one account. Add more for a second business or another currency.[^1]

Whoever signs up becomes the first Super Admin. One login can be a user in several manager accounts, with a different role in each.[^2]

## Sharing tags and goals between accounts

According to the API guide, a UET tag is shared with a whole manager account, not with one ad account inside it. If you later add a manager account to the hierarchy, share the tag with it explicitly.[^3]

A conversion goal covers either one ad account or all of them. If your accounts advertise different websites, choose one account: with a shared goal, a sale on one site can be credited to a click from the other account.[^4] The choice is final. To change it, create a new goal and pause the old one.[^5]

## Agencies

**Do not let an agency create the account for you under its own manager account.** Such an account cannot be unlinked, so if you leave the agency you have to start again with a new one.[^6] Sign up yourself, then link:

1. Give the agency your account number. It sends a link request, which says who pays.
2. Accept it under **Tools → All accounts → Accounts Summary → Requests → Received**. You can accept from six hours after it was sent,[^7] and it lapses after 30 days.[^6]
3. To end it later, open **Settings → Direct managers** and select **Unlink**.[^6]

Microsoft's pages disagree about who may accept. The agency article says only a Super Admin;[^6] the roles article also lets a Standard user approve a link to a single ad account, but not to a whole manager account.[^8] Use a Super Admin.

A linked agency is a *direct manager*. It can take over billing, and add or remove other direct managers, but it cannot remove your own users. You can have up to five. If you unlink the one that pays, you become the payer at once, so have a payment method ready or the account goes on hold.[^7]

Manager accounts can also link to each other, up to five levels deep, with no set limit on the number of client accounts.[^2] The agency article adds that Microsoft has "temporarily" capped how many accounts you can link, without giving the number.[^6]
