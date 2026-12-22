---
title: Add and remove users
summary: Invite people from the Users page. When you delete someone, choose who takes over their posts, then deal with any token they knew.
status: proven
checked: 2026-12-22
sources:
  - url: https://buttercms.com/docs/create-content/collaborating-with-teams/team-management
    quotes:
      - "To manage users, you must have"
      - "Click on the Add User button."
      - "Click Add User to send an invitation email to the user."
      - "which will expire after a set period (typically 7 days)"
      - "Hover over the Users tab on your main menu."
      - "users added this way will automatically be added to your default site and locale"
      - "The system will prompt you to indicate which other team member should become the assigned author for any Post or Page content."
      - "authorship of Posts and Page drafts is automatically transferred to the Account Owner"
      - "They will then be deleted from ButterCMS after a short delay of less than five minutes."
      - "You cannot delete the account owner until ownership is transferred to another user."
      - "roles can be updated on a per-environment basis"
      - "only apply to the environment you are currently logged into"
  - url: https://buttercms.com/pricing/
    quotes:
      - "Every plan includes unlimited users and components"
  - url: https://buttercms.com/docs/support/account-management/account-settings
    quotes:
      - "How do I disable a user"
      - "The account settings menu is for organization wide settings"
      - "API token access"
      - "remove the email address from their profile then click on the"
  - url: https://buttercms.com/docs/create-content/authentication/single-sign-on
    quotes:
      - "the email address for the new user must match the corporate email address"
      - "will not automatically delete that user from ButterCMS"
      - "it does prevent that user from logging in to their ButterCMS dashboard"
  - url: https://buttercms.com/docs/create-content/authentication/api-tokens
    quotes:
      - "Resetting invalidates the existing token, so update every application that uses it."
order: 2
---

Users are free on every plan,[^2] so give each person their own account. You need admin permission.[^1]

## Add one person

1. Click **Users**, then **Add User**.
2. Enter the email address and choose a [role](doc:buttercms/admin/roles).
3. On an account with several sites or languages, tick the ones this person may use.
4. Click **Add User** to send the invitation.[^1]

The invitation usually expires after seven days. Until it is accepted, the person is listed as pending and you can click **Resend Invitation**.[^1]

Roles and language access are set for one environment at a time. The language checkboxes show only the environment you are signed in to, so switch and repeat for the others.[^1]

With single sign-on, add the person to your identity provider first, and use the same email address in Butter.[^4]

## Add several people

Hover over **Users**, click the plus sign, enter the addresses with a role for each, and click **Send invite**. Do not use this on an account with several sites or languages. It puts everyone in the default site and locale, and you would have to correct each profile afterwards.[^1]

## Remove someone

On a single-site account, click **Delete User** on the **Users** page. Butter asks who should become the author of that person's posts and pages.[^1] If your site prints author names, the byline on old posts will change.

To stop a person signing in but keep their byline, do not delete them. Open their profile, remove the email address and click **Update User**.[^3]

On a multi-site account, open the profile, untick every site and click **Update User**. The user is deleted within about five minutes. You are not asked about authorship: posts and page drafts go to the account owner.[^1]

The account owner cannot be deleted until support has [transferred the ownership](doc:buttercms/admin/access-overview#the-account-owner).[^1]

## After they have gone

- **API tokens.** They belong to the account, not to the user.[^3] If the person had access to a token, [replace it](doc:buttercms/admin/access-overview#the-two-api-tokens). A reset stops the old read token at once,[^5] so have every application ready to take the new one.
- **Single sign-on.** Removing someone from your identity provider blocks their sign-in but leaves them on the Butter user list. Delete them there too.[^4]
