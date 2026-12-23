---
title: Roles and permissions
summary: What owners, members and visitors can do on a site, and which jobs need a SharePoint administrator instead.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/sharepoint/understanding-permission-levels
    quotes:
      - "Contains all available SharePoint permissions. By default, the Owners group has this permission level."
      - "Add, edit, and delete lists; view, add, update, and delete list items and documents. By default, the Members group has this permission level."
      - "View pages and items in existing lists and document libraries and download documents."
      - "View, add, update, and delete list items and documents."
      - "Create lists and document libraries, edit pages, and apply themes, borders, and style sheets on the site."
      - "No SharePoint group is automatically assigned this permission level."
      - "By default, site owners and members can add new users to the site."
      - "This security group is added to the Members group automatically on Modern Team sites with Public privacy settings"
      - "When you assign unique permissions to sites, libraries, and items, those items no longer inherit permissions from their parent site."
      - "In that case, SharePoint automatically stops inheritance on the document."
  - url: https://learn.microsoft.com/en-us/sharepoint/modern-experience-sharing-permissions
    quotes:
      - "Group owners become site owners, and group members become site members."
      - "Microsoft 365 groups don't have view-only access, so any users you wish to have view permissions on the site must be added directly to the Visitors group on the site."
      - "Permissions in SharePoint can't be managed separately and will display in read-only mode."
  - url: https://learn.microsoft.com/en-us/sharepoint/sharepoint-admin-role
    quotes:
      - "Global Administrators and SharePoint Administrators don't have automatic access to all sites and each user's OneDrive, but they can give themselves access to any site or OneDrive."
      - "Site admins have permission to manage sites, but they don't need to have an admin role in Microsoft 365, and don't have access to the SharePoint admin center."
      - "it takes about an hour for the change to take effect"
      - "Manage sharing settings at the organization level"
      - "The Global Administrator role already has all the permissions of the SharePoint Administrator role."
      - "Global Administrator is a highly privileged role that should be limited to emergency scenarios"
      - "Add and remove site admins"
      - "you need at least a application administrator role"
  - url: https://learn.microsoft.com/en-us/sharepoint/manage-site-collection-administrators
    quotes:
      - "Go to Active sites in the SharePoint admin center"
      - "Select Membership on the command bar to open the details panel."
  - url: https://learn.microsoft.com/en-us/sharepoint/customize-sharepoint-site-permissions
    quotes:
      - "You can't modify permissions for the default SharePoint groups (Owners, Members, and Visitors) for Team sites that are connected to a Microsoft 365 group."
      - "Don't delete any of the default SharePoint groups. Deleting default SharePoint groups can make the system unstable."
  - url: https://learn.microsoft.com/en-us/sharepoint/allow-or-prevent-custom-script
    quotes:
      - "As a SharePoint Administrator in Microsoft 365, you can temporarily allow the use of custom scripts in SharePoint sites."
      - "all users who have Add and Customize Pages permission to a site or page can add any script they want"
      - "Before you allow custom script on sites in your organization, make sure you understand the security implications."
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources
    quotes:
      - "SharePoint Online Admin Center > Advanced > Script sources"
  - url: https://learn.microsoft.com/en-us/sharepoint/use-app-catalog
    quotes:
      - "Go to More features in the SharePoint admin center"
      - "Go to API access page in SharePoint admin Center to approve the permission requests."
order: 3
---

Access works on two levels. Site groups decide what people can do inside one site. Microsoft 365 admin roles decide who can change settings for the whole organization.

## Site groups

Each group carries a permission level:[^1]

| Group | Level | Can do |
|---|---|---|
| Owners | Full Control | Everything on the site, including permissions |
| Members | Edit | Add, change and delete items and documents, and also **add and delete whole lists** |
| Visitors | Read | View pages and items, download documents |

If members should fill lists but not delete them, use the **Contribute** level, which covers items and documents only. **Design** adds lists, page editing and themes, and no group has it by default.[^1]

Three defaults surprise people:

- Members can add new users to the site by default, not only owners.[^1]
- On a **public** team site, everyone in the company is in the Members group, so everyone can edit.[^1]
- Sharing one document with someone who has no access breaks that document's inheritance. Later changes to the library's permissions no longer reach it.[^1]

## Where the groups are managed

On a team site connected to a Microsoft 365 group, group owners become site owners and group members become site members. Such a group has no view-only role, so readers go in the site's Visitors group. For the site of a private or shared Teams channel, permissions can be changed only in Teams.[^2]

You cannot change the permission level of the three default groups on a group-connected site. Never delete them on any site: Microsoft warns that it can make the system unstable.[^5]

## Administrator roles

| Role | What it adds |
|---|---|
| Site admin | Manages one site. Has no access to the SharePoint admin center.[^3] |
| SharePoint Administrator | Creates and deletes sites, sets sharing rules for the organization, appoints site admins[^3] |
| Global Administrator | Everything above. Microsoft advises keeping it for emergencies.[^3] |

A SharePoint Administrator cannot open every site automatically, but can grant themselves access to any of them. When a role is given or taken away, access to the admin center follows after about an hour.[^3] To appoint a site admin, open **Active sites** in the admin center, select the site, then **Membership**.[^4]

## Who can add tracking code

Not a site owner. The jobs for [adding a script](doc:sharepoint/setup/add-scripts) all happen above the site:

- Approving a script source is done in the SharePoint admin center.[^7]
- Uploading an extension for the organization is done from the same place.[^8]
- Allowing custom script on a classic site is also a SharePoint Administrator's job. It lets everyone with the Add and Customize Pages permission add any script they like, so leave it off unless you need it.[^6]
- An extension that needs extra permissions must be approved on the **API access** page of the admin center,[^8] by at least an application administrator.[^3]
