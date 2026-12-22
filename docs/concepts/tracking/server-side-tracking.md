---
title: "Server-side tracking"
group: "Collection methods"
order: 1
terms: ["server-side tracking", "server-side tagging"]
summary: "Two different setups share this name. What each one fixes, what it loses, and how to avoid counting a conversion twice."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/intro
    quotes:
      - "only you have access to the data in the server until you choose to send it elsewhere"
      - "a server container doesn't run in the user's browser or on their"
      - "The server receives web requests from the user's device and transforms those requests into events."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/consent-mode
    quotes:
      - "Server-side tagging with Consent Mode requires a web container to collect consent"
      - "The Google tag sends the user's preferences to the server container"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website"
      - "ITP detects third-party CNAME cloaking and third-party IP address cloaking requests and caps the expiry of any cookies set in the HTTP response to 7 days."
  - url: https://plausible.io/docs/events-api
    quotes:
      - "If you forward a server, hosting provider, or CDN IP address instead of the actual visitor IP, Plausible's bot filtering will drop the event."
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/server-event
    quotes:
      - "is required for website events shared using the Conversions API"
      - "can be up to 7 days before you send an event to Facebook"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events
    quotes:
      - "We determine if events are identical based on their ID and name."
      - "we recommend that advertisers implement the Conversions API alongside their Meta Pixel"
      - "from the Meta Pixel must match the `event_id` in the corresponding event coming from the Conversions API"
      - "events are only deduplicated if they are received within 48 hours of when we receive the first event with a given event_id"
      - "If you send us two consecutive server events with the same information, we do not discard either."
  - url: https://www.legislation.gov.uk/eudr/2002/58/article/5
    quotes:
      - "the storing of information, or the gaining of access to information already stored, in the terminal equipment of a subscriber or user"
      - "only allowed on condition that the subscriber or user concerned has given his or her consent"
---

"Server-side tracking" is used for two setups that solve different problems. Decide which one you need before anyone quotes you a price.

| | Relay | Direct from your systems |
|---|---|---|
| Path | The browser sends events to a server you run, which passes them on | Your shop, CRM or billing system sends events itself |
| Often called | Server-side tagging, tagging server | Conversions API, [Measurement Protocol](doc:concepts/tracking/measurement-protocol) |
| Good for | Controlling what each vendor receives | Conversions the browser misses or never sees |
| Still depends on the browser | Completely | Only for the visitor's identity |

A relay cannot recover an event that the browser never sent. If purchases go missing because customers close the tab before the thank-you page loads, you need the second setup.

## What a relay gives you

With tags in the page, each vendor's script reads what it likes. With a relay, the data reaches only your server until you send it on,[^1] so you can remove an email address from a URL or withhold an IP address. You can also add things that should not be in page code, such as profit margin.

The page gets faster only if you then delete the vendors' own scripts. Leave them in place and visitors download the same code as before, plus one more request.

[Server-side tagging in Google Tag Manager](doc:google-tag-manager/setup/server-side) covers hosting, cost and setup.

## Cookies last longer, within limits

Safari deletes cookies written by JavaScript after 7 days without interaction with the site. A cookie set by your server in its response avoids that rule. But if the tracking address only points at another company, through a CNAME record or an IP address that Safari takes to be a third party's, those cookies are capped at 7 days as well.[^3] Serve the endpoint from the same servers as the site if you can.

## It does not replace consent

The EU's cookie rule, Article 5(3) of the ePrivacy Directive, asks for consent before storing information on a visitor's device or reading what is already there, with narrow exceptions.[^7] It does not ask which server receives the result, so moving the vendor call off the page changes nothing. [The directive's page](doc:concepts/compliance/eprivacy-directive) lists the exceptions.

In practice, the banner's answer must travel with each event, and your server must act on it. Google's server container still relies on a web container to collect the choice, and on the tag to pass it along.[^2] For a direct setup, store the consent state with the order, because a nightly job cannot ask.

## Send the visitor's details, not the server's

A request from your server carries your server's IP address and software name. Unless you pass on the visitor's, location and device reports describe your data center, or the event is thrown out. Plausible drops events that arrive with a hosting provider's address.[^4] Meta requires the page address for website events, and accepts them up to 7 days after they happened.[^5]

For a direct setup, save these with the order at checkout: the tool's visitor and session IDs, any ad click ID, the page address, the IP address and browser string where you are allowed to keep them, and the consent state.

## Count each conversion once

Meta recommends sending conversions from both browser and server.[^6] That only works if both copies carry the same event ID. In Meta's case the event name must match too, and the second copy has to arrive within 48 hours. Two identical events that both come from the server are both counted.[^6]

Use the order number as the ID, not a random value made separately on each side. Then check every vendor: one that has no such ID needs a single source, browser or server, for each event. [Meta deduplication](doc:meta-ads/setup/deduplication) has the details for that platform.

## Watch it

A broken browser tag affects one page. A stopped relay affects every tool behind it, and the site still looks fine. Set an alarm on the number of events your server receives and on the errors that vendors return, and compare the day's orders with the day's purchase events in each tool.

## When not to bother

For a site with one analytics tool and one ad pixel, a relay is a server to pay for and update, and it adds a second place to look when numbers drop. Start with the direct setup for purchases or leads, where the gain can be measured against your own records.
