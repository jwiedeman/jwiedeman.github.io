---
title: Identify users
summary: Call LogRocket.identify(uid, traits) on page loads for logged-in users so their sessions can be found by ID, name, email or trait; skip it for anonymous visitors.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/reference/identify
    quotes:
      - 'LogRocket.identify only accepts strings as UIDs. Make sure to cast your UID to a string before calling this function.'
      - 'It''s recommended to use an immutable database ID if available. Names and email addresses can be added as user traits as they could change.'
      - 'If the name or email keys are given they will be displayed instead of the UID in the UI.'
      - 'can used for searching through sessions using the User Trait filter'
      - 'we limit the search to 512 characters. Any terms greater than this length will be discarded.'
      - 'The user trait filter does not support filtering by a range of trait values'
      - 'Custom user data is identified on the user and will be the same across all of their sessions.'
      - 'Call LogRocket.identify() on page loads'
      - 'LogRocket.identify() can be called up to 10 times per page.'
      - 'There is no need to call LogRocket.identify for anonymous or logged out users.'
      - 'you can search for any of the identified users in the session'
      - 'the user will be assigned a random one and shown as "Anonymous" in the UI'
  - url: https://docs.logrocket.com/reference/startnewsession
    quotes:
      - 'recommended in rare cases where you have multiple users on the same computer'
      - 'will clear any previously identified user'
      - 'may cause you to reach your quota unexpectedly early'
  - url: https://docs.logrocket.com/docs/user-identification-api
    quotes:
      - 'This feature is available for Pro and Enterprise plans.'
      - 'PUT - https://api.logrocket.com/v1/orgs/<your_org_id>/apps/<your_app_id>/users/<user_id>'
      - 'Create an API key in the dashboard under Settings > API Keys.'
      - 'If a trait is not present in the request, it will maintain its previous value. To remove a trait, the trait should be provided in the request and set to a blank value.'
      - 'all string keys and values must be less than 1024 characters'
      - 'Any user trait values submitted as integers or booleans will be converted to strings in the result payload.'
order: 6
---

```js
LogRocket.identify('123456', {
  name: 'Jane Smith',
  email: 'jane@example.com',
  plan: 'pro'
});
```

The sample follows LogRocket's reference and was not run against a live project. How each part behaves:[^1]

- **User ID**: must be a string, so cast numbers first. LogRocket prefers an unchanging database ID over an email, since emails change.
- **`name` and `email`**: shown in place of the ID and searchable from the search box.
- **Other traits**: searchable with the **User Trait** filter and shown in the replay's user details. The filter cannot search a range of values, and search terms over 512 characters are discarded.

Traits belong to the user and are the same in all their sessions.[^1] For facts about one session, use [`track`](doc:logrocket/setup/track-events).

## When to call it

Call it on each page load once the user is known, up to 10 times a page. There is no need to call it for logged-out visitors, who show as "Anonymous". If several users are identified in one session, you can search for any of them.[^1]

## Shared computers

To separate two people on the same browser, call `LogRocket.startNewSession()`, which clears the previous user, and then `identify` the new one. LogRocket advises this only for rare cases, because extra sessions use up your quota sooner.[^2]

## From your server

On Pro and Enterprise, the User Identification API adds traits from your backend, such as revenue or subscription:[^3]

```bash
curl -X PUT 'https://api.logrocket.com/v1/orgs/ORG_SLUG/apps/APP_SLUG/users/USER_ID' \
  -H 'Authorization: token YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{"traits": {"plan": "pro"}}'
```

Placeholders throughout; not run. The key comes from **Settings → API Keys**. Traits not in the request keep their values, and a blank value removes one. Keys and values must be under 1,024 characters. Integers and booleans come back as strings.[^3]
