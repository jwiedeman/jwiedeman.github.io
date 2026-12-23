---
title: Roles
summary: What each contributor role can do. Only the owner and administrators can add pages, change the design or use Code Injection, and a billing contributor can delete the site.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.squarespace.com/hc/en-us/articles/206537297-Squarespace-permissions-explained
    quotes:
      - "Administrators can do almost everything the owner can, except transfer ownership."
      - "These contributors can change or cancel subscriptions and view invoices. They can’t add or edit content."
      - "Can add products, blocks, and other content to existing pages. They can’t add new pages or make style changes."
      - "Can add and reorder products, manage orders, and invoice clients."
      - "Analytics - Can access Website and Commerce"
      - "Can review and post blog comments without moderation"
      - "Can create, send, and track analytics for Email Campaigns."
      - "Can view private sites and password-protected sites without entering the site password."
      - "They still need passwords for specific password-protected pages."
      - "Delete the site ✅ ✅ ✅"
      - "Add code injection ✅ ❌ ❌ ❌ ❌"
      - "Add code blocks ✅ ✅ ❌ ✅ ❌"
      - "Fulfill, cancel, and refund orders ✅ ❌ ✅"
      - "View owner email address ✅ ❌ ❌"
      - "Export contacts ✅ ✅ ❌"
      - "Only the owner and administrators can make design changes to a site."
      - "Only the owner, administrators, and analytics contributors can view a site's analytics."
      - "Draft editor - Can create, edit, and save page drafts"
      - "You can assign multiple roles to a contributor"
  - url: https://support.squarespace.com/hc/en-us/articles/207273297-Editing-contributor-permissions
    quotes:
      - "Squarespace doesn't support per-page editing permissions."
  - url: https://support.squarespace.com/hc/en-us/articles/206543167-Add-custom-code-to-a-page-with-code-blocks
    quotes:
      - "To add JavaScript or an iframe to a code block, your site needs to be on the Core, Plus, or Advanced plan."
  - url: https://support.squarespace.com/hc/en-us/articles/19861823641997-Understanding-Squarespace-Payments-account-permissions
    quotes:
      - "Whoever creates the Squarespace Payments account is, by default, the Payments Manager."
order: 3
---

One person can hold several roles, and an administrator has all of them.[^1][^2] Roles cover the whole site: you cannot limit someone to certain pages.[^2]

| Role | Can | Cannot |
|---|---|---|
| Owner | Everything an administrator can, plus transfer ownership. One per site | |
| Administrator | Manage all content, design, settings and billing, and delete the site | Transfer ownership, see the owner's email address |
| Website editor | Edit existing pages; add and edit posts, products and code blocks | Add or delete pages, change styles, page settings or web addresses, see orders |
| Store manager | Add products, fulfill and refund orders, export contacts, edit page content | Change shipping, tax, discounts or checkout settings |
| Billing | Change or cancel the plan, see invoices, **delete the site** | Edit content |
| Analytics | See website and store reports | Edit content |
| Email Campaigns editor | Write, send and measure campaigns | Change the campaign subscription |
| Comment moderator | Review blog comments, and post without moderation | Edit content |
| Viewer | See a private or password-protected site | Edit content, or skip the password on a single protected page |

This table is condensed from Squarespace's own permission tables.[^1] An Acuity Scheduling account has three roles of its own: administrator, view and edit, and view only.[^1]

## Choose the smallest role that works

| Job | Role |
|---|---|
| Install tags in Code Injection | Administrator. No lower role can open it[^1] |
| Restyle the site or build new pages | Administrator[^1] |
| Write blog posts, update text | Website editor |
| Pack orders | Store manager |
| Read reports | Analytics |
| Bookkeeper who needs invoices | Billing, with care |

The gap between website editor and administrator is wide. Someone who only needs to add one page still needs the administrator role, or you can add the empty page and let them fill it.

## Three surprises

**Billing is not harmless.** The role cannot edit a word, but it can cancel the subscription and delete the site.[^1]

**Editors and store managers can add code.** Neither can open Code Injection, but both can add code blocks.[^1] On Core and above a code block can hold JavaScript.[^3] Treat both roles as able to run scripts on your pages.

**Payouts are outside this list.** The bank account in Squarespace Payments belongs to the [Payments Manager](doc:squarespace/admin/access-overview#four-separate-layers), who is by default whoever created the payments account.[^4]

## Enterprise

Enterprise sites use different roles. There, a draft editor can prepare pages but not publish them, a website editor can edit content but not settings, and a website manager can also change page settings and styles.[^1] The role list for ordinary sites has nothing like the draft editor.[^1]
