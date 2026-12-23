---
title: "Event tracking"
group: "Start here"
order: 3
summary: "How to decide what to record, what to call it, and whether to capture it automatically, through a tag manager or in code."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/data-structure/events-and-properties
    quotes:
      - "use event properties to provide context or details about an event, instead of creating different events to capture similar actions"
      - "Mixpanel strings are case-sensitive"
      - "adopting snake_case for your event and property names tend to be more robust"
      - "Each event can have up to 255 properties. Event property names/values can be at most 255 characters in length"
      - "We have a soft limit of 5000 distinct event names."
      - "those event names will not be indexed and will not appear in our autocomplete menus"
      - "it will factor into your pricing"
  - url: https://segment.com/academy/collecting-data/naming-conventions-for-clean-data/
    quotes:
      - "One other practice to avoid is dynamically creating new events with unique variables."
      - "We like Proper Case for events and snake_case for properties."
      - "First, choose your objects"
      - "You can use any order of actions and objects, and any type of casing."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/events
    quotes:
      - "Collected by default when you set up the Google Analytics tag on your site or app."
      - "Collected automatically when enhanced measurement is enabled in the Google Analytics UI."
      - "Standardized events for different business verticals (e.g., retail, travel, games) that unlock prebuilt reporting panels."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events
    quotes:
      - "Event names must be 40 characters or fewer, can only contain alphanumeric characters and underscores, and must start with an alphabetic character."
      - "Events can have a maximum of 25 parameters."
  - url: https://developers.facebook.com/docs/meta-pixel/implementation/conversion-tracking
    quotes:
      - "Custom event names must be strings, and cannot exceed 50 characters in length."
      - "are predefined visitor actions that correspond to common, conversion-related activities"
  - url: https://amplitude.com/docs/data/autocapture
    quotes:
      - "no event-by-event instrumentation"
      - "Use precision tracking when you need custom events or properties tied to specific business logic, such as purchases or feature-specific actions."
      - "The two work together, so most teams run both."
      - "to ensure you don't pay for low-value user"
  - url: https://amplitude.com/docs/data/visual-labeling
    quotes:
      - "work retroactively against all Autocapture data"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events
    quotes:
      - "We determine if events are identical based on their **ID** and **name**."
      - "Does not deduplicate events when only using one event source, that is browser-only or server-only."
      - "events are only deduplicated if they are received within 48 hours"
      - "If you send us two consecutive browser events with the same information, we do not discard either."
  - url: https://segment.com/docs/protocols/tracking-plan/create/
    quotes:
      - "A Tracking Plan is a data spec outlining the events and properties you intend to collect"
      - "start with the key metrics that drive value for your business"
---

An event records that something happened: a name, a time, an ID for the visitor, and properties that describe it. Start from the questions you need answered, not from what can be clicked. An event nobody looks at still has to be maintained, and in tools such as Mixpanel the number of events affects the price.[^1]

## One event, many properties

Record the kind of action as the event and the details as properties. `video_play` with a `video_title` property is right; `video_play_homepage_intro` is not. Mixpanel gives the same advice,[^1] and Segment warns against building event names from variables, because funnels become unusable and bills grow.[^2]

The exception is an action you would treat as different in every report. `signup` and `purchase` are two events, not one `conversion` event with a type.

## Pick a naming rule the strictest tool accepts

| Tool | Rule |
|---|---|
| Google Analytics 4 (server events) | At most 40 characters; letters, digits and underscores only; starts with a letter; 25 parameters per event[^4] |
| Meta Pixel | Custom names up to 50 characters.[^5] Common actions have fixed names such as `Purchase` |
| Mixpanel | Case-sensitive; up to 255 properties, with names and values up to 255 characters; event names beyond 5,000 are not indexed[^1] |
| Segment | No strict rule. Its guide prefers an object and an action, as in `Account Created`[^2] |

Lowercase words joined by underscores (`account_created`) pass all of these, and Mixpanel recommends the style, above all for data you will export to a warehouse.[^1] Which style matters less than having one: `Sign_Up` and `sign_up` are two events in Mixpanel.[^1]

Where the vendor has a predefined name for the action, use it. Google's recommended events unlock ready-made reports,[^3] and Meta's standard events cover the common conversions.[^5] If several tools receive the event, keep your own name in the [data layer](doc:concepts/tracking/data-layers) and translate it in each tag.

## Three ways to capture

| Method | Strength | Weakness |
|---|---|---|
| Automatic | No work per event.[^6] In Amplitude, events defined later also apply to clicks already collected[^7] | Records a click, not what it meant |
| A tag manager listening for clicks and forms | No release of the site needed | Breaks when the page's markup changes |
| Code in the site, on the page or the server | Knows the result, the price and the user | Needs a developer |

Google Analytics collects a few events by default, and enhanced measurement adds others such as scrolls and file downloads.[^3] Amplitude advises using automatic capture for broad coverage and code for purchases and other business logic, and says most teams run both.[^6] Automatic capture adds volume, so check what is billed before turning everything on.

Use code for anything you report to management. A click on "Pay" is not a payment. Fire the event when the server confirms the result, or failed cards and invalid forms count as sales and leads.

## When the browser and the server both send it

Sending an order from both places protects against [ad blockers](doc:concepts/tracking/ad-blocker-impact), but the receiver must be able to see that the two are one. Meta compares the event name and an ID you supply, and only matches copies that arrive within 48 hours.[^8] That pairs a browser event with a server event. Do not count on it when the browser sends both, as a reloaded confirmation page does: Meta describes no such check for IDs, and says its other method, matching on browser or customer ID, keeps both.[^8] See [duplicate events](doc:concepts/tracking/duplicate-events).

## Write a tracking plan

A tracking plan is the list of events and properties you intend to collect. Segment suggests starting from the metrics that matter to the business and working back to the actions behind them.[^9] For each event, note:

- the exact name, and when it fires, in one sentence
- each property, with its type, an example, and whether it is required
- who asked for it and which report uses it
- the consent category it needs

Delete events without a report. Then [test each event](doc:concepts/tracking/tag-validation) before release.

The code differs by product, so it is on each platform's "Track events" page, for example [Google Analytics](doc:google-analytics/setup/track-events), [Google Tag Manager](doc:google-tag-manager/setup/track-events), [Meta](doc:meta-ads/setup/track-events) and [Mixpanel](doc:mixpanel/setup/track-events).
