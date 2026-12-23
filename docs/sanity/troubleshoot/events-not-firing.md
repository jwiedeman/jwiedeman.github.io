---
title: Events not firing
summary: On a Sanity site, check whether your browser is still in draft mode, whether invisible characters break a match, and whether the query returns the field.
status: proven
checked: 2026-12-22
sources:
  - url: https://nextjs.org/docs/app/api-reference/functions/draft-mode
    quotes:
      - "By default, the Draft Mode session ends when the browser is closed."
      - "Enables Draft Mode in a Route Handler by setting a cookie (__prerender_bypass)."
  - url: https://www.sanity.io/docs/visual-editing/troubleshooting-visual-editing
    quotes:
      - "if document.market contains encoded metadata, this comparison fails"
      - "import {stegaClean} from @sanity/client/stega"
      - "Stega anywhere else always causes bugs and must be avoided"
      - "It is most useful during development and debugging."
      - "The onSuspiciousStega callback on <VisualEditing /> is an opt-in tool to detect these cases during development."
  - url: https://www.sanity.io/docs/visual-editing/visual-editing-client-stega
    quotes:
      - "resulting in approximately 800 invisible characters per encoded string"
      - "values at paths ending with slug.current"
      - "values at paths where the last segment starts with _ (for example, _type, _ref)"
  - url: https://nextjs.org/docs/app/guides/scripts
    quotes:
      - "Next.js will ensure the script will only load once, even if a user navigates between multiple routes in the same layout."
  - url: https://www.sanity.io/docs/content-lake/datasets
    quotes:
      - "Unauthenticated requests to a private dataset return an HTTP 200 with an empty response in the requested shape, not a 401."
  - url: https://www.sanity.io/docs/content-lake/webhooks
    quotes:
      - "An unpublish deletes the published document"
      - "Update: triggers on every change to a document once created."
      - "Create: triggers on the creation of a new document."
      - "sanity-operation: Either create, update, or delete."
  - url: https://www.sanity.io/docs/visual-editing/implementing-draft-mode
    quotes:
      - "Max-Age=3600 matches the one-hour secret TTL."
  - url: https://www.sanity.io/docs/content-lake/query-cheat-sheet
    quotes:
      - "You will get null as a value on a query if the key you ask for doesn't exist."
  - url: https://www.sanity.io/docs/content-lake/the-vision-plugin
    quotes:
      - "Unauthenticated requests never return drafts or release versions, even from a public dataset. If your selected perspective includes them, the response differs from what Vision shows."
      - "If your dataset is private, the request must be authenticated to return data."
  - url: https://www.sanity.io/docs/content-lake/vision
    quotes:
      - "To see how the same query returns different content in drafts, published, or a release, change the perspective in Options and fetch again."
---

Sanity never touches your tags, so most causes are ordinary ones. Work through [Events not firing](doc:concepts/tracking/events-not-firing) for those. The ones below come from drafts, previews and queries.

## The tag is missing, but only for you

If your site [leaves tags out in draft mode](doc:sanity/setup/add-scripts#keep-it-out-of-previews), they are also missing in a browser that is still in draft mode. Next.js stores that state in a cookie named `__prerender_bypass`. By default it lasts until you close the browser,[^1] not until you close the preview. Sanity's guide for other frameworks sets a cookie that lasts an hour.[^7]

Open the page in a private window. If the tag is there, nothing is broken. Delete the cookie, or use your site's own link to leave draft mode.

## The trigger works on the live site but not in a preview

In a preview, Sanity can add around 800 invisible characters to a piece of text,[^3] so that a click opens the right field. The text looks normal, but "equals" no longer matches.[^2] The same characters turn up in reports if tags run in previews: two entries that look identical and are counted separately.

- Test triggers on published pages, outside draft mode.
- Prefer values Sanity leaves alone, such as `_id`, `_type` and `slug.current`.[^3]
- If you have to compare a text field in code, wrap it in `stegaClean()` from `@sanity/client/stega`.[^2]

To find where such characters end up, pass an `onSuspiciousStega` callback to `<VisualEditing />` during development. It reports them in scripts, attributes and the page head.[^2]

## The event fires with empty values

The page only has what the GROQ query asked for. If a value is `undefined`, the field is missing from the projection. If it is `null`, the query asked for it but the document has no such value.[^8]

Copy the query into the Vision tool in the Studio and run it for that document, with the perspective set to `published`. With another perspective Vision can show drafts,[^10] which a site without a token never receives, and the same goes for anything in a private dataset.[^9] If Vision has a result and the site has none, suspect a [missing token](doc:sanity/troubleshoot/common-problems#a-query-returns-nothing), which gives an empty result and no error.[^5]

If the value is there but out of date, look at [the two caches](doc:sanity/troubleshoot/common-problems#edits-do-not-show-on-the-site).

## Only the first page is counted

Next.js loads a script in a layout once. Following an internal link does not load it again,[^4] so a tag that counts a view only when it loads misses every later page. Use the tool's own setting for history changes, or send the page view from your router code. Do one of the two, or views are counted twice.

## A "content published" event is counted too often

If you send an analytics event from a Sanity webhook, "update" does not mean "first published". It fires on every later change to the published document.[^6] Trigger on **Create** only, or read the `sanity-operation` header. Unpublishing deletes the published document,[^6] so publishing it again should count as created a second time. Store the IDs you have already counted if that matters.

Webhooks can also [arrive twice or not at all](doc:sanity/troubleshoot/common-problems#a-webhook-does-not-arrive-or-arrives-twice).
