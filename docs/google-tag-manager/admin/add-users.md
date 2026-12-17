---
title: "Add a user"
summary: "Invite someone to an account or a container."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/6107011
order: 3
---

You need the Administrator role on the account. The person needs a Google Account; a work address can be [registered as one](https://accounts.google.com/signup) without Gmail.

1. Open [[fact:google-tag-manager#account_users_path]].
2. Click **+ → Add users**.
3. Enter the email address.
4. Leave the account permission on **User**, unless they should manage other people.
5. Set a permission for each container. The User role alone gives no containers. [Roles](doc:google-tag-manager/admin/roles) explains the levels.
6. Click **Invite**.

They get an email, and an **Invitations** card on the Accounts screen at tagmanager.google.com. Access starts when they accept.

To work on a single container, use [[fact:google-tag-manager#container_users_path]] instead. The steps are the same.

## If they cannot see it

- They are signed in to a different Google Account from the one you invited.
- They have not accepted the invitation.
- They have account access but **No access** to the container.

Access to GTM does not include Google Analytics or Google Ads. [Add them there](doc:google-analytics/admin/add-users) separately.
