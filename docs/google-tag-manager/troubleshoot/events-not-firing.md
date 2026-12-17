---
title: "A tag does not fire"
summary: "Use preview to see which condition failed, then fix clicks, forms, custom events, consent and timing."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/
  - https://support.google.com/tagmanager/answer/7679410
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
  - https://www.analyticsmania.com/post/google-tag-manager-debug-mode/
  - https://support.google.com/tagmanager/answer/7679102
  - https://support.google.com/tagmanager/answer/7679219
  - https://support.google.com/tagmanager/answer/7679320
  - https://support.google.com/tagmanager/answer/7679217
  - https://support.google.com/tagmanager/answer/7679318
  - https://support.google.com/tagmanager/answer/10718549
  - https://developers.google.com/tag-platform/tag-manager/datalayer
  - https://developers.google.com/tag-platform/tag-manager/restrict
order: 2
---

Open [preview](doc:google-tag-manager/use/preview), repeat the action, select **that event** on the left, and open the tag under "Tags Not Fired". Conditions that failed have a cross.

| What you see | Cause | Fix |
|---|---|---|
| The event is not in the list | It never reached GTM | See "No event" below |
| The event is there, a condition has a cross | The value differs from what you typed | Compare them in the Variables tab: trailing slash, capitals, spaces, `undefined` |
| Conditions pass, an exception matched | A blocking trigger | Change or remove it |
| The Consent tab shows a required type as denied | The tag needs consent it does not have | Give it a trigger on the event sent after consent. See [consent](doc:google-tag-manager/setup/consent) |
| Tag shows as paused, or outside its schedule | Tag settings | Unpause, or correct the dates |
| Nothing wrong, still not fired | Already fired once, with "Once per page" | Change the firing option |
| Runs in preview, not live | | [How to debug](doc:google-tag-manager/troubleshoot/debugging) |

## No event

**Custom event.** Names are case-sensitive: `form_submit` is not `formSubmit`. Check that `event` is at the top level of the push, and that the code writes to `dataLayer` and not to a renamed or replaced array.

**Click.** The published or previewed container must have a click trigger, or GTM does not listen. Another script can stop the event before *Just Links* hears it; *All Elements* listens earlier and still works. If the element is inside an iframe, the container must be installed in the iframe's page.

**Click condition fails.** The click landed on a child element. Use `Click Element` `matches CSS selector` `.button, .button *`. For *Just Links*, the element must be inside an `<a>`.

**Form.** If no `gtm.formSubmit` appears, the form may send its data with JavaScript or stop the event. Use a push on success. If **Check Validation** is on and the site cancels the browser's submit to send its own request, the trigger stays silent; turn it off or use a push.

**Visibility.** Turn on **Observe DOM changes** for elements added after load, and lower the minimum percent for tall elements. One more than twice the height of the screen can never be 50% visible.

**Page change in an app.** Page View does not fire again. See [single-page apps](doc:google-tag-manager/setup/single-page-apps).

## Values are `undefined`

Select the event and look at the data layer state:

- The value arrives in a later push: move it into the event's own push, or use a later event as the trigger.
- The value comes from the page's HTML: use DOM Ready or later.
- The path differs: `ecommerce.items.0.price`, not `ecommerce.items[0].price`.
- The variable is Custom JavaScript on a site with a [security policy](doc:google-tag-manager/setup/content-security-policy).
