---
title: 'Events not firing'
summary: 'Find out whether MODX left the tag out, removed part of the script, served an old value, or lost the event in a form redirect.'
status: proven
checked: 2026-12-22
applies_to: MODX Revolution 3
sources:
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modParser.php
    quotes:
      - 'public function collectElementTags($origContent, array &$matches, $prefix= ''[['', $suffix= '']]'') {'
      - 'Could not find snippet with name {$tagName}.'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modResponse.php
    quotes:
      - 'if (strpos($this->contentType->get(''mime_type''), ''text/html'') !== false) {'
      - '''</head>'') !== false)) {'
      - 'preg_replace("/(<\/head>)/i", $js . "\n\\1"'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/tag-syntax/index.md
    quotes:
      - 'The output depends on GET/POST or other request data'
      - 'If you call an uncached Snippet that sets placeholders, mark those placeholders uncached too'
      - 'After a cached pass, any remaining uncached tags are left in the cached page output and run on every request.'
      - 'The output is user-specific'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modRequest.php
    quotes:
      - '$cacheKey = $this->modx->context->get(''key'') . "/resources/{$resourceId}";'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extras/formit/formit.hooks/redirect.md
    quotes:
      - 'The field values will **not** be forwarded.'
      - 'Note that this can also be used with the &store property to send the form values off to the redirected-to page'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extras/formit/index.md
    quotes:
      - 'If not using the redirect hook, display this success message after a successful submission.'
      - 'fi.successMessage'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extras/formit/formit.ajax.md
    quotes:
      - '| `formit:success` | No | `{ data }` | Fired on successful submission. |'
      - 'From FormIt **5.2.0**, forms can submit via AJAX without a full page reload.'
      - 'AJAX runs only when `data-formit-ajax-token` is present.'
      - 'All events bubble.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/tag-syntax/nested-tags.md
    quotes:
      - 'Only one branch remains in the output, but **both** branches already ran.'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/contexts.md
    quotes:
      - 'Each context can have its own settings that override or extend the [System Settings]'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/building-sites/tag-syntax/output-filters/index.md
    quotes:
      - 'Returns the input value if not empty'
  - url: https://github.com/modxcms/revolution/blob/v3.2.5-pl/core/src/Revolution/modX.php
    quotes:
      - '''disabled'' => ''0''], true);'
  - url: https://github.com/modxorg/Docs/blob/3.x/en/extending-modx/plugins.md
    quotes:
      - 'lowest priority number first'
order: 2
---

View the source of the live page and search for the tag. What you find decides which section to read. For causes that have nothing to do with MODX, such as ad blockers and consent, see [events not firing](doc:concepts/tracking/events-not-firing).

## The tag is not in the source

- **This template does not call the chunk.** Compare with a page that works. If they use different templates, add the call or move the tag to a [plugin](doc:modx/setup/add-scripts#with-a-plugin).
- **The plugin is disabled.** MODX loads only plugins that are not.[^11] If another plugin changes the same output, check the order as well. The lowest priority number runs first.[^12]
- **A snippet registers the script, but the page has no place for it.** `regClientStartupHTMLBlock` needs a page served as `text/html`, with `</head>` in lower case in the template. Otherwise MODX drops the script without an error.[^2]
- **The snippet name is wrong.** MODX prints nothing and writes `Could not find snippet with name` to the error log.[^1]

## Part of the script is missing

Compare the source of the page with what you pasted.

**An array has vanished.** MODX takes `[[` and `]]` for one of its own tags,[^1] so `[["a", 1], ["b", 2]]` disappears. A data layer printed by a snippet can suffer too, because `json_encode` writes nested lists in that form. Use a list of objects, or [put a space between the brackets](doc:modx/setup/add-scripts#double-brackets-disappear-from-code).

**`</head>` appears in the middle of the code.** The script contains `$1` and was added with `regClientStartupHTMLBlock`, which passes it through a [text replacement](doc:modx/setup/add-scripts#one-page-or-section).[^2] Load it from a file.

## The values are old or belong to someone else

MODX stores one copy of a page per context and page ID. The query string is not part of the key.[^4] A cached snippet that prints a campaign parameter, a search term or a user ID keeps the first visitor's value for everyone.

Call such a snippet with an exclamation mark, as in `[[!visitorData]]`. It then runs on every request, even inside a cached page.[^3] If it sets placeholders, those need the mark too: `[[!+user_type]]`, not `[[+user_type]]`.[^3] Read campaign parameters in the browser instead, where no cache can interfere.

## The form event is missing

This is about forms built with the FormIt Extra.

**The form redirects to a thank-you page.** Fire the event there. The submitted values are not sent along. If the event needs one, set `&store` on the form and read it with FormItRetriever.[^5] Reloading the thank-you page fires the event again, so [remove duplicates](doc:concepts/tracking/duplicate-events) if you count leads.

**The form shows a message on the same page.** Set `&successMessage`, which fills a placeholder only after a successful submission,[^6] and print the event with it.[^10] Put this below the FormIt call:

```html
[[!+fi.successMessage:notempty=`<script>dataLayer.push({event: 'form_sent'});</script>`]]
```

**The form submits without a page load.** FormIt 5.2.0 and later does this when the form has a `data-formit-ajax-token` attribute. It then sends its own browser event:[^7]

```javascript
document.addEventListener('formit:success', function () {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'form_sent' });
});
```

We have not run either sample against a live form.

## The event fires twice, or in the wrong branch

Search the source for the tag ID. Two copies usually mean a chunk in the template and a plugin that adds the same tag.

Conditions are a less obvious cause. In a tag with `:then=` and `:else=`, MODX runs the tags in both branches before it tests the condition, and only then discards one result.[^8] A snippet that registers a script or sends a server-side event in the unused branch has already done so. Put the condition inside the snippet.

## It works on one domain only

Sites that share an installation through contexts can each have their own settings.[^9] If the template prints the tag ID from a setting of your own, such as `[[++gtm_id]]`, look for that setting on the failing context. Store the ID as a context setting and not in the chunk, so that a staging context cannot send data to the live property.
