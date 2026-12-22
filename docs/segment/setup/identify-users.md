---
title: "Identify users"
summary: "Call identify when someone logs in and reset when they log out. Covers anonymous IDs, companies, and the mistakes that split one person into several."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/identity
    quotes:
      - 'sets this as anonymousId for each new visitor to your site'
      - 'non-Identify events (like Track or Page) don''t automatically collect user traits from previous Identify calls'
      - 'manually to the context.traits object within the options parameter'
      - 'does not appear in your downstream tools (such as Salesforce, Mixpanel, or Google Analytics); however, this data does appear in your warehouses and storage destinations'
      - 'since it makes those traits available for mapping in the destination''s configuration'
      - 'the user gets a completely new anonymousID when they next visit the page'
      - 'Your site or app calls analytics.identify() with a userId that is different from the current userId.'
  - url: https://www.twilio.com/docs/segment/connections/spec/identify
    quotes:
      - 'After a user first registers'
      - 'After a user logs in'
      - 'When a user updates their info'
      - 'instead of email addresses or usernames because database IDs never change'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript
    quotes:
      - 'Segment recommends against using an Identify call for anonymous visitors to your site.'
      - 'you can omit the userId and just record traits'
      - 'Calling reset() resets the id, including anonymousId, and clears traits for the currently identified user and group.'
      - 'The Reset method only clears the cookies and localStorage created by Segment. It doesn''t clear data from other integrated tools'
      - 'it''s required to manage user identities successfully in some Segment destinations like Kissmetrics and Mixpanel'
  - url: https://www.twilio.com/docs/segment/connections/spec/track
    quotes:
      - 'a User ID is automatically added from the state stored by a previous Identify call, so you do not need to add it yourself'
      - 'This is useful in B2B use cases where you need to attribute your non-group calls to a company or account.'
      - 'It is relied on by several Customer Success and CRM tools.'
  - url: https://www.twilio.com/docs/segment/guides/usage-and-billing/mtus-and-throughput
    quotes:
      - 'adds the number of unique anonymousIds that were not associated with a userId during the billing period'
      - 'Amplitude can only automatically link an anonymous user to their logged-in userId if the events or traits come from a device-mode source'
  - url: https://www.twilio.com/docs/segment/connections/spec/group
    quotes:
      - 'is how you associate an individual user with a group, such as a company'
      - 'not all platforms support multiple groups for a single user'
  - url: https://www.twilio.com/docs/segment/connections/spec/best-practices-identify
    quotes:
      - 'would not be attached to the activities tracked with the old anonymousId'
      - 'Their mobile application activity remains anonymous unless they log in on the mobile application.'
      - 'their userId and anonymousId are sent with each subsequent tracking API call'
  - url: https://www.twilio.com/docs/segment/unify
    quotes:
      - 'Unify is an add-on to Segment Connections Business Tier.'
      - 'intelligently merge it into complete user- or account-level profiles'
  - url: https://www.twilio.com/docs/segment/connections/spec/alias
    quotes:
      - 'You can''t use Alias calls to create, update, or merge profiles in Unify.'
      - 'This should only be done when it''s required for downstream destination compatibility.'
  - url: https://www.twilio.com/docs/segment/connections/spec/common
    quotes:
      - 'The following code shows how to pass groupId as the context field'
  - url: https://www.twilio.com/docs/segment/connections/destinations/catalog/mixpanel
    quotes:
      - 'with the release of Mixpanel''s new Identity Merge feature this is no longer necessary'
order: 4
---

Every new visitor gets a random anonymous ID.[^1] `identify` connects it to your own ID for the person:

```js
analytics.identify('97980cfea0067', {
  email: 'jane@example.com',
  name: 'Jane Kim',
  plan: 'team'
});
```

Call it after registration, after login, and when a trait changes.[^2] Do not call it for visitors you know nothing about. If someone gives you an email address but has no account, call it with traits and no user ID.[^3] The ID is kept in the browser and added to later events, so you do not repeat it in every `track`.[^4]

Traits are kept too, but only `identify` sends them. A `track` call does not include the person's plan or email unless you add them under `traits` in the options argument. Even then they reach your warehouse but not your other tools, except Actions destinations where you [map](doc:segment/setup/destinations) them.[^1]

## Log out

```js
analytics.reset();
```

This clears the user ID, traits, group and anonymous ID.[^3] Without it, the next person on a shared computer is recorded as the last one. Call it only on a real logout. Each call leads to a new anonymous ID, and Segment [bills](doc:segment/admin/plans) every anonymous ID that does not get a user ID within the billing period.[^5]

It clears only Segment's own storage. Browser-side destinations keep theirs, and each needs its own reset.[^3]

## Companies

For business products, connect a person to an account:[^6]

```js
analytics.group('acct_8841', { name: 'Initech', plan: 'enterprise', employees: 329 });
```

Not every tool can put one person in several groups.[^6] To tie individual events to the company, pass `{ context: { groupId: 'acct_8841' } }` as the event's third argument.[^10] Several customer success and CRM tools rely on it.[^4]

## When one person becomes two

| Cause | Result |
|---|---|
| Email used as user ID, then changed[^2] | Two users |
| Cleared cookies and local storage, with no login[^1] | A new anonymous user each time |
| A second browser or app, with no login there[^7] | That activity stays anonymous |
| `identify` with a different user ID in the same browser[^1] | The anonymous ID changes as well |
| A second domain | A new anonymous ID, unless you [pass it across](doc:segment/setup/cross-domain) |
| Server events sent without the same user ID or anonymous ID | Nothing to [join them on](doc:segment/setup/server-side#join-server-events-to-the-visit) |

An event sent after login carries both IDs,[^7] and that pair is what joins earlier anonymous activity to the person. Each tool has its own rules for the join. Amplitude, for example, links the two by itself only when the events come from a device-mode source such as Analytics.js.[^5] Segment's own merged profiles come with Unify, a paid add-on to the Business plan.[^8]

Some tools need an explicit `alias` call as well. Segment names Kissmetrics and Mixpanel,[^3] but its Mixpanel page says the call is no longer needed once Identity Merge is on in Mixpanel's project settings.[^11] Use `alias` only where a tool requires it. It does nothing for Unify profiles.[^9]
