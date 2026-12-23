---
title: Events not firing
summary: On Silverstripe, look first for a script required inside a cached block, a form that redirects, or static copies of pages that kept an old tag.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/silverstripe/silverstripe-template-engine/blob/1.0.3/src/SSTemplateParser.php
    quotes:
      - '($partial = $cache->get(''.$key.''))) $val .= $partial;'
  - url: https://docs.silverstripe.org/en/6/developer_guides/templates/partial_template_caching/
    quotes:
      - 'so a value of 600 means every cache record expires in 10 minutes'
      - 'This ensures the current Versioned state and user ID are used.'
      - 'Notable examples include user-specific data, CSRF tokens, and form submissions.'
  - url: https://github.com/silverstripe/silverstripe-userforms/blob/7.1.6/code/Control/UserDefinedFormController.php
    quotes:
      - 'return $this->redirect($this->Link(''finished'') . $referrer . $this->config()->get(''finished_anchor''));'
      - '// set a session variable from the security ID to stop people accessing'
      - '// the finished method directly.'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/View/Requirements_Backend.php
    quotes:
      - 'Add all inline JavaScript *after* including external files they might rely on'
  - url: https://docs.silverstripe.org/en/6/changelogs/6.0.0/
    quotes:
      - 'has been changed from Lax to Strict'
      - 'cookie_samesite: ''Lax'''
  - url: https://github.com/silverstripe/silverstripe-staticpublishqueue/blob/7.0.2/docs/en/02_building-the-cache.md
    quotes:
      - 'sake tasks:static-cache-full-build'
      - 'to be executed on the next run'
      - 'This can either be queued up from the QueuedJobs interface or via the task'
  - url: https://github.com/silverstripe/silverstripe-staticpublishqueue/blob/7.0.2/src/Extension/Publishable/PublishableSiteTree.php
    quotes:
      - '$regenerate_children = PublishableSiteTree::REGENERATE_RELATIONS_NONE;'
      - '$regenerate_parents = PublishableSiteTree::REGENERATE_RELATIONS_DIRECT;'
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - 'Send the cookie only for requests originating from the same site that set the cookie.'
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script
    quotes:
      - 'will be fetched in parallel to parsing and evaluated as soon as it is available'
  - url: https://github.com/silverstripe/silverstripe-staticpublishqueue/blob/7.0.2/docs/en/01_basic-configuration.md
    quotes:
      - 'need to configure a cron job or equivalent to process the queue'
order: 2
---

Open the published page in a private window and search its source for your tag. That splits the problem in two.

| What you see | Likely cause |
|---|---|
| The tag is there once, gone on reload, back later | [A cached block](#scripts-that-vanish-after-the-first-view) |
| The tag is on some pages and not on others | [Static copies](#static-copies-keep-the-old-tag), or a page type with [its own template](doc:silverstripe/setup/add-scripts#in-the-template) |
| The tag is there, but form events are missing | [A redirect after the form](#form-events-lost-in-the-redirect) |
| The tag is there, but one inline event fails | [Script order](#inline-code-runs-before-an-async-file) |
| Orders are missing after an outside payment page | [The session cookie](#a-visitor-returns-from-a-payment-page) |
| Test traffic is in your reports | [A copy that thinks it is live](#a-copy-that-thinks-it-is-live) |

## Scripts that vanish after the first view

`<% cached %>` blocks store the HTML they print. When a stored copy exists, the template prints it and skips the code inside.[^1] A `<% require javascript(...) %>` or a method that calls `Requirements` in such a block therefore runs only for the first visitor. Everyone after them gets the HTML without the script, until the copy expires, after 10 minutes by default.[^2] This is our reading of the template code.

Move the call out of the block, or into the page controller's `init()`.

The same blocks freeze values. By default the stored copy is separate for each logged-in user, but all logged-out visitors share one.[^2] A cart total or an ID printed inside can reach the wrong person. Silverstripe warns against caching user data and form submissions.[^2]

## Form events lost in the redirect

A script added with `Requirements` belongs to the response being built. If a form handler adds one and then redirects, the browser never receives it. Save a flag in the session, redirect, and print the event on the next page.

The user forms module already gives you a page to use. After a successful submission it redirects to the form's address plus `/finished`.[^3] Unless that is switched off on the form, it also stops people from opening that address directly.[^3] So a tag that fires when the page path ends in `/finished` counts completed forms. It is more reliable than a click on the submit button, which also counts attempts that fail.

## Inline code runs before an async file

`Requirements` prints inline code after the files it loads.[^4] That is not enough for a file marked `async`, because the browser runs that file whenever it arrives[^9] and does not hold the inline code back for it. Use the vendor's queue snippet, which stores calls until the file arrives, or drop `async`.

## Static copies keep the old tag

Sites with the static publishing module serve saved HTML files. By default, publishing a page rebuilds that page and the one directly above it.[^7] A new tag in `Page.ss` does not reach the others. Rebuild everything after each template change:[^6]

```bash
vendor/bin/sake tasks:static-cache-full-build
```

Both kinds of rebuild go into a queue,[^6] so nothing changes unless a scheduled job works through it.[^10] The files also hold one version for everybody, so print nothing in them that depends on the visitor.

## A visitor returns from a payment page

Version 6 changed the session cookie from `Lax` to `Strict`.[^5] Browsers do not send a `Strict` cookie when a visitor arrives through a link or form on another site.[^8] If your thank-you page reads the order from the session, the first view after an outside payment page can find nothing.

Look the order up by a hard-to-guess reference in the return address instead. You can also set `cookie_samesite` back to `Lax`,[^5] which gives up some protection for the whole site. Whichever you choose, [send each order once](doc:concepts/tracking/duplicate-events#send-each-order-once).

## A copy that thinks it is live

A staging copy without `SS_ENVIRONMENT_TYPE` in its `.env` file passes an `isLive()` check and sends its visits to your reports. [Set it to `test` or `dev`](doc:silverstripe/setup/add-scripts#in-the-template).

For causes that are not about Silverstripe, such as consent and blockers, see [events not firing](doc:concepts/tracking/events-not-firing).
