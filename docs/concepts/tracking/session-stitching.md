---
title: "Session stitching"
group: "Identity and attribution"
order: 4
summary: "What makes one visit count as two: each tool's timeout and midnight rules, lost cookies, and server events sent without a session ID."
status: proven
checked: 2026-12-22
sources:
  - url: https://matomo.org/faq/general/faq_36/
    quotes:
      - "A visitor performs an action more than 30 minutes after their last tracked interaction."
      - "If a visitor remains active across midnight, Matomo records a new visit for the new day"
      - "A visitor arrives through a new campaign source"
      - "If Matomo cookies are blocked, cleared, or unavailable, Matomo may create a new visit even if the visitor's activity continues."
  - url: https://experienceleague.adobe.com/en/docs/analytics/components/metrics/visits
    quotes:
      - "If more than 30 minutes lapse between hits, a new visit begins."
      - "for more than 12 hours, a new visit automatically starts"
      - "a new visit is counted after 2500 image requests"
      - "more than 100 hits that occur in the first 100 seconds of the visit, the visit automatically ends"
      - "showing a single visit for the project date range"
      - "Visit timeout for standard report suites cannot exceed 30 minutes, so you can only shorten it."
  - url: https://docs.mixpanel.com/docs/features/sessions
    quotes:
      - "The default length is 30 minutes."
      - "Sessions are reset every 24 hours at midnight (according to your project timezone)"
      - "Mixpanel computes sessions automatically from the events you send us."
      - "an event that is not excluded from your Sessions Settings"
  - url: https://posthog.com/docs/data/sessions
    quotes:
      - "there's no activity for 30 minutes or the session has reached the maximum session duration of 24 hours"
      - "Events captured from the same user, browser, and device get the same $session_id"
  - url: https://amplitude.com/docs/data/sources/instrument-track-sessions
    quotes:
      - "Web sessions time out after 30 minutes by default."
      - "sends no events for at least five minutes"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events
    quotes:
      - "Don't generate a synthetic session_id parameter on your server."
      - "send the request with the matching session_id within 24 hours of the session start"
      - "might not populate session attribution dimensions such as source, medium, and landing page"
  - url: https://amplitude.com/docs/data/sources/instrument-track-unique-users
    quotes:
      - "Passing only the device ID preserves anonymous identity but doesn't maintain session continuity."
  - url: https://matomo.org/faq/how-to/how-are-requests-with-a-user-id-tracked/
    quotes:
      - "As a result, the visits log splits for each ID."
---

A session is not something the browser reports. Each analytics tool builds it by grouping events from one visitor ID until a rule says the visit is over. When one visit shows up as two, either a rule ended it as designed or the ID changed partway. Check the rules first, because no code change will fix those.

## The rules that end a session

| Tool | Inactivity | Other endings |
|---|---|---|
| Matomo | 30 minutes | Midnight in the site's time zone, or arrival from a new campaign[^1] |
| Adobe Analytics | 30 minutes | 12 hours of steady activity, 2,500 hits, or more than 100 hits in the first 100 seconds. A visit across midnight counts once in the total[^2] |
| Mixpanel | 30 minutes | Midnight in the project's time zone[^3] |
| PostHog | 30 minutes | 24 hours[^4] |
| Amplitude | 30 minutes on the web, 5 minutes after an app goes to the background[^5] | |

The rules for Google Analytics are in [session metrics](doc:google-analytics/reference/metrics#sessions). These differences alone mean that two tools on the same page will not report the same number of sessions, with nothing broken in either.

The time limit counts from the last event, not from when the person stopped reading. Someone who spends 35 minutes on a long article or a video that sends no events starts a new session with the next click. Raise the timeout if your content works that way. In Adobe a standard report suite can only go lower than 30 minutes, not higher.[^2] Changing the timeout breaks comparison with earlier months, so note the date.

## When the ID changes partway

| Cause | How it shows | Fix |
|---|---|---|
| The visitor moves to another of your domains | Your first site is the source of the second session | [Cross-domain tracking](doc:concepts/tracking/cross-domain-tracking). In Amplitude, pass the session ID too; the device ID alone does not continue the session[^7] |
| Cookies are blocked or cleared | Many visits of one page each. Matomo may open a new visit although the person is still there[^1] | None that respects the visitor's choice |
| The cookie banner is accepted on the second page | The landing page and its source are missing | Load the tag once consent is given, without waiting for the next page |
| The visitor logs in | In Matomo, the visit can split between the anonymous ID and the user ID[^8] | See [user IDs](doc:concepts/tracking/user-id-tracking) |
| Pages carry different tags or property IDs | Whole sections of the site never share a session with the rest | One tag configuration on every template |

## Events sent from your server

A purchase or refund sent by a server has no browser cookie, so the tool cannot tell which visit it belongs to unless you say so. In Google Analytics, read the client ID and session ID in the browser, store them with the order, and send both with the server event within 24 hours of the session's start.[^6]

Do not invent a session ID on the server. Google warns that this creates a separate session without a source, medium or landing page.[^6] The report then shows revenue from nowhere while the visit that earned it seems to have bought nothing.

Mixpanel works out sessions from the events themselves.[^3] A nightly job that sends an event under each user's ID can therefore create a session in which nobody was present. Exclude such events in the project's session settings.[^3]

## Find where it splits

1. Open the site in a clean browser profile through a link with test campaign parameters.
2. Walk the route that looks wrong, such as product, checkout, payment and thank-you page.
3. On each page, write down the tool's visitor ID and session ID from its cookie or its requests.
4. The first page where either value changes is the fault. If neither changes, one of the rules above ended the session.

If the split happens on return from a payment page, the referrer may be the cause: see [payment pages that take the credit](doc:concepts/tracking/attribution-issues#payment-pages-that-take-the-credit).

Fixes do not rejoin sessions that were already split. When the history matters, count users or orders instead, which depend less on where a session ends.
