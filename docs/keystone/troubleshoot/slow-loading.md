---
title: Slow loading (LCP)
summary: Keystone slows a page through API calls at request time, full-size images, and relationship queries that multiply. What to change for each.
status: proven
checked: 2026-12-22
sources:
  - url: https://keystonejs.com/blog/nextjs-keystone
    quotes:
      - "using Keystone's context API instead of making a http request, you can send your response faster to the browser"
      - "that's why you can't use the Admin UI once you deploy your Next.js application"
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/fields-media-multipart/src/image/index.ts
    quotes:
      - 'filesize: g.field({ type: g.nonNull(g.Int) }), width: g.field({ type: g.nonNull(g.Int) }), height: g.field({ type: g.nonNull(g.Int) }),'
      - 'await Promise.all([pipeline(uploadStream, storageStream), putImage()])'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/cloudinary/src/index.ts
    quotes:
      - 'transformation: g.arg({ type: CloudinaryImageFormat })'
      - 'fetch_format: g.arg({ type: g.String })'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/core/src/lib/core/queries/output-field.ts
    quotes:
      - '// Merge queued selections per ID, then batch IDs with matching selections.'
      - 'queries.findMany(args, foreignList, context, info, select, relationFilter)'
  - url: https://keystonejs.com/docs/config/lists
    quotes:
      - 'maxTake (default: undefined): Allows you to specify the maximum take number for query operations on this list'
      - 'cacheHint (default: undefined)'
  - url: https://keystonejs.com/docs/config/config
    quotes:
      - 'provides defaults for every list. It supports graphql.omit and graphql.maxTake'
      - 'Keystone will automatically emit trace spans for its internal operations'
      - "log: ['warn', 'error']"
  - url: https://keystonejs.com/docs/fields/text
    quotes:
      - 'isIndexed (default: false)'
      - 'If true then this field will be indexed by the database'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/core/src/lib/core/prisma-schema-printer.ts
    quotes:
      - "const foreignIndex = field.foreignIdField.kind === 'owned' ? 'index' : 'unique'"
  - url: https://www.apollographql.com/docs/apollo-server/performance/caching
    quotes:
      - "The response's maxAge equals the lowest maxAge among all fields. If that value is 0, the entire result is not cached."
      - 'Because every GraphQL operation includes a root field, this means that by default, no operation results are cached unless you set cache hints!'
      - 'Resolvers for other non- scalar fields (objects, interfaces, and unions) also commonly fetch data because they contain arbitrarily many fields. Consequently, we also set their default maxAge to 0.'
  - url: https://keystonejs.com/docs/fields/overview
    quotes:
      - 'cacheHint (default: undefined): Allows you to specify the dynamic cache control hints'
  - url: https://keystonejs.com/docs/guides/migrate-to-8
    quotes:
      - "log: ['query']"
order: 3
---

[LCP](doc:concepts/web-performance/lcp) is measured on your front end. Keystone affects it in three ways: when you ask it for data, what images it hands out, and how many database queries one request causes.

## Do not ask Keystone while the visitor waits

Build or cache pages in the front end, and refresh them when content changes, for example from an `afterOperation` hook. Then a slow query costs you a slow rebuild, not a slow page. Fetching the main content in the browser is the worst case, because the visitor waits for the page, the script and then the API.

If the front end is a Node.js app such as Next.js, it can import Keystone's context and query the database directly, without an HTTP request. The Admin UI is not part of that setup, so editors need a Keystone server of their own.[^1]

## Images come out at the size they went in

The `image` field passes the upload to your storage unchanged. Its GraphQL type offers an address, a file size, a width and a height, and no way to ask for a smaller version.[^2] A 6 MB photo from an editor is a 6 MB hero image.

- Resize in the front end's image component or in an image CDN in front of the storage.
- Or use the `cloudinaryImage` field, which has `publicUrlTransformed` with width, quality and format arguments:[^3]

```graphql
{
  posts(take: 1) {
    hero {
      publicUrlTransformed(transformation: { width: "1200", height: "675", crop: "fill", fetch_format: "auto", quality: "auto" })
    }
  }
}
```

Ask for a fixed width and height, as here, and use those numbers on the page. The field's own `height` [is wrong](doc:keystone/troubleshoot/layout-shift#cloudinary-images-report-the-wrong-height).

## Nested lists multiply queries

Keystone fetches a "one" relationship, such as each post's author, in a batch. A "many" relationship, such as each post's tags, runs one query per parent item.[^4] Twenty posts with tags and related posts means about forty extra queries.

- Ask for "many" relationships on the detail page, not on the overview.
- Give every list query a `take`. There is no maximum by default.[^5] Set one for all lists with `listDefaults.graphql.maxTake`.[^6]
- Add `isIndexed: true` to fields you filter or sort on, such as a date or status, and `'unique'` to a slug. Text fields are not indexed by default.[^7] The keys behind relationships already are.[^8]

To see what runs, add `'query'` to the `log` list in `db.prismaClientOptions`.[^11] Keystone also emits OpenTelemetry traces if your app has the SDK set up.[^6]

## API responses are not cacheable until you say so

By default no GraphQL answer carries a cache lifetime.[^9] A list's `cacheHint` sets one for queries to that list,[^5] but the shortest lifetime in the answer wins, and object fields such as relationships and images count as zero unless they have a hint too.[^9] Fields accept `graphql.cacheHint`.[^10]

Use `scope: 'PRIVATE'` where access rules give different people different answers. A shared cache could otherwise serve an editor's drafts to the public. For most sites, caching the finished page in the front end is less work and safer.
