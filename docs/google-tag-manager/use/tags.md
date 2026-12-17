---
title: "Tags"
summary: "Create a tag and control how often it fires, in what order, on which dates and whether it runs at all."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/3281060
  - https://support.google.com/tagmanager/answer/6279951
  - https://support.google.com/tagmanager/answer/2772421
  - https://support.google.com/tagmanager/answer/6238868
  - https://support.google.com/tagmanager/answer/7679318
  - https://support.google.com/tagmanager/answer/7679308
  - https://support.google.com/tagmanager/answer/10216995
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
  - https://www.simoahava.com/analytics/understanding-tag-sequencing-in-google-tag-manager/
order: 1
---

A tag is one thing to run. It needs a type, settings, and at least one [trigger](doc:google-tag-manager/use/triggers).

## Create one

1. **Tags → New → Tag Configuration** and pick a type. Choose in this order: a Google template, a vendor template from the list, a [gallery template](doc:google-tag-manager/use/templates), and only then [Custom HTML](doc:google-tag-manager/use/custom-html). All built-in types are in the [tag list](doc:google-tag-manager/reference/tag-types).
2. Fill in the settings. The variable icon next to a field inserts a [variable](doc:google-tag-manager/use/variables); you can also type `{{`.
3. Add a trigger. Several triggers mean "any of these".
4. Check **Advanced Settings → Consent Settings**. See [consent](doc:google-tag-manager/setup/consent).
5. Name it, save, [preview](doc:google-tag-manager/use/preview), [publish](doc:google-tag-manager/use/publish).

## How often it fires

**Advanced Settings → Tag firing options**:

| Option | Meaning |
|---|---|
| Once per event | One time per data layer event, even if several of its triggers match. Prevents doubles when triggers overlap |
| Once per page | One time until the page is reloaded. For libraries, and for tags with more than one possible trigger |
| Unlimited | Every time it is called. Only useful with sequencing |

## Order

Tags on the same event start in **Tag firing priority** order: higher number first, default 0. Priority sets when a tag *starts*, not when it ends. A tag that waits for the network can finish after one that started later.

When one tag truly needs another to finish, use **Tag Sequencing**:

- A **setup tag** runs before the main tag, a **cleanup tag** after it. Each can be told not to run if the one before failed.
- They run as part of the sequence and ignore their own triggers. Leave those empty, or they fire a second time on their own.
- A Custom HTML setup tag counts as finished when its last line runs, not when its download or request completes. To wait, enable the built-in variables Container ID and HTML ID and report back:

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

Use `dataLayer.set()` here, not `push()`. A push waits for the next event, so the main tag would not see it.

Google documents `dataLayer.set()` for this. The two `onHtml` functions are described by Simo Ahava, not in Google's help pages.

## Other settings

- **Custom tag firing schedule** limits a tag to a start and end date. Good for campaigns, and it stops the tag without another publish.
- **Only fire this tag in published containers** keeps it from firing during preview. It also means you cannot test it in preview.
- **Pause** (three-dot menu) turns a tag off but keeps it. Like any change, it takes effect when you publish.

## Many tags at once

Tick tags in the list to change triggers, pause, move to a folder or delete them together. Before adding the tenth copy of a tag, see whether one tag with a Lookup Table variable would do; it is easier to keep right and makes the container smaller.
