---
title: Add and remove users
summary: Invite people from the User Directory, check the role the form picked for you, and suspend rather than delete when someone leaves.
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/directus/directus/main/app/src/lang/translations/en-US.yaml
    quotes:
      - "user_directory: User Directory"
      - "invite_users: Invite Users"
      - "create_user: Create User"
  - url: https://raw.githubusercontent.com/directus/directus/main/app/src/views/private/components/users-invite.vue
    quotes:
      - "sort: 'name',"
      - "roleSelected.value = roles.value[0]?.value;"
  - url: https://directus.com/docs/guides/auth/creating-users
    quotes:
      - "Once invited, the user will be created with the provided email address and a status of invited."
      - "An email service must be configured to send invites."
      - "The user registration feature is disabled by default."
      - "To log in with an email and password they must be set on the user item."
      - "add an invite_url property"
  - url: https://directus.com/docs/configuration/security-limits
    quotes:
      - "The duration that the invite token is valid. 7d"
      - "The duration that an access token is valid. 15m"
      - "List of URLs that can be used as invite_url in the /users/invite endpoint."
  - url: https://directus.com/docs/configuration/email
    quotes:
      - "What to use to send emails. One of sendmail , smtp , mailgun , ses , mailtrap . sendmail"
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/services/users.ts
    quotes:
      - "new Url(env.PUBLIC_URL).addPath('admin', 'accept-invite')"
      - "// Send invite for new and already invited users"
      - "if (data['status'] !== undefined && data['status'] !== 'active') { await this.clearUserSessions(keys);"
      - "await this.knex('directus_versions').update({ user_updated: null }).whereIn('user_updated', keys);"
      - "await validateRemainingAdminUsers({ excludeUsers: keys }"
  - url: https://directus.com/docs/licensing/overview
    quotes:
      - "You can send invitations even after reaching your seat limit. However, you cannot activate a user beyond the limit."
      - "A seat is consumed by each active Studio user ."
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/utils/get-accountability-for-token.ts
    quotes:
      - "'directus_users.token': token, status: 'active',"
      - "const payload = verifyAccessJWT(token, getSecret());"
  - url: https://directus.com/docs/guides/auth/access-control
    quotes:
      - "Only the active state is able to authenticate"
      - "Suspended : a User that has been temporarily disabled."
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/cli/index.ts
    quotes:
      - ".command('passwd') .description('Set user password')"
  - url: https://directus.com/docs/self-hosting/hardened-images
    quotes:
      - "docker compose exec directus node /directus/cli.js users passwd --email admin@example.com --password new-password"
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/cli/commands/users/passwd.ts
    quotes:
      - "await service.knex('directus_users').update({ password: passwordHashed }).where({ id: user.id });"
order: 2
---

Users are managed in the **User Directory**, where you can invite people by email or create them yourself.[^1] What they can do comes from their role and policies, so [set those up first](doc:directus/admin/roles).

## Invite someone

1. Open the **User Directory** and click **Invite Users**.[^1]
2. Enter one or more email addresses.
3. **Check the role.** The form sorts roles by name and picks the first one for you.[^2] If you have a role called "Administrator", that may well be it.
4. Send the invitation.

The person appears at once with the status `invited`, and sets a password when they accept.[^3] The link works for seven days unless `USER_INVITE_TOKEN_TTL` says otherwise.[^4] If it has expired, invite the same address again. Directus sends a new email to anyone who is still `invited`.[^6]

## If the invitation fails

| Symptom | Cause |
|---|---|
| No email arrives | Directus needs a working mail service.[^3] The default transport is `sendmail`,[^5] so set `EMAIL_TRANSPORT` and its settings if the server has none |
| The link points to the wrong address | It is built from `PUBLIC_URL`[^6] |
| The person cannot be activated | You are at the seat limit. Invitations still go out, but the account cannot become active[^7] |
| The API rejects your own `invite_url` | Add the address to `USER_INVITE_URL_ALLOW_LIST`[^4] |

Without email, choose **Create User** and set an email address, a password and a role. Both email and password must be filled in before the person can log in that way.[^3]

Letting people register themselves is off by default.[^3] If you turn it on for a website's visitors, give the registration role no App Access. Otherwise each visitor takes a seat.

## Remove someone

Set the status to **Suspended**. Only active users can log in,[^9] and only active Studio users take a seat.[^7] The change also ends their sessions[^6] and stops their static token.[^8]

One gap remains. In the current source code, a short-lived access token is checked by its signature, not against the user's status.[^8] An app that already holds one can probably keep using it until it expires, 15 minutes by default.[^4]

Deleting is harder to undo. It clears the person's name from records such as the last editor of a content version.[^6] Before you delete, check whether an integration uses that person's token. Directus refuses to delete the last administrator.[^6]

On Directus Cloud, also remove the person from the team. That is a [separate account](doc:directus/admin/access-overview).

## Get back in when no admin can log in

On a self-hosted project, set a new password from the server:[^10][^11]

```bash
docker compose exec directus node /directus/cli.js users passwd \
  --email admin@example.com --password 'new-password'
```

This assumes your Compose service is called `directus`. It changes the password only, so a suspended account stays suspended.[^12]
