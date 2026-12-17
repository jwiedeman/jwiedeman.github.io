---
title: Identify people
summary: Pass email or id to woopra.identify and then call track or push; Woopra merges profiles by an identifier hierarchy of id, then email, then cookie, and merges cannot be undone.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/reference/woopraidentify
  - https://docs.woopra.com/reference/wooprapush
  - https://docs.woopra.com/docs/profile-id-system
  - https://docs.woopra.com/docs/unique-identifiers-and-profile-merging
  - https://docs.woopra.com/docs/visitor-properties
order: 2
---

```js
woopra.identify({
  id: 'user-48213',
  email: 'jane@example.com',
  name: 'Jane Kim',
  company: 'Initech'
}).push();
```

`identify` only stores the properties in the tracker. They reach Woopra with the next `track()` call, or at once with `push()`. Call it after signup and login, and again when a property changes. Property names should be lowercase.

`id`, `email`, `name`, `company` and `avatar` are shown specially in profiles. Any other key becomes a user property.

## How profiles are matched

Each profile can hold several **identifiers**. Every project has three, from lowest to highest:

1. `cookie`, the browser's Woopra cookie (a device ID)
2. `email`
3. `id`, your own database ID

Enterprise projects can add custom identifiers such as phone number, and change the order through support.

When a request carries more than one identifier, Woopra records that they belong together and **merges** any separate profiles they pointed to. The merge cannot practically be reversed. Rules worth knowing:

- Matching uses the **highest identifier present on both sides**. If the incoming data and a profile have different `id` values, they are not merged even when the email is the same.
- When a newer value differs, the newer property wins; events are never overwritten.
- If several profiles match, only the most recently active one receives the data.

Woopra recommends email as the identifier. Email changes, though, so if you have a stable database ID, send it as `id` and email as a property; you can hash the email if you do not want to send it.

## Things that go wrong

- **Calling `identify` without `push` or `track`.** Nothing is sent, and a person who leaves now stays anonymous.
- **Sending a placeholder** such as `email: ''` or `id: 'guest'`, which merges strangers into one profile.
- **Shared computers.** The cookie stays after logout, so the next user's anonymous activity joins the last person until they identify. Woopra's JavaScript reference does not document a reset method.

The sample follows Woopra's documentation; we have not run it.
