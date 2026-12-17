---
title: Identify users
summary: Call posthog.identify() with a permanent database ID at sign-up and log-in and reset() at log-out; identify creates a person profile and joins the browser's anonymous events to it.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/getting-started/identify-users
  - https://posthog.com/docs/product-analytics/identify
  - https://posthog.com/docs/data/anonymous-vs-identified-events
  - https://posthog.com/docs/libraries/js/1.x.x
  - https://posthog.com/docs/libraries/js/persistence
  - https://posthog.com/tutorials/cross-domain-tracking
order: 4
---

Every event has a `distinct_id`. Before log-in the SDK makes up an anonymous one and stores it in the browser. `identify()` tells PostHog which real user that browser belongs to.

## The calls

```javascript
posthog.identify("USER_ID", { email: "person@example.com", plan: "pro" }); // sign-up, log-in
posthog.reset();                                                           // log-out
```

- Call `identify()` as soon as you know the user: after log-in, and on page load if they are already signed in (the `loaded` callback in `init` is a convenient place).
- Use your permanent database ID. PostHog refuses obvious placeholders such as `null`, `None`, `NaN`, `0` and `[object Object]`, but any shared value would merge everyone who has it.
- Call `reset()` on log-out, even if you do not expect shared computers. Otherwise the next person on that browser is joined to the last one.
- Repeated `identify()` calls with the same data in one page are ignored. After a reload, a repeat call that passes properties sends a `$set` event, which is billed as an identified event; pass properties only when they change.

## Anonymous and identified events

With the default `person_profiles: 'identified_only'`, events from a visitor who was never identified carry no person profile. They cost less (PostHog says up to four times less) but cannot use person properties. Once `identify()` runs, later events are identified and the earlier anonymous ones are linked to the person.

| `person_profiles` | Effect |
|---|---|
| `identified_only` (default) | Profiles only after `identify()`, `group()`, `setPersonProperties()` or `alias()` |
| `always` | Every event creates or updates a profile, and is billed as identified |
| `never` | No profiles; anonymous and logged-in activity are never joined |

## Rules PostHog enforces

- A distinct ID that is already identified cannot be identified as a different user. The event is stored, the merge is refused, and an ingestion warning is logged.
- `alias()` adds a second ID to a person, for example a backend ID, but cannot point at an ID that already belongs to another person.
- To fix duplicate people after a bug, a `$merge_dangerously` event merges them. It cannot be undone.
- To split a person who was merged by mistake, use **Split IDs** on the person's profile.

## Across domains and apps

The cookie is shared across subdomains of one domain, not across separate domains. For a second domain, PostHog's cross-domain tutorial passes the distinct ID and session ID in the link and bootstraps them on arrival. From web to a mobile app, put `posthog.get_distinct_id()` in the deep link; the app calls `identify()` with it if the user is logged out, or `alias()` if logged in.

## Person properties

`$set` (overwrite) and `$set_once` (first value only) update the profile but are not stored on the event, so you cannot filter events by them. Query person properties instead.
