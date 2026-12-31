---
title: Add and remove users
summary: To invite someone to Sanity, open your project at sanity.io/manage, go to Members and send an invitation. Also covers seats, lost access and removal.
status: proven
checked: 2026-12-30
sources:
  - url: https://www.sanity.io/docs/user-guides/roles
    quotes:
      - "To assign roles to users, open your project and select Members in the sidebar."
      - "or through the project settings available at"
      - "The login info shows which sign-in method each member's account uses."
      - "a member who signs in with a different method than the one they were invited under arrives as a separate account with no membership and no roles"
      - "Users with the Viewer role are free and don't count toward a plan's available seats."
  - url: https://www.sanity.io/docs/deploying-studio-and-inviting-editors
    quotes:
      - "Navigate to your project in Sanity Manage, then select Members."
  - url: https://www.sanity.io/docs/cli-reference/users
    quotes:
      - "$ sanity users invite pippi@sanity.io --role administrator"
      - "Includes or excludes pending invitations"
  - url: https://www.sanity.io/docs/content-lake/roles-concepts
    quotes:
      - "Full, including adding administrators"
      - "Invite, read, and update (cannot delete members)"
      - "A user who already has one role can be assigned roles in another project within the same organization or at the organization level without requiring a separate invite."
  - url: https://www.sanity.io/docs/http-reference/access-api
    quotes:
      - "Additionally, only administrators can invite other administrators."
      - "The invitee will receive an email with a link to accept the invite."
  - url: https://www.sanity.io/answers/challenge-adding-team-member-to-sanity-project--invitation-email-not-received
    quotes:
      - "you can copy the acceptance URL directly from that list"
      - "go to your project, and click on Members → Invitations"
  - url: https://www.sanity.io/docs/platform-management/manage-your-account
    quotes:
      - "Sanity can't connect a different sign-in method to an existing account, and can't merge two accounts."
      - "The email address on a Sanity account is fixed."
      - "Ask a project or organization administrator to remove the old account from the project or organization."
      - "Ask them to send a new invitation, and accept it while signed in with the new account."
  - url: https://www.sanity.io/pricing
    quotes:
      - "Up to 20 user seats"
      - "with access to the Administrator and Viewer roles"
      - "Up to 50 user seats"
      - "Single sign-on (SSO) Not included— Not included— Included"
  - url: https://www.sanity.io/docs/content-lake/http-auth
    quotes:
      - "Robot tokens last until deleted by default."
      - "See who created each robot token in Manage"
  - url: https://www.sanity.io/docs/developer-guides/remove-project-users-in-bulk
    quotes:
      - "Users without permission to log in via your identity provider (IdP) will not have access. However, their user account will not be removed automatically"
  - url: https://www.sanity.io/docs/developer-guides/sso-saml
    quotes:
      - "Roles are managed via SAML for this project"
      - "It defaults to 12 hours, and you can choose 12 hours, 16 hours, 1 day, 2 days, 3 days, or 1 week."
  - url: https://www.sanity.io/docs/platform-management/projects-organizations-and-billing
    quotes:
      - "Sanity blocks you from leaving a project or an organization where you hold the only Administrator role."
      - "Under Danger zone, click Leave project."
order: 2
---

To invite someone to Sanity, open your project at `sanity.io/manage`,[^1] select **Members** and send an invitation to their email address.[^2] Sanity emails them a link to accept.[^5]

## Invite someone

1. Go to [[fact:sanity#members_path]].[^2]
2. Send an invitation to their email address and choose a [role](doc:sanity/admin/roles).
3. They follow the link in the email to accept.[^5]

A Developer can invite people too, but only an administrator can invite another administrator.[^4][^5] Someone who already has a role in the same organization does not need an invitation: assign the new role directly.[^4]

From a terminal in the Studio's folder:

```sh
npx sanity users invite name@example.com --role editor
npx sanity users list --invitations
```

The second command lists members together with invitations that are still open.[^3] On Free, the only roles to choose from are `administrator` and `viewer`.[^8]

Free allows 20 seats and Growth 50.[^8] Viewers do not use one.[^1]

## The invitation does not arrive

An answer on Sanity's community site, marked as an AI update, says you can copy the acceptance link from **Members → Invitations** and send it another way.[^6] We did not find this in Sanity's documentation, so treat it as a tip.

## An existing member suddenly has no access

They have probably signed in another way. A Sanity account belongs to one sign-in method. Someone invited with Google who later uses GitHub, or an email and password, gets a second, empty account, even with the same email address.[^1]

First ask them to sign in the way they did before. The **Members** list shows which method each account uses.[^1] If they really want to change, or their email address has changed, there is no way to edit or merge accounts. Remove the old account and invite the new one.[^7]

## Remove someone

Removing a member takes an administrator of the project or of its organization.[^7] A Developer can invite people and change roles but cannot delete members.[^4] Then check three more places:

- **The organization.** Its members and roles are [separate from the project's](doc:sanity/admin/access-overview).
- **Robot tokens.** They last until deleted unless they have an expiry date. Anyone who saw a token can still use it. The tokens page now shows who created each one.[^9] Replace those the person had access to.
- **Other services.** Your code host, web host and webhook receivers have their own logins.

To leave a project yourself, use **Settings → Danger zone → Leave project**. You cannot do this as the only administrator, so promote someone else first.[^12]

## With single sign-on

SAML sign-in needs the Enterprise plan.[^8] Blocking someone in your identity provider stops new logins, but their Sanity membership stays until you remove it.[^10] A login session lasts 12 hours by default and can be set as long as a week,[^11] so remove the member in Sanity as well if it is urgent.

If a role cannot be changed and you see "Roles are managed via SAML for this project", change the person's group in the identity provider instead.[^11]
