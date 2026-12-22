---
title: Events not firing
summary: "Strapi runs no tags, but the shape of its data decides what your events contain: missing fields, IDs that change on publication, preview visits and form posts that fail quietly."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.strapi.io/cms/api/rest/populate-select
    quotes:
      - 'The REST API by default does not populate any relations, media fields, components, or dynamic zones.'
      - 'If a role does not have access to a content-type, the content-type will not be populated'
  - url: https://docs.strapi.io/cms/migration/v4-to-v5/breaking-changes/new-response-format
    quotes:
      - 'Strapi 5 flattens REST API responses by removing the attributes wrapper'
      - 'returns attributes of requested content without wrapping them in an attributes object'
  - url: https://docs.strapi.io/cms/backend-customization/webhooks
    quotes:
      - 'A draft and its published version share the same documentId and have different id values'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/core/src/services/document-service/repository.ts
    quotes:
      - '// Delete old published versions.'
      - '// Transform draft entry data and create published versions.'
  - url: https://docs.strapi.io/cms/api/graphql
    quotes:
      - 'The GraphQL API exposes documents using only the documentId field.'
  - url: https://docs.strapi.io/cms/api/rest
    quotes:
      - 'documentId (string), which is the unique identifier to use when querying a given document'
      - 'represents all the variations of content (for different locales, for the draft and published versions) for a given entry'
  - url: https://docs.strapi.io/cms/features/preview
    quotes:
      - 'metadata encoded as hidden characters in your string-based content'
      - 'Metadatas will only be added in your Content API responses when the strapi-encode-source-maps header is set to true.'
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch
    quotes:
      - 'A fetch() promise does not reject if the server responds with HTTP status codes that indicate errors (404, 504, etc.).'
  - url: https://docs.strapi.io/cms/configurations/api
    quotes:
      - 'When true, only allowed query and body parameters are accepted on Content API routes; unknown top-level keys are rejected.'
  - url: https://docs.strapi.io/cms/api/rest/status
    quotes:
      - 'the REST API defaults to status=published, so a POST or PUT request that does not include the status parameter publishes the document immediately'
      - 'Creates a new document and publishes it immediately'
  - url: https://docs.strapi.io/cms/api/rest/locale
    quotes:
      - 'If the locale parameter is not defined, it will be set to the default locale.'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/utils/src/sanitize/index.ts
    quotes:
      - 'traverseQueryPopulate(visitors.removeRestrictedRelations(auth), { schema, getModel })'
order: 2
---

Strapi sends JSON and never loads a tag, so an event that does not fire at all is a fault in the front end. Work through [Events not firing](doc:concepts/tracking/events-not-firing) for that, and [single-page app tracking](doc:concepts/tracking/spa-tracking) if only the first page of a visit is counted. This page covers what goes wrong because the data comes from Strapi 5.

## The event fires with empty values

Look at the API response in the Network tab, or in the server log if the page is built there, and compare it with what the code reads.

| You see | Cause |
|---|---|
| Category, author or image is missing | Not requested. Strapi leaves out relations, media and components without `populate` [^1] |
| `populate` is there and the field is still missing | The API role cannot read the related type.[^1] Strapi drops it from the request without an error [^12] |
| Every value is `undefined` | The code reads `data.attributes`, which Strapi 5 no longer sends [^2] |
| The value is in the wrong language | No `locale` in the request, so Strapi used the default [^11] |

An optional chain such as `article.category?.name` hides all of these. The page looks normal and the report fills up with blanks. While testing, log a warning when a value you need is empty.

## Item IDs change every time someone publishes

Use `documentId` as the content or product ID in your events, never `id`.

In the REST API both are present, and `id` looks like the obvious choice. It names one stored version. A draft and its published copy have different `id` values and the same `documentId`.[^3] When an entry is published again, Strapi deletes the old published row and creates another one,[^4] so the published `id` changes with every correction. A report grouped by `id` splits one article into several, and a product feed no longer matches its events.

`documentId` is the identifier that Strapi tells you to query by,[^6] and the only one GraphQL returns.[^5] All languages of an entry share it,[^6] so send the locale as a second value if you compare languages.

If you have been sending `id`, change it on a known date. Old and new values cannot be joined later unless you kept a list of both.

## Editors show up as visitors

Preview loads your real site inside the admin panel, tags included. [Keep the tag out of Preview](doc:strapi/setup/add-scripts#keep-the-tag-out-of-preview) has the fix.

A sign that preview data has already been collected is two rows in a report with the same title. Live Preview hides invisible characters in text fields[^7] when the request carries the header `strapi-encode-source-maps: true`.[^7] The names look alike on screen and count as different values. If you see this from ordinary visitors, the header is being sent outside preview.

## Form conversions that never reached Strapi

If your form saves to Strapi with `fetch`, do not record the conversion as soon as the promise resolves. `fetch` also resolves when the server answers 400 or 403.[^8] Two Strapi settings make that likely: the Public role lacks `create` on the type, or the form sends a parameter that `strictParams` rejects.[^9]

```js
const res = await fetch('https://cms.example.com/api/enquiries?status=draft', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ data: { name, email } }),
});
if (res.ok) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'generate_lead' });
}
```

The sample was not run against a live project. `enquiries` stands for your own content type.

`status=draft` matters if the type uses Draft & Publish. Without it, Strapi publishes the entry at once,[^10] and anyone who may read that type can read the enquiry. Whatever you choose, never give the Public role `find` or `findOne` on a type that holds form entries.
