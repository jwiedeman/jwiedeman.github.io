---
title: Add and remove users
summary: Ask MediaMath support for more users, or create them through the API with role numbers and then grant access. The API cannot delete a user, so you deactivate leavers.
status: proven
checked: 2026-12-22
sources:
  - url: https://apidocs.mediamath.com/_bundle/apis/campaigns-api/openapi.yaml
    quotes:
      - 'required: - first_name - last_name - username - roles'
      - 'user_base: title: user type: object properties: title: type: string maxLength: 64 active: type: boolean'
      - 'operationId: create-user summary: Create a User'
      - 'operationId: update-permissions-user summary: Update Permissions for a User'
      - 'description: Get a list of changes to this user'
      - 'required: - first_name - last_name - roles properties: version:'
      - 'link_ldap: type: boolean link_saml: type: boolean'
      - 'url: https://support.infillion.com/'
  - url: https://apidocs.mediamath.com/apis/campaigns-api/openapi/users
    quotes:
      - 'get /users post /users get /users/{user_id} post /users/{user_id} get /users/{user_id}/history'
      - 'https://api.mediamath.com/api/v3.0/users'
  - url: https://apidocs.mediamath.com/guides/security-best-practices
    quotes:
      - 'Do not share accounts. If you require more employees to have access to MediaMath, contact us'
      - 'MediaMath supports both SMS and TOTP (Timed-based One Time Password) authentication.'
      - 'We strongly recommend TOTP authentication'
  - url: https://apidocs.mediamath.com/guides/authentication
    quotes:
      - 'we will create the Client ID and Client Secret for you'
      - 'Use the Resource Owner / Password Grant to get an Access Token'
      - '"expires_in": 86400'
      - 'Please be prepared to rotate API keys or secrets if they are compromised in any way.'
      - 'To get a Refresh Token, you must include the offline_access scope'
order: 3
---

MediaMath tells customers who need more users to contact it.[^3] Open a case at [[fact:mediamath#support_url]].[^1] The help articles there sit behind a login and we found no public guide to the user screens, so the steps below use the API. They come from the API reference and were not run.

## Add a user

You need an access token for an account that may manage users. The base address is [[fact:mediamath#api_base]].[^2]

1. `POST /users` with `first_name`, `last_name`, `username` and `roles`. All four are required.[^1] `roles` is a list of [role numbers](doc:mediamath/admin/roles#roles), not names.
2. `POST /users/{user_id}/permissions` with the organizations, agencies or advertisers the person should reach.[^1]
3. Ask the person to turn on multi-factor authentication. MediaMath supports text messages and authenticator apps, and recommends the app.[^3]

Do not skip step 2. Roles say what someone may do, and permissions say where.

Give every person their own login. MediaMath asks customers not to share accounts,[^3] and the change history is no use if five people are one user.

## Change a user

`POST /users/{user_id}`. The names and `roles` are required on every update, even if you only want to change something else.[^1] Read the user first and send the full list of roles back, so that you do not drop one by accident. `GET /users/{user_id}/history` lists past changes.[^1]

User records also have flags for LDAP and SAML sign-in.[^1] The reference does not explain how to set up either, so ask support.

## Remove a user

The API has no way to delete a user.[^2] Set `active` to `false` instead.[^1]

Then deal with API access, which is separate from the person's login:

- Support issues the client ID and secret.[^4] If the leaver knew the secret, ask support for a new one.
- Scripts can sign in with a real person's username and password.[^4] Find out whether any script used the leaver's account before you switch it off, or your reports will stop.
- An access token lasts 24 hours, and a script can also hold a refresh token that fetches new ones.[^4] MediaMath does not say whether deactivating the user cancels them. Ask, if the person left on bad terms.
