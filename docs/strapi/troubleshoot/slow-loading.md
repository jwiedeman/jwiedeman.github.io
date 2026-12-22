---
title: Slow loading (LCP)
summary: "Most of the delay comes from calling Strapi while the visitor waits, asking it for too much, or serving the original upload as the main image."
status: proven
checked: 2026-12-22
sources:
  - url: https://strapi.io/pricing-cloud
    quotes:
      - 'Runtime behavior Sleeps when idleSleeps when idle Always onAlways on Always onAlways on'
      - 'Additional API requests: +$1.50 per 25k'
      - '100k API requests'
  - url: https://docs.strapi.io/cloud/getting-started/caching
    quotes:
      - 'Responses from dynamic apps served by Strapi Cloud are not cached by default.'
      - 'you must set the Cache-Control header in the app''s HTTP response functions'
  - url: https://support.strapi.io/articles/8544110758-why-populate-deep-plugins-are-not-recommended-in-strapi
    quotes:
      - 'Strapi Cloud does not provide built-in query caching'
      - 'populate=deep is not recommended for production use'
      - 'Avoid going deeper than 3 levels of population'
  - url: https://docs.strapi.io/cms/api/rest/populate-select
    quotes:
      - 'In production, always use explicit population instead of wildcards like populate=*.'
      - 'Combine fields and populate parameters to select specific fields on both the main entry and its relations.'
  - url: https://strapi.io/blog/strapi-rest-cache-plugin-now-supports-strapi-v5
    quotes:
      - 'The plugin automatically invalidates (or "busts") cached entries when the underlying content changes'
      - 'The Strapi Rest Cache plugin from the Strapi Community organization has been migrated to Strapi v5!'
  - url: https://docs.strapi.io/cms/configurations/middlewares
    quotes:
      - 'compression No No'
      - 'br Toggle Brotli compression Boolean true'
      - 'gzip Toggle gzip compression Boolean false'
  - url: https://support.strapi.io/articles/7160354578-why-sqlite-should-not-be-used-in-production
    quotes:
      - 'it is not recommended for production Strapi deployments'
      - 'SQLite''s file-based architecture can lead to locking and write contention'
  - url: https://docs.strapi.io/cms/features/media-library
    quotes:
      - 'large 1000px medium 750px small 500px'
      - 'Breakpoint changes will only apply to new images, existing images will not be resized or have new sizes generated.'
      - 'Apps scaffolded with create-strapi-app include a pre-configured security block in the generated config/plugins.* file.'
      - 'Enabling this option will generate multiple formats (small, medium and large) of the uploaded asset.'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/upload/server/src/services/image-manipulation.ts
    quotes:
      - 'if (breakpointSmallerThan(breakpoint, originalDimensions)) {'
      - 'ext: file.ext, mime: file.mime,'
      - 'quality: sizeOptimization ? 80 : 100'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/upload/server/src/middlewares/upload.ts
    quotes:
      - 'koaStatic(strapi.dirs.static.public, { defer: true, ...localServerConfig })'
  - url: https://github.com/koajs/static/blob/master/Readme.md
    quotes:
      - 'Browser cache max-age in milliseconds. defaults to 0'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/upload/server/src/services/upload.ts
    quotes:
      - 'keep a constant hash and extension so the file url doesn''t change when the file is replaced'
  - url: https://strapi.io/blog/running-strapi-self-hosted-vs-strapi-cloud
    quotes:
      - 'Free plan projects scale to zero after a period of inactivity, with cold starts up to a minute when traffic returns.'
      - 'Paid plans disable scale-to-zero, so response times stay consistent.'
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric and how to measure it. With Strapi, first find out whether the visitor waits for the API at all. If the pages are built in advance or cached, Strapi's speed does not matter and you can go straight to [images](#send-the-right-image-file).

## Do not call Strapi for every visit

Build pages ahead of time, or cache them in the front end, and let a [webhook](doc:strapi/troubleshoot/common-problems#published-content-does-not-appear-on-the-site) refresh them when someone publishes. This helps more than any setting inside Strapi.

It matters most on Strapi Cloud:

- **The Starter plan sleeps when idle,** according to the price list, while Pro and Business stay on.[^1] An older Strapi article, written for the previous plans, says that paid plans do not sleep.[^13] If the price list is right, the first visitor after a quiet spell waits for the server to start. We found no published figure for Starter. For its former Free plan, Strapi spoke of up to a minute.[^13] Test yours after an idle night.
- **API responses are not cached by default.** The Cloud CDN keeps one only if your code sets a `Cache-Control` header on it.[^2] Cloud has no cache for database queries either.[^3]
- **Every call is counted.** Starter includes 100,000 a month, and more cost $1.50 per 25,000.[^1]

If the API has to answer live, the community REST Cache plugin stores responses and drops them when content changes.[^5] It is an extra dependency, not part of Strapi.

## Ask for less

`populate=*` loads every relation one level down, and plugins that add `populate=deep` go much further. Strapi advises against both in production.[^4][^3] The cost grows as editors add relations, so a page that was quick at launch gets slower without a code change.

Name the fields and relations the page uses:[^4]

```text
/api/articles?fields[0]=title&fields[1]=slug&populate[cover][fields][0]=url&populate[cover][fields][1]=formats&populate[author][fields][0]=name
```

Strapi suggests staying within three levels.[^3] If a page needs more, load the lower part separately.

## Server settings that are off by default

- **Compression.** Strapi's compression middleware is not switched on in a new project.[^6] If your proxy or CDN does not compress JSON, add `strapi::compression` to `config/middlewares`. It uses Brotli, and gzip stays off unless you set it.[^6]
- **Database.** SQLite is meant for development. Under real use it causes locking and slow responses, and Strapi advises against it in production.[^7]

## Send the right image file

The `url` of an image is the full-size upload. Strapi also makes smaller copies, listed under `formats`, whose longest side is 500, 750 or 1000 pixels.[^8] Three things to know about them:

- **A copy exists only if the original is larger.**[^9] Code that reads `formats.large.url` fails on a small picture. Fall back to `url`.
- **There is nothing between 1000 pixels and the original.** A wide banner on a large or sharp screen gets the whole upload. Add a size to the breakpoints:

  ```js
  // config/plugins.js
  module.exports = () => ({
    upload: {
      config: {
        breakpoints: { xlarge: 1920, large: 1000, medium: 750, small: 500 },
      },
    },
  });
  ```

  Add this to the `upload` block that is already there. A new project's file also holds the list of allowed upload types,[^8] and replacing the file removes that protection. New sizes apply to new uploads only,[^8] so upload the important images again.
- **The file type does not change.** A JPEG gives JPEG copies.[^9] For WebP or AVIF, use the image service of your framework or CDN.

Put the copies in `srcset`, as described under [responsive images](doc:concepts/mobile/responsive-images), and do not lazy-load the main image.

## Uploads that are never cached

With the default storage, Strapi serves uploads itself, through a library that sets a browser cache time of zero unless told otherwise.[^10][^11] Returning visitors check every image again. Set `providerOptions.localServer.maxage` for the upload plugin in `config/plugins`, in milliseconds, or put a CDN in front.

Do not choose a very long time. When an editor replaces a file, its address stays the same,[^12] so visitors keep the old picture until the time runs out.
