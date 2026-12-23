---
title: Slow loading
summary: The website template sends many images at full width and quality 100, and Payload adds a first-visit retry to every page. Fix those, then the queries.
applies_to: Payload 3
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/src/components/Media/ImageMedia/index.tsx
    quotes:
      - ".map(([, value]) => `(max-width: ${value}px) ${value * 2}w`)"
      - "quality={100}"
  - url: https://html.spec.whatwg.org/multipage/images.html
    quotes:
      - "<source-size-value> = <length>"
      - "Otherwise, there is a parse error; continue."
      - "Return 100vw."
  - url: https://nextjs.org/docs/app/api-reference/components/image
    quotes:
      - "Default quality is 75"
      - "Higher values increase file size and visual fidelity."
      - "a value outside that list is coerced to the closest allowed entry"
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/next.config.ts
    quotes:
      - "qualities: [100],"
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/next/src/withPayload/withPayload.js
    quotes:
      - "key: 'Critical-CH', value: 'Sec-CH-Prefers-Color-Scheme',"
      - "source: '/:path*',"
      - "Unless explicitly disabled by the user, by passing `devBundleServerPackages: true` to withPayload"
  - url: https://developer.chrome.com/docs/privacy-security/user-agent-client-hints
    quotes:
      - "instructs the browser to retry the initial request with the critical hint if it was omitted"
      - "Because retrying adds a round trip on first load, reserve Critical-CH for essential cases."
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/admin-bar/src/AdminBar.tsx
    quotes:
      - "const meRequest = await fetch(`${cmsURL}${apiPath}/${authCollectionSlug}/me`, {"
      - "authCollectionSlug = 'users',"
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/src/app/(frontend)/layout.tsx
    quotes:
      - "<AdminBar adminBarProps={{ preview: isEnabled, }} />"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/performance/overview.mdx
    quotes:
      - "Ensure that your database is hosted in the same region as your server"
      - "If a particular field is queried often, build an [Index]"
      - "do not bundle the entire package as this can significantly increase your bundle size"
      - "In Next.js 15, add `--turbo` to your dev script"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/queries/depth.mdx
    quotes:
      - "By default, this is set to `2`."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/queries/select.mdx
    quotes:
      - "By default, Payload's APIs will return _all fields_ for a given collection or global."
      - "The `defaultPopulate` property allows you specify which fields to select when populating the collection from another document."
      - "it is important to specify `filename: true` as well"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/production/building-without-a-db-connection.mdx
    quotes:
      - "**Note that it will disable static optimization and your site will be slower**."
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/next/src/utilities/getRequestTheme.ts
    quotes:
      - "const themeFromHeader = headers.get('Sec-CH-Prefers-Color-Scheme') as Theme"
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/src/components/Card/index.tsx
    quotes:
      - '<Media resource={metaImage} size="33vw" />'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains how to find which part of a page is slow. The causes below come from Payload or its website template. Measure a production build, not the development server.

## Images from the website template are too large

The template's image component has two costly settings.

**It asks for full-width images unless told otherwise.** Its default `sizes` attribute is built from entries like `(max-width: 768px) 1536w`.[^1] A size has to be a length such as `50vw` or `400px`. By the HTML standard a browser discards the invalid entries and assumes the image fills the window.[^2] An image in a half-width column is then loaded about twice as wide as it needs to be. The template's own cards avoid this by passing `33vw`.[^14]

**It uses quality 100.**[^1] The Next.js default is 75, and higher values make larger files.[^3]

To fix both:

1. Pass a real `size` to the `Media` component wherever the image is not full width, for example `size="(max-width: 768px) 100vw, 33vw"`.
2. In `ImageMedia/index.tsx`, change the fallback to `100vw` and `quality` to `75`.
3. In `next.config.ts`, change `qualities: [100]`[^4] to `[75]`. If you skip this, Next.js moves your 75 back to the nearest value on the list,[^3] which is 100.

## Every first visit makes an extra trip

`withPayload` in your Next.js config adds a `Critical-CH` header to every path, public pages included. It asks for the visitor's light or dark preference.[^5] A browser that supports the header has to repeat the first request with that value added, and Google warns that this costs a round trip.[^6] The page itself may be perfectly cached and still start late.

We found no option in that function to turn it off. Filter the header out by replacing the `export default` line in `next.config.ts`:

```ts
const config = withPayload(nextConfig)
const payloadHeaders = config.headers!

config.headers = async () =>
  (await payloadHeaders()).map((rule) => ({
    ...rule,
    headers: rule.headers.filter((h) => h.key !== 'Critical-CH'),
  }))

export default config
```

We have not run this in a live project. Look at the admin panel's login page in dark mode afterward, since Payload uses the value to pick the panel's theme.[^13] To see whether you have the problem, look for `critical-ch` in the response headers of your home page.

## Every page asks whether the visitor is an editor

The template puts an admin bar in the layout of the public site.[^8] In the browser, it calls `/api/users/me` on each full page load, for every visitor.[^7] This does not delay the page much, but it sends a request to your server even when the page came from a CDN. Show the bar only in draft mode, or remove it.

## Queries load more than the page needs

- **Related documents.** Payload follows relationships two levels deep by default.[^10] A list of posts brings each author, and whatever the author links to. Set `depth: 0` or `1` where that is enough.
- **All fields.** You get every field unless you name them with `select`. For documents that are linked from many places, set `defaultPopulate` on the collection. For uploads include `filename` as well as `url`, or the address comes back empty.[^11]
- **Fields without an index.** Add `index: true` to a field you often search by.[^9]
- **Distance.** Keep the database in the same region as the server.[^9] A page that runs ten queries in turn pays for the distance ten times.

Best of all is to run no query while the visitor waits. Leave pages static and [clear them when content changes](doc:payload/troubleshoot/common-problems#a-published-change-does-not-show-on-the-site). Setting `dynamic = 'force-dynamic'` to get a build through without a database makes the site slower.[^12]

## The admin interface ends up in the public bundle

If your site uses a component from `@payloadcms/ui`, import it by its full path, such as `@payloadcms/ui/elements/Button`. Importing from `@payloadcms/ui` can pull in the whole library.[^9]

## Only development is slow

Payload leaves its server packages out of the development bundle unless `withPayload` is called with `devBundleServerPackages: true`.[^5] If your config has that, remove it. On Next.js 15, also add `--turbo` to the `dev` script.[^9]
