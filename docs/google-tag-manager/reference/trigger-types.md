---
title: "Trigger types"
summary: "Every web trigger, the event behind it, its options and its blind spots."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/7679319
    quotes:
      - "The order of precedence for page view triggers is as follows"
      - "The Consent Initialization trigger is used for tags that set or update the user consent state for your site"
      - "Initialization: Designed to fire before all other triggers except Consent Initialization triggers."
      - "Page View: Fires immediately when the web browser begins to load a page."
      - "DOM Ready: Fires after the browser has finished constructing the full page in HTML"
      - "Window Loaded: Fires after the page has fully loaded, including any embedded resources such as images and scripts."
  - url: https://www.simoahava.com/analytics/trigger-guide-google-tag-manager/
    quotes:
      - "DOM Ready - fires the trigger on the gtm.dom event"
      - "Page View - fires the trigger on the gtm.js event"
      - "on the gtm.load event, dispatched once the entire page and all linked resource have completed loading"
      - "fires the trigger on the gtm.click event"
      - "fires the trigger on the gtm.linkClick event"
      - "fires the trigger on the gtm.elementVisibility event"
      - "fires the trigger on the gtm.formSubmit event"
      - "fires the trigger on the gtm.scrollDepth event"
      - "fires the trigger on the gtm.video event"
      - "Custom Event - fires the trigger when an event key is pushed into dataLayer with a custom value."
      - "fires the trigger on the gtm.historyChange event"
      - "fires the trigger on the gtm.pageError event"
      - "Just Links triggers require a click on a link, and Form triggers require a valid browser form submit event. Both need propagation to work."
  - url: https://www.simoahava.com/analytics/consent-settings-google-tag-manager/
    quotes:
      - "The dataLayer event for this trigger type is gtm.init_consent"
      - "The dataLayer event for this trigger type is gtm.init, and in Preview mode it shows up as Initialization."
  - url: https://support.google.com/tagmanager/answer/7679320
    quotes:
      - "Optional for \"Just Links\" triggers: Wait for Tags: Select this option to wait until all tags have fired, or the specified timeout has elapsed."
      - "Check Validation: Only fire tags when the link click is considered a valid action."
      - "Track clicks only on HTML links that use the <a> element"
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "The only exception is the All Elements trigger, which uses the capture phase of the event path."
      - "Any custom server-side validation, suppressing of the submit event, or customized form handling will result in the Form trigger not working."
      - "The History Change trigger listens for the following browser history API events: hashchange, pushState, replaceState and popstate."
  - url: https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/
    quotes:
      - "a form submission, video play, or button click that is embedded on your page via an iframe, Google Tag Manager Preview mode will not capture those events by default"
      - "you must first install the Google Tag Manager container snippet directly into the third-party tool or iframe source"
  - url: https://support.google.com/tagmanager/answer/7679217
    quotes:
      - "allows you to delay the form submission until all the tags that depend upon this trigger have fired or the specified timeout has elapsed"
      - "The \"Check Validation\" option set the trigger to fire only if the form is successfully sent."
  - url: https://support.google.com/tagmanager/answer/7679410
    quotes:
      - "Once per page: The trigger will only fire once per page."
      - "Once per element: The trigger will only fire once per selected element per page."
      - "Every time an element appears on-screen"
      - "By default, elements must be at least 50% on screen to trigger an event."
      - "The on-screen duration of a selected element is cumulative per page view."
      - "Check this box to enable the trigger to track matched elements that appear as the DOM changes."
      - "When multiple elements on a given page are matched, page performance may be affected."
  - url: https://support.google.com/tagmanager/answer/7679218
    quotes:
      - "Set scroll depths as either Percentages of the page height and width, or as Pixels."
      - "The trigger will only fire once per threshold per page."
      - "For pages that scroll infinitely (dynamically), or pages that vary significantly in size, a better option is to use the element visibility trigger."
      - "If a specified scroll depth is visible in the viewport when the page loads, the trigger will fire even though the user has not physically scrolled the page."
      - "Window Load (gtm.load) (default)"
  - url: https://support.google.com/tagmanager/answer/7679325
    quotes:
      - "YouTube Video triggers will work both on and after page load, so long as at least one of these items is present when Tag Manager loads"
      - "Pause, Seeking, and Buffering: If the video is paused, the scrub bar is moved, or if the video buffers, the trigger will fire."
      - "Fires at specified video progress points, configured by percentage or time threshold values"
      - "If the user seeks past a particular percentage or time threshold in the video, the event will not fire."
      - "This also causes the video to reload if it plays when Tag Manager loads."
  - url: https://support.google.com/tagmanager/answer/7679219
    quotes:
      - "Select \"use regex matching\" to allow this field to handle regular expressions."
      - "The .* regex means that your trigger will execute on all detected events, including events that Google Tag Manager and Google tag emit automatically."
  - url: https://developers.google.com/tag-platform/tag-manager/datalayer
    quotes:
      - "If you try to push a variable or event without the proper casing, the push won't work."
  - url: https://support.google.com/tagmanager/answer/7679411
    quotes:
      - "The JavaScript Error trigger will not report errors that occur before Tag Manager loads, and will only report uncaught exceptions."
  - url: https://support.google.com/tagmanager/answer/7679323
    quotes:
      - "The default value for \"Event Name\" is gtm.timer."
      - "Add an \"Interval\" in milliseconds."
      - "Leave this field blank to let the trigger fire events until you leave the page."
  - url: https://support.google.com/tagmanager/answer/9164222
    quotes:
      - "The trigger group will only fire after all of the selected triggers have fired at least once."
  - url: https://www.simoahava.com/analytics/server-side-tagging-google-tag-manager/
    quotes:
      - "In fact, there's just a single Custom trigger type."
