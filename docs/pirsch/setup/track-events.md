---
title: Events and conversion goals
summary: "Send events with a CSS class, an HTML attribute, a meta tag, pirsch('Name', {meta}) or the API. Conversion goals then count pages or events, and on Plus they can total a value such as revenue."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.pirsch.io/advanced/events
    quotes:
      - "Events are automatically created and added to your dashboard when you send them."
      - "Events count towards your billable monthly page views."
      - "You can send up to 20 metadata key-value pairs"
      - "The metadata key can be up to 100 characters long"
      - "The metadata value can be up to 2000 characters long"
      - "These also count towards the limits."
      - "The downside is that only click events are supported at the moment."
      - "It will be set to click by default."
      - "firing an event immediately on page load can result in duplicate sessions"
      - "By default, an event counts as an interaction, which marks the session as not bounced."
      - "You must ensure that no Personally Identifiable Information (PII) is sent within a metadata field."
      - "Events are ignored on localhost and printed to the console instead."
      - "Note that you can only use string values."
      - "200 milliseconds should be fine in most cases."
  - url: https://docs.pirsch.io/api-sdks/api-v1
    quotes:
      - "POST https://api.pirsch.io/api/v1/event"
      - "event_meta is a single dimension object of string values."
  - url: https://docs.pirsch.io/advanced/outbound-links
    quotes:
      - "The event will be tracked as non-interactive."
  - url: https://docs.pirsch.io/advanced/segmentation-tags
    quotes:
      - "If you do not have a Pirsch Plus subscription, tags will be dropped."
  - url: https://docs.pirsch.io/advanced/conversion-goals
    quotes:
      - "You can also manage goals on the conversion goals settings page (Settings > Goals)."
      - "A goal must either have a path pattern, an event, or both."
      - "but not /blog/article/first"
      - "Matches all pages below /blog, like /blog/article and /blog/article/first."
      - "with one or more parts in between"
      - "Custom metrics are a Pirsch Plus feature."
      - "Custom metrics help you track the total and average for a metadata field."
      - "The type is set to decimal because we use decimal places for the amount."
      - "If you leave them empty, the goal will measure the number of visitors and conversion rate indefinitely."
      - "To automatically delete the goal and receive a notification once"
  - url: https://docs.pirsch.io/advanced/funnels
    quotes:
      - "Funnels are a Pirsch Plus feature."
      - "You can define up to eight steps"
      - "Each step in the funnel only considers visitors from the previous step"
      - "A step only counts if it's the very next page view or event after the previous step."
order: 3
---

An event appears on the dashboard once you send it; there is nothing to register first. Each one counts toward your monthly page views.[^1]

## Send an event

| Method | Example | Fires on |
|---|---|---|
| CSS classes | `class="pirsch-event=Sign+up pirsch-meta-plan=Pro"` | Click |
| HTML attributes | `data-pirsch-event="Sign up" data-pirsch-meta-plan="Pro"` | Click |
| Meta tag in the head | `<meta name="pirsch-event" data-pirsch-selector=".cta" data-pirsch-event="Sign up">` | Click, or the event in `data-pirsch-trigger` |
| JavaScript | `pirsch("Sign up", { meta: { plan: "Pro" } })` | Whenever you call it |
| Server | `POST /api/v1/event`[^2] | Whenever you call it |

The first two are for clicks only.[^1] Use classes in a site builder that does not let you add attributes; a `+` becomes a space. The server call takes the same visitor fields as a [page view](doc:pirsch/setup/server-side), plus `event_name` and `event_meta`.[^2]

```js
document.getElementById('signup').addEventListener('click', () => {
  pirsch('Sign up', { meta: { plan: 'Pro' } });
});
```

These samples follow Pirsch's documentation; we did not run them.

## Rules that catch people out

- An event can carry 20 metadata pairs, with keys up to 100 characters and values up to 2,000. [Tags](https://docs.pirsch.io/advanced/segmentation-tags) on the script are attached to every event and count toward the 20.[^1] Tags need the Plus plan and are dropped without it.[^4]
- Metadata must not contain personal data, such as names or email addresses.[^1] Watch out for form fields: the form example in Pirsch's own guide sends the text a visitor typed.
- An event marks the session as not bounced. Add `non_interactive: true` for things the visitor did not choose to do.[^1] The automatic outbound-link events are already non-interactive.[^3]
- An event sent at the moment the page loads can create a second session. Wait about 200 milliseconds, or attach the data to the page view as a tag.[^1]
- On `localhost`, events go to the browser console and not to Pirsch.[^1]
- Pirsch's guide says metadata values must be strings, though its own examples pass numbers.[^1] For the API, send strings.[^2]

## Conversion goals

Create a goal with the plus icon on the **Conversion Goals** panel or under **Settings → Goals**. It needs a name and a path pattern, an event, or both.[^5]

| Pattern | Matches |
|---|---|
| `/thanks` | Exactly that page |
| `/blog/*` | `/blog/article`, but not `/blog/article/first` |
| `/blog/**` | Everything below `/blog` |
| `/blog/**/first` | Pages below `/blog` that end in `/first`, with one or more parts between |

A goal can have a target. When it is reached, Pirsch can notify you and delete the goal; each has its own checkbox. Without a target, the goal runs for good.[^5]

## Revenue

On Plus, a goal can add up and average a number from the metadata.[^5] Send the amount with the sale:

```js
pirsch('Sale', { meta: { currency: 'USD', amount: 99.42 } });
```

Then create a goal for the event *Sale*, filter it to one currency, and add a custom metric of type decimal on `amount`.[^5] Make one goal per currency, since adding dollars to euros gives a meaningless total. We found no order ID option in Pirsch's documentation for removing duplicates, so make sure that reloading the thank-you page does not send the sale again.

## Funnels

Funnels also need Plus. A funnel has up to eight steps, each a page, pattern, event or other filter, and counts only the visitors who completed the step before.[^6] Pages visited between two steps are ignored unless you turn on **Steps Must Follow Directly**.[^6]
