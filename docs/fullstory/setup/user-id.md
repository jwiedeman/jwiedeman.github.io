---
title: Identify users
summary: Call FS('setIdentity', { uid }) after login to join a person's sessions across devices; use an opaque, permanent ID, never identify guests, and anonymize at logout only on shared devices.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/360020828113
    quotes:
      - "Fullstory maintains user identity using cookies"
      - "This allows us to link all sessions from the same user ID to the same user card in Fullstory."
      - "Attempting to call the identify API on an already-identified user will split the session and create a new, separate user."
      - "if you are calling the identify API again with the same uid, but with additional user properties, the session won't be split"
      - "setting the uid field in user properties API is equivalent to calling the identify API"
      - "You should not use the Identify Users API for anonymous or guest users"
      - "can be called by anyone on the site or app simply by running some javascript in their own browser"
      - "if the email address changes, a new user will be created in Fullstory"
      - "a great way to generate one is by using an HMAC"
      - "associates all of their previous sessions with the identified uid"
      - "for single-user devices (i.e., devices not shared by multiple people), anonymizing on logout is generally not recommended"
      - "anonymizing on logout is ideal for shared device environments"
      - "your application must clear the Fullstory cookie when one user's session ends"
      - "Fullstory will ignore some special values as invalid"
      - "along with any uid starting with a double underscore"
      - "Fullstory uid's are case-sensitive."
      - "running a permanent deletion on all mega users and their sessions detected in the account"
      - "we recommend you differentiate the unique ids passed to the Identify Users API to disambiguate impersonated users"
  - url: https://developer.fullstory.com/browser/identification/identify-users/
    quotes:
      - "FS('setIdentity', { uid, properties })"
      - "that user will be associated with the Fullstory session until an anonymize user call is made"
  - url: https://developer.fullstory.com/browser/identification/set-user-properties/
    quotes:
      - "The value of displayName is displayed in the session list and on the user card in the app."
      - "can also be used to retrieve users and sessions via the Get User and List Sessions HTTP APIs"
  - url: https://developer.fullstory.com/browser/identification/anonymize-users/
    quotes:
      - "release the identity of the current user and create a new anonymous session"
  - url: https://help.fullstory.com/hc/en-us/articles/26989596334871
    quotes:
      - "More than 250 unique cookies are associated with a single uid in a day"
      - "Exceeding a consistent limit of 45 unique cookies for one uid"
      - "will begin creating separate user cards rather than being consolidated into one"
      - "Automated testing or bot activity"
      - "Shared login credentials used by multiple individuals"
  - url: https://developer.fullstory.com/overview/limits/
    quotes:
      - "Fullstory reserves the right to suspend data capture"
order: 6
---

Fullstory recognizes a browser by its cookie. Giving a logged-in person your own ID for them, the `uid`, links their sessions from every device.[^1]

```js
FS('setIdentity', {
  uid: 'USER_ID',
  properties: {
    displayName: 'Display name',
    plan: 'pro'
  }
});
```

This follows Fullstory's reference[^2] and was not run against a live account. `displayName` shows in session lists. `email` is also a reserved property, and lets the server API find the person.[^3]

When you identify someone, their earlier anonymous sessions in that browser join them too.[^1]

## Choose the uid

- **Permanent.** A uid cannot be changed. A different one starts a new session and a new user. That is why an email address is a poor choice: when it changes, the person becomes someone new.[^1]
- **Hard to guess.** Anyone can run `setIdentity` in their own browser, so a guessable uid lets people fake sessions for others. Use a random ID or an HMAC made on your server.[^1]
- **One person each.** Never send `guest` or a company ID. Fullstory ignores a few placeholders, such as `0`, `1`, `-1`, `null`, `undefined` and `n/a`, and anything that starts with `__`.[^1] Do not rely on it to catch yours.
- **Same capitals everywhere.** `Abc1` and `abc1` are two users.[^1]

Calling `setIdentity` again with the same uid and new properties is fine. Setting `uid` inside `setProperties` counts as identifying.[^1]

If your staff can log in as a customer, send a different uid for those visits, or their sessions mix with the customer's.[^1]

## Logging out

`FS('setIdentity', { anonymous: true })` drops the identity and starts a new anonymous session.[^4] Whether to call it depends on the device:[^1]

- **Shared devices**, such as kiosks and call center computers: yes. Otherwise whatever the next person does before logging in is recorded under the last one.[^2]
- **Personal devices**: Fullstory advises against it. The visit is cut in two, and the second part is hard to trace to the person. Set a "logged in" property instead.

If nobody logs in on a shared device, everyone looks like one user, and Fullstory has no call to fix that. Your code has to clear the `fs_uid` cookie between people.[^1]

## Visitors you do not know

Set properties without a uid:

```js
FS('setProperties', { type: 'user', properties: { referral_campaign: 'spring' } });
```

## Mega users

A uid is flagged when more than 250 cookies attach to it in a day, or it stays above 45. New sessions with that uid then get separate user cards. The usual causes are a shared placeholder, a shared login, automated tests and bots.[^5] Fullstory may delete the flagged user with all their sessions,[^1] and reserves the right to suspend capture if system performance suffers.[^6]

Rate limits for these calls are under [Browser API limits](doc:fullstory/reference/limits#browser-api-limits).
