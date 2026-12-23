---
title: Common problems
summary: Blank previews, edits that do not appear, drafts going live, API refusals and broken images, with the setting behind each.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.storyblok.com/docs/concepts/visual-editor
    quotes:
      - "Storyblok’s security policy requires that you serve the preview over HTTPS (whether deployed or on localhost)."
      - "To allow embedding, add Storyblok to the frame-ancestor directive"
      - "If the path to your webpage is different from the associated story’s slug, open Config in the Visual Editor, and define a Real path."
      - "The draft version of each story’s API response attaches a private _editable property to every block. This property enables live editing"
      - "Add these properties to your HTML so the Visual Editor can access them."
      - "it builds a URL from the base domain (example.com) and the story’s full slug"
      - "handle slug changes to avoid a 404 error when the page refreshes"
  - url: https://www.w3.org/TR/CSP3/
    quotes:
      - "In order to allow backwards-compatible deployment, the frame-ancestors directive overrides the"
  - url: https://www.storyblok.com/docs/concepts/caching
    quotes:
      - "In some server-rendered applications (such as Next.js), the client instance may persist until the server restarts. Use webhooks or custom logic to revalidate the cache as needed."
      - "When you publish new content, the version value updates, but previous responses remain cached under the old cv."
      - "the client stores the cv from the response in memory and reuses it for all subsequent calls"
      - "All requests in the next five minutes receive the cached response, with the exact same content—even if content changes in the meantime."
      - "After the TTL window has expired, the cv doesn’t change automatically. The next content change triggers a new cv."
      - "After you publish a story, version can take a few seconds to update"
      - "content updates don’t appear until the TTL expires and a new change occurs"
      - "Call the flushCache() method to clear the client’s in-memory cache"
      - "Passing the current timestamp as the cv parameter sends every request to the backend"
      - "To avoid rate limit errors, use the multiple stories endpoint rather than the single story endpoint."
  - url: https://www.storyblok.com/docs/api/content-delivery/v2
    quotes:
      - "Cached requests from the CDN 1000 per second Single content entries 50 per second"
      - "Listings with 75 to 100 entries 6 per second"
      - "If a 429 status code is received, slow down requests"
      - "The base URL for the Content Delivery API depends on the server location of the space."
  - url: https://www.storyblok.com/docs/libraries/js/react-sdk
    quotes:
      - "The region parameter is required for non-EU spaces."
  - url: https://www.storyblok.com/docs/concepts/access-tokens
    quotes:
      - "Public: access published content using the Content Delivery API. Use this token in production frontends."
      - "if a token has a scope for a feature that your plan excludes, requests for that feature fail with a 403 status code"
  - url: https://www.storyblok.com/docs/api/content-delivery/v2/stories/the-story-object
    quotes:
      - "Retrieving draft requires a preview access token."
      - "A single request can resolve up to 50 stories. Afterward, all story UUID appear in the rel_uuids property of the response and need to resolve in subsequent API requests."
      - "Set to 2 to resolve first-level relations above the space’s limit of 50 stories."
  - url: https://www.storyblok.com/docs/concepts/internationalization
    quotes:
      - "After you rename a language code, Content Delivery API requests that use the old code don’t return the translated content."
      - "Storyblok sends no webhooks during the rename"
      - "You must set a language code with underscores. For example, es_co instead of es-co."
  - url: https://www.storyblok.com/docs/concepts/assets
    quotes:
      - "The asset is in the trash. Deleting an asset revokes public access while the URL stays in the content."
      - "Deleted assets return a 403 or 404 error message."
      - "The asset is private. Private assets resolve only through a signed URL."
      - "The Image Service returns a 502 for a transformed image whose original asset was deleted."
  - url: https://www.storyblok.com/docs/concepts/technical-requirements
    quotes:
      - "Disable ad and content blockers for https://app.storyblok.com."
  - url: https://www.storyblok.com/docs/quickstarts/nextjs/visual-preview
    quotes:
      - "Open the story, select Config, and type / in the Real path field."
      - "Every component rendered through StoryblokBlock receives an editable prop. Spread it onto the component’s root element."
  - url: https://www.storyblok.com/docs/libraries/js/content-delivery-api-client
    quotes:
      - "the client checks for published content at most once per cvCheckIntervalMs (five minutes by default)"
      - "flushCache() clears only the calling client’s provider, so other processes keep old content for up to a week."
  - url: https://www.storyblok.com/docs/manuals/assets
    quotes:
      - "To recover a deleted asset, select Restore asset."
      - "The Deleted assets tab in the left sidebar stores discarded files."
