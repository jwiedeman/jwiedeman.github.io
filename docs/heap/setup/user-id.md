---
title: Identify users
summary: Call heap.identify() with a permanent, unique ID on every page after log-in and heap.resetIdentity() at log-out; Heap merges the visitor's anonymous history into that identity, and the merge cannot be undone.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.heap.io/docs/using-identify
  - https://developers.heap.io/docs/api-reference
  - https://developers.heap.io/docs/web
  - https://help.heap.io/hc/en-us/articles/37271985221137-Autocaptured-Data
order: 4
---

Heap gives every browser a random **user ID** in a cookie. Each browser or device is a separate anonymous user until you identify it.

## The calls

```javascript
heap.identify("USER_ID");                      // on every page after log-in
heap.addUserProperties({ plan: "pro" });       // any time, identified or not
heap.resetIdentity();                          // at log-out
```

Heap recommends calling `identify()` on every page load where the user is known, not only the first. In heap.js 5, `identify()` also extends the session. Identities are case-sensitive and must be under 255 characters.

## What a merge does

When an anonymous user is identified, their earlier sessions and events become part of that identity. When the same identity is used on a second device, that device's anonymous history is merged in too. That is how Heap joins laptop and phone.

The consequences are permanent:

- An identity cannot be changed and a user cannot have two. Identify someone with a random hash today and their real ID tomorrow, and Heap creates two people.
- Identifying many people with one value merges them all. Heap blocks common mistakes (`guest`, `anonymous`, `null`, `undefined`, `true`, `false`, `0`, `NaN`, `None`, `email`, an empty string and similar), but not every shared value.
- You do not need an identity to add user properties. Anonymous users can have properties.

## Rules

- Use a permanent, unique ID such as your database ID. An email works only if it never changes.
- Call `resetIdentity()` at log-out so the next person on the device starts anonymous.
- When staff impersonate customers, do not identify as the customer. Add the impersonated user as an event property instead.

## Across domains

Anonymous users are not followed from one domain to another by default; only identified users are joined. heap.js 5's `supportedDomains` option decorates links to listed domains with the user ID, session ID and identity, so the session continues. Session properties do not carry over.

## Server-side

Server calls name the user by `identity`, or for Track by Heap's own user ID. Read them in the browser with `heap.getIdentity()` or `heap.getUserId()` and pass them to your server. See [server-side collection](doc:heap/setup/server-side).
