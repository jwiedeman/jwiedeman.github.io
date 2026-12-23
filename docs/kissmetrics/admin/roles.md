---
title: Roles
summary: Kissmetrics has three levels, View Only, View and Edit, and Owner, plus a Campaign Delivery flag; View and Edit is enough to delete a whole site.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/docs/team-permissions
    quotes:
      - "You can make dynamic changes to a report, but they will not be saved."
      - "Access to viewing your API key and the JS snippet"
      - "Access to using Event Library to create events"
      - "Ability to delete site"
      - "A site can have one or more owners."
      - "Ability to add new sites"
      - "Access to modify Billing Information"
      - "Receives all account-related emails"
      - "even with the Campaign Delivery flag enabled"
  - url: https://support.kissmetrics.io/docs/removing-a-site-or-product-from-your-account
    quotes:
      - "You can remove sites or products to permanently remove all associated data."
  - url: https://support.kissmetrics.io/docs/how-we-secure-your-data
    quotes:
      - "with the default being the most restricted for any others you invite"
  - url: https://kissmetrics.io/product/workflows/data-export
    quotes:
      - "CSV export on Growth."
order: 2
---

There are three levels:[^1]

| Level | Can do | Give it to |
|---|---|---|
| **View Only** | See metrics, reports, People search and Live; change a report without saving it; export reports to CSV; see the API key and snippet | Most people |
| **View and Edit** | Also create and edit metrics, reports and events; rename the site, events and properties; **delete the site** | Whoever implements tracking |
| **Owner** | Also add sites, add people and change their access, change account details and billing; receives all account email | Two trusted people |

CSV export also depends on the plan: it needs Growth.[^4]

**Campaign Delivery** is a separate flag for sending emails from Kissmetrics Campaigns. It works only together with edit access.[^1]

## Things to know

- **View and Edit can delete the site**,[^1] and deleting a site removes its data for good.[^2] Give this level sparingly.
- **A site can have several owners.**[^1] Keep at least two, so access can be managed if one leaves.
- **New people start with the most restricted access.**[^3]

To invite people, see [Add and change users](doc:kissmetrics/admin/add-users).
