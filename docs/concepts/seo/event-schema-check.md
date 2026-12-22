---
title: "Event markup"
group: "Structured data"
order: 6
summary: "Which events qualify for Google's event listings, what the markup needs, and how to handle time zones, cancellations and new dates."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/structured-data/event
    quotes:
      - "Virtual experiences that have no real-world component aren't supported."
      - "Events that require a membership, or invitation prior to purchasing the ticket or attending the event are ineligible"
      - "Each event must accurately describe the event name, start date, and location."
      - "Each event MUST have a unique URL (a leaf page) and markup on that URL."
      - "Don't mark business hours as events"
      - "Specify the timezone by including the UTC or GMT time offset."
      - "Not recommended: \"startDate\": \"2019-07-20T00:00:00\""
      - "If you don't use this field, Google understands the eventStatus to be EventScheduled."
      - "update the eventStatus to EventCancelled"
      - "until you know when the event will take place"
      - "If you add previousStartDate, you must also add the eventStatus property"
      - "add a separate Event element for each performance"
      - "The lowest available price available for your tickets, including service charges and fees."
      - "Spectator events where the primary participants and audience are minors"
      - "Canada English Germany German"
      - "The experience is available in the following regions and languages."
      - "Add the location.address and location.name properties."
      - "check to see if your event publisher is already participating in the event search experience on Google"
  - url: https://developers.google.com/search/updates
    quotes:
      - "Also removed the online event properties."
      - "To be eligible for the event experience on Google, events must be bookable by the general public and held at a physical location."
---

Event markup can put a date, venue and ticket link into Google's event listings. The event must happen at a physical place and be bookable by the general public.[^1] Webinars and other purely virtual events do not qualify. Google removed the online event properties from its documentation in June 2025,[^2] so older samples with `eventAttendanceMode` carry a property you can leave out.

## Check that your event qualifies

These are ruled out:[^1]

- Events that need a membership or an invitation before someone can buy a ticket or attend.
- School events on school premises where the main participants and audience are minors.
- Things that are not events: opening hours, coupons, short-term sales, travel packages.

The listings also exist only in some places. Google names Australia, Brazil, Canada, Germany, India, Latin America, Spain, the United Kingdom and the United States, each with one language.[^1] French-language pages in Canada, for instance, are not covered.

If you sell through a ticketing site, check whether it already sends events to Google.[^1] Your own markup may then add little.

## Give each event its own page

Every event needs its own URL with markup on that page. A calendar page listing many events is the wrong place for it. A festival over several days is one event with a start and an end date; a play with separately ticketed nights is one `Event` for each performance.[^1]

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Riverside Jazz Night",
  "startDate": "2027-06-18T19:30:00-07:00",
  "endDate": "2027-06-18T22:30:00-07:00",
  "location": {
    "@type": "Place",
    "name": "Example Hall",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "100 Example Street",
      "addressLocality": "Portland",
      "addressRegion": "OR",
      "postalCode": "97201",
      "addressCountry": "US"
    }
  },
  "image": ["https://www.example.com/images/jazz-night.jpg"],
  "description": "Three local quartets, with a late set by the house band.",
  "offers": {
    "@type": "Offer",
    "url": "https://www.example.com/events/jazz-night",
    "price": 28.50,
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock"
  }
}
</script>
```

Google requires `name`, `startDate` and `location` with an address; the rest is recommended. `price` is the lowest ticket price with service charges and fees included.[^1] Leave out a fee that is added at checkout and the price is wrong.

## Get the time right

Include the UTC offset for the venue on that date, so summer events in Los Angeles end in `-07:00` and winter ones in `-08:00`. If you do not know the hour, give the date alone. `2027-06-18T00:00:00` means midnight, not "time unknown".[^1] Calendar plugins often produce that for all-day events, or write every time in UTC.

## When plans change

Keep the page and its markup. Google uses the original date and place to recognize the event, so deleting them hides the news from the people who need it.[^1]

| What happened | `eventStatus` | Dates[^1] |
|---|---|---|
| Canceled | `https://schema.org/EventCancelled` | Leave them as they were |
| Postponed, no new date | `https://schema.org/EventPostponed` | Leave the original until you know the new one |
| New date set | `https://schema.org/EventRescheduled` | New date in `startDate` and `endDate`, old one in `previousStartDate`. That property is optional, but if you use it the status is required |

Note the double "l" in `EventCancelled`. Without an `eventStatus`, Google assumes the event is going ahead.[^1]
