---
title: How access works
summary: Ghost keeps staff, members and integrations apart. Staff get one role from a fixed list. An integration's Admin API key can delete posts and read every member, so treat it like a password.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/models/role-utils.ts
    quotes:
      - "Staff roles a user can be given."
      - "'Administrator', 'Super Editor', 'Editor', 'Author', 'Contributor',"
  - url: https://docs.ghost.org/content-api
    quotes:
      - "These keys are safe for use in browsers and other insecure environments, as they only ever provide access to public data."
      - "Sites in private mode should consider where they share any keys they create."
  - url: https://ghost.org/integrations/custom-integrations/
    quotes:
      - "All custom integrations automatically come with Content API and Admin API keys"
      - "click on the Add custom integration button"
  - url: https://docs.ghost.org/admin-api
    quotes:
      - "able to perform API requests independently of users"
      - "Using a token found in a user’s settings page you authenticate as a specific user with their role-based permissions."
      - "The API Key is secret, and therefore this authentication method is only suitable for secure server side environments."
  - url: https://ghost.org/help/does-ghost-use-2fa/
    quotes:
      - "they will be required to enter a 6-digit 2FA code, sent to their registered email address"
      - "as part of every staff user login, regardless of device"
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/admin/src/settings/general/users.tsx
    quotes:
      - "Require email 2FA codes to be used on all staff logins"
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/clients/admin/src/settings/advanced/danger-zone.tsx
    quotes:
      - "Rotate every API key, sign out every staff user, and require a password reset."
      - "Your members aren&apos;t affected."
      - 'title="Danger zone"'
  - url: https://ghost.org/help/history/
    quotes:
      - "The history log can be accessed by staff users with a role of Administrator or higher from the Settings → Advanced → History → View history area"
  - url: https://docs.ghost.org/staff
    quotes:
      - "you should ensure that Ghost-Admin and your site’s front-end run on separate domains"
      - "Ghost considers staff users to be “trusted” by default"
  - url: https://ghost.org/help/transfer-publication-ownership/
    quotes:
      - "Only an administrator role staff user can be made a publication owner."
      - "The site owner is the only person who can manage the Ghost(Pro) subscription."
      - 'click the "..." icon in the top right corner and select Make owner'
      - "If the owner can't log in to make the change"
      - "contact Ghost(Pro) support"
      - "Consider using a shared company address as the owner's email."
  - url: https://ghost.org/help/members-sign-in/
    quotes:
      - "Sign-in to your Ghost site is password-less for members."
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/web/api/endpoints/admin/middleware.js
    quotes:
      - "we're using an integration token, check allowlist for permitted endpoints"
      - "posts: ['GET', 'PUT', 'DELETE', 'POST'],"
      - "users: ['GET'],"
      - "themes: ['POST', 'PUT'], members: ['GET', 'PUT', 'DELETE', 'POST'],"
      - "settings: ['GET'],"
      - "invites: ['POST'],"
      - "deleting all content, transferring ownership and resetting authentication."
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/server/services/users/users-service.ts
    quotes:
      - "the session endpoint catches that, generates a reset token, and emails the user"
      - "await this.models.ApiKey.destroy({ ...frameOptions, require: true, destroyBy: { user_id: frameOptions.id, },"
  - url: https://docs.ghost.org/security
    quotes:
      - "shares the same domain as the admin application then browsers do not offer sufficient protections"
  - url: https://ghost.org/pricing/
    quotes:
      - "Full access to Ghost's Admin API for creating, editing, and managing content programmatically. – No Yes Yes Yes"
      - "Build custom integrations with third-party services using Ghost's flexible APIs and webhook system. – No Yes Yes Yes"
order: 1
---

Ghost has three kinds of access:

| Who | Signs in with | Can reach |
|---|---|---|
| **Staff** | Email, password and sometimes a code | Ghost Admin, as far as their role allows |
| **Members** | A link or code sent by email, no password[^11] | The public site only |
| **Integrations** | API keys | The API, without belonging to any person[^4] |

The code details below are from Ghost 6.85.1.

## Staff roles

The roles are Contributor, Author, Editor, Administrator and Owner, plus a beta version of Editor. The list is fixed in Ghost's code,[^1] so you cannot make your own. [Roles and permissions](doc:ghost/admin/roles) says what each can do, and [Add and remove users](doc:ghost/admin/add-users) covers inviting people.

There is one Owner. Only the Owner can manage a Ghost(Pro) subscription, and only an Administrator can be made the next Owner. To hand over, the Owner opens that person's profile and chooses **… → Make owner**.[^10] Do this before the Owner leaves. If they are already gone, Ghost(Pro) customers have to prove the connection to support.[^10]

## Sign-in codes

The first sign-in from a new device needs a six-digit code sent by email.[^5] To ask for a code every time, turn on **Require email 2FA codes to be used on all staff logins** in the [[fact:ghost#staff_path]] section.[^6]

On a self-hosted site this makes working email a condition of getting in. [No sign-in code arrives](doc:ghost/troubleshoot/common-problems#email-from-ghost-does-not-arrive) has the way out.

## API keys

An Administrator creates an integration with **Add custom integration** on the Integrations screen. On Ghost(Pro) this needs Publisher or higher: Starter has no custom integrations and no Admin API.[^15] An integration comes with two keys:[^3]

- The **Content API key** reads published content. It is safe in a browser, unless the site is private.[^2]
- The **Admin API key** must stay on a server.[^4] It can create, read and delete posts and members, upload a theme and invite staff. It can read settings and the staff list but not change either.[^12]

Each staff user also has a personal **staff access token**. It carries that person's own role,[^4] except that it can never delete all content, transfer ownership or reset authentication.[^12] The token goes when the account is deleted.[^13] Integration keys do not, so after someone leaves, regenerate the ones they could see.

## After a break-in

**Settings → Advanced → Danger zone → Reset all authentication** replaces every API key, signs out all staff and makes them set a new password. Members are not affected.[^7] Every integration stops until you give it its new key, and staff set the password through a link emailed when they next try to sign in,[^13] so check that email works first.

To see who changed what, Administrators and the Owner can open **Settings → Advanced → History → View history**.[^8]

## Separate the admin address

Ghost trusts its staff to publish scripts. If you self-host and do not fully trust everyone who can write, run Ghost Admin on a different domain from the site, as Ghost advises.[^9] On a shared domain, browsers cannot fully stop a script in a post from reaching the admin side.[^14]
