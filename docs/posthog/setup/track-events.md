---
title: "Track custom events"
summary: Send your own events with posthog.capture(), decide what autocapture records, add properties to every event, and tie events to companies with group analytics.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/product-analytics/capture-events
    quotes:
      - "We recommend using a [object] [verb] format for your event names"
      - "For example, project created, user signed up, or invite sent."
  - url: https://posthog.com/docs/data/events
    quotes:
      - "Events starting with $ are PostHog defaults. Events starting with $ai_ are AI Observability events, which are stored and billed differently."
  - url: https://posthog.com/docs/product-analytics/autocapture
    quotes:
      - "Interactions like clicks with a tag like a, button, form, input, select, textarea, label"
      - "Disabling interaction autocapture does not disable navigation autocapture (pageviews and pageleaves)."
      - 'any autocapture event from that element or one of its children will have the property some-key'
      - "Autocapture events can be organized and renamed using actions."
      - "Enabling the autocapture of dead clicks here allows for deeper analysis and is priced as a standard product analytics event."
      - "By setting autocapture: false in the config"
      - "If unset, PostHog ignores .ph-no-autocapture and [data-ph-no-autocapture] by default."
  - url: https://posthog.com/docs/data/actions
    quotes:
      - "Actions are retroactive, meaning they also apply to past events, not only events that happen after the action was created."
      - "All other elements need to be set manually. This is important to remember if you deviate from established HTML practices, such as using a div as a button."
      - "There are three ways to match your elements"
      - "Non-alphanumeric classes (like classes containing -, [], .)"
      - "Recommended: Attribute selectors."
  - url: https://posthog.com/docs/libraries/js/1.x.x
    quotes:
      - "any one function returning null means the event will not be sent"
      - "A list of properties that should never be sent with capture calls."
      - "Known events that require extra care when editing in before_send because core PostHog features depend on them."
      - "posthog.register({ campaign: 'summer_sale' }, 7) // expires in 7 days"
  - url: https://posthog.com/docs/libraries/js/usage
    quotes:
      - "Call register or register_once to include shared metadata on every event from the current browser."
      - "rather than updating the person profile"
  - url: https://posthog.com/docs/data/utm-segmentation
    quotes:
      - "PostHog automatically captures any UTM parameters that are present when a user visits your website."
      - "Initial (first-touch) properties like $initial_utm_source are backfilled when the user is identified."
      - "If a user lands from a campaign anonymously and identifies later, the campaign parameters from that landing won't appear as latest person properties."
      - "adding them to the custom_campaign_params array"
  - url: https://posthog.com/docs/product-analytics/group-analytics
    quotes:
      - "You can have unlimited groups within each group type."
      - "Group analytics is a paid add-on."
      - "Maximum of 5 group types per project"
      - "JavaScript Web SDK: Call posthog.group() once and all session events link to that individual group automatically."
      - "Other SDKs: Pass the group information in the groups parameter for every event you capture."
      - "You must include at least one group property for a group to be visible in the People and groups tab."
      - "You can delete group types, but not individual groups"
  - url: https://posthog.com/docs/data/anonymous-vs-identified-events
    quotes:
      - "To capture identified events, call any of the following functions"
      - "When you call any of these functions, it creates a person profile for the user."
  - url: https://posthog.com/docs/product-analytics/troubleshooting
    quotes:
      - "it allows an average of 10 events per second, with bursts of up to 100"
      - "It's not possible to rename events in PostHog."
  - url: https://github.com/PostHog/posthog-js/blob/main/packages/browser-common/src/utils/autocapture-utils.ts
    quotes:
      - "compStyles.getPropertyValue('cursor') === 'pointer' && event.type === 'click'"
order: 3
---

To send a custom event to PostHog, call `posthog.capture()` with an event name and an object of properties.[^1] Page views and clicks on the web arrive without it.[^3]

## Send an event

```javascript
posthog.capture("plan upgraded", { plan: "pro", billing: "annual" });
```

PostHog suggests names in the form object, then verb: `project created`, `invite sent`.[^1] Settle the names before launch, because an event cannot be renamed later.[^10] Do not start your own names with `$`, which marks PostHog's events, or `$ai_`, which is billed as an AI event.[^2]

The browser SDK drops events above an average of 10 a second, with bursts to 100.[^10] That stops runaway loops, but it also means `capture()` does not belong in a scroll or `timeupdate` handler.

## What autocapture records

Page views, clicks, form changes and submissions arrive with no code. The [event reference](doc:posthog/reference/events) lists each one. Three limits matter in practice:

- **Custom controls can be missed.** Autocapture watches `a`, `button`, `form`, `input`, `select`, `textarea` and `label`.[^3] PostHog's documentation says anything else, such as a `<div>` used as a button, must be tracked by hand.[^4] The SDK's source code is looser: it also records a click on any element whose CSS cursor is `pointer`.[^11] Send your own event for a control that matters.
- **Names come from the page.** You see clicks by their visible text, so a copy change breaks a report. Save important ones as an **action**, which matches by text, URL or CSS selector and also applies to past events.[^4] Match on an attribute such as `[data-attr="signup"]`: that is PostHog's own advice, and class names containing a hyphen are not supported.[^4]
- **Every one is billed.** Dead clicks, for example, are charged as ordinary events.[^3]

To add detail without code, put `data-ph-capture-attribute-product-id="123"` on an element. Clicks on it, or inside it, then carry a `product-id` property.[^3]

To skip an element, give it the class `ph-no-autocapture`. To turn autocapture off, set `autocapture: false`. Page views keep coming, because they have their own setting, `capture_pageview`.[^3]

## Properties on every event

```javascript
posthog.register({ app_version: "4.2.0" });            // added to every event
posthog.register_once({ first_page: location.pathname }); // kept from the first call
```

These are stored in the browser and added to events, not to the person.[^6] Facts about the user belong in [person properties](doc:posthog/setup/user-id#person-properties).

## Campaigns

The SDK reads UTM parameters and ad click IDs from the page address. The first campaign survives until sign-up: it is saved on the person as `$initial_utm_source` and so on. The *latest* campaign does not. If someone arrives from an ad anonymously and signs up later, that ad does not appear in `utm_source` on the person.[^7] For last-touch reports, use the event's own properties, or set the value yourself when you call `identify()`.

Add your own parameters with `custom_campaign_params: ["partner_id"]` in `init`.[^7]

## Companies (group analytics)

```javascript
posthog.group("company", "company_id_123", { name: "Acme" });
```

In the browser, later events in the session belong to that company. In server SDKs you must pass the group with every event.[^8] Include at least one property, or the company does not show up in PostHog.[^8]

- It is a paid add-on that [bills every identified event](doc:posthog/admin/plans#what-analytics-events-cost).
- A project can have five group *types*. The number of companies is not limited, but a single company cannot be deleted.[^8]
- Calling `group()` creates a person profile, so an anonymous visitor's later events become identified.[^9]

## Change or drop events before sending

`before_send` in `init` receives each event. Return it, changed or not, to send it, or `null` to drop it.[^5]

```javascript
before_send: (event) => {
  if (event?.properties?.$current_url) {
    event.properties.$current_url = event.properties.$current_url.split("?")[0];
  }
  return event;
}
```

This removes query strings that may hold tokens or emails. Take care with `$pageview`, `$pageleave`, `$identify`, `$set`, `$groupidentify`, `$create_alias` and `$feature_flag_called`, because other PostHog features depend on them.[^5] For a fixed list of properties, `property_denylist` is simpler.[^5]

The samples on this page follow PostHog's documentation and were not run against a live project.
