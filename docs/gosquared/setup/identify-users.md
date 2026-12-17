---
title: Identify people
summary: Call _gs('identify') with an email or id when someone logs in to create a Contacts profile and join their past visits, unidentify at logout, and use Secure Mode to stop impersonation.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/docs/javascript-tracking-code/identify-users/
  - https://www.gosquared.com/docs/javascript-tracking-code/track-properties/
  - https://www.gosquared.com/docs/javascript-tracking-code/secure-mode/
  - https://www.gosquared.com/support/articles/1849186-installing-the-identify-snippet-for-your-contacts-section
  - https://www.gosquared.com/support/articles/2888777-merging-duplicate-profiles
  - https://www.gosquared.com/support/articles/2232663-custom-properties
order: 3
---

```js
_gs('identify', {
  email: 'jane@example.com',
  name: 'Jane Kim',
  company_name: 'Initech',
  custom: { plan: 'pro', signed_up: '2026-03-03T15:00:00Z' }
});
```

This creates or updates a profile in **Contacts** and sets a cookie so later page views and events attach to it. Earlier anonymous browsing in that browser is joined to the profile. Call it after signup and after every login.

An `email` is required, or an `id` instead. GoSquared warns that identifying by `id` makes duplicate profiles more likely when integrations find the same person by email. If you use `id`, send `email` too.

## Properties

Built-in fields include `name`, `first_name`, `last_name`, `username`, `phone`, `avatar`, `description`, `created_at`, `company_name`, `company_size`, `company_industry` and `company_position`. Anything else goes inside `custom`. Each project accepts 1,000 custom property names; new names after that are ignored.

The type of a custom property (text, number, date or yes/no) is fixed by the first value sent. Fix a wrong type under **Settings → Current Project → Contacts**. The last update wins, whether it came from code or from someone editing the profile.

`_gs('properties', {...})` sets properties without identifying; they are merged in when the visitor is identified later.

## Log out

```js
_gs('unidentify');
```

New activity in that browser is then anonymous again.

## Secure Mode

Anyone can open the browser console and call `identify` with another person's email. Secure Mode stops that: your server computes an HMAC-SHA256 of the person's identifier with the project's **Secure Mode Secret** and passes it to the page:

```js
_gs('identify', { email: 'jane@example.com' });
_gs('auth', 'PERSON_SIGNATURE');   // generated on your server
```

Generate the secret under **Settings → Current Project → General**, deploy the signature, then switch Secure Mode on. Once on, identified activity without a valid signature is ignored, so test on a separate project first.

## Duplicates

The same person on two devices is two profiles until identified on both. Profiles can be merged by hand from Inbox; a merge cannot be undone, and the destination profile's values win.

Samples follow GoSquared's documentation; we have not run them.
