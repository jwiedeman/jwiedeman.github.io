---
title: Roles
summary: Six roles in three seat types. Site managers and Designers can add scripts, Marketers and Content editors cannot, and publishing is a separate switch on some plans.
status: proven
checked: 2026-12-22
sources:
  - url: https://webflow.com/webflow-way/collaboration/inviting-your-team
    quotes:
      - "For Admin, Site Manager, Designer, or any custom role based on the Designer role"
      - "For Marketer, content editor, or custom roles based on the Marketer and content editor roles"
      - "Manage seats, billing, and account-level settings"
      - "Add custom code and advanced interactions"
      - "Leave feedback on the website with comments"
      - "Content editor base role but cannot publish site nor CMS items"
      - "By default, when a user has access to a site, they can edit all pages within that site."
      - "By default, when a user has access to a site, they can edit all CMS Collections within that site."
  - url: https://university.webflow.com/resources/guides/quick-guide-content-editor-role
    quotes:
      - "Edit custom code or site-wide settings"
      - "Build pages using page templates or components"
      - "Update page-level SEO and visibility settings"
      - "Manage form submissions"
      - "Publish pages and content (if permissions are enabled)"
      - "Edit site content, including text, images, and links"
  - url: https://university.webflow.com/resources/guides/quick-guide-marketer-role
    quotes:
      - "Build pages using pre-built page templates and components"
      - "Edit custom code or site-wide settings"
      - "Create new or modify existing CMS Collections"
      - "Publish pages and content (if permissions are enabled)"
      - "Manage form submissions"
  - url: https://webflow.com/integrations/google-site-tools-for-webflow
    quotes:
      - "installing and uninstalling apps is limited to the Site manager and Designer roles"
      - "Only Designer and Marketer roles can install the app and view its metrics"
  - url: https://webflow.com/integrations/consent-pro
    quotes:
      - "Site managers and Designers can add it, and it goes live when you publish."
  - url: https://webflow.com/pricing
    quotes:
      - "Manage which teammates can publish which sites."
      - "Assign a default role per user to control what they can do on each site."
      - "Design full sites or manage admin settings. $ 39 /mo per seat, billed yearly"
      - "Edit content or build pages with components. $ 15 /mo per seat, billed yearly"
  - url: https://university.webflow.com/videos/inviting-and-setting-up-your-team
    quotes:
      - "these custom roles and granular access are only available in a Workspace with an Enterprise Plan"
      - "which, the default Marketer role has DOES have access to"
  - url: https://webflow.com/updates/enterprise-seat-management-improvements
    quotes:
      - "you can now use available Full seats for any full or limited role"
      - "new seat management enhancements for all Enterprise plans"
  - url: https://webflow.com/updates/client-seats
    quotes:
      - "you can now assign your clients one of three distinct roles"
      - "your legacy Editor users will be assigned the Content Editor role by default"
  - url: https://webflow.com/updates/per-page-javascript
    quotes:
      - "is accessible to a Workspace owner/admin and/or Site owner/admin"
  - url: https://webflow.com/webflow-way/collaboration/working-with-clients
    quotes:
      - "or “Site manager” role, so you have full access to help build and manage the site"
order: 2
---

| Role | Seat | What it is for |
|---|---|---|
| Admin | Full | Members, seats, billing and account settings |
| Site manager | Full | Managing a site and building it[^11] |
| Designer | Full | Design, structure and custom code |
| Marketer | Limited | Building pages from ready-made components, and all content |
| Content editor | Limited | Text, images and CMS items on existing pages |
| Reviewer | Free | Looking and commenting |

The seat decides which roles a person can have, and the table follows Webflow's own advice for a team.[^1] On yearly billing a full seat costs $39 a month and a limited seat $15.[^6] On Enterprise plans a spare full seat can also hold a limited role.[^8]

## Who can touch tracking

| Task | Who |
|---|---|
| Add custom code | Site manager, Designer[^5] |
| Install or remove an app | Site manager, Designer[^4] |
| Change the script loading settings | Owner or admin of the Workspace or site[^10] |
| Handle form submissions | Marketer and Content editor too[^2][^3] |

Marketers and Content editors cannot edit custom code or site-wide settings.[^2][^3] So a marketing person who has to add a tag needs a full seat, or a [Tag Manager container](doc:webflow/with/google-tag-manager) that someone else installs once.

Webflow contradicts itself on one point: its page about the Google site tools app says that Marketers can install that app, and that only Site managers and Designers can install apps at all.[^4] Plan on a Designer.

## Marketer or Content editor

Both edit text, images, links, CMS items and page SEO settings. Only the Marketer can build a page. Neither can change styles, components or the structure of a Collection.[^2][^3] If someone asks for "just enough to update the blog", that is the Content editor.

Clients can be a Marketer, Content editor or Reviewer. Users moved over from the old Editor became Content editors.[^9]

## Publishing is a separate permission

A default Marketer can publish the whole site,[^7] including a colleague's unfinished work on another page. Growth and Agency Workspaces let you decide who may publish which site.[^6] The two editing roles then keep their rights but publish only if you allow it.[^2][^3]

## What needs Enterprise

Custom roles, such as a Content editor who can only draft, are Enterprise only,[^7][^1] as is limiting a person to certain pages or CMS Collections.[^7] On other plans, anyone who can edit a site can edit all its pages and all its Collections.[^1]
