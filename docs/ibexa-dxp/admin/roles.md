---
title: Roles and permissions
summary: A role is a list of policies, such as content/publish, each of which can be narrowed by limitations. Assign roles to user groups, not to people.
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.ibexa.co/en/6.0/permissions/permission_overview/
    quotes:
      - 'A policy is a rule that gives access to a single function in a module.'
      - 'you can also restrict it using one or more Limitations'
      - "specifies what a user can do, not what they can't do"
      - 'best practice to avoid assigning roles to users directly'
      - 'the more complex the search/load queries are, because they always take permissions into account'
      - 'Every user or user group can have many roles.'
  - url: https://doc.ibexa.co/projects/userguide/en/6.0/permission_management/work_with_permissions/
    quotes:
      - 'Provide a name and click Save and close to see a list of policies that the role has.'
      - 'Click Create, select a policy from the list and click Save and close.'
      - 'Go to the Assignments tab and click Assign to Users/Groups.'
  - url: https://doc.ibexa.co/en/6.0/permissions/permission_use_cases/
    quotes:
      - 'To allow the user to enter the back office interface and view all content, set the following policies'
      - 'content/reverserelatedlist'
      - 'Users assigned with these policies can create content, but cannot publish it.'
      - 'When a policy has more than one limitation, all of them have to apply'
      - 'you can split your policy in two, each with one of these limitations'
      - 'the user can empty the Trash even if they don'
      - 'If content has more than one language, the user must have access to all the languages.'
      - 'creating two new roles for a user group'
      - 'the User must have the setup/administrate policy'
      - 'content/manage_locations'
  - url: https://doc.ibexa.co/en/6.0/permissions/policies/
    quotes:
      - 'gives access to all functions of the content module, even future ones'
      - 'all modules, all functions: grant all available permissions'
  - url: https://doc.ibexa.co/en/6.0/permissions/limitation_reference/
    quotes:
      - 'limitation specifies whether the user has access to work on the specified translation'
      - 'limitation specifies whether the user has access to content within a specific section'
      - 'limitation specifies whether the user has access to content within a specific subtree of location'
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/security/security_checklist/
    quotes:
      - "It isn't permission-based, and doesn't restrict read access to content."
      - 'Hidden content can be read through other means, like the REST API or GraphQL.'
order: 2
---

Permissions are built from three parts. A **policy** allows one function of one module, such as `content/publish`. A **limitation** narrows it, for example to one content type. A **role** collects policies.[^1]

Everything is a grant. Nothing takes a right away: a limitation says where a policy works, not where it is blocked.[^1] If someone can do too much, find the role that allows it. Adding another role will not help.

## Create a role

1. Go to **Admin → Roles** and click **Create**.
2. Enter a name and click **Save and close**. The list of policies opens.
3. Click **Create**, choose a policy and click **Save and close**.
4. Set limitations if the policy offers them.[^2]

## Assign a role

1. Open the role under **Admin → Roles**.
2. On the **Assignments** tab, click **Assign to Users/Groups**.
3. Choose the groups, add limitations if needed, and save.[^2]

Assign to groups, not to people. It is easier to keep in order, and it is faster: every search and page load checks permissions, so many roles and complex policies slow down queries.[^1] It also helps the page cache, which keeps [a copy for each set of permissions](doc:ibexa-dxp/troubleshoot/slow-loading#logged-in-visitors).

## Policies for common jobs

| Job | Policies |
|---|---|
| Enter the back office and see content | `user/login`, `content/read`, `content/versionread`, `section/view`, `content/reverserelatedlist` |
| Write, but not publish | The above, plus `content/create` and `content/edit` |
| Publish | Also `content/publish` |
| Send to Trash | `content/remove`, for every language the item has |
| Remove a location | `content/remove` and `content/manage_locations` |
| Open the Admin area | `setup/administrate` |

These sets come from Ibexa's list of use cases,[^3] which also covers workflows, products and orders.

`*/*` grants everything. `content/*` grants every content function, including those added by later versions,[^4] so avoid it for editors.

## Limit people to part of the site

- **Section**: content you have put in a named section, wherever it is.
- **Subtree**: everything below a point in the tree.
- **Language**: one or more translations.[^5]

Two rules cause most mistakes:

- Several limitations on one policy must all be true. For "either this or that", add the policy twice, each with one limitation.[^3]
- A subtree limitation on `content/read` hides the folders above it, so the editor cannot browse down to their own part. Ibexa's answer is a second role that allows reading the parent folders by location.[^3]

## Rights that reach further than they look

`content/cleantrash` empties the whole Trash, including items the person was never allowed to see.[^3]

Hiding content is not a permission. A hidden item can still be read through the REST API or GraphQL.[^6] To keep something private, move it to a section that anonymous visitors have no right to read.
