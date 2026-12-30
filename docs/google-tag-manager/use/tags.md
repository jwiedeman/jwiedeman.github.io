---
title: "Tags"
summary: "Create a tag and control how often it fires, in what order, on which dates and whether it runs at all."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/7679316
    quotes:
      - "Every tag must have at least one trigger in order to fire."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm
    quotes:
      - "In the Tags menu, click New. In Tag Configuration, choose"
  - url: https://support.google.com/tagmanager/answer/7679318
    quotes:
      - "A tag will fire when the conditions for any one of its triggers are met."
      - "When you use advanced Tag Sequencing settings, the tag ignores its own triggers and instead fires as part of the sequence."
  - url: https://support.google.com/tagmanager/answer/10718549
    quotes:
      - "In any web tag, click Advanced Settings > Consent Settings."
  - url: https://support.google.com/tagmanager/answer/6279951
    quotes:
      - "These options are found in the Advanced Settings of any tag definition in a web container."
      - "This option is only used with tag sequencing."
      - "A common use for this option is to load an external JavaScript library"
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "Once per event means that the tag will fire just once per the trigger event that caused it to fire."
      - "Once per event ensures that the tag fires just once per click"
      - "if the tag fires on the page, it will not fire again until the page is reloaded from the web server"
      - "Note that Tag priority only establishes the order in which tags begin execution."
      - "do not add any triggers to them"
  - url: https://support.google.com/tagmanager/answer/2772421
    quotes:
      - "tags with higher values will fire before those with lower values"
      - "Priority defaults to 0 if no value is specified."
      - "both a start and end date must be entered"
      - "Prevents tags from firing in test environments (e.g., during previewing and debugging)."
      - "Tag Manager will tell you when the tag would have fired"
  - url: https://support.google.com/tagmanager/answer/6238868
    quotes:
      - "A setup tag fires before the primary tag."
      - "A cleanup tag fires immediately after the primary tag."
      - "if you wish to have the main payload tag only fire when the setup tag fires successfully"
      - "if you wish to have the cleanup tag only fire when the primary tag fires successfully"
      - "You need to use .set() instead of .push() because the .push() won't get recognized by Google Tag Manager until the following event."
  - url: https://www.simoahava.com/analytics/tag-sequencing-custom-html-tags/
    quotes:
      - "GTM would pass execution to the next tag in any case when it reaches the last line of this tag"
      - "Remember to enable the Container ID and HTML ID built-in variables for this."
      - "If you have onHtmlFailure(), you'll always want to have onHtmlSuccess(), too"
  - url: https://support.google.com/tagmanager/answer/7679308
    quotes:
      - "Click the 3-dot icon in the top right corner and select Pause."
      - "You must save and publish tags that have been paused or unpaused for changes to take effect."
  - url: https://support.google.com/tagmanager/answer/10216995
    quotes:
      - "Bulk trigger edits are available on selected tags."
      - "You can quickly pause or unpause multiple tags from a list"
      - "You can quickly move a list of items to a folder."
      - "You can quickly delete a list of items"
order: 1
---

A tag is one thing to run. It needs a type, settings, and at least one [trigger](doc:google-tag-manager/use/triggers).[^1]

## Create one

1. Open **Tags → New → Tag Configuration** and pick a type.[^2] Choose in this order: a Google template, a vendor template from the list, a [gallery template](doc:google-tag-manager/use/templates), and only then [Custom HTML](doc:google-tag-manager/use/custom-html). All built-in types are in the [tag list](doc:google-tag-manager/reference/tag-types).
2. Fill in the settings. Put a [variable](doc:google-tag-manager/use/variables) wherever a value should change from page to page.
3. Add a trigger. With several triggers, the tag fires when any one of them matches.[^3]
4. Check **Advanced Settings → Consent Settings**.[^4] See [consent](doc:google-tag-manager/setup/consent).
5. Name it, save, [preview](doc:google-tag-manager/use/preview), [publish](doc:google-tag-manager/use/publish).

## How often it fires

Set this in **Advanced Settings → Tag firing options**:[^5]

| Option | Meaning |
|---|---|
| Once per event | One time per data layer event, even if several of its triggers match.[^6] Prevents doubles when triggers overlap |
| Once per page | One time until the page is reloaded.[^6] For libraries, and for tags with more than one possible trigger |
| Unlimited | Every time it is called. Only useful with sequencing[^5] |

### Two triggers or two events?

Assume a visitor adds two products to the cart without reloading. Each addition pushes one `add_to_cart` event. Both a specific cart trigger and a broader ecommerce trigger match each push. The [firing option](#how-often-it-fires) decides the total:[^6]

| Firing option | First push | Second push | Total tag runs |
|---|---:|---:|---:|
| Once per event | 1 | 1 | 2 |
| Once per page | 1 | 0 | 1 |

If one click accidentally pushes two events, **Once per event** still permits two runs.[^6] Look at the event stream in [Preview](doc:google-tag-manager/use/preview). Fix the extra push at its source. A page-wide limit would also hide the shopper's second legitimate addition.

## Order

Tags on the same event start in **Tag firing priority** order: higher number first, default 0.[^7] Priority sets when a tag *starts*, not when it ends. A tag that waits for the network can finish after one that started later.[^6]

When one tag truly needs another to finish, use **Tag Sequencing**, also under Advanced Settings:

- A **setup tag** runs before the main tag, a **cleanup tag** after it. You can stop the main tag if the setup tag fails, and stop the cleanup tag if the main tag fails.[^8]
- In a sequence they ignore their own triggers.[^3] Leave those empty, or they also fire on their own.[^6]
- A Custom HTML setup tag counts as finished when its last line has run, even if a request it started is still open. To make the sequence wait, enable the built-in variables Container ID and HTML ID and report back. Always handle both outcomes: if the code contains `onHtmlFailure` but never reaches either call, the sequence stops there.[^9]

This example loads a value for the main tag to use. We have not run it in a live container:

```html
<script>
  fetch('/api/segment')
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (text) {
      var gtm = google_tag_manager[{{Container ID}}];
      gtm.dataLayer.set('segment', text);
      gtm.onHtmlSuccess({{HTML ID}});
    })
    .catch(function () {
      google_tag_manager[{{Container ID}}].onHtmlFailure({{HTML ID}});
    });
</script>
```

Use `dataLayer.set()` here, not `push()`. A push waits for the next event, so the main tag would not see it.[^8]

Google documents `dataLayer.set()` for this. The two `onHtml` functions are described by Simo Ahava.[^9] We did not find them in Google's page on sequencing.

## Other settings

- **Custom tag firing schedule** limits a tag to a period. You must enter both a start and an end.[^7] It suits campaigns, because the tag stops without another publish.
- **Only fire this tag in published containers** keeps it from firing during preview. Preview then only tells you when it would have fired,[^7] so you cannot check what it sends.
- **Pause**, in the tag's three-dot menu, turns it off but keeps it. It takes effect when you publish.[^10]

## Many tags at once

Tick tags in the list to change triggers, pause, move to a folder or delete them together.[^11] Before adding the tenth copy of a tag, see whether one tag with a [Lookup Table](doc:google-tag-manager/use/variables#transform-without-code) would do. It is easier to keep right and makes the container smaller.
