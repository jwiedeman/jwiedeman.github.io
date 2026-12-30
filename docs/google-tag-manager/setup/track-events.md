---
title: "Track events"
summary: "Send a GA4 event from GTM, with parameters, from a data layer push or a click, and check that it arrived."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/13034206
    quotes:
      - "you will configure a Google Analytics: GA4 Event tag and then create a trigger that specifies when you want to send the event"
      - "Set up Google Analytics in Google Tag Manager"
      - "In the Workspaces tab, go to Tags, then click New (top right)."
      - "Measurement ID: Enter your GA4 measurement ID."
      - "To create a recommended event, use one of the predefined event names."
      - "you can add additional parameters to send even more information"
      - "You can see your events and their parameters using the Realtime and DebugView reports."
  - url: https://support.google.com/tagmanager/answer/7679219
    quotes:
      - "Select \"use regex matching\" to allow this field to handle regular expressions."
      - "The .* regex means that your trigger will execute on all detected events, including events that Google Tag Manager and Google tag emit automatically."
      - "Create the data layer variable in Tag Manager"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/ecommerce?client_type=gtm&hl=en
    quotes:
      - "For Event Name use the built-in variable {{Event}}."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm
    quotes:
      - "In your workspace, navigate to Variables. Under Built-In Variables, click Configure."
  - url: https://support.google.com/tagmanager/answer/7679320
    quotes:
      - "All Elements: Track clicks on any element on a page, e.g. links, images, buttons, etc."
      - "Track clicks only on HTML links that use the <a> element"
      - "Under the heading \"This trigger fires on\", select \"Some Clicks\"."
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "All Elements, on the other hand, listens to all clicks and returns the element that was actually clicked."
      - "The Form trigger only works with an actual <form> element submitted with default HTML form functionality."
      - "Any custom server-side validation, suppressing of the submit event, or customized form handling will result in the Form trigger not working."
  - url: https://support.google.com/tagmanager/answer/17326492
    quotes:
      - "Select which types of events the Google destination tag(s) directly connected to your Google Tag Manager container should automatically detect for measurement. By default, all event types are turned on."
      - "Outbound clicks: Detect an outbound click event each time a visitor clicks a link that leads them away from your domain(s)."
      - "File downloads: Detect a file download event"
      - "Form interactions: Detect a form interaction or form submission event"
      - "Scrolls: Detect scroll events each time a visitor gets to the bottom of the page."
      - "video events will be automatically detected for YouTube videos embedded in your site with JS API support enabled"
  - url: https://support.google.com/analytics/answer/9216061
    quotes:
      - "Under Enhanced measurement, slide the switch On to enable all options."
      - "you also need to make sure that each event is enabled for automatic event detection for your Google tag"
  - url: https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/
    quotes:
      - "The Tag Assistant connects to the main page, not the embedded window."
      - "you must first install the Google Tag Manager container snippet directly into the third-party tool or iframe source"
  - url: https://support.google.com/analytics/answer/14239696
    quotes:
      - "Create event-scoped custom dimensions to report on custom event parameter"
      - "you can add the custom dimension to any report after 24-48 hours"
order: 5
---

You need a [Google Analytics base tag](doc:google-tag-manager/setup/google-tag) first. Then each event is a GA4 Event tag plus a trigger.[^1]

## From the data layer

Have the form handler announce a successful submission. That gives the trigger a stable event name even if the button text or page layout changes.

1. After the server accepts the enquiry, push the event. This example assumes the data layer already exists. It has not been run against a live container.

   ```javascript
   dataLayer.push({ event: 'generate_lead', form_id: 'contact', value: 50, currency: 'USD' });
   ```

2. Create a **Data Layer Variable** for each value: `form_id`, `value`, `currency`.
3. **Tags → New → Google Analytics: GA4 Event**.[^1]
4. **Measurement ID**: `G-XXXXXXX`,[^1] ideally from a Constant variable so it lives in one place.
5. **Event Name**: `generate_lead`. Use one of Google's [recommended names](doc:google-analytics/reference/events) if one fits.[^1]
6. Add a parameter for each value,[^1] such as `form_id` = `{{DLV - form_id}}`.
7. **Triggering → Custom Event**, event name `generate_lead`.
8. Test the draft in [Preview](doc:google-tag-manager/use/preview) before publishing. Use a test destination so the example value does not enter live reporting.

### Test successful and failed submissions

For the configuration above, look for `generate_lead` in the event stream. Select the event and check the three variables together.

| Test action | Expected new `generate_lead` events |
|---|---|
| Submit with a required field empty | 0 |
| Submit a valid form that the server rejects | 0 |
| Retry and receive one successful response | 1, carrying `contact`, the number `50` and `USD` |
| Reload the confirmation screen without sending another enquiry | 0 |

If the event appears twice, check whether both the submit handler and the success callback push it. If the event appears once but values are missing, [check the data layer at that event](doc:google-tag-manager/troubleshoot/events-not-firing#values-are-undefined). Replace the example value with your own [estimate per lead](doc:google-analytics/setup/key-events#give-it-a-value).

To handle many events with one tag, set Event Name to `{{Event}}`[^3] and use a Custom Event trigger with regex matching,[^2] for example `^(generate_lead|sign_up|login)$`. Do not use `.*`: it also matches the events that GTM and the Google tag create themselves,[^2] so the tag fires several times per page.

## From a click

Use this when you cannot change the site's code, or for simple links.

1. Enable the click variables: **Variables → Built-In Variables → Configure**.[^4]
2. Create the GA4 Event tag as above.
3. Add a trigger: **Just Links** for `<a>` elements, **All Elements** for anything else.[^5]
4. Choose **Some Clicks** and a condition.[^5] `Click URL` starting with `tel:` survives a redesign; `Click Text` stops matching when someone rewrites the button.

With All Elements, the element reported is the one actually clicked, which can be an icon or `<span>` inside the button.[^6] Use **Click Element matches CSS selector** with both: `.buy-button, .buy-button *`.

Before building tags for outbound links, file downloads, scrolls, forms or YouTube video (if the embed has its JavaScript API enabled), look at **Settings → Manage automatic event detection**. All of these are on by default for destination tags,[^7] and GA4 receives one only if its switch under GA4's [enhanced measurement](doc:google-analytics/setup/track-events) is on too.[^8] If the automatic event and your own tag both record the action, you count it twice.

## From a form

The Form Submission trigger listens for the browser's `submit` event. Forms that handle sending in JavaScript may never raise it.[^6] An action inside an iframe is not seen from your page either.[^9] Ask for a data layer push on success, or fire on a thank-you page.

## After publishing

- GA4's Realtime and DebugView reports show events as they arrive.[^1]
- To report on a custom parameter, register it in GA4 as a [custom dimension](doc:google-analytics/setup/custom-dimensions). It can be used in reports 24 to 48 hours later.[^10]
- If GTM shows the tag as fired but GA4 shows nothing, go to [GA4 debugging](doc:google-analytics/troubleshoot/debugging).