order: 1
---

Most Storyblok faults sit between the space and your front end: the wrong address, the wrong token, or an old cached answer. Missing analytics has [its own page](doc:storyblok/troubleshoot/events-not-firing), and so do [slow pages](doc:storyblok/troubleshoot/slow-loading).

## The preview is blank or refuses to load

Open the preview address in a normal tab first. If it works there, check these in order:

1. **HTTPS.** The preview must use it, even on localhost.[^1]
2. **Content Security Policy.** Your site has to allow `https://app.storyblok.com` in `frame-ancestors`.[^1]
3. **X-Frame-Options.** `SAMEORIGIN` or `DENY` blocks the editor on its own. An enforced `frame-ancestors` policy overrides it,[^2] so you can add the policy without removing the old header.
4. **Ad blockers.** Storyblok asks editors to turn them off for `app.storyblok.com`.[^10]

## The home page shows a 404 in the preview

The editor builds the address from the story's slug, so a story called `home` opens `/home`. Open the story, select **Config**, and enter `/` as the **Real path**.[^1][^11] Do the same wherever your routes differ from the folder structure. If a page fails only right after its slug was changed, look at custom bridge code, which has to handle slug changes itself.[^1]

## The page loads but blocks cannot be clicked

Click-to-edit depends on the `_editable` property, which arrives with the draft version.[^1] Check that the preview requests `version: "draft"` with a preview token, and that each component puts the attributes on its root element.[^11]

## Published changes do not appear

Storyblok's CDN keys its cache on a number called `cv`, which changes whenever content in the space changes. A site that keeps sending the old number keeps getting the old content.[^3] Look for one of these causes:

- **A long-running server.** `storyblok-js-client` keeps `cv` in memory, and in apps such as Next.js it can survive until the server restarts. Call `flushCache()` from a publish webhook.[^3] The newer `@storyblok/api-client` looks for changes by itself, every five minutes by default. With several server processes, a flush reaches only the one that received the webhook.[^12]
- **A lifetime set on the token.** A token with a TTL freezes `cv` for that time. When it ends, nothing changes until someone edits content again, so the last edit of the day can stay invisible.[^3]
- **Fetching too soon.** The version number can take a few seconds to update after publishing.[^3]
- **Your own cache or static build.** Storyblok cannot clear those. Rebuild or revalidate from a webhook.

Do not send the current time as `cv` to force fresh content. Every request then goes past the cache and counts against your limit.[^3]

## Drafts appear on the live site

Production is using a preview token and asking for `version: "draft"`. Switch it to a public token, which can read only published content.[^6] Drafts require a preview token,[^7] so the public token closes the leak. Change the requested version to `published` as well.

## The API answers 429, 403 or nothing found

| Symptom | Cause | Fix |
|---|---|---|
| 429 | Too many uncached requests: 50 a second for single stories, 6 a second for lists of 75 to 100[^4] | Retry with growing delays; in static builds fetch lists, not single stories[^3] |
| Requests fail for a space that is not in Europe | Each region has its own API address, and the code is calling the European one[^4] | Set `region` in the SDK[^5] |
| 403 from the Management API | The token has a scope your plan does not include[^6] | Check the plan; for older tokens, see [the December 2026 cutoff](doc:storyblok/admin/access-overview#tokens-for-scripts-and-integrations) |
| Some linked stories are bare IDs | By default one request resolves at most 50 related stories[^7] | Add `resolve_level=2`, or fetch the rest from `rel_uuids`[^7] |
| A translation falls back to the default language | The language code was renamed, or `fallback_lang` uses a hyphen instead of an underscore[^8] | Update the code in your front end and rebuild; the rename sends no webhook[^8] |

## An image is broken

A 403 on an asset address means the file is in the trash or marked private; a deleted file can also return 404. Deleting an asset leaves its address in your content. A resized version of a deleted image returns 502 instead.[^9] Restore the file from **Deleted assets** in the asset library,[^13] or use a signed address if it is meant to be private.[^9]
