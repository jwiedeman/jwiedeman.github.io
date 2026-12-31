---
title: Identify users
summary: Call heap.identify() with a permanent, unique ID on every page after log-in and heap.resetIdentity() at log-out; Heap merges the visitor's anonymous history into that identity, and the merge cannot be undone.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.heap.io/docs/using-identify
    quotes:
      - "Heap generates a random unique user ID and stores it in a cookie"
      - "Heap will recognize 2 different anonymous users because both devices will have different cookies"
      - "We recommend making an identify call on each page load as opposed to only the first page load."
      - "their past sessions and event activity from when they were anonymous are now tied to that identity"
      - "Heap does not allow you to change an already applied identity or assign multiple identities to the same user."
      - "this will create a new user in Heap, splitting this users into two identified users"
      - "the following identify calls are blocklisted in Heap"
      - "You can call addUserProperties at any time, whether or not the user has been given a unique identity."
      - "Never calling identify or addUserProperties with the end user's information while internal users are impersonating end users."
      - "call addEventProperties with the identity of the impersonated user"
      - "Heap will not track anonymous users across domains"
  - url: https://developers.heap.io/docs/api-reference
    quotes:
      - "Must be fewer than 255 characters."
      - "Use this API to reset a user's identity to an anonymous state after they have logged out."
      - "Use identity to link activity between Heap's client-side and server-side track APIs."
  - url: https://developers.heap.io/reference/identify
    quotes:
      - "will result in all anonymous user data being merged into one user profile. This will destroy the integrity of your data and cannot be undone."
  - url: https://developers.heap.io/reference/resetidentity
    quotes:
      - "resets a user's identity to a random anonymous user ID"
      - "The method has no effect if the user was previously anonymous when called."
  - url: https://developers.heap.io/docs/web
    quotes:
      - "Cross-domain tracking is implemented through link decoration"
      - "events on the visited domain will carry the previous session ID but won't include session-specific properties"
      - "example.com will match iam.example.com"
  - url: https://developers.heap.io/docs/frequently-asked-questions
    quotes:
      - "identify will now extend a session"
  - url: https://developers.heap.io/docs/heapjs-5-changelog
    quotes:
      - "Lowercased email-like identity input before processing"
      - "[5.3.20] - 2026-12-17"
  - url: https://developers.heap.io/reference/adduserproperties
    quotes:
      - "only the most recent value is stored"
order: 4
---

To identify a user in Heap, call `heap.identify("USER_ID")` with your own permanent ID once they log in. Heap then joins their earlier anonymous activity to that identity.[^1]

Heap gives every browser a random **user ID** in a cookie. The same person on a phone and a laptop is two users until you identify both.[^1]

## The calls

```javascript
heap.identify("USER_ID");                 // every page after log-in
heap.addUserProperties({ plan: "pro" });  // any time, identified or not
heap.resetIdentity();                     // at log-out
```

Heap recommends calling `identify()` on every page load where the user is known, not only the first.[^1] In heap.js 5 the call also extends the session.[^6] An identity must be shorter than 255 characters.[^2] User properties keep only their latest value,[^8] so use event properties for anything whose history matters.

`resetIdentity()` gives the browser a new random user ID. It does nothing if the visitor was already anonymous.[^4] Without it, the next person on a shared computer is recorded as the previous one.

## What a merge does

When you identify someone, their earlier anonymous sessions and events join that identity.[^1] Using the same identity on another device brings that device's history in as well. Mistakes are permanent:

- **One value shared by many people merges them all.** Heap says this cannot be undone.[^3] It blocks common placeholders, including `guest`, `anonymous`, `null`, `undefined`, `true`, `false`, `0`, `NaN`, `None`, `email` and an empty string,[^1] but it cannot know that `test` or a company name is shared.
- **An identity cannot be changed.** Identify someone by a random hash today and by a database ID tomorrow, and Heap splits them into two people.[^1]

You do not need an identity to store properties. Anonymous users can have them,[^1] so never invent an ID just to call `addUserProperties()`.

## Choose the ID

Use your database ID. An email address works only while it never changes, and it brings a casing problem: heap.js 5.3.20 (December 17, 2026) began lowercasing identities that look like emails.[^7] If you send mixed-case emails from a server, read [matching the browser's identity](doc:heap/setup/server-side#match-the-browsers-identity-exactly).

When support staff log in as a customer, do not identify them as that customer. Identify them as themselves and record the customer with `addEventProperties`.[^1]

## Across domains

By default Heap does not follow anonymous visitors from one domain to another.[^1] The `supportedDomains` option changes that by adding the user ID, session ID and identity to links between the domains you list:[^5]

```javascript
heap.load("YOUR_APP_ID", { supportedDomains: ["example.com", "example-shop.com"] });
```

Subdomains of a listed domain match too. Session properties do not travel, so events on the second domain carry the old session ID without its session-level details.[^5] Expect gaps if you report by those.

## On the server

`heap.getIdentity()` returns the identity to pass to your server, so that [server events](doc:heap/setup/server-side) reach the same person.[^2]
