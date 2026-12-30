---
title: "A tag does not fire"
summary: "Use preview to see which condition failed, then fix clicks, forms, custom events, consent and timing."
status: proven
checked: 2026-12-23
sources:
  - url: https://www.analyticsmania.com/post/tag-in-google-tag-manager-is-not-firing/
    quotes:
      - "Choose an event in the Preview and Debug console's event stream (left side) and click the tag that behaved unexpectedly"
      - "every tag condition will be accompanied by a red cross or a green checkmark"
      - "If you see at least one trigger with all the green checkmarks, then that is the reason why your tag did not fire."
      - "the tag is set to fire only Once per page"
      - "in Preview and Debug mode, you will see two blocking triggers"
      - "GTM's built-in checks will prevent the tag from firing"
      - "If consent is given after the moment when the tag was supposed to fire, the tag *will NOT re-fire*."
      - "a paused tag will not fire at all, no matter how perfect its triggers are"
      - "If this option is enabled, the tag will not fire in the preview and debug mode."
      - "Developers of your website can limit what kind of tags you can use in your Google Tag Manager container."
  - url: https://www.analyticsmania.com/post/google-tag-manager-custom-event-trigger/
    quotes:
      - "Event names are case-sensitive and must match exactly."
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "you also overwrite the custom .push() listener added by the container library"
      - "The only exception is the All Elements trigger, which uses the capture phase of the event path."
      - "even if bubbling is stopped, the capture phase can still record the click"
      - "Version 2 supports deep structures with dot notation."
      - "Version 1 does not support dot notation"
      - "you need to use dot notation too (products.0.name rather than products[0].name)"
      - "it must have a value when the message that triggers the tag is pushed into dataLayer"
      - "any tags firing on this trigger will have access to any elements described in the page HTML"
  - url: https://www.analyticsmania.com/post/google-tag-manager-click-tracking/
    quotes:
      - "you need to have at least one All Elements trigger enabled on a page in order to see click events"
      - "CSS selector means that we are interested in clicks of ALL the descendants of elements"
      - "If you have enabled only Just links trigger and try to click an image on a page"
  - url: https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/
    quotes:
      - "you must first install the Google Tag Manager container snippet directly into the third-party tool or iframe source"
  - url: https://www.simoahava.com/analytics/trigger-guide-google-tag-manager/
    quotes:
      - "as long as there's a link wrapper somewhere up the ancestral tree"
  - url: https://www.analyticsmania.com/post/google-tag-manager-form-tracking/
    quotes:
      - "Google Tag Manager will not activate the Trigger if the default action of the form (submit and redirect) is prevented."
      - "Form auto-event listener listens for a standard submit browser event."
      - "most forms use other ways to send their data"
      - "you'll turn on the Google Tag Manager Form auto-event listener"
  - url: https://support.google.com/tagmanager/answer/7679410
    quotes:
      - "By default, elements must be at least 50% on screen to trigger an event."
      - "Check this box to enable the trigger to track matched elements that appear as the DOM changes."
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "will evaluate to undefined in the presence of a CSP unless the"
order: 2
---

Open [preview](doc:google-tag-manager/use/preview), repeat the action, select **that event** on the left, and open the tag under "Tags not fired". Conditions that failed have a red cross.[^1]

Most of these causes are explained in Analytics Mania's list:[^1]

| What you see | Cause | Fix |
|---|---|---|
| The event is not in the list | It never reached GTM | See [No event](#no-event) |
| The event is there, a condition has a cross | The value differs from what you typed | Compare them in the Variables tab: trailing slash, capitals, spaces, `undefined` |
| Conditions pass, but a blocking trigger has all checkmarks | An [exception](doc:google-tag-manager/use/triggers#exceptions), or a firing schedule that has ended or not begun, which appears here as a blocking trigger | Change or remove the exception, or correct the dates |
| The tag requires consent that is denied | The visitor has not agreed. If consent comes later, the tag does not fire by itself | Give it a trigger on the event sent after consent. See [consent](doc:google-tag-manager/setup/consent) |
| The tag is marked as paused in GTM | Someone paused it | Unpause and publish |
| Conditions pass and it fired earlier on the page | It is set to "Once per page" | Change the [firing option](doc:google-tag-manager/use/tags#how-often-it-fires) |
| It fires live but never in preview | "Only fire this tag in published containers" is on | Turn it off while you test |
| A whole class of tags never fires, such as all Custom HTML | The site pushes a blocklist or allowlist | See [restrict tags](doc:google-tag-manager/admin/restrict-tags) |
| It fires in preview but not live | | See [how to debug](doc:google-tag-manager/troubleshoot/debugging#it-works-in-preview-but-not-live) |

## No event

**Custom event.** Names are case-sensitive: `form_submit` is not `formSubmit`.[^2] Check that `event` is at the top level of the push. Also look for code that replaces the array with `dataLayer = [...]` after the snippet. That removes GTM's listener, and no later push arrives.[^3]

**Click.** GTM listens for clicks only if the container has a click trigger of that kind.[^4] Another script can stop the event before *Just Links* hears it. *All Elements* listens earlier and still works.[^3] If the element is inside an iframe, the container must be installed in the iframe's page.[^5]

**Click condition fails.** The click may have landed on a child element, such as the text inside a button. Use `Click Element` `matches CSS selector` `.button, .button *`, which covers the element and everything in it.[^4] For *Just Links*, the clicked element must be inside an `<a>`.[^6]

**Form.** GTM listens for forms only if a Form Submission trigger is active on the page. If one is and no `gtm.formSubmit` appears, the form probably sends its data with JavaScript and not with the browser's own submit. Most forms do, says Analytics Mania. If **Check Validation** is on, the trigger also stays silent whenever the site cancels the browser's submit.[^7] Turn it off to test. The reliable fix is a [push on success](doc:google-tag-manager/setup/track-events) from the site's code.

**Visibility.** Turn on **Observe DOM changes** for elements added after load. Lower the minimum percent, 50 by default, for tall elements:[^8] one more than twice the height of the screen can never be 50% visible.

**Page change in an app.** Page View does not fire again. See [single-page apps](doc:google-tag-manager/setup/single-page-apps).

## Values are `undefined`

A variable must have its value when the event that fires the tag is pushed.[^3] Select that event and look at the Data Layer tab:

- The value arrives in a later push: move it into the event's own push, or use a later event as the trigger.
- The value comes from the page's HTML: use DOM Ready or later.[^3]
- The path is written wrongly: use `ecommerce.items.0.price`, not `ecommerce.items[0].price`.[^3]
- The variable is Custom JavaScript, and the site has a [security policy](doc:google-tag-manager/setup/content-security-policy) without `unsafe-eval`. Such variables then always return `undefined`.[^9]

### Check the path against an example

Suppose your checkout sends the following message. It is an example of the data shape, not a command to run on a live site.

```json
{
  "event": "purchase",
  "ecommerce": {
    "items": [
      { "item_id": "shirt", "price": 20 },
      { "item_id": "mug", "price": 8 }
    ]
  }
}
```

In [Preview](doc:google-tag-manager/use/preview), select the purchase and compare these Version 2 Data Layer Variable paths.[^3]

| Variable path | Expected value |
|---|---|
| `ecommerce.items.0.price` | `20` |
| `ecommerce.items.1.price` | `8` |
| `ecommerce.price` | `undefined` because the price belongs to each item |

If the first two paths both fail, check [the variable version](doc:google-tag-manager/setup/data-layer#values-persist-merge-and-go-stale) and confirm the items were present at the time of the event.
