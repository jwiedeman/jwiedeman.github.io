---
title: Events not firing
summary: When DatoCMS is the reason an event is missing or arrives with empty, odd or split values, and how to build an event from a record.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.datocms.com/docs/general-concepts/how-your-website-and-datocms-work-together
    quotes:
      - "In technical terms, your frontend is where all the HTML, Javascript, and CSS live"
  - url: https://www.datocms.com/docs/content-delivery-api/errors
    quotes:
      - "Failed queries will ALSO have a HTTP 200 OK status."
  - url: https://nextjs.org/docs/app/api-reference/components/script
    quotes:
      - "These scripts run once per document load. A client-side navigation does not run them again"
  - url: https://www.datocms.com/docs/content-delivery-api
    quotes:
      - "clients can retrieve exactly the data they need from the API"
  - url: https://www.datocms.com/docs/next-js/rendering-structured-text-fields
    quotes:
      - "it returns content in a particular JSON format"
  - url: https://www.datocms.com/docs/content-delivery-api/localization
    quotes:
      - "by default it will be returned in the project default locale"
      - "enTitle: title(locale: en)"
  - url: https://www.datocms.com/docs/visual-editing
    quotes:
      - "it can lead to unexpected situations where strings that look visually the same are actually different"
  - url: https://www.datocms.com/docs/content-delivery-api/meta-fields
    quotes:
      - "the API key of the model"
      - "date of first publication of the record"
  - url: https://www.datocms.com/docs/content-delivery-api/modular-content-fields
    quotes:
      - "BlogPostTextBlockRecord"
      - "Since all records implement the GraphQL interface RecordInterface"
  - url: https://github.com/datocms/react-datocms/blob/master/docs/video-player.md
    quotes:
      - "`disableTracking` is normally true, unless you explicitly set it to `false`"
      - "`disableCookies` is normally true, unless you explicitly set the prop to `false`"
  - url: https://www.datocms.com/docs/streaming-videos/streaming-video-analytics-with-mux-data
    quotes:
      - "Some quick setup on your frontend is required before analytics data will be available."
      - "add your Mux Data env key as a parameter"
      - "many adblockers (like uBlock Origin) will block it by default"
order: 2
---

DatoCMS runs no code on your public pages. Your scripts live in the front end,[^1] so start with [the general checks](doc:concepts/tracking/events-not-firing): consent, blockers, the tag itself. This page covers the faults that come from the content.

## Nothing is sent

- **You are in draft mode.** If you followed [the setup page](doc:datocms/setup/add-scripts#switch-tags-off-in-draft-mode), tags are off there on purpose. Test in a private window.
- **The query failed.** DatoCMS answers status 200 even for a broken query,[^2] so the page renders without its data and the event code has nothing to work with. Look for an `errors` array in the response.
- **You changed page without a reload.** In Next.js, a script loaded with `beforeInteractive` runs once per document and not on client-side navigation.[^3] [Single-page apps](doc:concepts/tracking/spa-tracking) has the methods.

## Values arrive empty or odd

| You see | Cause | Fix |
|---|---|---|
| `undefined` | The field is not in the query. GraphQL returns only what you ask for[^4] | Add it to the query |
| `[object Object]` | The field is Structured Text, which is JSON[^5] | Send a plain text field |
| The same page under two titles | The title came in each visitor's language | Query one fixed language for reporting, as below |
| Two report rows that look the same | Hidden characters from visual editing[^7] | [Keep tags out of previews](doc:datocms/setup/add-scripts#hidden-characters-in-text) |
| `BlogPostRecord` where you expected `blog_post` | You sent `__typename` | Send `_modelApiKey`[^8] |

## Build the event from the record

Ask for the reporting values in the page's query. Fields come in the project's default language unless you name another, and you can name one for a single field with an alias.[^6]

```graphql
query Post($slug: String) {
  blogPost(locale: it, filter: { slug: { eq: $slug } }) {
    id
    _modelApiKey
    _firstPublishedAt
    title
    reportTitle: title(locale: en)
  }
}
```

`_modelApiKey` is the model's API key and `_firstPublishedAt` is the date of first publication.[^8] Then push them in the browser:

```js
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: 'content_view',
  content_id: post.id,
  content_type: post._modelApiKey,
  content_title: post.reportTitle,
  published: post._firstPublishedAt,
});
```

Send the `id` as well as the title. Editors reword titles, and the ID ties the old and new names together. `blogPost`, `slug` and `title` are example names, `it` stands for the page's language, and `title` has to be a localized field for the alias to work. We have not run this against a live project.

For a page built from blocks, ask for `_modelApiKey` on the blocks too. One `... on RecordInterface` fragment covers every block type.[^9] You can then send the block's type with a click event, which says more than its position on the page.

## Video plays are missing

DatoCMS's React `VideoPlayer` turns off the tracking and cookies of the Mux player it wraps, unless you set `disableTracking` and `disableCookies` to `false`.[^10] To get viewing figures from Mux, you need your own Mux Data account and its key on the player. Many ad blockers stop it, so it counts fewer plays than there were.[^11] That sends data to another company, so cover it in your [consent setup](doc:concepts/consent-and-privacy/cookie-consent).
