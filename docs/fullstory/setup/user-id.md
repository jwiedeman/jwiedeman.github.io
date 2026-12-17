---
title: Identify users
summary: Call FS('setIdentity', { uid }) after login to join a person's sessions across devices; use an opaque, permanent ID, never identify guests, and remember a uid cannot be changed.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.fullstory.com/browser/identification/identify-users/
  - https://developer.fullstory.com/browser/identification/set-user-properties/
  - https://developer.fullstory.com/browser/identification/anonymize-users/
  - https://help.fullstory.com/hc/en-us/articles/360020828113
  - https://developer.fullstory.com/overview/limits/
order: 6
---

Fullstory recognizes a browser by its `fs_uid` cookie. Identifying a logged-in user ties that cookie, and every device they use, to your ID for them.

```js
FS('setIdentity', {
  uid: 'USER_ID',
  properties: {
    displayName: 'Display name',
    plan: 'pro'
  }
});
```

This follows Fullstory's reference and was not run against a live account. `displayName` shows in session lists; `email` is a reserved property that also lets the server API find the user.

## Rules that bite

- **A uid is permanent.** Calling `setIdentity` with a different uid on an identified user starts a new session and a new user. Calling it again with the same uid and new properties is fine.
- **Only identify real, logged-in users.** Never pass a shared value such as `guest` or a company ID. If more than 250 cookies attach to one uid in a day, or more than 45 over time, Fullstory flags a "mega user", stops joining new sessions to it, and may suspend capture for the account.
- **Make the uid opaque.** Anyone can run `setIdentity` in their own browser, so a guessable uid such as an email address lets people pollute or probe your data. Use a database key or an HMAC of the email made on your server. An email as uid also breaks when the person changes it.
- **Log out properly.** Call `FS('setIdentity', { anonymous: true })` at logout so the next person on a shared computer is not merged with the last.

## Properties without an identity

For visitors you do not know, set properties without a uid:

```js
FS('setProperties', { type: 'user', properties: { referral_campaign: 'spring' } });
```

Setting `uid` inside `setProperties` counts as identifying the user.

## Limits

`setIdentity`, `setProperties` and anonymize calls are each limited to 30 per page per minute, with bursts of 10 per second. Version 1 calls such as `FS.identify()` still work on older snippets; version 2 has been current since 1 November 2023.
