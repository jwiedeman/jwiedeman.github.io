---
title: Events not firing
summary: On HubSpot, missing events usually come from the cookie banner, a domain override, an excluded IP address or listening for the wrong kind of form.
status: proven
checked: 2026-12-22
sources:
  - url: https://knowledge.hubspot.com/website-and-landing-pages/add-the-google-tag-manager-code-to-hubspot-content
    quotes:
      - "the container may not load until a visitor accepts consent"
      - "code added to a specific domain overrides code in Default settings for all domains"
      - "Click the search bar and enter gtm.js."
  - url: https://knowledge.hubspot.com/reports/how-do-i-know-if-my-hubspot-tracking-code-is-working
    quotes:
      - "Click the search bar and enter __ptq.gif"
      - "HubSpot-hosted pages are tracked by default and do not need manual tracking-code installation."
      - "including cookie consent tools, ad or script blockers, Content Security Policy restrictions, or tag manager rules"
  - url: https://knowledge.hubspot.com/reports/exclude-traffic-from-your-site-analytics
    quotes:
      - "no visits, page views, submissions, or events data originating from that IP address or domain will be recorded in your HubSpot analytics"
      - "Click the Advanced Tracking tab."
      - "In the IP Addresses to Exclude text box"
  - url: https://knowledge.hubspot.com/privacy-and-consent/consent-banner-faq
    quotes:
      - "If you've accepted cookies, the banner may not appear again on the page because it has already received and remembered your consent."
      - "You've targeted specific countries and visitors are using location-altering tools like a VPN."
  - url: https://developers.hubspot.com/docs/api-reference/latest/marketing/forms/global-form-events
    quotes:
      - "The functionality described in this article only pertains to forms created through the updated forms editor in HubSpot's UI."
      - "you should define any hs-form-event:on-ready listeners on your page before the form embed code is executed"
  - url: https://developers.hubspot.com/docs/cms/start-building/features/forms/legacy-forms
    quotes:
      - "event.data.type === \"hsFormCallback\""
  - url: https://knowledge.hubspot.com/forms/troubleshoot-hubspot-forms
    quotes:
      - "the thank you message set in the page editor will override the form editor"
      - "The most common would be the OtAutoBlock.js script from One Trust."
      - "By default, forms will not render on any pages where this script runs until cookies are accepted by visitors."
  - url: https://developers.hubspot.com/docs/api-reference/latest/account/settings/tracking-code/track-event
    quotes:
      - "trackEvent has been deprecated and no longer works. Use trackCustomBehavioralEvent instead"
      - "formatted as pe{HubID}_{name}"
  - url: https://developers.hubspot.com/docs/api/events/tracking-code
    quotes:
      - "Use the setPath and trackPageView functions to update and track the current page"
      - "The HubSpot tracking code automatically records a page view when the code is first loaded."
  - url: https://knowledge.hubspot.com/analytics-tools/create-codeless-custom-behavioral-events
    quotes:
      - "Marketing Hub Professional, Enterprise"
      - "Clicked element and Visited URL events can be created without code."
      - "track when a free demo CTA or PDF download link is clicked"
  - url: https://developers.hubspot.com/docs/api-reference/latest/marketing/ctas-sdk/guide
    quotes:
      - "Events will also be posted to the parent window"
      - "data.type === \"hsCallsToActionCallback\""
      - "A link was clicked within the CTA."
      - "A form within the CTA was submitted. When triggered, the event payload will include the formId."
  - url: https://gist.github.com/ablatner88/81f156a48d57b4a8b5c611f446c4f0df
    quotes:
      - "if ( event.data.meetingBookSucceeded ) {"
  - url: https://knowledge.hubspot.com/reports/install-the-hubspot-tracking-code
    quotes:
      - "If there are multiple HubSpot tracking codes installed, the first one to load on the page will fire; any subsequent HubSpot tracking codes will not load."
  - url: https://developers.hubspot.com/docs/api-reference/latest/conversations/chat-configuration/chat-widget-sdk
    quotes:
      - "The conversationStarted event triggers when a new conversation has been successfully started."
      - "The object is created by the HubSpot tracking code, but may not be available immediately on page load."
      - "This field takes an array functions to be executed once the API has been initialized."
      - "The widgetLoaded event is triggered when the widget iframe is loaded."
