---
title: Identify users
summary: Call identify() with your own user ID at sign-up and log-in and reset() at log-out; Mixpanel then joins each device's anonymous events to that user.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/tracking-methods/id-management
    quotes:
      - 'When two events have the same value of distinct_id, they are considered as being performed by one unique user.'
      - 'Simplified ID Merge API is the default for new organizations created from April 2024.'
      - 'Once there are any data in your project, your Identity API version cannot be changed.'
      - 'There is a limit of 500 IDs that can be merged into a single ID cluster.'
      - 'There is no limit on the number of $device_ids that can be merged into a single $user_id.'
  - url: https://docs.mixpanel.com/docs/tracking-methods/id-management/identifying-users-simplified
    quotes:
      - 'Call .identify(<user_id>) when a user signs up or logs in'
      - 'Send at least one event after the .identify() call. This is necessary to get the $user_id and $device_id to merge.'
      - 'If an event contains a $user_id, the value of the $user_id will be set as the distinct_id for that event.'
      - 'Each $device_id can be mapped to only one $user_id.'
      - 'you cannot merge 2 $user_ids or change a $user_id, so if the user changes their email, they will count as a separate user'
      - 'Mixpanel will retroactively set the $user_id on any prior events with the user''s $device_id'
      - 'only the canonical distinct_id can be used in queries and exports'
      - '$device:D1 ⇒ U1 Retroactively updated'
      - 'Our SDK will assign the user a random $device_id and persist it.'
      - 'It may take up to 24 hours for this mapping to propagate to all other parts of the system.'
      - 'user profile properties are not preserved when $device_ids are linked to $user_ids'
      - 'The existing $device_id to $user_id mapping is left unchanged, and the event is attributed to the $user_id sent with it.'
      - 'you should set the $device_id and $user_id and have our API determine the distinct_id for you'
      - 'Calling .reset will clear the local storage (which contains the $user_id and $device_id), and generate a new $device_id for the session.'
  - url: https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
    quotes:
      - 'We recommend against calling .identify() for anonymous visitors to your site.'
      - 'You will need to have the group key defined in your project settings first.'
      - 'Without the group key, an event cannot be attributed to a group.'
      - 'Call the .set_group() method to register the current user to a group'
  - url: https://docs.mixpanel.com/docs/tracking-methods/id-management/migrating-to-simplified-id-merge-system
    quotes:
      - 'navigate to Identity Merge setting under your Organization Settings (for Organization Owners/Admins) or Project Settings (for Project Owners/Admins)'
      - 'Prior to March 2020, we only had 1 version that merges a user''s very first anonymous state to the identified state'
  - url: https://docs.mixpanel.com/docs/data-structure/user-profiles
    quotes:
      - 'Mixpanel shows these properties by default in various parts of our UI and are used for Cohort Syncs as well.'
  - url: https://docs.mixpanel.com/docs/pricing
    quotes:
      - 'User profile creation/updates'
      - 'Group Analytics can''t be implemented retroactively for already ingested events.'
  - url: https://docs.mixpanel.com/docs/data-structure/group-analytics
    quotes:
      - 'Customers on an Enterprise or Growth plan can access Group Analytics as an add-on package.'
  - url: https://github.com/mixpanel/mixpanel-js/blob/master/src/mixpanel-core.js
    quotes:
      - "if (!this.get_property('$device_id')) {"
order: 4
---

To identify a user in Mixpanel, call `mixpanel.identify("USER_ID")` at sign-up and log-in, and `mixpanel.reset()` at log-out.[^2]

Mixpanel counts people by `distinct_id`. Two events with the same value are one person; two different values are two people,[^1] even if they are the same human on a laptop and a phone. ID merge is how Mixpanel joins them.

## The three steps

1. **Sign-up and log-in:** call `mixpanel.identify("USER_ID")` with your database's ID for the person.[^2]
2. **Send at least one event afterwards.** The merge happens when an event carries both the device ID and the user ID, so do not rely on `identify()` alone.[^2]
3. **Log-out:** call `mixpanel.reset()`. It clears the stored IDs and starts a new device ID, so the next person on that computer is not mixed up with the last one.[^2]

Use an ID that never changes. Two user IDs cannot be merged and one cannot be renamed, so a person identified by email becomes a new user when the email changes.[^2]

Do not call `identify()` for anonymous visitors.[^3] The SDK already gives each browser a random `$device_id`.[^2]

## Which identity system you have

The system is set per project and is fixed once the project holds data.[^1] Look under **Identity Merge** in Project Settings.[^4]

| System | Where you find it | Limit |
|---|---|---|
| **Simplified ID Merge** | Default for organizations created from April 2024[^1] | None on devices per user[^1] |
| **Original ID Merge** | Organizations from before April 2024 that have not switched | 500 IDs per person[^1] |
| **Legacy** | Projects from before March 2020 | Joins only the first anonymous device[^4] |

The rest of this page describes Simplified ID Merge.

## What happens underneath

| Event carries | `distinct_id` becomes[^2] |
|---|---|
| `$device_id` only | `$device:` plus the device ID |
| `$user_id` | the user ID |

The first event that carries both links that device to that user. Mixpanel then puts the user ID on the device's earlier anonymous events, so a funnel that started before sign-up stays whole. The link can take up to 24 hours to reach every report.[^2]

A device can be linked to only one user. If a second person logs in without a `reset()` in between, their events still count as theirs, but the device keeps pointing at the first person. Anonymous activity on it is credited to the wrong user.[^2]

You can send data with any ID in the cluster, but queries and exports use only the user ID.[^2]

## User profiles

Set profiles after `identify()`. Properties set on an anonymous profile are lost when the device is linked to a user.[^2]

```javascript
mixpanel.identify("USER_ID");
mixpanel.people.set({ $email: "person@example.com", plan: "pro" });
mixpanel.people.set_once({ first_plan: "free" });
```

`$email`, `$name` and `$phone` are reserved names. Mixpanel shows them in its interface, and uses the email and phone when it [syncs cohorts](doc:mixpanel/reference/events#names-with-a-fixed-meaning) to other tools.[^5] Profile updates are not billed.[^6]

## Companies (Group Analytics)

Group Analytics is a paid add-on for Growth and Enterprise.[^7] You define a group key such as `company` in the project settings, then call `mixpanel.set_group("company", "acme")`, and later events carry the key.[^3] It cannot be applied to events already sent without it,[^6] so decide before launch.

## Server events

Send `$user_id` for logged-in users and the browser's `$device_id` as well if you can, and let Mixpanel work out the `distinct_id`.[^2] In the browser, `mixpanel.get_property("$device_id")` returns the device ID; the SDK uses the same call itself.[^8] See [server-side collection](doc:mixpanel/setup/server-side).
