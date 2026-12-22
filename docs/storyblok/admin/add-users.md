---
title: Add and remove users
summary: Invite people to a space under Settings → Users, understand which ones use a seat, and cut off everything a leaver had.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.storyblok.com/docs/manuals/spaces
    quotes:
      - "Open Settings → Users. Select Add new user and enter the details of the account receiving ownership."
      - "Ownership of a space transfers to another account that already belongs to the space, so add the account as a user first."
      - "Select the cog icon next to the Owner role, then choose Transfer ownership."
      - "Enter the email address of the receiving account to confirm."
      - "Space owners or admins have access to the Settings area"
  - url: https://www.storyblok.com/docs/concepts/roles
    quotes:
      - "To assign roles to users, open Settings → Users and select the relevant person. Then, choose Single role or Multiple roles and select the appropriate roles from the drop-down."
  - url: https://www.storyblok.com/docs/manuals/organizations
    quotes:
      - "can only invite a user to a specific space if the organization admin is already a member of that space with an admin or owner role within it"
      - "The user management section includes a filterable list of users in the organization, along with options to add, remove, and edit them."
      - "Internal users, external users, and pending invitations count toward the organization’s seats."
      - "Only the organization spaces they’re added to, with the role assigned in each space"
      - "To convert an external user to an internal user, add them to the organization and assign them an organization role (Member or Admin)."
  - url: https://www.storyblok.com/pricing
    quotes:
      - "Users/Seats included 1 5 15 Custom Custom Costs per additional seat $15.00 $15.00 --- Not available Custom Custom Users/Seats Maximum max 2 max 10 max 15 Custom Custom"
      - "SCIM - User Provisioning --- Not available --- Not available --- Not available Yes Yes"
  - url: https://www.storyblok.com/docs/api/management/collaborators/delete-a-collaborator
    quotes:
      - "Delete a collaborator using their collaborator_id or sso_id."
      - "https://mapi.storyblok.com/v1/spaces/:space_id/collaborators/"
  - url: https://www.storyblok.com/docs/concepts/webhooks
    quotes:
      - "An admin removed a user from the space"
      - "In your space, open Settings → Webhooks and select + New Webhook."
  - url: https://www.storyblok.com/docs/concepts/visual-editor
    quotes:
      - "To replace a preview access token without interrupting previews, accept both the current and the new token while the change rolls out"
  - url: https://www.storyblok.com/docs/concepts/sso-and-scim
    quotes:
      - "Storyblok automatically disables the user in your organization."
      - "Storyblok doesn’t provision organization owners and admins through SCIM."
      - "supports SCIM provisioning via two IdPs, Microsoft Entra ID and Okta"
  - url: https://www.storyblok.com/docs/api/management
    quotes:
      - "The base URL for the Management API depends on the server location of the space."
      - "https://api-us.storyblok.com/v1"
order: 2
---

Open the space, go to [[fact:storyblok#users_path]] and select **Add new user**.[^1] You need to be an owner or admin of that space.[^1] Being an organization admin is [not enough](doc:storyblok/admin/access-overview#organization-or-space).[^3]

## Add someone to a space

1. In the space, open **Settings → Users** and select **Add new user**.[^1]
2. Enter their details and give the narrowest [role](doc:storyblok/admin/roles) that covers the job.
3. To change it later, select the person in the same list, choose **Single role** or **Multiple roles**, and pick from the drop-down.[^2]

Someone added to a space without joining the organization is an external user. They reach only the spaces they were added to, which suits freelancers and agencies. To make them internal, add them to the organization as a Member or Admin.[^3]

## What a user costs

Internal users, external users and invitations nobody has accepted yet all use a seat.[^3] Withdraw stale invitations before buying more.

| Plan | Seats included | Maximum | Extra seat |
|---|---|---|---|
| Starter | 1 | 2 | $15 |
| Growth | 5 | 10 | $15 |
| Growth Plus | 15 | 15 | Not sold |
| Premium, Elite | Custom | Custom | Custom |

These are the figures on Storyblok's price list.[^4]

## Remove someone

Remove them from each space and from the organization. The two memberships are separate, and the organization's **User management** section has its own remove option.[^3] Storyblok's manual does not spell out the clicks for a single space, but the Management API can do it, which helps when there are many spaces:[^5]

```bash
# Not run against a live space. This host is for spaces in the EU.
curl -X DELETE "https://mapi.storyblok.com/v1/spaces/SPACE_ID/collaborators/COLLABORATOR_ID" \
  -H "Authorization: YOUR_PERSONAL_ACCESS_TOKEN"
```

The host depends on where the space is stored. A US space uses `https://api-us.storyblok.com/v1`.[^9]

Then deal with what the account list does not show:

- **Space tokens.** Anyone who copied a preview token can still read drafts with it. [Replace it](doc:storyblok/admin/access-overview#tokens-for-websites); your site can accept the old and new tokens together during the change.[^7]
- **Personal tokens.** Find out which scripts ran on the leaver's own token and move them before you remove the account.
- **Ownership.** If they own the space, transfer it first.

A webhook, set up under **Settings → Webhooks**, can report when an admin removes someone from a space.[^6]

## Transfer ownership of a space

1. Add the new owner as a user of the space, if they are not one already.
2. Under **Settings → Users**, select the cog icon next to the Owner role and choose **Transfer ownership**.
3. Enter the new owner's email address to confirm.[^1]

## Let your identity provider do it

On Premium and Elite, SCIM can add and disable users from Microsoft Entra ID or Okta.[^4][^8] It does not cover organization owners and admins,[^8] so remove those by hand.