order: 2
---

Test on the published page in a private window, not in the editor or a preview. Open the browser's Network panel, accept the cookie banner and reload. Then filter for the tool you are checking: `gtm.js` for Tag Manager,[^1] or `__ptq.gif` for HubSpot's own tracking.[^2]

## Nothing arrives at all

| Check | Why |
|---|---|
| Did you accept the banner? | A container or Google Analytics tag connected through HubSpot's settings may wait for consent[^1] |
| Which domain is it? | Code set on one domain overrides the [defaults for all domains](doc:hubspot-cms/setup/add-scripts#every-page-on-a-domain),[^1] so an override without your tag switches it off there |
| Is there a Content-Security-Policy? | It can [block scripts from other hosts](doc:hubspot-cms/setup/add-scripts#what-to-watch-for) |
| Is only HubSpot's data missing? | Your address may be under **Settings > Tracking & Analytics > Tracking code > Advanced Tracking > IP Addresses to Exclude**. HubSpot records no visits or events from there[^3] |

If the banner does not show, you may have accepted it earlier, or it may be limited to certain countries.[^4]

You never need to add HubSpot's own tracking code to a page HubSpot hosts.[^2] If a second copy is there, only the first one to load runs.[^13]

## Form submissions are missing

HubSpot has two generations of forms with different events. The `hs-form-event` events exist only for forms from the updated editor.[^5] Legacy forms post a `message` event with the type `hsFormCallback`.[^6] When a form is rebuilt in the new editor, a listener for the old event goes silent without an error. The [Tag Manager page](doc:hubspot-cms/with/google-tag-manager#track-form-submissions) has a listener for both.

Other causes:

- **The container loaded too late or not at all.** Without consent, there is no listener.
- **You count thank-you page views.** For a legacy form on a HubSpot page, the thank-you setting in the page editor overrides the one in the form editor.[^7] Check which page visitors reach.
- **The form is not there.** OneTrust's auto-blocking script stops HubSpot forms from appearing until the visitor accepts cookies.[^7]

## CTA, chat and meeting clicks are missing

Use HubSpot's own events for these. A click trigger in Tag Manager cannot see inside an iframe, and the chat widget is one.[^14]

**CTAs** post a `message` event to the page with the type `hsCallsToActionCallback`. The `eventName` is `onCallToActionNavigated` when a link is clicked and `onCallToActionFormSubmitted` when a form inside the CTA is sent.[^11]

**Chat** has a `conversationStarted` event. The chat object may not exist yet when your script runs, so register the listener through `hsConversationsOnReady`.[^14] We have not run this Custom HTML tag against a live account:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'hsCallsToActionCallback' && e.data.eventName === 'onCallToActionNavigated') {
      dataLayer.push({ event: 'hubspot_cta_click' });
    }
  });
  function listenForChat() {
    window.HubSpotConversations.on('conversationStarted', function () {
      dataLayer.push({ event: 'hubspot_chat_start' });
    });
  }
  if (window.HubSpotConversations) {
    listenForChat();
  } else {
    window.hsConversationsOnReady = (window.hsConversationsOnReady || []).concat(listenForChat);
  }
</script>
```

To record a click in HubSpot instead, create a **clicked element** event. It needs no code, but it does need a Professional or Enterprise plan.[^10]

For embedded meeting calendars, we found no documented event. A public code sample listens for a `message` event whose data has `meetingBookSucceeded`.[^12] It is not HubSpot's and could stop working without notice, so test it regularly if you rely on it.

## Custom events sent to HubSpot are missing

Old code that calls `trackEvent` no longer works. Use `trackCustomBehavioralEvent`, with the event's internal name in the form `pe{HubID}_{name}`.[^8]

```html
<script>
  var _hsq = window._hsq = window._hsq || [];
  _hsq.push(['trackCustomBehavioralEvent', { name: 'pe1234567_example_event' }]);
</script>
```

If the page is a single-page app, HubSpot records only the first view by itself. Push `setPath` and then `trackPageView` on each route change.[^9]
