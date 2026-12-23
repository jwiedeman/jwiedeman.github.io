---
title: Common problems
summary: How to find out why Mixpanel events are missing, doubled, credited to the wrong person or changing after the fact.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/tracking-best-practices/debugging
    quotes:
      - 'Open your browser''s developer console and navigate to the Network > Fetch/XHR tab.'
      - 'check that the "token" in the data payload matches the token in your Project Settings'
      - 'you can use mixpanel.get_distinct_id to return your own distinct_id'
      - 'Events sent to the wrong host will not be ingested in your Mixpanel project.'
      - 'Verify that your Content Security Policy allows connections to all required Mixpanel domains.'
      - 'report dropdown menus hide events that have not been fired within the last 30 days'
      - 'you can also search for it by typing the name in the dropdown menu (case sensitive)'
      - 'Click Refresh to refresh the cache of property names and values for that dropdown.'
      - 'Mixpanel is CaSe Sensitive'
      - 'You can also check if you have imported data or if data was ingested later by breaking down a report by the property mp_processing_time_ms.'
      - 'you can check if any user properties have been used in the report as they change over time'
  - url: https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
    quotes:
      - 'calling mixpanel.set_config({debug:true});'
      - 'If you implemented using the HTML snippet, the mixpanel object is globally accessible'
      - 'Returns true if the user has explicitly opted in with opt_in_tracking().'
      - 'Also returns true if the browser''s Do Not Track setting is on'
      - 'Events with timestamps older than 5 days will not be ingested.'
      - 'route events from Mixpanel''s SDKs via a proxy in your own domain, which can reduce the likelihood of ad-blockers impacting your tracking'
  - url: https://github.com/mixpanel/mixpanel-js/blob/master/src/mixpanel-core.js
    quotes:
      - "'api_host': 'https://api-js.mixpanel.com'"
      - 'This function will wait up to 300 ms for the Mixpanel'
      - 'Before page closes or hides (user tabs away etc), attempt to flush any events'
      - 'Whether to bypass batching/queueing and send track request immediately.'
      - 'The Mixpanel library has already been downloaded at least once.'
  - url: https://docs.mixpanel.com/docs/data-governance/lexicon
    quotes:
      - 'Hidden events will be excluded from your query results.'
  - url: https://docs.mixpanel.com/docs/tracking-best-practices/bot-traffic
    quotes:
      - 'By default, the following bots are filtered out by the Mixpanel JavaScript library'
      - 'Mixpanel drops events whose Actor Type is bot at ingestion'
      - 'Only project Owners can turn it on.'
  - url: https://docs.mixpanel.com/reference/event-deduplication
    quotes:
      - 'If all four of these properties are identical across two or more events, Mixpanel considers them duplicates'
  - url: https://docs.mixpanel.com/docs/tracking-methods/id-management/identifying-users-simplified
    quotes:
      - 'Send at least one event after the .identify() call. This is necessary to get the $user_id and $device_id to merge.'
      - 'Each $device_id can be mapped to only one $user_id.'
      - 'Call .reset() when a user logs out.'
      - 'It may take up to 24 hours for this mapping to propagate'
      - 'you cannot merge 2 $user_ids or change a $user_id'
  - url: https://docs.mixpanel.com/docs/data-structure/property-reference/reserved-properties
    quotes:
      - 'Set to errAnonDistinctIdAssignedAlready when an event''s $device_id is already mapped to a different $user_id'
  - url: https://docs.mixpanel.com/docs/pricing
    quotes:
      - 'Organization Settings > Plan Details & Billing > Data Usage'
      - 'querying is paused once you go over the Free plan''s monthly event limit'
      - 'old events will be included in billing tallies since they''re calculated based on ingestion time'
order: 1
---

## Find the fault first

