---
title: Events not firing
summary: ButterCMS sends no events itself. Check the blog's template, preview mode, embedded forms whose scripts never run, and the values you push from the API.
status: proven
checked: 2026-12-22
sources:
  - url: https://buttercms.com/docs/create-content/creating-editing-content/forms/embedding-forms
    quotes:
      - "you need to embed the code from your third-party form tool into your Blog Post or Page"
      - "The iframe or script embed code"
  - url: https://buttercms.com/docs/build-your-app/rendering-complex-field-types/embedding-forms
    quotes:
      - "dangerouslySetInnerHTML={{ __html: embed_code }}"
      - "HubSpot forms"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML
    quotes:
      - "While the property does prevent <script> elements from executing when they are injected"
  - url: https://buttercms.com/docs/api-reference/blog-posts/list-all-posts.md
    quotes:
      - "- name: test category"
      - "email: apitest@buttercms.com"
  - url: https://buttercms.com/docs/api/concepts/pages-key-concepts
    quotes:
      - "Reference fields return API URIs only (minimal data transfer)"
      - "/v2/content/?keys=categories[_id=1234]"
      - "/v2/pages/example-page-type/example-page-slug/"
      - "Reference fields return complete objects"
  - url: https://buttercms.com/docs/api-reference/pages/get-a-single-page.md
    quotes:
      - "API slug identifier of the page_type for the Page. null for Single"
order: 2
---

ButterCMS is not involved when a visitor loads your site, so a missing event is a fault in your front end. The general checks are in [events not firing](doc:concepts/tracking/events-not-firing). This page covers what a Butter site adds.

## Nothing arrives from the blog

The rest of the site reports and the blog does not. A blog added to an existing application may have a template of its own. View the source of a post and look for the tag. If it is missing, [move it to the shared layout](doc:buttercms/setup/add-scripts).

Also check the address. With `preview=1` in it, [tags should be off](doc:buttercms/setup/add-scripts#skip-previews). Test in a private window with the public address.

If only the first page of a visit is recorded, the front end changes pages without reloading. See [single-page apps](doc:concepts/tracking/spa-tracking).

## An embedded form does not appear or report

Editors add a HubSpot or similar form by pasting its embed code into a rich text field, or into a component with an embed field.[^1] That code often contains a script. Butter's React example prints it with `dangerouslySetInnerHTML`,[^2] and browsers do not run a script inserted that way.[^3]

The result is confusing. The form may work when the server sends the page, because the script is then part of the original HTML. It fails when the visitor arrives by clicking a link inside the app. No form means no form events.

Store the form's ID in a short text field instead of the code, and load the provider's script from your own component. An embed that is a plain `<iframe>` does display, but your page's tags cannot see what happens inside it. Use the form provider's own integration for those events.

## The event arrives with odd values

| You see | Cause | Fix |
|---|---|---|
| `[object Object]` | On a blog post, `author` is an object and `categories` is a list of objects[^4] | Send `author.slug` and `categories[0]?.slug` |
| `/v2/content/?keys=…` or `/v2/pages/…` | A reference field was fetched with `levels=1`, which returns addresses and not content[^5] | Fetch that page with `levels=2`, the default |
| An empty page type | `page_type` is null for single pages[^6] | Send a fixed word such as `single` |

Send slugs, not names. An editor may reword a category's name at any time.

```js
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: 'content_view',
  content_id: post.slug,
  content_author: post.author?.slug ?? 'none',
  content_category: post.categories?.[0]?.slug ?? 'none',
});
```

Do not push the whole `author` object. It includes the author's email address if an [account setting](doc:buttercms/admin/access-overview#the-two-api-tokens) allows it. We have not run this sample against a live account.
