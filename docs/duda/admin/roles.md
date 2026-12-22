---
title: Roles and permissions
summary: "The built-in team groups, what each team and client permission allows, and the ones that cost money or break things when given by mistake."
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://www.duda.co/team-collaboration
    quotes:
      - "Access to everything in the Duda platform except your agency's billing information."
      - "Allowed to write and edit blog posts, but no design control over the main website."
      - "Enable your design team to do what they need while keeping the site code under lock and key."
      - "Give your sales team access to site preview tools they can use during customer demos."
      - "Assign special access to manage the eCommerce elements of your customers' accounts."
  - url: https://developer.duda.co/docs/creating-team-members
    quotes:
      - "Team members are assigned to a permission group, where each group has a specific set of permissions granted."
      - "To assign a team member to a custom group, create or select a custom group"
  - url: https://www.duda.co/features/team-permissions
    quotes:
      - "Staff members in this group can create, edit and republish sites. They can also manage all eCommerce elements and access all marketing capabilities."
      - "you can build customized groups based on the permissions that you want to give your staff members"
  - url: https://developer.duda.co/reference/team-permissions-object
    quotes:
      - "Can republish a site that's already published and create site backup versions."
      - "Can publish a site for the first time, republish or unpublish it, and upgrade the site's subscription."
      - "Can view and edit the site's HTML and CSS code on the canvas and in Dev Mode."
      - "Can manage and edit the site's SEO settings, connect Google tools and analytics, and set URL redirects."
      - "Can access & reset API credentials in this account."
      - "Can delete and reset sites."
      - "Can install and use apps on a site, including purchasing and upgrading paid app subscriptions."
      - "Can add new team members, set and delete permission groups, and edit or delete existing members."
      - "Can edit the content of existing widgets on a site like site texts and media, but can't edit widgets' design or delete them."
      - "Can add new clients, and edit or delete existing ones."
      - "DEV_MODE ANNOTATIONS, LIMIT_EDITING, CONTENT_LIBRARY, BLOG, EDIT_SITES"
      - "MARKETING ANNOTATIONS, LIMIT_EDITING, CONTENT_LIBRARY, BLOG, EDIT_SITES"
  - url: https://developer.duda.co/reference/client-permissions-object
    quotes:
      - "Can publish the site for the first time (triggering a charge for the account owner), as well as republish and unpublish it."
      - "Granting this permission automatically grants the blog and widget content permissions as well."
      - "Can access and manage site and page-level SEO settings, connect Google tools and analytics, and set URL redirects."
      - "REPUBLISH EDIT Can republish a live site to make any editor changes live online."
      - "Can reset a site and start fresh using a new template."
      - "Can manage & edit all store management settings, including product catalog, payments, orders, taxes, shipping, and more."
      - "Can access and edit the site's HTML and CSS code on the canvas and in Dev Mode."
      - "Can edit the content of existing widgets on a site like site texts and others with textual content"
      - "Can create, preview, restore, and delete site backup versions."
      - "Can access and see the stats of all sites in this account."
      - "Change, remove or manage the DNS records of a domain previously purchased directly through this site builder."
  - url: https://developer.duda.co/docs/access-permissions
    quotes:
      - "Vibe sites support a restricted subset of permissions: STATS_TAB, EDIT, PUBLISH, REPUBLISH, DEV_MODE, SEO, CUSTOM_DOMAIN, and SEO_OVERVIEW."
      - "always have access to all sites and cannot be restricted to specific sites"
  - url: https://developer.duda.co/reference/client-permissions-grant-site-access
    quotes:
      - "If the user already have permissions to the sites they will be overwritten"
      - "you cannot give a customer access to a site's SEO if they do not have permission to edit the site first"
  - url: https://developer.duda.co/reference/client-permissions-list-client-permissions.md
    quotes:
      - "New permissions are added as Duda releases features, so refresh your copy of this list regularly."
---

A team member belongs to a permission group.[^2] A client has no group: you tick permissions for each site. The names below are the ones in Duda's API; the labels on screen are worded differently.

## Built-in team groups

| Group | For |
|---|---|
| Admin | Everything except the agency's billing[^1] |
| Designer | Creates, edits and republishes sites, manages stores and marketing settings,[^3] but not the site's code[^1] |
| Blogger | Blog posts only[^1] |
| Store Manager | Stores only[^1] |
| Sales | Previewing sites for demos[^1] |

You can also build custom groups from single permissions.[^3] Someone who looks after both tracking and code needs one, because Designer covers marketing settings but not code. Give it `MARKETING` and `DEV_MODE`. Both depend on `EDIT_SITES`, so this person can also change the design.[^4]

## Team permissions that matter most

Duda's reference lists many more than these ten:[^4]

| Permission | Allows |
|---|---|
| `LIMIT_EDITING` | Change text and media in existing widgets, not their design |
| `REPUBLISH` | Push changes on a site that is already live, and make backups |
| `PUBLISH` | Publish for the first time, unpublish, and upgrade the site's subscription |
| `DEV_MODE` | Edit HTML and CSS |
| `MARKETING` | SEO settings, Google tools and analytics, redirects |
| `INSTALL_APP` | Install apps, including buying paid ones |
| `DELETE_SITES` | Delete and reset sites |
| `MANAGE_CUSTOMERS` | Add, edit and delete clients |
| `MANAGE_STAFF` | Add, edit and delete team members and groups |
| `API` | See and reset the account's API credentials |

`PUBLISH` and `INSTALL_APP` can spend your money. `API` hands over the credentials that reach every site. A role with an account-level permission also [cannot be limited to certain sites](doc:duda/admin/access-overview).[^6]

## Client permissions that matter most

These ten matter most of the ones you can set for each site.[^5] Duda adds new ones as it releases features,[^8] so check the list again now and then.

| Permission | Allows | Watch for |
|---|---|---|
| `LIMITED_EDITING` | Change text in existing widgets | The safest editing right |
| `EDIT` | Pages, widgets, design and site settings | Brings blog and content editing with it |
| `REPUBLISH` | Push changes on a live site | |
| `PUBLISH` | Publish the first time, republish, unpublish | The first publish charges **you** |
| `SEO` | SEO settings, Google tools, redirects | |
| `DEV_MODE` | Edit HTML and CSS | |
| `E_COMMERCE` | Products, orders, payments, tax, shipping | Works without `EDIT` |
| `BACKUPS` | Create, restore and delete backups | |
| `RESET` | Start the site again from a new template | Rarely worth giving |
| `MANAGE_DOMAIN` | Change or remove a domain bought through Duda, and its DNS records | |

For a typical handover, give `LIMITED_EDITING`, plus `E_COMMERCE` if there is a store. With `LIMITED_EDITING` alone the client's text changes wait until you republish, because `REPUBLISH` needs `EDIT`.[^5] Add both when the client asks to change pages without you. Keep `PUBLISH` for yourself.

`SEO`, `DEV_MODE` and `REPUBLISH` all require `EDIT`.[^5] You therefore cannot let a client's marketing agency connect Google Analytics without also letting it redesign the site. Enter the ID for them instead.

## When permissions do not stick

- **The API replaces, it does not add.** A call that grants one permission removes the ones the client had before.[^7] Send the full list every time.
- **A permission is refused.** It depends on another that is missing,[^7] or the site is a Vibe project. Those take only eight: `STATS_TAB`, `EDIT`, `PUBLISH`, `REPUBLISH`, `DEV_MODE`, `SEO`, `CUSTOM_DOMAIN` and `SEO_OVERVIEW`.[^6]
