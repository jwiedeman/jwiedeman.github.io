---
title: Identify users
summary: Call LogRocket.identify(uid, traits) on page loads for logged-in users so their sessions can be found by ID, name, email or trait; skip it for anonymous visitors.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/reference/identify
  - https://docs.logrocket.com/reference/startnewsession
  - https://docs.logrocket.com/docs/user-identification-api
order: 6
---

```js
LogRocket.identify('123456', {
  name: 'Jane Smith',
  email: 'jane@example.com',
  plan: 'pro'
});
```

The sample follows LogRocket's reference and was not run against a live project.

- **UID**: a string; cast numbers first. LogRocket prefers an unchanging database ID over an email, since emails change.
- **`name` and `email`**: shown in the session list instead of the UID and searchable from the search box.
- **Other traits**: searchable with the **User Trait** filter and shown in the session details. Searches use the first 512 characters.

Traits belong to the user and are the same in all their sessions. For facts about one session, use [`track`](doc:logrocket/setup/track-events).

## When to call it

On each page load once the user is known, up to 10 times a page. Do not call it for anonymous visitors; LogRocket keeps their session together through `sessionStorage` and labels them "Anonymous". If several identities are set in one session, you can search for any of them.

## Shared computers

To separate two people on the same browser, call `LogRocket.startNewSession()` and then `identify` the new user. LogRocket advises using this rarely: every call starts a session that counts against the quota.

## From your server

On Pro and Enterprise, the User Identification API adds traits from your backend, such as revenue or subscription:

```bash
curl -X PUT 'https://api.logrocket.com/v1/orgs/ORG_SLUG/apps/APP_SLUG/users/USER_ID' \
  -H 'Authorization: token YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{"traits": {"plan": "pro"}}'
```

Placeholders throughout; not run. Traits not in the request keep their values, a blank value removes one, and strings are capped at 1,024 characters. Numbers and booleans come back as strings.
