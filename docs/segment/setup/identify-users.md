---
title: "Identify users"
summary: "Call identify when someone logs in and reset when they log out. Covers anonymous IDs, companies, and the mistakes that split one person into several."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/spec/identify
  - https://www.twilio.com/docs/segment/connections/spec/group
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/identity
  - https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
  - https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
order: 4
---

Every browser gets a random anonymous ID on the first visit. `identify` connects it to your own ID for the person:

```js
analytics.identify('97980cfea0067', {
  email: 'jane@example.com',
  name: 'Jane Kim',
  plan: 'team'
});
```

Call it after registration, after login, and when a trait changes. Do not call it for anonymous visitors. The ID is kept in the browser and added to later events, so you do not repeat it in every `track`.

Traits are kept too, but only `identify` sends them. A `track` call does not include the person's plan or email unless you add them under `traits` in the options argument.

## Log out

```js
analytics.reset();
```

This clears the user ID, traits and anonymous ID. Without it, the next person on a shared computer is recorded as the last one. Call it only on a real logout. Calling it on every page, or for every logged-out visitor, makes a new billable person each time.

It clears only Segment's own storage. Browser-side destinations keep theirs, and each needs its own reset.

## Companies

For business products, connect a person to an account:

```js
analytics.group('acct_8841', { name: 'Initech', plan: 'enterprise', employees: 329 });
```

Not every destination understands groups. To see the company on individual events in those that do, pass `groupId` in the event's options.

## When one person becomes two

| Cause | Result |
|---|---|
| Email used as user ID, then changed | Two users |
| Different browser, private window or cleared storage, with no login | A new anonymous user each time |
| `identify` with a different user ID in the same browser | The anonymous ID is replaced as well |
| A second domain | A new anonymous ID, unless you [pass it across](doc:segment/setup/cross-domain) |
| Server events sent without the same user ID | Cannot be joined |

Segment's pipeline does not rewrite past events when someone logs in. Whether earlier anonymous activity joins the profile is decided by each destination, or by the paid Unify product. A few tools, Mixpanel and Kissmetrics among those Segment names, may need an explicit `alias` call; check the destination's page.
