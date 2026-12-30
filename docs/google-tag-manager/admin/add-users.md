---
title: "Add a user"
summary: "Invite someone to an account or a container."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/6107011
    quotes:
      - "Select Administrator if the user should have the ability to create new containers and modify user permissions for accounts and containers."
      - "You may only delegate access to Google accounts. These might be Gmail accounts, accounts managed through organizations using Google Workspace, or other accounts created at accounts.google.com."
      - 'In the "Account" column, select User Management.'
      - "Select Add users. Enter one or more email addresses."
      - "User is selected by default, and this level allows the user to view basic account information."
      - "Optional: Set Container permissions for each container that you would like the user to have access to."
      - "Select Invite. Each invited user will receive an invitation to use the container."
      - "In the Container column, select User Management."
      - "The invited user will be notified through email, and an Invitations card will appear on Tag Manager's Accounts screen."
      - "Select Accept to accept the invitation, or Decline to cancel the invitation."
      - "No access: The user won't be able to view the container listed in the account."
      - "Edit: The user has rights to create workspaces and make edits but not create versions or publish."
order: 3
---

You need the Administrator role on the account.[^1] The person needs a Google Account. That can be Gmail, Google Workspace, or another address [registered as a Google Account](https://accounts.google.com/signup).[^1]

1. Open [[fact:google-tag-manager#account_users_path]].[^1]
2. Click the add button, then **Add users**.[^1]
3. Enter one or more email addresses.[^1]
4. Leave the account permission on **User**, the default, unless they should create containers and manage other people.[^1]
5. Set a permission for each container they need. GTM treats this step as optional,[^1] but someone invited without it has nothing to work on. [Roles](doc:google-tag-manager/admin/roles) explains the levels.
6. Click **Invite**.[^1]

They get an email, and an **Invitations** card on the Accounts screen at tagmanager.google.com. They open the card and choose **Accept**.[^1]

To give access to a single container, start from [[fact:google-tag-manager#container_users_path]] instead. The steps are the same, without the account permission.[^1]

## Invite an agency for one campaign

Suppose an agency needs to prepare a new lead tag for the shop. Your team will review and publish the change.

1. Start from the shop container. Match the `GTM-` ID to the one installed on the shop before inviting anyone.
2. Give the agency [Edit access](doc:google-tag-manager/admin/roles#container-level) there, which allows workspaces and edits but not versions or publishing.[^1] Keep the publishing step with the person responsible for the live site.
3. After acceptance, ask the editor to confirm the container ID and create a [workspace](doc:google-tag-manager/use/workspaces) for the campaign.
4. Record when the campaign ends and who will [review and remove access](doc:google-tag-manager/admin/remove-users).

## If they cannot see it

- They are signed in to a different Google Account from the one you invited.
- They have not accepted the invitation.
- They have account access but **No access** to the container, which hides it from them.[^1]

The invitation is for GTM. [Add them to Google Analytics](doc:google-analytics/admin/add-users) and other tools separately.
