---
title: Identify visitors
summary: LO.visitor.identify(id, {name, email, ...}) links Lucky Orange's anonymous visitor profile to your own user ID and data, which then become filters; the same ID from the server library merges into one profile.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.luckyorange.com/libraries/browser
  - https://developers.luckyorange.com/libraries/node
  - https://developers.luckyorange.com/moving-from-classic
  - https://help-preview.luckyorange.com/article/463-moving-from-classic-what-s-new-in-lucky-orange
order: 6
---

Each new visitor gets a profile with an invented name such as "Blue Apple". Identify the visitor to replace it with your own ID and details:

```js
window.LOQ = window.LOQ || [];
window.LOQ.push(['ready', async (LO) => {
  await LO.$internal.ready('visitor');
  LO.visitor.identify('USER_ID', {
    name: 'Display Name',
    email: 'person@example.com',
    plan: 'pro'
  });
}]);
```

`USER_ID` and the values are placeholders; the sample follows Lucky Orange's developer guide and was not run. `name`, `email` and `phone` update the matching profile fields, and `name` must be a string. Any other keys are stored as custom data and can be used as filters and segments. The visitor profile then gathers all of that person's sessions, chats and notes.

Use an internal ID rather than an email if you can, and only send what your privacy notice covers; this data is not masked.

## From your server

The Node.js package `@luckyorange/server` identifies users and tracks events from your backend. If the browser and the server use the same ID, Lucky Orange merges them into one profile.

```js
const LuckyOrange = require('@luckyorange/server');
const luckyorange = new LuckyOrange({ siteId: 'YOUR-SITE-ID' });
luckyorange.events.track('Account Created', { acceptedTerms: true }, { userId: 'USER_ID' });
```

Not run against a live site.

## Classic code

Classic's `_loq.push(['custom', {...}])` custom data calls are still read by the current script and used to identify the visitor.
