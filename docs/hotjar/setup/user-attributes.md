---
title: User attributes
summary: hj('identify', userId, {...}) ties sessions to your own user ID and attributes, which you can then filter and target by; it needs an attributes object, and values add up until the ID changes.
status: proven
checked: 2026-12-22
sources:
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - 't.identify=function(e){if(e[1]){var t=e[0]'
      - "User ID changed, resetting all attributes before continuing."
      - "null===e&&void 0!==o.id&&null!==o.id||(o.id=e),o.attributes=(0,r.PM)(o.attributes,t)"
      - 'HAS_CACHED_USER_ATTRIBUTES:new u({key:"_hjHasCachedUserAttributes",ttlSeconds:0})'
      - '"true"===hj.bridge.storage.items.HAS_CACHED_USER_ATTRIBUTES.get()?hj.bridge.storage.localStorage.USER_ATTRIBUTES.get():void 0'
      - "No changed user attributes. Not sending."
      - "No recording in progress. Not sending."
      - "User attributes not enabled. Doing nothing."
      - "t.toLowerCase()===e.pattern.toLowerCase()"
      - 'i.f_.now()-t>18e5'
      - 'hj._init.reinit(window.location.href,!0)'
      - 'n&&(I.t.items.HAS_CACHED_USER_ATTRIBUTES.clear(),I.t.localStorage.USER_ATTRIBUTES.clear()'
      - "Processing command: "
  - url: https://raw.githubusercontent.com/hotjar/hotjar-js/main/src/index.ts
    quotes:
      - "type UserInfo = Record<string | number, string | number | Date | boolean>;"
      - "identify: (userId: string | null, userInfo: UserInfo): boolean"
  - url: https://segment.com/docs/connections/destinations/catalog/hotjar/
    quotes:
      - "does not support ingesting values passed as nested objects or lists"
      - "Knowing who your users are and what they're doing unlocks more advanced filtering and targeting capabilities"
  - url: https://documentation.consenter.eu/tools-configuration/hotjar
    quotes:
      - "Settings → User Attributes must be enabled for the site"
      - "Identified users' profile data is retained for 365 days from their last site visit; de-identified users' data is retained for 3 months."
order: 5
---

The Identify API attaches your own user ID, and facts about the user, to their Hotjar sessions, for filtering and targeting.[^3]

```js
hj('identify', 'USER_ID', {
  plan: 'pro',
  total_spend: 500,
  first_purchase: '2026-06-20T00:00:00Z'
});
```

This sample was not run against a live site. `USER_ID` is your database ID for the user, or `null` if they are not logged in. Values can be text, numbers, true or false, or dates.[^2] Nested objects and lists are rejected.[^3] The number of attributes and their length are capped; see [Limits](doc:hotjar/reference/limits#events-and-attributes).

## How the script treats your calls

These come from reading Hotjar's script:[^1]

- **An ID alone does nothing.** `hj('identify', 'USER_ID')` without a second argument is ignored. Always pass an attributes object.
- **Calls add up.** A second call changes the attributes it names and keeps the rest. To clear one, send a new value for it.
- **A new ID starts clean.** When one ID replaces another, all earlier attributes are dropped. Attributes sent with `null` before the first ID are kept and join that ID.
- **A long pause clears everything.** If a recorded page sits open for 30 minutes without activity, the script starts a new session on the visitor's return and drops the ID and attributes.
- **`null` does not log anyone out.** Once an ID is set, calling `identify` with `null` keeps that ID and adds the attributes to it. On a shared computer, the next visitor can inherit the last user until another ID is sent or the browser is closed.
- **Text matching ignores case** in "exactly matches" survey and recording rules.

## Choosing the user ID

Use a value that never changes and contains nothing personal, such as an internal numeric ID. An email address as the ID splits one person in two when they change it, and puts personal data in every session.

Avoid sending personal data with a `null` ID. You would have no ID to [look the person up](doc:hotjar/admin/delete-data#one-persons-data) by later.

## When to call it

Call it on every page load, and on route changes in a [single-page app](doc:hotjar/setup/single-page-apps). The attributes live in local storage, but the script only trusts them while a session cookie exists, so they are gone after the browser is restarted.[^1] Extra calls are cheap: if nothing has changed, the script sends nothing. If a survey uses both attributes and an [event](doc:hotjar/setup/track-events), call `identify` first.

## Turn it on or off

The site setting is **Settings → User Attributes**. Data for identified users is kept for 365 days after their last visit, and for others 3 months, according to a consent vendor's review of Hotjar.[^4]

## Check it

Open the page with `?hjDebug=1`. `Processing command: identify` means the call arrived. `User attributes not enabled. Doing nothing.` means the site setting is off. `No recording in progress. Not sending.` means this visit is not being recorded, so the values stay in the browser.[^1]
