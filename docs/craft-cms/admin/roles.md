---
title: Roles and permissions
summary: "Craft has no ready-made roles. You create user groups and choose their permissions, and a few of those permissions amount to full control."
status: proven
checked: 2026-12-22
sources:
  - url: https://craftcms.com/docs/5.x/system/user-management.html
    quotes:
      - "To create a new User Group, go to Settings → Users and press + New user group."
      - "Permissions granted by groups are additive"
      - "Removing a user from a group does not revoke permissions that are granted by another group they are a member of!"
      - "Users in Craft Team belong to a single “Team” user group"
      - "Users in Craft Team can either have permissions from the single group, or be an admin."
      - "This permission can be used to elevate one’s own permissions by gaining access to other administrators’ accounts!"
      - "It’s possible to do malicious things via Twig (like permissions escalation)"
      - "User impersonation allows one user to temporarily access the site as though they were another user with the same (or more restrictive) permissions."
      - "Site permissions are intersected with other permissions."
      - "This inherently enables limited read-only access to user data and most content"
      - "Find the user in the Users screen, then select the Permissions tab, and enable Admin."
      - "they do not need control panel access to make updates"
      - "Save other users’ entries"
      - "This section is repeated for each configured section."
      - "those groups’ permissions have no bearing on their capabilities unless they are stripped of the admin designation later"
      - "{% requirePermission 'accessCp' %}"
      - "{% set vendorsSection = craft.app.entries.getSectionByHandle('vendors') %}"
      - '{% if currentUser.can("createEntries:#{vendorsSection.uid}") %}'
      - "Craft will send a 403 Forbidden response"
  - url: https://craftcms.com/docs/5.x/system/project-config.html
    quotes:
      - "User settings and user groups"
      - "puts the Settings section of the control panel in read-only mode—even for admin users"
  - url: https://craftcms.com/knowledge-base/disable-a-plugin
    quotes:
      - "only Admin users are allowed to install, enable, uninstall, and disable plugins"
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/elements/Entry.php
    quotes:
      - "Everyone with view permissions can create drafts"
order: 3
---

A role in Craft is a user group that you create and name. On Pro, go to **Settings → Users** and press **New user group**. On Team there is one built-in group, called Team, with its permissions at **Settings → Users → User Permissions**. A Team user has that group's permissions or is an admin.[^1]

If the settings cannot be edited, you are probably on a live site that has them locked. Groups belong to project config, so change them in development and deploy.[^2]

## How permissions add up

- A person in several groups gets the permissions of all of them, plus any granted to the account directly. There is no "deny".[^1]
- Taking someone out of a group therefore removes nothing that another group still grants.[^1]
- On a multi-site project, a person needs access to the site and to the content. Either one alone is not enough.[^1]
- An admin has every permission, whatever the groups say.[^1]

Prefer groups to direct grants. A direct grant is easy to miss later, because you only see it by opening that one account.

## What to grant

Entry permissions repeat for every section, so a new section starts with nobody but admins able to edit it. The other half of the list separates a person's own entries from other people's.[^1]

| Job | Permissions |
|---|---|
| Author | Access the control panel; view, create and save entries in their sections; view and save assets in the volumes they use |
| Editor | The same, plus view, save and delete **other users'** entries and drafts |
| Marketing or analytics staff | Access the control panel, plus the global sets or entries that hold the settings they own |
| Member of the public site | No control panel access |

These rows are our suggestions, not defaults that Craft supplies. Someone who can view a section's entries but not save them can still write drafts,[^4] which suits contributors whose work an editor applies.

**Access the control panel** is wider than it sounds. It gives limited read-only access to user data and most content.[^1] A person who only submits content through a form on the site does not need it, since Craft checks the same permissions on front-end forms.[^1]

## Permissions to treat as admin

- **Administrate users** covers changing emails and setting passwords. Craft's documentation warns that it can be used to take over an administrator's account.[^1]
- **System Messages**, under Utilities, lets people write Twig code, which can also be used to gain permissions.[^1]
- **Assign user permissions** hands out access, so give it to the people who may decide who has it.

**Impersonate users** is limited to accounts with the same or fewer permissions, which makes it reasonable for support staff.[^1]

## Make someone an admin

An existing admin opens the account under **Users**, selects **Permissions** and enables **Admin**.[^1] Only admins can install or remove plugins.[^3] Keep the number small: day-to-day publishing never needs it.

## Check permissions in a template

To protect a whole template, put this at the top. Signed-in people without the permission get a 403 error:[^1]

```twig
{% requirePermission 'accessCp' %}
```

To hide one part, test `currentUser`. Section permissions use the section's UID, not its handle:[^1]

```twig
{% set news = craft.app.entries.getSectionByHandle('news') %}
{% if currentUser and currentUser.can("createEntries:#{news.uid}") %}
  <a href="{{ siteUrl('submit') }}">Submit a story</a>
{% endif %}
```

Do not put either result inside a `{% cache %}` block or a page that a CDN caches. The first visitor's version would be shown to everyone.
