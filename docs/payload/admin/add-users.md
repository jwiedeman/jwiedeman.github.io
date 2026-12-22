---
title: Add and remove users
summary: Add people in the admin panel under Users. Payload sends no invitation, so you set the first password or have them reset it.
applies_to: Payload 3
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/getting-started/installation.mdx
    quotes:
      - "you can go to `http://localhost:3000/admin` to create your first Payload user!"
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/payload/src/auth/operations/registerFirstUser.ts
    quotes:
      - "if (doc) { throw new Forbidden(req.t) }"
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/translations/src/languages/en.ts
    quotes:
      - "createNew: 'Create New'"
      - "newPassword: 'New Password'"
      - "confirmPassword: 'Confirm Password'"
      - "forgotPasswordQuestion: 'Forgot password?'"
      - "forceUnlock: 'Force Unlock'"
      - "changePassword: 'Change Password'"
      - "delete: 'Delete'"
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/payload/src/collections/config/defaults.ts
    quotes:
      - "auth.verify = auth.verify ?? false"
      - "auth.lockTime = auth.lockTime ?? 600000 // 10 minutes"
      - "auth.maxLoginAttempts = auth.maxLoginAttempts ?? 5"
      - "auth.tokenExpiration = auth.tokenExpiration ?? 7200"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/authentication/overview.mdx
    quotes:
      - "require users to verify by email before they are allowed to log into your app"
      - "Stateless JWTs cannot be revoked, so they stay valid until `tokenExpiration` even after a password change."
      - "by default, Payload provides an auth-enabled `User` Collection"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/authentication/operations.mdx
    quotes:
      - "such as an admin updating another user, ends all of that user's sessions"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/authentication/api-keys.mdx
    quotes:
      - "Changing or resetting a password does not disable an existing API key"
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/payload/src/auth/strategies/jwt.ts
    quotes:
      - "const user = (await payload.findByID({ id: authenticationReference.id,"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/access-control/collections.mdx
    quotes:
      - "determines whether or not the currently logged in user can access the admin UI"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/access-control/overview.mdx
    quotes:
      - "Payload sets a default function that simply checks if a user is present on the request."
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/payload/src/auth/operations/forgotPassword.ts
    quotes:
      - "(collectionConfig.auth?.forgotPassword?.expiration ?? expiration ?? 3600000)"
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/payload/src/collections/operations/create.ts
    quotes:
      - "if (collectionConfig.auth && collectionConfig.auth.verify && result.email) {"
order: 2
---

Users are documents in a collection, normally called **Users**.[^5] You add, edit and delete them like any other content. Unless you wrote [access functions](doc:payload/admin/roles), every logged-in user can do this.[^10]

## The first user

Open `/admin` on a new project and Payload asks you to create the first account.[^1] It works only while there are no users.[^2] Do this straight after the first deployment. Until then, anyone who finds the address can claim the site.

## Add someone

1. In the admin panel, open **Users** and click **Create New**.
2. Enter the email address, then a password in **New Password** and **Confirm Password**.[^3]
3. Choose the role, if your project has one, and save.

Payload emails the new person only if you turned on email verification.[^12] They need the address of the admin panel from you.

Rather than send a password, enter a long random one and tell them to use **Forgot password?** on the login page.[^3] The reset link works for one hour by default.[^11] This depends on [a working email setup](doc:payload/troubleshoot/common-problems#password-emails-do-not-arrive), which a new project does not have.

Email verification is off by default.[^4] Turning it on with `auth.verify` stops people from logging in until they click a link.[^5] It confirms the address. It is not an invitation.

## Unlock someone

Five failed logins lock an account for 10 minutes.[^4] To end the lock early, open the user and click **Force Unlock**.[^3]

## Remove someone

1. Open the user and choose **Delete** from the document's menu.[^3]
2. If the person knew any [integration's API key](doc:payload/admin/roles#give-integrations-their-own-user), replace it.
3. Remove their access to the code, the hosting and the database. In Payload those give more power than an admin login does.

Access ends at once. Payload looks the user up on every request, and a deleted user is not found.[^8]

To keep the account, for example because articles name it as the author, use **Change Password**. That ends all of the person's sessions.[^6] Change the email address too, or they can set a new password through **Forgot password?**. An API key on the account keeps working, so remove that as well.[^7] If your project sets `useSessions: false`, a login that is already open lasts until it expires.[^5] The default is two hours.[^4]

Taking away admin access through the `admin` function closes the panel only,[^9] not [the API](doc:payload/admin/access-overview#where-you-can-set-it).