1. Turn on debug mode: add `debug: true` to `init`, or, if you installed with the snippet, run `mixpanel.set_config({debug: true})` in the browser console. The console commands on this page need the snippet, because only it makes `mixpanel` a global object.[^2]
2. Open the Network tab, trigger the event and look for a request to Mixpanel. Web SDK requests for US projects go to `api-js.mixpanel.com`.[^3] Check that the `token` in the request is your project's.[^1]
3. In Mixpanel, open **Data → Events** and search for your own ID. `mixpanel.get_distinct_id()` in the console prints it.[^1]

If the request never leaves, the fault is on your page. If it leaves but does not show in Events, suspect the token, the region or Lexicon.

## No events at all

| Cause | What to do |
|---|---|
| Wrong token | Compare the request with [[fact:mixpanel#token_path]] |
| EU or India project, US host | The events are not stored.[^1] Set the [API host](doc:mixpanel/setup/install#3-set-the-api-host-for-eu-and-india-projects) |
| Opted out, no consent yet, or Do Not Track | Run `mixpanel.has_opted_out_tracking()`. It returns true for Do Not Track as well. If you use `consent_mode`, also run `mixpanel.has_opted_in_tracking()`, which is true only after an explicit opt-in.[^2] See [consent](doc:mixpanel/setup/consent) |
| Ad blocker | Try a clean browser profile. A [proxy](doc:mixpanel/setup/server-side#other-routes-in) reduces the loss[^2] |
| Content Security Policy | The console names the blocked address. Allow the Mixpanel domains[^1] |
| Bot filtering | The SDK ignores some known bots, such as Googlebot. A project Owner may also have turned on **Drop bot traffic** in Data Rules, which discards whatever Mixpanel classifies as a bot[^5] |
| Reports will not run | A Free plan over its monthly limit pauses queries. Events are still collected[^9] |

## Some events missing

- **Hidden in Lexicon.** Hidden events are stored but left out of query results.[^4] [Hiding or blocking](doc:mixpanel/setup/track-events#hiding-or-blocking-an-event-later) explains the difference.
- **Old timestamps.** The SDK and `/track` refuse events more than [[fact:mixpanel#track_window]] old.[^2] Use `/import`.
- **Not in the menu.** Menus leave out events not seen for 30 days; type the exact name to find one. New properties can lag: type anything in the search box and click **Refresh**.[^1]
- **Wrong case.** `Signup` and `signUp` are different events.[^1]
- **The page closed first.** The SDK queues events and tries to send what is left when the page closes. For a link that leaves your site, use `track_links()`, which waits up to 300 ms, or pass `{send_immediately: true}` to `track()`.[^3]

## Every event counted twice

Either your code calls `track()` twice, or two copies of the SDK are running, such as the npm package in your app and a snippet in a tag manager. The two events have different `$insert_id` values, so Mixpanel cannot tell they are the same.[^6] Remove one. Two snippets are not the cause: the second stops itself and logs that the library "has already been downloaded at least once".[^3] For server events, make sure a retry [reuses the same `$insert_id`](doc:mixpanel/setup/server-side#stop-duplicates).

## The wrong number of people

| What you see | Cause and fix |
|---|---|
| The sign-up funnel breaks at log-in | No event was sent after `identify()`.[^7] Send one |
| It breaks only for today's users | The link between device and user can take 24 hours to reach every report.[^7] Wait a day |
| Many people merged into one | `identify()` runs with a shared or fixed value. Use a unique database ID |
| One person counted twice | Web, app and server send different IDs, or the ID was an email that changed. Two user IDs cannot be merged[^7] |
| Events carry `errAnonDistinctIdAssignedAlready` | A second person logged in on a device that already belongs to someone.[^8] Call `reset()` at log-out[^7] |

## Yesterday's numbers changed

Break the report down by `mp_processing_time_ms` to see whether events arrived late or were imported. If the report filters on a user property, the property itself may have changed.[^1]

## The bill jumped

Open **Organization Settings → Plan Details & Billing → Data Usage**.[^9] Common reasons are Autocapture switched on, a loop that sends the same event, bots, or a backfill, which is billed in the month it arrives.[^9] Then [cut the bill](doc:mixpanel/admin/plans#cut-the-bill).
