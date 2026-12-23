---
title: Roles and permissions
summary: Four bucket roles decide what a person can do with content. Project and workspace roles decide which buckets they reach, and who sees billing.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.cosmicjs.com/docs/dashboard/roles
    quotes:
      - "Set per Bucket when the Project role is User. These four roles are available on every plan."
      - "Own Objects, assigned types, drafts only"
      - "Editors can be restricted to drafts, so they edit but cannot publish."
      - "Developers and Editors can be granted Bucket settings as an extra permission."
      - "Contributors must be assigned one or more Object types; they cannot be given the role until an Object type exists."
      - "They see only Objects they created themselves."
      - "Saves stay in draft until an Editor, Developer, or Admin publishes them."
      - "Project Admin and Manager inherit Bucket Admin on every Bucket in that Project."
      - "A Project User is given a Bucket role on each Bucket they should reach. They cannot add Buckets."
      - "A Workspace User is added to specific Projects, each with its own Project role."
      - "Set at Workspace > Team."
      - "Set at Project > Team."
  - url: https://www.cosmicjs.com/docs/dashboard/roles.md
    quotes:
      - "| View all content | Yes | Yes | Yes | Own Objects only |"
      - "| Create and edit content | Yes | Yes | Yes | Own Objects, assigned types, drafts only |"
      - "| Publish | Yes | Yes | Yes | |"
      - "| Edit Object types | Yes | Yes | | |"
      - "| Developer tools | Yes | Yes | | |"
      - "| Webhooks | Yes | Yes | | |"
      - "| Bucket settings | Yes | Yes | | |"
      - "| Team | Yes | | | |"
      - "| Billing | Yes | | |"
  - url: https://www.cosmicjs.com/docs/dashboard/projects
    quotes:
      - "Admin: All manager access plus access to project usage, settings, and billing."
      - "Manager: Access to all Buckets. Can add Buckets and manage members."
  - url: https://www.cosmicjs.com/docs/dashboard/workspaces
    quotes:
      - "Admin: Manager access plus access to settings, billing, and usage."
      - "Manager: Access to all projects. Can add projects and manage members."
      - "Admins and Managers can cancel a plan from Workspace > Billing."
order: 3
---

## Bucket roles

These apply to people whose project role is User. All four come with every plan.[^1] The table follows Cosmic's own.[^2]

| | Admin | Developer | Editor | Contributor |
|---|---|---|---|---|
| See content | All | All | All | Own objects only |
| Create and edit content | Yes | Yes | Yes | Own objects, assigned types, drafts only |
| Publish | Yes | Yes | Yes | No |
| Edit object types | Yes | Yes | No | No |
| Developer tools and webhooks | Yes | Yes | No | No |
| Bucket settings | Yes | Yes | Can be granted[^1] | No |
| Manage the bucket's team | Yes | No | No | No |

Three details the table hides:

- An Editor can be limited to drafts, so they edit but cannot publish.[^1] Choose this over Contributor when someone needs to work on other people's content.
- A Contributor must be given one or more object types. You cannot assign the role in an empty bucket, because no type exists yet.[^1]
- Cosmic's table gives Developers the bucket settings, but the text below it calls that an extra permission to be granted.[^1] Check what a new Developer can open before you rely on either.

A Contributor sees nothing that someone else wrote, not even published pages of the same type.[^1] That is right for a guest author and wrong for a proofreader.

## Project and workspace roles

Both levels use the same three names. Set them at **Project → Team** and **Workspace → Team**.[^1]

| Role | In a project | In a workspace |
|---|---|---|
| Admin | Everything a Manager can do, plus usage, settings and billing[^3] | The same, for the whole workspace[^4] |
| Manager | Every bucket. Adds buckets and manages members[^3] | Every project. Adds projects and manages members[^4] |
| User | Only the buckets they are given a role in[^1] | Only the projects they are added to[^1] |

Manager is a bigger role than it sounds. A project Manager is automatically an Admin of every bucket in the project.[^1] For someone who should only edit, choose User and then the Editor bucket role.

Cosmic's pages disagree about one point. The role tables give workspace billing to Admins only,[^2] but the workspace page says Managers can cancel a plan too.[^4] Assume they can.
