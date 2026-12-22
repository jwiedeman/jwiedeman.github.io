---
title: "Debug mode"
group: "Testing"
order: 2
summary: "What debug and test modes do in each tool, which of them put test data in your live reports, and why the debug view can stay empty."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting
    quotes:
      - "Google Analytics excludes them from standard reports when the Developer Traffic data filter is active"
      - "Remove debug_mode before you send production traffic."
      - "Admin > Data collection and modification > Data filters"
      - "or \"debug_mode\": 1 appear in DebugView"
      - "Realtime reports and DebugView display events within seconds or minutes"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/using-the-api
    quotes:
      - "are not dropped. They flow into Events Manager and are used for targeting and ads measurement purposes."
      - "You need to remove it when sending your production payload."
  - url: https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
    quotes:
      - "enable debug log in console"
      - "you can enable debug mode directly from the console by calling mixpanel.set_config({debug:true})"
  - url: https://docs.mixpanel.com/docs/tracking-best-practices/debugging
    quotes:
      - "create a separate development Mixpanel project to validate your event data"
      - "This ensures that your testing data does not contaminate your production environment."
      - "Events sent to the wrong host will not be ingested in your Mixpanel project."
  - url: https://matomo.org/faq/tag-manager/preview-debug/
    quotes:
      - "Preview / Debug mode is enabled only for the browser that started the session."
      - "This preview container is automatically updated each time you save a change"
      - "append ?mtmPreviewMode=0"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/validating-events
    quotes:
      - "Events sent to the validation server do not appear in reports."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot
    quotes:
      - "Tags will only fire after the user has granted the required consent."
      - "Some browser extensions can block Google Analytics scripts from running."
      - "Ensure the Measurement ID in your"
      - "To enable debug mode for your session in gtag.js, pass 'debug_mode': true"
---

"Debug mode" means a different thing in each tool. In some it prints messages in the browser console, in some it marks an event so that you can watch it arrive, and in some it loads an unpublished version of your tags. Before you test, find out which one you have, because most of them still send real data.

## What each one does, and whether it counts

| Tool | What it does | Does the test data count? |
|---|---|---|
| Google Analytics `debug_mode` | Shows the event in DebugView | Yes, unless the Developer Traffic data filter is active[^1] |
| Google's validation address for server events | Checks the payload and reports errors | No[^6] |
| Meta `test_event_code` (Conversions API) | Shows the event in the Test Events tool | Yes. Meta uses it for targeting and ad measurement[^2] |
| Mixpanel `debug: true` | Writes a log to the browser console[^3] | Yes. Mixpanel's advice is to use a separate project[^4] |
| Matomo Tag Manager preview | Loads the draft container in the browser that started the session[^5] | Yes, if the draft's tags send to your live site |

Google Tag Manager's preview works along the same lines as Matomo's and has [its own page](doc:google-tag-manager/use/preview).

The Meta row surprises people. A test purchase of 10,000 sent with a test code is a purchase as far as your campaigns are concerned. Use small, plausible values.

## Keep test data apart

The clean solution is a second destination: another property, dataset, project or site ID that only your staging site uses. Mixpanel recommends a separate development project so that tests do not contaminate production.[^4] Choose the ID by hostname, in one place, so that nobody has to remember to switch it back. [Separating test data](doc:concepts/tracking/qa-environments) covers the options.

A filter is the second choice. It has to be active before the test: a [Google Analytics filter](doc:google-analytics/setup/filter-traffic), for one, works on data as it arrives.

## The debug view is empty

Work through these in order:

1. **Is the request leaving the browser?** Look in the Network tab. If it is not there, debug mode is not the problem. Go to [events not firing](doc:concepts/tracking/events-not-firing).
2. **Is an extension blocking it?** Google names ad blockers and privacy extensions as a cause.[^7] Use a clean browser profile.
3. **Did you answer the consent banner?** A tag that waits for consent stays silent until you accept.[^7] A new private window resets that choice each time.
4. **Is it the right account?** Compare the ID in the request with the property or project you have open.[^7] For Mixpanel, check the region too: events sent to the wrong regional host are not stored.[^4]
5. **Is debug mode on?** DebugView shows events that carry `debug_mode`.[^1] Pass `debug_mode: true` in the tag's configuration,[^7] or [connect Tag Assistant](doc:google-analytics/troubleshoot/debugging#3-does-ga4-receive-it).
6. **Did you wait?** Google's Realtime report and DebugView take seconds to minutes.[^1]

## Debug mode that was left on

In Google Analytics this is a silent fault. If `debug_mode` stays in the code of the live site and the Developer Traffic filter is active, real visitors are excluded from standard reports while DebugView looks healthy.[^1] Remove the parameter; setting it to `false` [does not turn it off](doc:google-analytics/troubleshoot/debugging#3-does-ga4-receive-it). The filters are under **Admin → Data collection and modification → Data filters**.[^1]

For Meta, take `test_event_code` out of the production payload.[^2] Read it from an environment variable that production does not have, and it cannot be released by accident.

A preview session can also outlast the test. If a site behaves differently for you than for everyone else, end the session or use a private window. In Matomo, adding `?mtmPreviewMode=0` to the address (`&mtmPreviewMode=0` if it already has parameters) loads the published container.[^5]

## It works in debug mode only

Then the difference is not the tag. Usually the change was never published, or the page or script is cached, or your testing browser had given consent. Load the live page in a private window with no debug tool attached, and [validate the request itself](doc:concepts/tracking/tag-validation).
