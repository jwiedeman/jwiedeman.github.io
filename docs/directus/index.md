---
title: Directus
summary: A self-hosted or cloud backend that puts an API and an editing app on top of a SQL database.
status: imported
---

Directus connects to a SQL database and gives you REST and GraphQL APIs, permissions, file storage, automations and a web app (the Data Studio) for editing the data. Your tables stay ordinary tables, so you can leave Directus and keep the database.

It does not render a website. The public site is a separate application that reads from the API. See [add scripts and tags](doc:directus/setup/add-scripts) for what that means for third-party scripts.

You can self-host it or use Directus Cloud. Check the license before you self-host: Directus is source-available rather than open source, and from version 12 self-hosted instances run on a Core tier unless they have a license key.

It suits teams that want an admin interface over their own database. If nobody on the team will build a front end, choose a CMS that renders pages.

## Data Layer from Directus API

When your frontend fetches content from Directus, push the response metadata to the data layer. This enables GTM tags to reference content attributes (collection, author, publish date) as analytics dimensions.

```javascript
// composables/useDirectusAnalytics.js
export async function useDirectusAnalytics(collection, itemId) {
  const { data } = await useFetch(
    `${process.env.DIRECTUS_URL}/items/${collection}/${itemId}`,
    { headers: { Authorization: `Bearer ${process.env.DIRECTUS_TOKEN}` } }
  );

  if (data.value) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'content_view',
      content_type: collection,
      content_id: itemId,
      content_title: data.value.data.title,
      content_status: data.value.data.status,
      date_published: data.value.data.date_published
    });
  }
}
```

Run this in `onMounted` (Vue) or `useEffect` (React) to ensure it executes on the client. Server-side rendering will not have access to `window.dataLayer`.

For public content, use the Directus public role with read-only permissions instead of an API token. This avoids exposing credentials in your frontend bundle. Configure the public role in Directus under Settings > Roles & Permissions to grant read access only to the collections your frontend needs.

If you use Directus's `fields` parameter to limit API responses, make sure you include any fields referenced in your data layer push. A minimal request like `?fields=title` will omit `status` and `date_published`, resulting in undefined values in your analytics.

Directus supports relational fields. If your content has an `author` relation, you can resolve it in the API call and include author metadata in the data layer. Use the `fields` parameter with dot notation to fetch nested relations without making multiple API calls.

```javascript
// Fetch with explicit fields for analytics
const { data } = await useFetch(
  `${DIRECTUS_URL}/items/${collection}/${itemId}?fields=title,status,date_published,author.name`,
  { headers: { Authorization: `Bearer ${token}` } }
);
```

## Server-Side Tracking with Flows

Directus Flows is the built-in automation engine. A Flow consists of a trigger (event hook, schedule, or manual) and a chain of operations (webhooks, custom code, email, conditions). You can use Flows to send server-side analytics events when content is created, updated, or deleted -- without any client-side JavaScript.

This is useful for tracking events that do not happen in the browser: form submissions saved directly to Directus, content publishing workflows, or webhook-triggered integrations.

Example Flow that sends a GA4 Measurement Protocol event when a form submission is created:

```json
{
  "name": "Track Form Submission",
  "trigger": "event",
  "options": {
    "scope": ["items.create"],
    "collections": ["form_submissions"]
  },
  "operations": [
    {
      "type": "request",
      "options": {
        "url": "https://www.google-analytics.com/mp/collect?measurement_id=G-XXXXXX&api_secret=SECRET",
        "method": "POST",
        "body": {
          "client_id": "{{$trigger.payload.client_id}}",
          "events": [
            {
              "name": "form_submit",
              "params": {
                "form_name": "{{$trigger.payload.form_name}}"
              }
            }
          ]
        }
      }
    }
  ]
}
```

The `client_id` must be passed from your frontend form as a hidden field and stored in the `form_submissions` collection. Without a valid `client_id`, GA4 will accept the event (returning 204) but will not associate it with a user session. Generate the client ID on the frontend from the GA4 cookie (`_ga`) and include it in the form payload.

The `api_secret` is created in GA4 under Admin > Data Streams > your stream > Measurement Protocol API secrets. It is not the same as your Measurement ID.

You can extend this pattern to track other server-side events. For example, trigger a Flow when an item's `status` field changes from `draft` to `published` by adding a condition operation that checks the previous value against the new value. Chain multiple operations to send events to GA4, Segment, or a custom webhook simultaneously.

An event trigger has two types. **Action (Non-Blocking)** runs after the event and does not slow the API; use it for analytics. **Filter (Blocking)** pauses the change until the flow finishes, so a slow external request would delay every save.

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| API token exposed in client bundle | Using a server-side token in frontend fetch calls | Use the Directus public role with read-only permissions or proxy API calls through your backend |
| CORS blocking API requests from analytics | Directus CORS not configured for your frontend domain | Set `CORS_ORIGIN` in the Directus environment to include your frontend's origin |
| Flows not triggering for public submissions | Trigger scope set to wrong action or collection | Verify the Flow trigger uses `items.create` with the correct collection name |
| Data layer missing on SSG pages | Static generation runs at build time without `window` | Push data layer values in `onMounted` (Vue) or `useEffect` (React), not during SSR |
| Measurement Protocol returns 204 but no data | Wrong `api_secret` or `measurement_id` in the request | Verify both values in GA4 Admin > Data Streams > Measurement Protocol API secrets |
| Slow page loads from Directus API calls | No caching on API responses | Enable Directus built-in caching or use ISR/stale-while-revalidate in your frontend |
| Admin app activity tracked as user traffic | Admin and public site share the same domain and analytics | Filter `/admin` paths in GA4 or deploy the admin app on a separate subdomain |

Many of these issues are specific to the headless architecture where the CMS backend and the analytics frontend operate independently. Testing your data layer with the browser console (`console.log(window.dataLayer)`) after page load is the fastest way to diagnose missing or malformed values. For server-side tracking via Flows, check the Directus Flows log (under Settings > Flows > your flow > Logs) to see execution history and error details.
