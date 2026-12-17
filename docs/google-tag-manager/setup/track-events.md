---
title: "Track events"
summary: "Send a GA4 event from GTM, with parameters, from a data layer push or a click, and check that it arrived."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9216061
  - https://support.google.com/analytics/answer/14239696
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
  - https://support.google.com/tagmanager/answer/13034206
  - https://support.google.com/tagmanager/answer/13438771
  - https://support.google.com/tagmanager/answer/7679219
  - https://support.google.com/tagmanager/answer/7679320
  - https://support.google.com/tagmanager/answer/7679217
  - https://support.google.com/tagmanager/answer/7679319
  - https://support.google.com/tagmanager/answer/17326492
order: 5
---

You need a [Google Analytics base tag](doc:google-tag-manager/setup/google-tag) first. Then each event is a GA4 Event tag plus a trigger.

## From the data layer

Prefer this. The site's own code says what happened, so a redesign does not break it.

1. Have the site push the event:

   ```javascript
   dataLayer.push({ event: 'generate_lead', form_id: 'contact', value: 50, currency: 'USD' });
   ```

2. Create a **Data Layer Variable** for each value: `form_id`, `value`, `currency`.
3. **Tags → New → Google Analytics: GA4 Event**.
4. **Measurement ID**: `G-XXXXXXX`, ideally from a Constant variable so it lives in one place.
5. **Event Name**: `generate_lead`.
6. **Event Parameters**: add a row per value, such as `form_id` = `{{DLV - form_id}}`.
7. **Triggering → Custom Event**, event name `generate_lead`.
8. Preview, submit the form, check the tag fired once with the right values, then publish.

To handle many events with one tag, set Event Name to `{{Event}}` and use a Custom Event trigger with regex matching, for example `^(generate_lead|sign_up|login)$`. Do not use `.*`: it also matches GTM's internal events and fires the tag several times per page.

## From a click

Use this when you cannot change the site's code, or for simple links.

1. Enable the click variables: **Variables → Built-In Variables → Configure → Clicks**.
2. Create the GA4 Event tag as above.
3. Add a trigger: **Just Links** for `<a>` elements, **All Elements** for anything else.
4. Choose **Some Clicks** and a condition. `Click URL` starting with `tel:` survives a redesign; `Click Text` stops matching when someone rewrites the button.

With All Elements, the element reported is the innermost one clicked, which can be an icon or `<span>` inside the button. Use **Click Element matches CSS selector** with both: `.buy-button, .buy-button *`.

Before building tags for outbound links, file downloads, scrolls, forms or video, check whether the automatic events in your settings already send them. Sending both counts twice.

## From a form

The Form Submission trigger listens for the browser's `submit` event. Forms that handle sending in JavaScript may never raise it, and forms in an iframe raise it in the iframe, not on your page. Ask for a data layer push on success, or fire on a thank-you page.

## After publishing

- Custom parameters do not show in standard GA4 reports until you register them as [custom dimensions](doc:google-analytics/setup/custom-dimensions).
- If GTM shows the tag as fired but GA4 shows nothing, go to [GA4 debugging](doc:google-analytics/troubleshoot/debugging).
