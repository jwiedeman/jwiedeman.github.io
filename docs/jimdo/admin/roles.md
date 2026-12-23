---
title: Roles and access
summary: Jimdo has no roles and no separate users. One login controls every website in the account, so a shared site needs an account of its own.
status: proven
checked: 2026-12-22
order: 1
sources:
  - url: https://support.jimdo.com/hc/en-us/articles/45335114875025-How-do-I-create-a-Jimdo-user-account
    quotes:
      - it's not possible to share a website with multiple user accounts and/or to give different/special access rights
      - you can create a new user Jimdo account to share with the people you wish to
      - you are solely responsible for the risks involved in sharing your personal information and access to your website
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493538821777-How-do-I-create-a-Jimdo-account
    quotes:
      - it's not possible to create a Jimdo account with several users or admins with different rights
  - url: https://www.stylefactoryproductions.com/blog/jimdo-review
    quotes:
      - You can't have multiple blog authors or contributors to a Jimdo site.
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493520875665-How-do-I-manage-a-Jimdo-website-with-others
    quotes:
      - Create a separate Jimdo account to share with the other managers and connect all applicable Jimdo website(s) to it.
      - using the same joint password
      - sharing login data is done at your own risk
  - url: https://support.jimdo.com/hc/en-us/articles/45335128325649-How-can-I-create-another-website
    quotes:
      - You can easily manage several websites from the dashboard of your Jimdo account.
  - url: https://support.jimdo.com/hc/en-us/articles/45335462056465-How-do-I-log-in
    quotes:
      - You will see an overview of all connected websites in your dashboard.
      - or with your connected Google, Facebook, or Apple account
      - We recommend linking a second email address to your account
      - If you're contacting us from an email address that isn't linked to your account, please also attach a copy of your ID to your request.
  - url: https://support.jimdo.com/hc/en-us/articles/45335403453969-How-do-I-make-changes-to-my-contract-data
    quotes:
      - Changes to the name , business name or contract owner cannot be made in the dashboard
      - "You can update the following details directly in your Jimdo account: Address Email address VAT number"
      - Change of contract owner
      - For a contract owner change , both parties must sign and date the form.
  - url: https://support.jimdo.com/hc/en-us/articles/51450602537745-What-should-I-do-if-my-account-has-been-hacked
    quotes:
      - Anyone with access to these email addresses can request a password reset.
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493546863761-How-do-I-add-email-addresses-to-my-Jimdo-account
    quotes:
      - Any email address added to your account can request a new password and make changes to your account and websites.
  - url: https://support.jimdo-creator.com/hc/en-us/articles/45493508029457-How-do-I-move-a-Jimdo-Creator-website-to-another-user-account
    quotes:
      - All contract and invoice details will remain the same after the website is moved.
  - url: https://support.jimdo.com/hc/en-us/articles/45335264599313-How-do-I-export-orders-for-shipping-and-invoices
    quotes:
      - Click on Store on the very left
      - Place checks next to the orders you'd like to export
      - Choose the required export format, then click Export selected
  - url: https://support.jimdo.com/hc/en-us/articles/45335140691985-How-do-I-share-a-link-to-my-Jimdo-website
    quotes:
      - Copy the link to your clipboard
---

Jimdo has no roles to assign and no team accounts. A website belongs to one user account, and nobody can be given separate access rights, in the Website Builder[^1] or in Creator.[^2] There is no editor, no view-only access and no billing contact with a login of their own. According to Style Factory's review, a blog cannot have several authors either.[^3]

For both products, Jimdo suggests a separate account that holds only the shared site, whose login you pass on at your own risk.[^1][^4] [Add and remove users](doc:jimdo/admin/add-users#share-a-site) has the steps.

If several people need their own logins, or someone should edit but not publish, choose another platform.

## What the login reaches

One account can hold several websites,[^5] and logging in shows all of them.[^6] Whoever has the login can therefore reach every site in the account, with its orders, contacts and billing.

Three positions differ, and they need not be the same person. The menu details are from the Website Builder:

| Position | What it gives |
|---|---|
| Holder of the login | Every website in the account.[^6] Can also change the billing address and VAT number[^7] |
| Owner of any email address or social login linked to the account | A way in. Each linked address can request a new password,[^8][^9] and a connected Google, Facebook or Apple account logs in directly[^6] |
| Contract owner | The legal customer. Cannot be changed in the dashboard; it takes a form signed by both sides[^7] |

The second row is the one people forget. Check it when [someone leaves](doc:jimdo/admin/add-users#take-access-back).

Login and contract are separate. Moving a Creator site to another account does not change its contract.[^10] To change both, see [hand over a site for good](doc:jimdo/admin/add-users#hand-over-a-site-for-good).

## Set up accounts so that one login does less harm

- **One account per client or business.** The account is the only boundary there is. Let the client create it and own it. An agency that keeps several clients' sites together cannot let one of them edit their own.
- **An address for the role, not the person.** Register with something like `web@example.com`, so the account does not leave with an employee.
- **A second email address.** Jimdo recommends one as a way back in. If you have to write to support from an address that is not linked, it asks for a copy of your ID.[^6] Choose an address that only trusted people can read, because it can reset the password.
- **A password manager.** If several people use the login, keep it in a shared vault, where you can see who has it and change it in one place.

## Give people what they need elsewhere

Most requests for a role are requests for information. You can meet them without the login:

- **Traffic and sales figures.** Connect [Google Analytics](doc:jimdo/with/google-analytics) and give the person a [role there](doc:google-analytics/admin/roles).
- **Orders, for an accountant or packer.** In **Store → Orders**, tick the orders and use **Export selected**.[^11]
- **A look at the site.** Publish and send the link.[^12]
