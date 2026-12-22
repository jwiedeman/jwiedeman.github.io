---
title: Roles
summary: Tilda has no named roles beyond the owner. A collaborator has full access, or limited access made up of the checkboxes you select.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.tilda.cc/multi-user-access
    quotes:
      - "the collaborator will be able to edit, publish, delete pages, view leads and statistics, as well as make changes to the built-in website services"
      - "The \"Limited\" type of access allows you to define the actions the collaborator will be allowed to perform on your project."
      - "Deleting or exporting a project is only available from the website owner's account."
      - "If you simply select Edit Members Area, the collaborator will get full access to the built-in service with no restrictions."
      - "If you simply select Edit Product Catalog, the collaborator will get full access to the built-in service with no restrictions."
      - "If you simply select Edit Feeds, the collaborator will get full access to the built-in service with no restrictions."
      - "To prevent collaborators from viewing or editing loyalty program data, clear the checkboxes for the loyalty program options."
      - "Click the gear symbol next to the required account and change the access type."
      - "additional restrictions for working with users, user groups, creating lessons, setting up courses"
  - url: https://blog-en.tilda.cc/tpost/zhx6o23a21-collaborator-roles-amp-permissions-for
    quotes:
      - "allow editing posts without permission to delete them"
      - "Site Settings → Collaborators → Edit access rules → Limited access → Built-in services → Edit Feeds"
order: 3
---

| | Can | Cannot |
|---|---|---|
| Owner | Everything, including deleting and exporting the site | |
| Full access | Edit, publish and delete pages, see leads and statistics, change the built-in services | Delete or export the site |
| Limited access | Only the actions you select | Delete or export the site |

This is the whole model.[^1] There are no ready-made roles such as "editor" or "designer". You make your own by choosing **Limited** and selecting checkboxes.

Full access includes your customers' form submissions and the right to delete pages.[^1] Give it only to people who need both.

## Members Area, Catalog and Feeds start fully open

Under limited access, these three built-in services each have one main checkbox. Selecting it gives the person **full** rights to that service. To restrict them, open the detailed list and clear what they should not do.[^1]

| Service | What you can restrict |
|---|---|
| Members Area | Work with users, groups, lessons and courses[^1] |
| Product Catalog | Separate options, including seeing or editing loyalty program data[^1] |
| Feeds | Separate actions, for example editing posts but not deleting them[^2] |

The path to the Feeds list is **[[fact:tilda#collaborators_path]] → Edit access rules → Limited access → Built-in services → Edit Feeds**.[^2]

## Change someone's access

Open **[[fact:tilda#collaborators_path]] → Pay and manage**, click the gear beside the person and choose the other access type.[^1]

Tilda's guide does not list every checkbox under limited access. Before you rely on a restriction, sign in as a test collaborator and try the action.
