---
title: 'Add a user'
summary: 'A Workspace Owner opens Access management, clicks Invite Team Member, enters the email and picks roles; the person must accept the emailed invitation within a few days.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/segment-app/iam/membership
    quotes:
      - 'Only Workspace Owners can change a workspace''s Access Management settings.'
      - 'Navigate to the Workspace settings then to Access management.'
      - 'Click Invite Team Member.'
      - 'Enter the user''s email address and choose their roles, OR assign them to a user group (if available).'
      - 'The invitation will expire within a few days.'
      - 'if a user accepts an invite with an expired link, Segment does not grant them access'
      - 'the invite might still show up as "Invite Pending" in the Segment App'
      - 'Click Edit Invite in the panel on the right.'
      - 'Click the Revoke Invite on the top right side to remove the invite'
      - 'Access requests are sent to all workspace owners by email.'
      - 'Navigate to the Workspace settings > Access management and click the Users tab.'
      - 'Select or deselect roles, and choose the specific resources to grant access to.'
      - 'For admin roles, this includes the ability to create new resources.'
      - 'Click Create User Group.'
      - 'You can make changes to group membership from two places in the Segment App'
  - url: https://www.twilio.com/en-us/products/connections/pricing
    quotes:
      - 'Seats 10 10 Unlimited'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/sso
    quotes:
      - 'new users who authenticate using your IdP are automatically created in Segment as minimal-access (read-only) members'
      - 'If you do not require SSO, users can still log in with a username and password.'
      - 'These options are off by default, but you can configure them on the Advanced Settings page.'
      - 'Segment supports Single Sign-On (SSO) for Business Tier accounts.'
      - 'If the workspace is configured to require SSO, and the user is not on your IdP, you can add an Exemption under Workspace Settings > Authentication > Advanced Settings.'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/scim
    quotes:
      - 'SCIM allows your Identity Provider (IdP) to manage users and groups within your Segment workspace.'
      - 'The "Minimal Workspace Access" role does not have access to any sources, destinations, etc.'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/roles
    quotes:
      - 'Sources with a specific Label (BT only)'
      - 'either all current and future sources, or a specific list of sources'
order: 3
---

Only a Workspace Owner can do this.[^1]

1. Open [[fact:segment#access_path]].
2. Click **Invite Team Member**.
3. Enter the person's email address.
4. Choose a [role](doc:segment/admin/roles), or a user group on Business. For Source Admin, choose all sources or a list.[^5]
5. Send the invitation.

The person gets an email and must accept it. Until then the entry shows **Invite Pending**. The link expires "within a few days"; Segment does not give the exact period.[^1]

Seats are [[fact:segment#seats]],[^2] so on the smaller plans a departed colleague you never removed takes one.

## If it does not work

- **You cannot open Access management.** You are not an owner. Members can request access from a screen they are not allowed to view, which emails every owner.[^1]
- **The invitation expired or went to the wrong address.** Click the pending entry, choose **Edit Invite**, then **Revoke Invite**, and send a new one.[^1]
- **They sign in and see nothing.** Check which roles and sources they have. People added through single sign-on start with minimal access, which opens no sources or destinations.[^3][^4]

## Change someone's access

1. Open [[fact:segment#access_path]] and click the **Users** tab.[^1]
2. Search by name or email and click the person.
3. Tick or untick roles, and change the resources each one covers.

Granting an admin role for all current and future resources also lets the person create new ones.[^1]

## Groups and single sign-on (Business)

Under the **Groups** tab, **Create User Group** sets roles once for a team. Add members there or from each person's page.[^1]

With SAML single sign-on, anyone your identity provider lets through can create a Segment login on first sign-in, and an owner then gives them roles.[^1][^3] Turn on **Require SSO** under **Advanced Settings**; it is off by default, and until it is on people can still log in with a password.[^3] Someone outside your identity provider, such as a contractor, then needs an exemption on the same page.[^3]

To have the identity provider add people and put them in groups as well, set up SCIM on top of single sign-on.[^4] It also makes [removing people](doc:segment/admin/remove-users) automatic.

## Agencies

Invite each agency person by their own address, as Source Admin on the sources they work on. A shared login hides who changed what and cannot be removed for one person.
