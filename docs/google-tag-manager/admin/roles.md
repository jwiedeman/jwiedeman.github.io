---
title: "Roles and permissions"
summary: "What each account and container permission allows, who should have which, and how to avoid losing the account."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/6107011
    quotes:
      - "User is selected by default, and this level allows the user to view basic account information."
      - "Select Administrator if the user should have the ability to create new containers and modify user permissions for accounts and containers."
      - "No access: The user won't be able to view the container listed in the account."
      - "may browse the tags, triggers, and variables in the container, but won't have the ability to make any changes"
      - "Edit: The user has rights to create workspaces and make edits but not create versions or publish."
      - "Approve: The user has rights to create versions, workspaces, and make edits but not publish."
      - "Publish: The user has full rights to create versions, workspaces, make edits, and publish."
      - "Make sure that there are at least 2 active administrator accounts."
      - "if a Tag Manager account has only one admin and that admin's Google user account is deleted elsewhere, Tag Manager can't prevent that the account will be left without an admin"
      - "Configure multiple administrators and actual user accounts instead of using shared logins"
      - "you can't send a request to Google's support team to add users"
      - "When an account or container has no admin, it will be automatically deleted. Remaining users with read access have 30 days to export their information from the trash can."
      - "You'll notice a Tag Diagnostics notification if your account is identified as having only one admin."
      - 'A permission level is considered "inherited" if it''s received indirectly from another place, such as a user group or organization role.'
  - url: https://support.google.com/tagmanager/answer/6107163
    quotes:
      - "Users with Approve access or higher can create versions."
      - "Containers owned by Tag Manager 360 accounts can add approvals to their workflow."
  - url: https://support.google.com/tagmanager/answer/17070049
    quotes:
      - "This means that it can load and execute all features and a wide range of scripts"
      - "Custom HTML and JavaScript tags you've configured"
  - url: https://support.google.com/tagmanager/answer/4525539
    quotes:
      - "Tag Manager will check if 2-step verification has been enabled on the users' account before these items can be modified: Custom JavaScript variables Custom HTML tags User settings"
      - "In the Account section, click Account Settings. Select Require 2-step login verification for certain operations. Click Save."
  - url: https://support.google.com/tagmanager/answer/17326492
    quotes:
      - "It also allows admins to provide access for users in the destination product to the Tag Manager container."
order: 2
---

Access is set at two levels. The account level decides who manages people and containers. The container level decides who can change tags.

## Account level

There are two roles.[^1]

| Role | Can |
|---|---|
| User (default) | See basic account information. Container access is given separately |
| Administrator | Create containers and manage everyone's access |

## Container level

Each person has one of five permissions in each container.[^1]

| Permission | See | Change drafts, make workspaces | Create versions | Publish |
|---|---|---|---|---|
| No access | | | | |
| Read | Yes | | | |
| Edit | Yes | Yes | | |
| Approve | Yes | Yes | Yes | |
| Publish | Yes | Yes | Yes | Yes |

"Approve" is confusing on a free account, where it only adds the right to save a version. The request-and-approve workflow is a [Tag Manager 360](doc:google-tag-manager/admin/tag-manager-360) feature.[^2]

### Why someone can save a version but cannot publish

Check the permission on the specific container. An editor can prepare a workspace. Someone with **Approve** can turn it into a saved version. Only someone with **Publish** can put that version live.[^1]

For example, if an analyst saved version 18 while the site still runs version 17, check the [published version](doc:google-tag-manager/use/publish) before troubleshooting the tag. If version 18 has not been published, send it to the publisher for review.

## Who should have what

Our suggestion:

| Person | Account | Container |
|---|---|---|
| Two or more employees | Administrator | Publish |
| The analyst who runs it | User | Publish |
| Agency, freelancer | User | Edit, or Publish on containers they fully own |
| Developers who push the data layer | User | Read |
| Auditor, privacy team | User | Read |

**Publish means production access.** A `GTM-` container can run custom HTML and JavaScript,[^3] so a person with Publish can put any script on every page that has it. Give it to the same kind of people who can deploy the site.

## Ask for 2-step verification

**Admin → Account Settings → Require 2-step login verification for certain operations → Save.**[^4] GTM then checks that people have 2-step verification on their Google Account before they can change Custom HTML tags, Custom JavaScript variables or user settings.[^4]

Turn it on. Without it, one stolen password can be enough to put a card skimmer in your checkout. Publishing is not on Google's list of protected operations, so also ask everyone with Publish to use 2-step verification.

## Do not lose the account

- Keep at least two administrators.[^1] GTM will not let you remove the last one, but it cannot stop that person's Google Account being deleted.[^1] Tag Diagnostics warns you when there is only one.[^1]
- Use company-managed accounts, and never a shared login.[^1]
- Google's support team will not add an administrator for you.[^1] An account left without one is deleted automatically, and people with Read access have 30 days to [export the containers](doc:google-tag-manager/admin/accounts#nobody-can-get-into-the-account) from the trash can.[^1]

People can also get access indirectly, from a Google Marketing Platform group or role[^1] or an [external account link](doc:google-tag-manager/admin/accounts#google-tags-that-are-containers).[^5] Check those too when you [remove someone](doc:google-tag-manager/admin/remove-users).
