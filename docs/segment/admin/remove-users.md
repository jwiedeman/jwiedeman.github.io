---
title: 'Remove a user'
summary: 'A Workspace Owner opens the person in Access management and clicks Remove Team Member. Single sign-on alone does not remove anyone; SCIM does.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/segment-app/iam/membership
    quotes:
      - 'Only Workspace Owners can change a workspace''s Access Management settings.'
      - 'Navigate to the Workspace settings > Access management and click the Users tab.'
      - 'Open the member details and click Remove Team Member at the top.'
      - 'Navigate to the Members tab and select the team members you would like to remove.'
      - 'Segment does not support programmatic de-provisioning.'
      - 'a user that cannot authenticate to your IDP cannot view or edit any of your workspaces or their contents'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/scim
    quotes:
      - 'Workspace owners can remove members from the workspace using SCIM, the web UI, or the Segment API.'
      - 'A user must delete their own account using the Segment app.'
      - 'When your IdP updates a user to set active: false, or attempts to delete a user, Segment removes the user from your Segment workspace.'
      - 'To set up SCIM, you must first create an SSO connection.'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/sso
    quotes:
      - 'Yes, users can be automatically de-provisioned if you use SCIM.'
      - 'If you do not require SSO, users can still log in with a username and password.'
  - url: https://www.twilio.com/docs/segment/segment-app/iam/roles
    quotes:
      - 'the source''s write key'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/server/http-api
    quotes:
      - 'Authenticate to the Tracking API by sending your project''s Write Key along with a request.'
  - url: https://docs.segmentapis.com/tag/Sources
    quotes:
      - 'Creates a new Write Key for the Source.'
      - 'Removes a Write Key from a Source.'
  - url: https://www.twilio.com/docs/segment/api/public-api
    quotes:
      - 'Navigate to Settings > Workspace settings > Access Management > Tokens.'
      - 'The Public API is available to Team and Business Tier customers.'
  - url: https://www.twilio.com/docs/segment/guides/usage-and-billing/account-management
    quotes:
      - 'Deleting your account only stops you from accessing workspaces through your login.'
      - 'you will still be charged if you delete your account but don''t delete your workspace'
order: 4
---

You must be a Workspace Owner.[^1]

1. Open [[fact:segment#access_path]] and click the **Users** tab.[^1]
2. Search for the person and click them.
3. Click **Remove Team Member** at the top.[^1]

This removes them from the workspace. Their Segment login still exists, because only they can delete it, and it still opens any other workspace they belong to.[^2]

To take someone out of a group but leave them in the workspace, open the **Groups** tab, choose the group, click **Edit User Group**, then **Members**, select them and click **Save**.[^1]

## Single sign-on and SCIM

Single sign-on by itself does not remove anyone. A person your identity provider turns away cannot open the workspace,[^1] but their membership stays until an owner removes it. If **Require SSO** is off, they may still be able to log in with a password.[^3]

SCIM closes the gap. It is set up on top of single sign-on, and when your identity provider deactivates or deletes the person, Segment removes them from the workspace.[^2] One Segment page still says there is no programmatic de-provisioning;[^1] its SCIM and single sign-on pages say there is, and describe how it works.[^2][^3]

## Things that outlive the person

- **Write keys they copied.** Source Admins can see the key of each source they manage,[^4] and the key is all the HTTP API needs to accept events.[^5] The Public API, on Team and Business,[^7] can create a new key for a source and remove the old one.[^6] Put the new key in your site and servers before you remove the old.
- **Public API tokens.** Review them under **Settings → Workspace settings → Access Management → Tokens**.[^7]
- **The last owner.** Make sure at least one other person is a Workspace Owner first. Deleting a person's own Segment account does not cancel the workspace or its bill.[^8]
