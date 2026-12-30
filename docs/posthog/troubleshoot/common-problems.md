---
title: Common problems
summary: Symptom, cause and fix for missing events, automated browsers, client rate limiting, people counted twice or merged together, and bills higher than expected.
status: proven
checked: 2026-12-30
sources:
  - url: https://posthog.com/docs/product-analytics/troubleshooting
    quotes:
      - "PostHog can be adblocked, even locally."
      - "event requests never leave the page"
      - "Playwright, Puppeteer, and Selenium all match by default."
      - "it enables reading and writing potentially private data"
      - "navigator.webdriver is true, or the user agent or navigator.userAgentData.brands contains HeadlessChrome"
      - "load your page with ?__posthog_debug=true"
      - "replace \"https://us.i.posthog.com\" (or \"https://eu.i.posthog.com\" if using the EU Cloud) with the URL you copied from webhook.site"
      - "Ensure PostHog is not experiencing an incident by checking the status page"
      - "Another common reason for missing events is that an app has been configured to drop certain or all events."
      - "This limit is separate from your billing limits, and reloading the page doesn't reset it because the SDK stores its count in the browser."
      - "A call inside a render loop or a useEffect that runs repeatedly."
      - "A handler on a frequent browser event, such as scroll, mousemove, or the timeupdate event on a media player."
      - "Older versions could drop events after the device clock moved backward."
      - "Events already dropped cannot be recovered."
      - "It is ok for your project token (starts with phc_) to be public."
      - "Your personal API key (starts with phx_), however, should NOT be public"
      - "allows an average of 10 events per second, with bursts of up to 100"
  - url: https://posthog.com/docs/data/ingestion-warnings
    quotes:
      - "Discarded events still show up in Activity > Live events, which reads the stream before ingestion runs."
      - "PostHog discards events sent in cookieless mode when cookieless tracking is disabled for the project."
      - "so PostHog skipped person processing for those events. The events are still ingested."
      - "These events are ingested and stored, but will not show up in the UI."
      - "PostHog drops events with invalid UUIDs."
      - "PostHog discards events exceeding 1 megabyte in size after processing."
  - url: https://posthog.com/docs/libraries/js
    quotes:
      - "Failing to do so causes silent failures where capture and identify calls never send"
      - "you need to update the version constraint in your package.json file and then reinstall, or run update instead of install"
  - url: https://posthog.com/docs/libraries/js/1.x.x
    quotes:
      - "calling reset() after opt_in_capturing() silently stops capturing"
      - "This means that anonymous users will not be merged once they sign up or login"
  - url: https://posthog.com/docs/product-analytics/identify
    quotes:
      - "We do not allow identifying a user that has already been identified with a different distinct ID."
      - "Merging users with $merge_dangerously is irreversible and has no safeguards!"
      - "there is no guarantee as to how past events will be treated"
  - url: https://posthog.com/tutorials/cross-domain-tracking
    quotes:
      - "A cookie can't be shared between different domains like posthog.com and hogflix.com."
      - "Use the same project token everywhere."
  - url: https://posthog.com/docs/libraries/js/persistence
    quotes:
      - "the stale localStorage value wins"
      - "The SDK enables it by default with defaults: '2026-08-29' or later"
  - url: https://posthog.com/docs/product-analytics/cutting-costs
    quotes:
      - "compare your $set and $pageview counts in a trends insight"
      - "Setting person properties on an anonymous user turns all of that user's later events into identified events."
      - "Create a dashboard with the PostHog billable usage template"
  - url: https://posthog.com/docs/data/anonymous-vs-identified-events
    quotes:
      - "PostHog's backend SDKs and API capture identified events by default."
  - url: https://posthog.com/docs/product-analytics/group-analytics
    quotes:
      - "billing applies to all identified events in your project, not just events with group properties attached"
  - url: https://posthog.com/docs/billing/spike-detection
    quotes:
      - "Spike detection emails are sent only to customers that don't have an account owner assigned to them."
      - "If an email was sent in the past 7 days, no new spike detection email will be sent"
  - url: https://posthog.com/docs/billing/limits-alerts
    quotes:
      - "Once you exceed the billing limit you set and any grace period ends, your additional data is lost forever."
  - url: https://posthog.com/pricing
    quotes:
      - "On the free plan, any additional events are permanently dropped"
  - url: https://posthog.com/docs/privacy/data-collection
    quotes:
      - "A common mistake is wrapping the PostHog snippet (or <script> tag) so that it only runs after consent is given."
  - url: https://posthog.com/docs/data/timestamps
    quotes:
      - "A timestamp more than 23 hours in the future is still replaced with the time PostHog received it."
