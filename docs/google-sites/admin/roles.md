---
title: Roles and permissions
summary: "An owner, editors and published viewers. Editors can publish and invite others unless the owner turns that off."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.steegle.com/google-sites/faq
    quotes:
      - "You can only have one owner of a site and domain admins are not automatically owners of sites"
      - "New Google Sites does not offer page-level permissions so you can only add editors to the entire site not individual pages."
      - "New Google Sites offers separate permissions for sharing the draft of the site for editing and permissions for viewing the published site."
  - url: https://newsitesguide.pjrprojects.co.uk/publish-permissions
    quotes:
      - "By default, Site editors can publish, change permissions and add new people."
      - "The Site owner can restrict these options so that only the Site owner can publish, change permissions and add new people."
      - "In the top right corner is a settings cog"
  - url: https://support.stedwards.edu/TDClient/96/Portal/KB/ArticleDet?ID=1149
    quotes:
      - "Editors have access to edit site content."
      - "Published viewers will not be able to view content until it is published."
      - "Draft access is intended for content review while it is being worked on."
      - "All members with access to the Shared Drive will be able to edit the Site."
  - url: https://support.lanecc.edu/google-for-faculty/google-sites
    quotes:
      - "Restricted - Only those you add to People with Access will be able to access your site."
      - "Public - Anyone on the web can find your website both through searching and with the direct link, no sign in necessary."
      - "Under General Access ensure the \"Draft\" drop-down is set to restricted."
  - url: https://workspaceupdates.googleblog.com/2022/11/migrate-classic-google-sites-by-january-30-2023.html
    quotes:
      - "Control whether collaborators can share your site with other users or publish the site in sharing settings. By default, all converted sites now have this setting disabled."
  - url: https://knowledge.workspace.google.com/admin/users/access/turn-sites-on-or-off-for-users
    quotes:
      - "By default, Users can edit sites and Allow users to create new sites are enabled."
      - "No one in your organization can create, view, or access Google Sites."
      - "Click Site creation and editing."
  - url: https://knowledge.workspace.google.com/admin/drive/manage-external-sharing-for-your-organization
    quotes:
      - "you can control if users can share files and folders from Google Docs, Sheets, Slides, Sites, My Maps, and shared drives with people outside of your organization"
      - "Click Sharing settings Sharing options."
  - url: https://knowledge.workspace.google.com/admin/sites/identify-all-published-google-sites-links
    quotes:
      - "To obtain a comprehensive list of all published Google Sites within your organization, you can use the free, open-source, Google Apps Manager (GAM)."
      - "This third-party app also identifies if the sites are accessible outside your organization"
  - url: https://newsitesguide.pjrprojects.co.uk/multiple-permission-levels
    quotes:
      - "users should create multiple Sites, set the permissions on each site, and then link in the new Sites using the \"New link\" option under Pages"
  - url: https://knowledge.workspace.google.com/admin/drive/set-up-shared-drives-for-your-organization
    quotes:
      - "Files in shared drives are owned by your organization, rather than an individual."
      - "These users can be added as members of shared drives, but only with Viewer privileges."
order: 3
---

The role details below come from universities and Google Sites specialists who describe the screens, not from Google itself. What an administrator controls comes from Google.

| Role | Can do |
|---|---|
| **Owner** | Everything. A site has only one, and a Workspace administrator is not automatically an owner.[^1] A site in a shared drive belongs to the organization instead[^10] |
| **Editor** | Change the draft and, by default, publish it, change permissions and add people[^2] |
| **Published viewer** | See the site once it is published, never the draft[^3] |

Roles cover the whole site. There are none for a single page.[^1] If one section must be private, make it a site of its own with its own sharing, and add it to the menu of the main site with **New link**.[^9]

## Stop editors from publishing

This is the setting to know, because the default surprises people. The owner opens **Share with others**, clicks the settings gear at the top right of the dialog, and turns off the option that lets editors publish, change permissions and add new people.[^2] The three go together.

Sites converted from classic Sites start the other way around, with editors not allowed to publish or share.[^5] If an editor of an old site cannot publish, this is the likely reason.

## Draft and published are shared separately

The same dialog has two settings under general access:[^4]

- **Draft** decides who can open the unpublished version. Keep it on **Restricted** and add people by name.
- **Published site** decides who can see the result: **Restricted** (named people only), your organization, or **Public**.

Mixing them up is the usual mistake. A public published site is normal. A draft that is open to everyone with the link may let strangers read unfinished pages, or edit them.

A site stored in a shared drive can also be edited by the members of that drive,[^3] except those with view-only access,[^10] whatever the list of editors says.

## What a Workspace administrator controls

- **Who may build sites.** In the Admin console, open **Sites**, then **New Sites → Site creation and editing**. Both options, editing and creating, are on by default.[^6]
- **Whether Sites is on at all.** Turning it off also stops people in the organization from viewing sites.[^6]
- **Sharing outside the organization.** This follows the Drive setting, in **Drive and Docs → Sharing settings → Sharing options**.[^7]
- **An inventory.** For a list of every published site, and which are open to outsiders, Google points to GAM, a free third-party command-line tool that it does not support.[^8]

To add someone or hand a site over, see [add and remove users](doc:google-sites/admin/add-users).
