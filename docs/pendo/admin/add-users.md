---
title: Add a user
summary: A subscription admin opens Settings → Users and teams, selects + Add user, enters up to 10 emails, chooses admin or custom permissions with roles per app, and selects Invite user.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.pendo.io/hc/en-us/articles/24952279040027-Manage-internal-users
    quotes:
      - "Only subscription admins can access user settings"
      - "In the top-right corner of Pendo, go to Settings > Users and teams"
      - "Select + Add user in the top-right corner of the page"
      - "of the users you want to invite to Pendo, up to 10 at a time"
      - "Choose either Subscription admin permissions or Custom user permissions. This applies to all users you're inviting"
      - "Select Invite user. Each user receives an email invitation to join Pendo"
      - "hover over an existing user from the Users table and then select the edit (pencil) icon"
      - "Select Edit permissions from the action links that appear at the top of the table"
      - "Select Add user permissions to grant additional roles"
      - "Select either Invite user or Save Changes in the bottom-right of the form"
      - "If a user hasn't accepted their invitation, their profile doesn't appear in the Users list"
      - "Admins can't edit (or delete) their own roles"
      - "Advise your IT team to allow the no-reply email address through filters"
      - "If you want to change a user's email address, you must raise a request with Pendo's support team"
  - url: https://support.pendo.io/hc/en-us/articles/6069107464091-Pendo-Free
    quotes:
      - "Pendo Free also supports unlimited internal users"
  - url: https://support.pendo.io/hc/en-us/articles/360032953392
    quotes:
      - "SAML SSO, which is an additional paid service that must be enabled for a subscription"
      - "We don't support automatic user provisioning with Just in Time (JIT) but we do support SCIM user management for certain IdPs, such as Okta"
  - url: https://support.pendo.io/hc/en-us/articles/10404697355803-Subscription-settings
    quotes:
      - "Requires SSO (Google or SAML) to be enabled and SCIM to not be enabled for the subscription"
      - "people can request access to Pendo, and subscription admins approve or deny the request in Pendo, Slack, or Microsoft Teams"
order: 4
---

You must be a subscription admin.[^1]

1. Open [[fact:pendo#users_path]] from the top-right corner.
2. Select **+ Add user**.
3. Enter up to 10 email addresses, and assign teams if you use them.
4. Choose **Subscription admin permissions** or **Custom user permissions**. The choice applies to everyone in this invitation, so invite admins separately.
5. For custom users, set the subscription-level permissions, select the apps, and pick [roles](doc:pendo/admin/roles) for each app.
6. Select **Invite user**. Each person gets an email.[^1]

Adding colleagues does not cost extra on Free, which allows unlimited internal users.[^2]

## Change someone's role

Hover over the person in the Users table, select the pencil, change the roles and select **Save Changes**. For several people, tick them, choose **Edit permissions**, then **Add user permissions** or **Remove user permissions**. You cannot edit your own roles; another admin has to.[^1]

## If it does not work

| Symptom | Cause |
|---|---|
| The person is missing from the Users list | They have not accepted the invitation yet |
| The email never arrives | It comes from a no-reply address that filters may block; ask IT to allow it |
| The email address is wrong or has changed | Only Pendo support can change it |

All three are documented behavior.[^1]

## Without manual invitations

SAML single sign-on is a paid extra, and signing in through it does not create the user: Pendo has no just-in-time provisioning. Automatic creation needs SCIM, which works with certain identity providers such as Okta.[^3] With SSO but no SCIM, you can instead turn on access requests, which admins approve in Pendo, Slack or Microsoft Teams.[^4]