order: 1
---

## Events do not appear

Open the browser's Network tab, load a page and look for requests to `us.i.posthog.com`, `eu.i.posthog.com` or your proxy.

**No request leaves the browser:**

| Cause | Fix |
|---|---|
| Ad blocker | Turn it off to test. In production, use a [reverse proxy](doc:posthog/setup/server-side#reverse-proxy)[^1] |
| Automated browser. The SDK drops every event from Playwright, Puppeteer, Selenium and headless Chrome, while everything else seems to work | Add `?__posthog_debug=true` to the address and look for "likely bot" in the console[^1] |
| Content Security Policy blocks the calls without any PostHog error | Allow PostHog in [`connect-src`](doc:posthog/setup/install#content-security-policy)[^3] |
| Opted out. `reset()` after opt-in returns the visitor to opted out | Call `reset()` first, then opt in[^4] |
| The consent tool blocks the script itself | Load it for everyone and [switch it with the opt-in calls](doc:posthog/setup/consent)[^14] |

**Requests succeed, but reports are empty:**

| Cause | Fix |
|---|---|
| Wrong region or token | Compare both with your project settings |
| Cookieless mode is on in code but off in the project. The events *do* show in the live view, then vanish | Turn on cookieless tracking in the project[^2] |
| A transformation drops them | Turn transformations off one at a time[^1] |
| The event is over 1 MB or has an invalid `uuid` | Send less, or let the SDK make the ID[^2] |
| The timestamp is more than 23 hours ahead | Fix the clock. One PostHog page says such events are stored but hidden,[^2] another that they get the time of receipt[^15] |
| A billing limit or the free allowance ran out | Raise the limit. What was dropped is gone[^12][^13] |

PostHog's **ingestion warnings** name most causes in the second table. If nothing explains it, check PostHog's status page for an outage, then point `api_host` at a request catcher such as webhook.site for a minute to see what the SDK really sends.[^1] Use test data for that, because the site is a third party.

If events arrive but the person's properties stop updating, one distinct ID is probably sending far too many events. PostHog then keeps the events but skips the profile.[^2]

## "This capture call is ignored due to client rate limiting"

The browser SDK allows an average of 10 events a second, with bursts of 100, and drops the rest for good.[^1] Reloading does not clear the count.[^1] Look for:

- `capture()` in a render loop or a `useEffect` that keeps running
- a listener added on every render and never removed
- a handler on `scroll`, `mousemove` or a video's `timeupdate`

Send one summary event instead. If you see the message at low volume, update `posthog-js`: older versions could misfire after the device clock moved backward.[^1]

## One person split into several

| Cause | Fix |
|---|---|
| Two separate domains | The cookie is not shared.[^6] [Pass the ID in the link](doc:posthog/setup/user-id#across-domains-and-apps) |
| Two subdomains, with an old tab still using the anonymous ID | Set `defaults` to `2026-08-29` or later, so the shared cookie wins[^7] |
| The server sends a different ID from the browser | Use the same database ID in both |
| `person_profiles: 'never'` | Activity before and after log-in is never joined[^4] |

`$merge_dangerously` can join existing duplicates, but nothing can undo it.[^5] Fix the cause first.

## Several people merged into one

The usual cause is a fixed value passed to `identify()`, or no `reset()` at log-out. PostHog [refuses common placeholders](doc:posthog/setup/user-id#rules-posthog-enforces), but any other shared value gets through. **Split IDs** on the person's page separates them for future events. Past events may stay mixed.[^5]

## The bill is higher than expected

Build a dashboard from the **PostHog billable usage** template to see which events cost money.[^8] Then check:

- **`identify()` with properties on every page load.** If you have about as many `$set` events as page views from logged-in users, this is it.[^8]
- **Person properties set on anonymous visitors.** This turns all their later events into identified ones.[^8]
- **Server events**, which are identified by default.[^9]
- **Group analytics**, which bills every identified event, with a group or not.[^10]

Set a [billing limit](doc:posthog/admin/plans#spending-caps) for each product. Do not rely on PostHog's spike emails: they go only to customers without an account manager, and at most once in seven days.[^11]

## Is the project token safe to expose?

Yes. The project token (`phc_…`) is meant to be public. A personal API key (`phx_…`) can read and change your data and must stay secret.[^1]
