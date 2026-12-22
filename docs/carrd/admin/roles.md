---
title: Roles and permissions
summary: "Three access levels per site: Admin, Editor and Template. Only the owner can appoint an Admin."
status: proven
checked: 2026-12-22
sources:
  - url: https://carrd.com/docs/sites/sharing-access-to-a-site
    quotes:
      - "Edit the site with access to the same plan features as its owner, as well as edit the site's Site, Media, and Settings tabs."
      - "Use the site as a starting point for new sites if the site is a custom template"
      - "Share Editor or Template access to the site with other users, as well as manage users with those levels of access."
      - "Admin access can only be shared or managed by the site's owner"
      - "Download the site's unminified HTML, CSS, and JS source code. Requires site owner to be on Pro Plus or higher."
      - "Customize various supporting site files belonging to the site. Requires site owner to be on Pro Plus or higher."
      - "Template access can also be shared with anyone provided they have access to the plan features used by the template (if any)."
      - "if the site is a custom template and the user has access to any plan features it may use"
  - url: https://carrd.com/docs/building/embedding-custom-code
    quotes:
      - "Requires Pro Standard or higher"
      - "even <script> tags containing Javascript code are all acceptable here"
  - url: https://carrd.com/docs/sites/setting-up-site-analytics
    quotes:
      - "In the sidebar, click Analytics."
  - url: https://carrd.com/docs/pro/plans
    quotes:
      - "Customize various supporting site files (such as robots.txt and ads.txt)."
order: 3
---

Access is given per site, not per account. Besides the owner there are three levels.[^1] Site files are things like `robots.txt` and `ads.txt`.[^4]

| Can | Admin | Editor | Template |
|---|---|---|---|
| Edit the site and its Site, Media and Settings tabs | Yes | Yes | No |
| Start new sites from it, if it is a custom template | Yes | Yes | Yes |
| Share Editor or Template access, and manage those people | Yes | No | No |
| Download the source (owner on Pro Plus) | Yes | No | No |
| Edit site files (owner on Pro Plus) | Yes | No | No |

Only the owner can add or manage an Admin.[^1]

## Whose plan counts

Admins and Editors edit the shared site with the owner's plan features, whatever plan they are on themselves. Starting a new site from a template is different: at every level, the person's own plan must cover what the template uses.[^1]

## What to watch for

**An Editor can add tracking code.** Editors have the owner's plan features, and on Pro Standard or higher that includes the Embed element, which accepts script tags.[^2] Treat Editor as permission to run JavaScript on the site. There is no level for changing the text only.

**Analytics settings may need the owner.** They sit on the site's **Manage → Analytics** screen,[^3] and Carrd does not list that screen among the things an Admin or Editor can do.[^1] Plan for the owner to set up analytics.

Transfers, deletion and billing are also missing from Carrd's list for every level.[^1]
