---
title: Add and remove users
summary: Invite people under Organization settings → Users, giving an organization role and a role in each space. Before you remove someone, replace the tokens they made.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.smartling.com/hc/en-us/articles/360000557574-Set-Up-the-Contentful-Connector
    quotes:
      - "In Contentful, go to Organization settings > Users."
      - "Click Invite user."
      - "Set Organization role to member."
      - "Under Access to space, check the Smartling connector role"
      - "Check the invited user's email inbox and complete the invitation."
  - url: https://growthx.ai/docs/product/connections/contentful
    quotes:
      - "An organization admin opens the organization's **Users** page and clicks **Invite users**"
      - "A user who belongs to this one space limits the token to it, and keeps it working when people leave."
  - url: https://docs.mia-app.co/en/connectors/contentful
    quotes:
      - "Organization owner or administrator permissions to invite or remove users."
      - "This API is available to Enterprise organizations on current pricing plans"
      - "Invitations still go through an alpha endpoint of Contentful"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-env-analysis/references/security.md
    quotes:
      - "CMA tokens inherit their owner's access rights"
  - url: https://support.phrase.com/hc/en-us/articles/5709656617628-Contentful-TMS
    quotes:
      - "The Contentful OAuth token that the connector uses is tied to the user who authorized it."
      - "Complete these steps before the original user's Contentful access is removed, or the token may no longer be visible."
  - url: https://contentful.com/developers/docs/references/user-management-api/organization-memberships.md
    quotes:
      - "Only organization admins and owners can access this endpoint."
      - "This action only affects whether a user can access an organization; it does not remove the user account itself."
      - "It is not possible to delete an organization membership with an `owner` role if there are no other owner memberships remaining"
  - url: https://learn.microsoft.com/en-us/entra/identity/saas-apps/contentful-provisioning-tutorial
    quotes:
      - "Remove users in Contentful when they don't require access anymore"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/authentication.md
    quotes:
      - "| Content Preview API token | Preview API | Read draft + published content | Settings → API keys |"
  - url: https://www.stitchflow.com/user-management/contentful/manual
    quotes:
      - "Click the options menu (three dots) next to the user's name."
      - "Select 'Remove from organization'."
      - "Removing a user from a space only revokes access to that space while retaining their organization membership."
      - "Being an Organization Member does not grant any space access by default"
      - "Locate the user, click the options menu, and select 'Remove from space'."
      - "Content entries and assets created by the removed user remain in the space and are not deleted."
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-guide/references/lexicon.md
    quotes:
      - "**Space**: Project container for content, settings, and API keys."
order: 2
---

You must be an owner or admin of the organization to invite or remove people.[^3][^6]

## Invite someone

1. Open **Organization settings → Users**.
2. Click **Invite users**.
3. Enter the email address.
4. Set the organization role. **Member** is enough for someone who only works on content.
5. Under **Access to space**, choose a role in each space they need. Leave the others empty.
6. Send it. The person has to accept from the email.

These steps come from two companies that connect their products to Contentful and publish the setup.[^1][^2] One labels the button "Invite user", so expect small differences in wording. We could not read Contentful's own help page for this check.

Step 5 is the one people skip. Being a Member of the organization does not open any space.[^9]

## Give an integration its own account

Do not connect a translation service, an import script or a publishing tool through a colleague's login. Invite a shared mailbox as a member, with a role in one space. The tool is then limited to that space, and it keeps working when people leave.[^2]

## Before you remove someone

A management token has the rights of the person who made it.[^4] When those rights go, expect whatever uses the token to stop. A connected app can depend on a person in the same way: Phrase, a translation vendor, says its token is tied to the user who authorized it.[^5]

1. List the scripts, build jobs and connected apps that person set up.
2. Create new tokens from a dedicated account and switch each one over.
3. Revoke the old tokens while the person can still sign in. Phrase warns that afterward the token may no longer be visible.[^5]
4. Replace any delivery or preview key they could have copied. These belong to the space,[^10] so they keep working. A leaked preview key shows unpublished content.[^8]

## Remove someone

To end all access, find the person in the organization's user list, open the menu beside the name and choose **Remove from organization**. To end access to one space only, do the same in that space's member list and choose **Remove from space**. The second leaves them in the organization. These labels come from a third-party guide,[^9] and yours may differ.

Removal does not delete the person's own Contentful account. The last owner of an organization cannot be removed,[^6] so make someone else an owner first. Entries and images the person created stay in the space.[^9]

If your company provisions users from an identity provider, remove the person there. Microsoft Entra ID, for example, can remove Contentful users who no longer need access.[^7]

## Do it by script

Contentful has a User Management API for listing, inviting and removing people. One vendor that uses it says it is limited to Enterprise organizations on current plans, and that invitations still go through an alpha endpoint.[^3] Check that yours is enabled before you build on it.
