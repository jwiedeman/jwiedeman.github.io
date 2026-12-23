---
title: Common problems
summary: Drafts that are public, changes that do not appear, webhooks that are lost, and API errors, with the cause of each in ButterCMS.
status: proven
checked: 2026-12-22
sources:
  - url: https://buttercms.com/docs/api/concepts/blog-posts-key-concepts
    quotes:
      - "still returned when fetched directly by slug"
      - "cannot maintain simultaneous draft and published versions"
  - url: https://buttercms.com/docs/api-reference/blog-posts/retrieve-single-post
    quotes:
      - "This endpoint retrieves posts regardless of their publication status (published, draft, or scheduled)"
  - url: https://buttercms.com/docs/create-content/publishing-lifecycle/previewing-changes
    quotes:
      - "Changes saved will immediately become effective on your live site"
  - url: https://buttercms.com/docs/build-your-app/performance/cdn-global-delivery
    quotes:
      - "whenever content changes, ButterCMS purges the affected Fastly surrogate keys"
  - url: https://buttercms.com/docs/api/concepts/webhooks-overview
    quotes:
      - "there is no automatic retry mechanism for failed deliveries"
      - "Your webhook endpoint must respond within"
      - "Webhooks require account-level enablement, and availability varies by plan."
      - "Post is deleted or unpublished"
      - "collection key shared by every item in that collection"
  - url: https://buttercms.com/docs/build-your-app/webhooks-events/webhook-event-types
    quotes:
      - "ButterCMS does not guarantee the order of webhook deliveries."
      - "Triggered when the file behind an existing media asset changes."
      - "does not change when this happens"
  - url: https://buttercms.com/docs/create-content/media-management/replacing-media-files
    quotes:
      - "This feature requires the Image Editor, which is available on paid plans."
      - "it may take up to 30 seconds to appear on your computer due to browser caching"
  - url: https://buttercms.com/docs/support/troubleshooting/api-error-codes
    quotes:
      - "Your API token does not allow writes."
      - "API Calls limit reached."
      - "Either pass in page_type or ensure only one page has this slug."
      - "An unhandled 500 on the API returns an HTML error page, not a JSON body"
      - "Posts and Collections return the generic"
  - url: https://buttercms.com/docs/build-your-app/performance/usage-limits
    quotes:
      - "send emails or show in-app warnings as you approach your API call or bandwidth limits"
      - "The first signal a Free or Trial account gets is the"
      - "Paid plans use usage-based billing for API overages and are not blocked"
      - "Bandwidth usage isn"
  - url: https://buttercms.com/docs/api/concepts/rate-limits-throttling
    quotes:
      - "so your client sends a second request and the call counts twice"
  - url: https://buttercms.com/docs/build-your-app/performance/monitoring-api-usage
    quotes:
      - "Every request that reaches the API counts toward your API limits"
      - "(CORS preflight) and HEAD requests"
  - url: https://buttercms.com/docs/api/concepts/collections-key-concepts
    quotes:
      - "Versioning (draft over published)"
      - "Available via preview mode only"
      - "for the /v2/content/?keys endpoint and legacy clients"
  - url: https://buttercms.com/docs/create-content/publishing-lifecycle/scheduling-publication
    quotes:
      - "to schedule drafts for Collection items that are already Published"
  - url: https://buttercms.com/pricing/
    quotes:
      - "get a friendly alert as you approach any limit"
order: 1
---

## A draft post is public

A blog post fetched by its slug is returned whatever its status: draft, scheduled or published.[^2] Drafts are hidden only from lists.[^1] So a post page that prints whatever it receives will show a draft to anyone who has the address. Check the status yourself:

```js
const response = await butter.post.retrieve(slug);
const post = response.data.data;
if (post.status !== 'published' && !isPreview) {
  return res.status(404).send('Not found');
}
```

`isPreview` is your own test that the visitor may see drafts. We have not run this against a live account.

If draft pages or collection items are public, look for a hard-coded `preview=1`, or `test=1` for collections,[^12] in the production settings.

## An unfinished edit went live

Saving a change to a published blog post makes it live at once.[^3] The blog engine cannot hold a draft beside the published version.[^1] Pages can. For collection items Butter contradicts itself: one page says they have no draft over published content,[^12] and another describes scheduling such drafts,[^13] so test it on an unimportant item. Rewrite a long post elsewhere first, or build articles as a page type if people need to review changes.

## A published change does not appear

Butter clears its own CDN when content changes,[^4] so the old copy is normally in your application, your build or your own CDN. Request the content from the API directly. If the answer is new, the fault is on your side.

Sites that rely on a webhook to clear the cache have more to check:

- **It may not be included.** Webhooks have to be enabled on the account.[^5] They are a [paid add-on](doc:buttercms#what-the-plan-decides) on some plans.
- **A failed delivery is lost.** Your endpoint has five seconds to answer, and Butter's webhook overview says there is no retry.[^5] Answer first and do the work afterwards. Run a full rebuild every night to catch what was missed.
- **The event is not selected.** Unpublishing a page sends `page.unpublished`, but unpublishing a post sends `post.delete`.[^5] Leave that one out and withdrawn posts stay on your site.
- **The order is not guaranteed.** Do not copy the state out of the payload.[^6] Fetch the item again.
- **Every item has the same ID.** For collections, `data.id` is the key of the whole collection. The item is in `data.itemid`.[^5]

Set webhooks up at **[[fact:buttercms#webhook_path]]**.

## A replaced image still shows the old one

Replacing (on paid plans[^7]) or editing a file in the Media Library keeps its URL.[^6] Butter says the old picture may stay for up to 30 seconds.[^7] For returning visitors it can be much longer. When we requested an image from `cdn.buttercms.com` on 22 December 2026, the response told browsers to keep it for 31 days (`max-age=2678400`).

When the change has to be seen, upload a new file and select it in the content. If you build a static site and resize images during the build, subscribe to `media.updated`, which is sent when the file behind a URL changes.[^6]

## API errors

| Response | Cause |
|---|---|
| 403, "Your API token does not allow writes." | You used the read token to write. [Writing needs its own token](doc:buttercms/admin/access-overview#the-two-api-tokens) |
| 403, "Multiple pages found with slug" | You asked for page type `*` and two types share the slug. Name the page type |
| 404 on a post or collection | The message is the same for both, so check the path and the slug |
| 429, "API Calls limit reached." | A free or trial account has used up the month |
| 500 | The body is an HTML page. Do not parse it as JSON |

All of these are documented by Butter.[^8]

## The API allowance runs out early

Do not wait for a warning. The pricing page promises an alert as you approach a limit,[^14] but the documentation says that none is sent.[^9] A free account finds out when requests start to fail with 429.[^9] A paid account is not blocked but pays for the extra calls.[^9] Three things use calls that you may not expect:

- **Cached answers count.** Every request that reaches Butter is counted, even one that its CDN answers. So are `HEAD` and `OPTIONS` requests.[^11] Only a cache on your side saves calls.
- **A missing slash counts twice.** `/v2/posts` redirects to `/v2/posts/`, and both are counted.[^10]
- **Browsers count.** If visitors' browsers call the API, traffic and bots spend your allowance. Fetch on the server.
