---
title: Identify users
summary: Call posthog.identify() with a permanent database ID at sign-up and log-in, and reset() at log-out. It creates a person profile, joins the browser's earlier events to it, and makes later events cost more.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/product-analytics/identify
    quotes:
      - "PostHog automatically assigns them an anonymous ID, stored locally"
      - "This merges the anonymous person into the identified person, linking the two IDs together."
      - "If a user logs out on your frontend, you should call reset() to unlink any future events made on that device with that user."
      - "We strongly recommend you call reset on logout even if you don't expect users to share a computer."
      - "We do not allow identifying a user that has already been identified with a different distinct ID."
      - "Merging users will be refused and an ingestion warning will be logged"
      - "We process the event normally (it will be ingested and show up in the UI)."
      - "[object Object] NaN None none null 0"
      - "anonymous guest distinctid distinct_id id not_authenticated email undefined true false"
      - "Merging users with $merge_dangerously is irreversible and has no safeguards!"
      - "there is no guarantee as to how past events will be treated"
      - 'clicking "Split IDs" in the top right corner'
      - "The alias_id must not have been previously used as the distinct_id argument of an identify() or alias() call."
      - "In this case, call posthog.alias() with the distinct ID from the web."
      - "In this case, call posthog.identify() with the distinct ID from the web so pre-login mobile events stay connected to the web session."
  - url: https://posthog.com/docs/getting-started/identify-users
    quotes:
      - "the loaded callback is a convenient place to call identify"
      - "If two users have the same distinct ID, their data is merged and they are considered one user in PostHog."
  - url: https://posthog.com/docs/data/anonymous-vs-identified-events
    quotes:
      - "If you call identify multiple times with the same data without reloading the page in between, PostHog will ignore the subsequent calls. After a page reload, a repeat call that passes person properties sends a $set event, which is billed as an identified event."
      - "Past events are attributed to the person, but are otherwise unchanged. This means that past events remain billed as anonymous."
      - "All future events are associated with their person profile and are captured and billed as identified events."
      - "anonymous events can be up to 4x cheaper than identified ones"
      - "Create cohorts Use Lifecycle insights Filter on person properties"
      - "they aren't kept on the stored event, so you can't filter, break down, or query events by them"
      - "setPersonPropertiesForFlags() is the exception. It doesn't create a person profile"
      - "there isn't a way to retrieve the person properties from the previously captured anonymous events"
  - url: https://posthog.com/docs/libraries/js/1.x.x
    quotes:
      - "This means that anonymous users will not be merged once they sign up or login, so you lose the ability to create funnels that track users from anonymous to identified."
      - "we will only process persons once you call posthog.identify, posthog.alias, posthog.group, posthog.setPersonProperties, posthog.unsetPersonProperties, posthog.createPersonProfile or posthog.setGroupPropertiesForFlags"
      - "This is stored and stays on until posthog.reset(), so the call and every later event from that user are processed and billed as identified events, even if they never sign in."
      - "person_profiles: 'always' - we will process persons data for all events"
      - "calling reset() after opt_in_capturing() silently stops capturing"
  - url: https://posthog.com/tutorials/cross-domain-tracking
    quotes:
      - "PostHog automatically sets a first-party cookie that works between subdomains"
      - "A cookie can't be shared between different domains like posthog.com and hogflix.com."
      - "You need to pass users' distinct_id and session_id between PostHog initializations to ensure they are connected."
      - "browsers don't send the hash to the server, so the IDs stay out of your server logs"
      - "It doesn't work on localhost or shared hosting domains."
  - url: https://posthog.com/docs/product-analytics/cutting-costs
    quotes:
      - "call identify() without properties on page load, and send person properties only when they change"
  - url: https://posthog.com/docs/libraries/js/usage
    quotes:
      - "Skipping this leaves later activity on that browser attached to the previous user's profile."
order: 4
---

Call `posthog.identify("USER_ID")` when someone signs up or logs in, and `posthog.reset()` when they log out.[^1]

Every event has a `distinct_id`. Before log-in the SDK makes up an anonymous one and keeps it in the browser. `identify()` tells PostHog which real user that browser belongs to, and joins the two IDs.[^1]

## The calls

```javascript
posthog.identify("USER_ID", { email: "person@example.com", plan: "pro" }); // sign-up, log-in
posthog.identify("USER_ID");  // later page loads, already signed in
posthog.reset();              // log-out
```

- **On page load, send the ID without properties.** Within one page, a repeat call with the same data is ignored. After a reload, a call that carries properties sends a `$set` event, billed as identified.[^3] On a multi-page site that can add one paid event for every page view. Send properties only when they change.[^6]
- **The `loaded` callback** in `init` is a good place for the page-load call.[^2]
- **Call `reset()` at log-out**, even if you do not expect shared computers.[^1] Otherwise later activity on that browser is recorded under the last user.[^7] If you use opt-in consent, note that [`reset()` also clears the consent choice](doc:posthog/setup/consent#option-1-track-nothing-until-consent).[^4]
- **Use your permanent database ID**, the same one your servers send. Two users with the same ID become one person.[^2] An email address works until someone changes it.

## Anonymous and identified events

PostHog says anonymous events are up to four times cheaper ([current prices](doc:posthog/admin/plans#what-analytics-events-cost)). In exchange, you cannot build cohorts, use lifecycle reports or filter on person properties with them.[^3]

After `identify()`, later events are identified and billed so. Earlier anonymous events are attached to the person but stay billed as anonymous.[^3]

| `person_profiles` | Effect[^4] |
|---|---|
| `identified_only` (default) | A profile is created only by `identify()` or another call listed below |
| `always` | Every event is identified |
| `never` | No profiles. Activity before and after log-in is never joined |

**The expensive mistake:** `setPersonProperties()`, `unsetPersonProperties()`, `createPersonProfile()`, `group()`, `alias()` and `setGroupPropertiesForFlags()` also create a profile. Call one for an anonymous visitor and all their later events are billed as identified until `reset()`, even if they never sign up.[^4] To target feature flags at anonymous visitors, use `setPersonPropertiesForFlags()`, which creates no profile.[^3]

Switching to `always` later does not recover person data for old anonymous events.[^3]

## Rules PostHog enforces

- **Two identified users are never merged by `identify()`.** If a browser is already identified and you pass a different ID without `reset()`, PostHog stores the event, refuses the merge and logs an ingestion warning.[^1]
- **Placeholders are refused**, among them `null`, `0`, `NaN`, `undefined`, `guest`, `anonymous`, `id`, `email` and `true`.[^1] Any other shared value gets through and merges everyone who has it.
- **`alias()` adds a second ID** to a person, such as a backend ID. The added ID must never have been used in `identify()` or `alias()` before.[^1]
- **`$merge_dangerously`** joins duplicates after a bug. It cannot be undone.[^1]
- **Split IDs**, on the person's page, separates people merged by mistake. It fixes future events, but PostHog does not promise to separate past ones.[^1]

## Across domains and apps

The cookie works across subdomains, but not across different domains, on `localhost`, or between sites on a shared host such as `vercel.app`.[^5] For a second domain, add the distinct ID and session ID to the link, and pass them to `init` as `bootstrap` on arrival. Put them after `#` rather than `?`, so they stay out of server logs.[^5]

From web to a mobile app, put `posthog.get_distinct_id()` in the deep link. The app calls `alias()` with it if the user is already logged in there, or `identify()` with it if not.[^1]

## Person properties

`$set` overwrites a value, and `$set_once` keeps the first one. Neither is stored on the event, so you cannot filter events by them. Filter by the person property instead.[^3]
