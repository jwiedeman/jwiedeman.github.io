---
title: Identify people
summary: Call identify with a stable ID at signup and login, clear it at logout on shared computers, and use alias only in the few cases Kissmetrics names, because an alias cannot be undone.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.kissmetrics.io/docs/identities
  - https://support.kissmetrics.io/docs/understanding-identities
  - https://support.kissmetrics.io/reference/identify-main
  - https://support.kissmetrics.io/reference/utilities-main
  - https://support.kissmetrics.io/docs/multiple-people-on-the-same-browser
  - https://support.kissmetrics.io/docs/squished-identities-multiple-identities-aliased-together
  - https://support.kissmetrics.io/docs/reusing-the-identities-set-by-the-javascript-library
order: 3
---

Everything in Kissmetrics hangs on identity. Get this page right and the reports work; get it wrong and people are split in two or merged into one, with no way to repair past data.

## Identify at signup and login

```js
_kmq.push(['identify', 'user-48213']);
```

When the current browser is anonymous, this joins its anonymous ID to `user-48213`, so earlier visits, campaigns and page events now belong to that person. Call it after a successful signup and after every login. Identify is not counted as an event.

Kissmetrics' examples use email addresses, which are readable in reports but break if someone changes their email (you then need an `alias`). A database ID avoids that; send the email as a property with `set`.

The anonymous ID is random, Base64-encoded, and kept in a first-party cookie, `km_ai`. Read it with `KM.i()` inside a queued function so the library has loaded:

```js
_kmq.push(function () { console.log(KM.i()); });
```

## Log out on shared computers

```js
_kmq.push(['clearIdentity']);   // or ['identify', null]
```

This forgets the named identity and starts a new anonymous one. Without it, a second person using the same browser is recorded as the first until they log in. A simple pattern is to call `identify` on every page with the logged-in user's ID, or `null` when nobody is logged in.

## Alias, rarely

`alias` declares two IDs to be the same person, for good:

```js
_kmq.push(['alias', 'old@example.com', 'new@example.com']);
```

Use it only when Kissmetrics says to: you combine the JavaScript library with server libraries or integrations that use a different ID, someone changes the email you identify them by, or you switch from one kind of ID to another. Order of the two IDs does not matter.

Merges, including those made by `identify`, are processed in batches every six hours. Until then the two halves can appear as separate people.

## When everyone becomes one person

Kissmetrics calls this "squishing". It happens when code identifies every visitor with the same value, such as `'anonymous'`, or aliases a literal string instead of a variable (`'email'` instead of `email`). Thousands of visitors then pile into one profile.

Fix the code first. For identify squishing, past data cannot be separated. Kissmetrics' guide shows clearing the `km_ai`, `km_ni` and `km_abi` cookies for browsers holding the bad value so they start fresh.

## Never

- Identify with a shared or placeholder value.
- Set the `km_ai` cookie yourself; the library expects to own it.
- Pass a personal identifier in a public link with `kmi` (see [Cross-domain](doc:kissmetrics/setup/cross-domain)): everyone who opens the link becomes that person.

The samples follow Kissmetrics' documentation; we have not run them.