order: 2
---

How to choose one is in [triggers](doc:google-tag-manager/use/triggers). The event names are those listed by Simo Ahava.[^2][^3]

## Page triggers, in firing order

Google gives this order:[^1]

| Trigger | Event | When |
|---|---|---|
| Consent Initialization | `gtm.init_consent` | Before everything. Consent tags only |
| Initialization | `gtm.init` | Before all other triggers |
| Page View | `gtm.js` | As the page starts to load |
| DOM Ready | `gtm.dom` | The HTML is complete |
| Window Loaded | `gtm.load` | Images and scripts have finished too |

A visitor who leaves before the page has fully loaded never reaches Window Loaded, so do not count page views with it.

## Interaction triggers

| Trigger | Event | Options | Misses |
|---|---|---|---|
| Click - All Elements | `gtm.click` | | Little: it still hears clicks that another script stops, because it listens in the capture phase[^5] |
| Click - Just Links | `gtm.linkClick` | Wait for Tags, Check Validation[^4] | Clicks that another script stops,[^2] and buttons that are not `<a>` elements[^4] |
| Form Submission | `gtm.formSubmit` | Wait for Tags, Check Validation[^7] | Forms sent by JavaScript, or whose event another script stops[^5] |
| Element Visibility | `gtm.elementVisibility` | By ID or CSS selector; once per page, once per element, or every time; minimum percent (50 by default); minimum time; observe DOM changes[^8] | Elements added later, unless Observe DOM changes is on[^8] |
| Scroll Depth | `gtm.scrollDepth` | Vertical, horizontal; percentages or pixels[^9] | Useful depths on endless pages. Google suggests Element Visibility there[^9] |
| YouTube Video | `gtm.video` | Start, complete, pause/seek/buffer, progress by percent or seconds[^10] | Other players; videos added later, if neither a YouTube embed nor its API script was on the page when GTM loaded; progress points the viewer skips[^10] |

Apart from YouTube embeds, none of them hears what happens inside an iframe. Analytics Mania's advice is to install the container in the framed page too, if its owner allows that.[^6]

Notes:

- Scroll Depth fires each threshold once per page, and fires without any scrolling for thresholds already in view.[^9] On a short page that can be all of them.
- By default Scroll Depth starts listening at Window Loaded.[^9]
- Visibility time adds up across separate viewings. A minimum time, or observing DOM changes, can slow the page when the selector matches many elements.[^8]
- The YouTube option **Add JavaScript API support to all YouTube videos** reloads a video that is already playing when GTM loads.[^10]
- What **Wait for Tags** can break is in [triggers](doc:google-tag-manager/use/triggers#links-forms-and-wait-for-tags).

## Other triggers

| Trigger | Event | Notes |
|---|---|---|
| Custom Event | Your event name | Case-sensitive,[^12] or regex. The regex `.*` also matches all of GTM's own events[^11] |
| History Change | `gtm.historyChange` | `pushState`, `replaceState`, back/forward and hash changes.[^5] See [single-page apps](doc:google-tag-manager/setup/single-page-apps) |
| JavaScript Error | `gtm.pageError` | Uncaught errors only, and only after GTM has loaded[^13] |
| Timer | `gtm.timer`, which you can rename | Interval in milliseconds and an optional limit. Without a limit it runs until the visitor leaves[^14] |
| Trigger Group | [`gtm.triggerGroup`](doc:google-tag-manager/reference/data-layer-events) | Fires when every trigger in it has fired at least once[^15] |

### Fire a timer once after 30 seconds

For a single elapsed-time check, use an interval of `30000` milliseconds and a limit of `1`. An interval of `30` means 30 milliseconds. Leaving the limit blank lets the timer repeat.[^14]

If the question is whether someone stayed for 30 seconds **and** scrolled halfway, combine the timer and a 50% scroll trigger in a [Trigger Group](doc:google-tag-manager/use/triggers#wait-for-several-things).[^15] Test both orders. Scrolling first should qualify after the timer fires, and waiting first should qualify after the scroll. Elapsed time alone cannot establish that the visitor read the page.

## Server containers

Server containers have one general type, **Custom**, which checks conditions on each incoming event.[^16]
