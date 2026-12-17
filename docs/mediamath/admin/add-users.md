---
title: Add and remove users
summary: Users are created and changed in the MediaMath platform's admin area or through the API's /users and /permissions endpoints; there is no delete, so you deactivate a user by setting active to false.
status: reviewed
checked: 2026-12-16
sources:
  - https://apidocs.mediamath.com/apis/campaigns-api/openapi
  - https://apidocs.mediamath.com/guides/authentication
order: 3
---

Infillion's interface guide for user management is in its non-public knowledge base. The API shows what a user consists of, which is the same in either route.

## Add

A new user needs a first and last name (up to 32 characters each), a username, and at least one [role](doc:mediamath/admin/roles). Then grant access to the organizations, agencies, advertisers, campaigns or strategies they need.

Through the API, with an admin's token from [[fact:mediamath#api_base]]:

1. `POST /users` with `first_name`, `last_name`, `username` and `roles`.
2. `POST /users/{user_id}/permissions` to set their scope.

Endpoints from MediaMath's API reference; not run. Single sign-on users can be linked to LDAP or SAML.

## Change

`POST /users/{user_id}` with the new values and the record's current `version` number, which stops two people overwriting each other. Permissions change through the permissions endpoints.

## Remove

There is no delete. Set `active` to `false` on the user. `GET /users/{user_id}/history` shows the audit log of changes to a user.

When someone leaves, also:

- Ask MediaMath support to rotate any API `client_secret` they knew. Tokens last 24 hours, so a leaked one expires, but the secret does not.
- Change their password if they ever shared it with a script, since the API's password grant uses a real username and password.
