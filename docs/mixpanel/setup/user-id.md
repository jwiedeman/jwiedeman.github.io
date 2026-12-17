---
title: Identify users
summary: Call identify() with your own user ID at sign-up and log-in and reset() at log-out; Mixpanel then joins each device's anonymous events to that user.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/tracking-methods/id-management
  - https://docs.mixpanel.com/docs/tracking-methods/id-management/identifying-users-simplified
  - https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
  - https://docs.mixpanel.com/docs/data-structure/user-profiles
order: 4
---

Mixpanel counts people by `distinct_id`. Two events with the same `distinct_id` are one person; two different values are two people, even if they are the same human on a laptop and a phone. ID merge is how Mixpanel joins them.

## The three calls

1. **Sign-up and log-in:** `mixpanel.identify("USER_ID")` with your database's ID for the person. Never an email address that can change, and never a placeholder like `null`.
2. **Send at least one event afterwards.** The merge happens when an event carries both the device ID and the user ID.
3. **Log-out:** `mixpanel.reset()`. It clears the cookie and starts a new anonymous device ID, so the next person on that computer is not merged into the last one.

Do not call `identify()` for anonymous visitors. Before log-in, the SDK already gives each browser a random `$device_id`.

## What happens underneath

Mixpanel has two identity systems, chosen per project. **Simplified ID Merge** is the default for organizations created from April 2024. Older projects may use **Original ID Merge**, and a project's system cannot be changed once it holds data. Check which one you have in Project Settings under Identity Merge.

In Simplified ID Merge:

| Event carries | `distinct_id` becomes |
|---|---|
| `$device_id` only | `$device:` plus the device ID |
| `$user_id` | the user ID |

The first event that carries both links that device to that user. Mixpanel then rewrites the device's earlier anonymous events to the user, so a funnel that started before sign-up stays whole. A user can have any number of devices, but each device ID can belong to only one user; a second user on the same device without `reset()` is not merged.

Any ID in the cluster can be used to send data, but queries and exports use the user ID.

## User profiles

Profiles are optional. Set them after `identify()`:

```javascript
mixpanel.identify("USER_ID");
mixpanel.people.set({ $email: "person@example.com", plan: "pro" });
mixpanel.people.set_once({ first_plan: "free" });
```

`$email`, `$name`, `$phone` and `$avatar` are reserved names that Mixpanel shows in its interface and passes to messaging integrations. Profile updates are not billed as events.

## Companies (Group Analytics)

Group Analytics is a paid add-on for Growth and Enterprise. You define a group key such as `company` in Project Settings, call `mixpanel.set_group("company", "acme")`, and every event then carries the group key. It cannot be applied to events that were already sent without it, so decide before launch.

## Server and mobile

Server events must carry the same IDs. Send `$user_id` for logged-in users and, if you can, the browser's `$device_id` (read it with `mixpanel.get_property("$device_id")`) so the server event joins the same person. See [server-side collection](doc:mixpanel/setup/server-side).
