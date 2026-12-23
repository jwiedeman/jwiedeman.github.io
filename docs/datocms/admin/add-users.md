---
title: Add and remove users
summary: Invite people to a project as collaborators or to the organization as members, and what is left behind when you remove them.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.datocms.com/docs/general-concepts/roles-and-permission-system
    quotes:
      - "If they only need to work on content inside your CMS"
      - "Roles and invite/remove collaborators"
  - url: https://www.datocms.com/user-guides/the-basics/intro-to-settings-configurations
    quotes:
      - "Collaborators and roles, like a French translator role"
  - url: https://www.datocms.com/docs/general-concepts/organizations-and-accounts
    quotes:
      - "Enter the email address of the person you would like to invite, select their role, and click the \"Invite\" button."
      - "To invite collaborators into an organization, you must have verified your email address."
      - "You can't leave an organization if you are the last remaining owner."
      - "the role as collaborator takes precedence"
      - "even without an explicit Collaborator seat inside the project"
      - "As the organization Owner, you can add new members, remove existing members, and change their roles."
  - url: https://www.datocms.com/pricing
    quotes:
      - "Free plan: 1"
      - "Professional: 10 included per project €9/mo per extra collaborator, up to 100"
      - "Enforced Two-Factor Authentication"
  - url: https://www.datocms.com/docs/content-management-api/resources/site-invitation/create
    quotes:
      - "Sends an invitation email to the given address."
      - "Invitation emails are capped per day for each project owner"
      - "it counts both new and resent invitations"
      - "the X-RateLimit-Reset header tells how many seconds are left"
  - url: https://www.datocms.com/product-updates/resend-email-invitation-to-collaborators
    quotes:
      - "you can now send a new invitation email from the Collaborators section"
  - url: https://www.datocms.com/docs/content-management-api/resources/site-invitation
    quotes:
      - "Whether this invitation has expired"
      - "The link to join a DatoCMS project. Shown only on creation and reset"
  - url: https://www.datocms.com/security
    quotes:
      - "On a project basis you can enforce collaborators to have 2FA enabled"
  - url: https://www.datocms.com/docs/content-management-api/resources/user
    quotes:
      - "Whether 2-factor authentication is active for this account or not."
      - "Date of last reading/interaction."
  - url: https://www.datocms.com/docs/content-management-api/resources/user/destroy
    quotes:
      - "New owner for resources previously owned by the deleted user."
  - url: https://www.datocms.com/docs/content-management-api/resources/access-token
    quotes:
      - "Returned on every endpoint (create, update, retrieve, list, rotate) to callers whose current role has can_manage_access_tokens"
  - url: https://www.datocms.com/docs/enterprise-apps/okta-sso
    quotes:
      - "Deactivating the user or disabling the user's access to DatoCMS within Okta will deactivate the user in DatoCMS."
      - "Enable the Deactivate Users option"
order: 2
---

Invite someone who edits content as a **collaborator** on the project. Invite someone who handles billing or the account as a **member** of the organization.[^1] One person can be both, and [the two interact](doc:datocms/admin/access-overview#organization-members).

## Invite a collaborator

You need a role that may invite and remove collaborators.[^1]

1. Open the project, go to its **Project settings** and open the **Collaborators** section.[^2]
2. Invite the person by email and choose a [role](doc:datocms/admin/roles).[^5]

The free plan allows 1 collaborator per project. Professional includes 10, and each extra one costs €9 a month, up to 100.[^4]

If the email does not arrive, send it again from the same section.[^6] Invitations can expire. We found no published period, but the API shows whether one has expired.[^7] There is also a daily cap on invitation emails, shared by all projects of the same owner, and resends count toward it.[^5] The number is not published. Past it, the API answers with error 429 and says how many seconds to wait.

The API returns a join link when it creates an invitation, and never shows it again after that unless you resend.[^7] It is useful when a company's mail filter swallows the email.

## Invite an organization member

1. Choose the organization in the scope selector at the top left of the dashboard and open the **Members** tab.
2. Enter the email address, choose Owner or Viewer, and click **Invite**.[^3]

Only Owners can do this, and your own email address must be verified first.[^3] Keep at least two Owners, so the account is not lost when one leaves.

## Require two-factor sign-in

A project can require its collaborators to use two-factor authentication.[^8] The Professional plan includes this.[^4] The API's collaborator list shows who already has it on, and when each person was last active, which helps you find seats to remove.[^9]

## Remove someone

1. Remove them in the project's **Collaborators** section. Repeat this in every project, because seats are per project.
2. If they were an organization member, remove them in the **Members** tab too. Do this first for an Owner: while they are an Owner, they enter every project with full rights, and removing only their collaborator seat lifts the limit it set.[^3]
3. If they were an Owner, or their role could manage API tokens, [rotate the tokens](doc:datocms/admin/access-overview#api-tokens). They could read every secret,[^11] and the tokens keep working after they leave.
4. If you remove them through the API, use `destination_user_type` and `destination_user_id` to name who takes over what they owned.[^10] This matters if any role is limited to [records a person created](doc:datocms/admin/roles#limit-what-a-role-can-touch).

The last Owner cannot leave an organization. Make someone else an Owner first.[^3]

With single sign-on through Okta, deactivate the person there and DatoCMS follows, provided **Deactivate Users** is enabled in Okta's provisioning settings.[^12] Tokens still need step 3.
