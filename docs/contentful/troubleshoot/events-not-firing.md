---
title: Events not firing
summary: Fix GA4, GTM, and pixel events not firing on Contentful — SSR window access errors, client-side route changes, and Rich Text data layer timing
status: imported
order: 2
---

Analytics events failing to fire is a common issue on Contentful-powered sites due to SSR/CSR complexities, client-side routing, and data layer timing. This guide covers Contentful-specific troubleshooting.

For general event troubleshooting, see the [global tracking issues guide](doc:concepts/tracking).

## Common Contentful-Specific Issues

### 1. Server-Side Rendering Issues

**Problem**: Analytics code trying to access `window` on the server.

**Symptoms:**
- `window is not defined` error
- `document is not defined` error
- Analytics not initializing

Check browser console for errors:
```javascript
ReferenceError: window is not defined
ReferenceError: document is not defined
```

#### A. Check for Browser Environment

```typescript
// Wrong - will error on server
const analytics = window.gtag('event', 'page_view')

// Right - check for window first
if (typeof window !== 'undefined' && window.gtag) {
  window.gtag('event', 'page_view')
}
```

#### B. Use useEffect for Client-Side Code

```typescript
'use client'

import { useEffect } from 'react'

export function AnalyticsTracker({ contentfulData }) {
  useEffect(() => {
    // Only runs on client
    if (window.gtag) {
      window.gtag('event', 'content_view', {
        content_id: contentfulData.sys.id,
        content_type: contentfulData.sys.contentType.sys.id,
      })
    }
  }, [contentfulData])

  return null
}
```

#### C. Dynamic Imports for Analytics

```typescript
// Only load analytics on client
if (typeof window !== 'undefined') {
  import('./analytics').then((analytics) => {
    analytics.initialize()
  })
}
```

#### D. Next.js Script Component

```typescript
import Script from 'next/script'

export function Analytics() {
  return (
    <Script
      id="ga4"
      strategy="afterInteractive"  // Only loads on client
      dangerouslySetInnerHTML={{
        __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXXXXX');
        `,
      }}
    />
  )
}
```

### 2. Client-Side Routing Issues

**Problem**: Events not firing on SPA route changes.

**Symptoms:**
- Page views only tracked on initial load
- Events fire once, then stop
- Data layer not updating on navigation

```javascript
// Monitor route changes
console.log('Current route:', window.location.pathname)

// Check if analytics fires on navigation
window.addEventListener('popstate', () => {
  console.log('Route changed, analytics should fire')
})
```

#### A. Next.js App Router

```typescript
'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

export function PageViewTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (window.gtag) {
      const url = pathname + (searchParams?.toString() ? `?${searchParams}` : '')

      window.gtag('config', process.env.NEXT_PUBLIC_GA_ID!, {
        page_path: url,
      })
    }
  }, [pathname, searchParams])

  return null
}
```

#### B. Next.js Pages Router

```typescript
import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function App({ Component, pageProps }) {
  const router = useRouter()

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      if (window.gtag) {
        window.gtag('config', 'G-XXXXXXXXXX', {
          page_path: url,
        })
      }

      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'pageview',
          page: url,
        })
      }
    }

    router.events.on('routeChangeComplete', handleRouteChange)

    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [router.events])

  return <Component {...pageProps} />
}
```

#### C. React Router

```typescript
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function Analytics() {
  const location = useLocation()

  useEffect(() => {
    if (window.gtag) {
      window.gtag('config', 'G-XXXXXXXXXX', {
        page_path: location.pathname + location.search,
      })
    }
  }, [location])

  return null
}
```

#### D. Gatsby

```javascript
// gatsby-browser.js
export const onRouteUpdate = ({ location, prevLocation }) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'G-XXXXXXXXXX', {
      page_path: location.pathname,
    })
  }

  // For GTM
  if (window.dataLayer) {
    window.dataLayer.push({
      event: 'pageview',
      page: location.pathname,
    })
  }
}
```

### 3. Data Layer Timing Issues

**Problem**: Pushing data to data layer before GTM loads.

**Symptoms:**
- `dataLayer is undefined` error
- Variables return undefined in GTM
- Events don't reach GA4/Meta Pixel

```javascript
// Check if dataLayer exists
console.log('dataLayer exists:', typeof window.dataLayer !== 'undefined')

// Check dataLayer contents
console.table(window.dataLayer)

// Check when dataLayer is initialized
const originalPush = window.dataLayer?.push
if (window.dataLayer) {
  window.dataLayer.push = function() {
    console.log('DataLayer push:', arguments[0])
    return originalPush?.apply(window.dataLayer, arguments)
  }
}
```

#### A. Initialize Data Layer Early

```typescript
// app/layout.tsx - Before GTM script
export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];`,
          }}
        />
        {/* GTM script here */}
      </head>
      <body>{children}</body>
    </html>
  )
}
```

#### B. Wait for Data Layer to Exist

```typescript
export function pushToDataLayer(data: any) {
  if (typeof window === 'undefined') return

  // Wait for dataLayer to exist
  const interval = setInterval(() => {
    if (window.dataLayer) {
      clearInterval(interval)
      window.dataLayer.push(data)
    }
  }, 100)

  // Stop after 5 seconds
  setTimeout(() => clearInterval(interval), 5000)
}
```

#### C. Use Callback After GTM Loads

```typescript
export function initializeTracking(contentfulData: any) {
  if (typeof window === 'undefined') return

  // Wait for GTM to be ready
  const checkGTM = setInterval(() => {
    if (window.dataLayer && window.google_tag_manager) {
      clearInterval(checkGTM)

      window.dataLayer.push({
        event: 'content_view',
        content: {
          type: contentfulData.sys.contentType.sys.id,
          id: contentfulData.sys.id,
        },
      })
    }
  }, 100)

  setTimeout(() => clearInterval(checkGTM), 5000)
}
```

### 4. Contentful Preview Mode Tracking

**Problem**: Analytics tracking preview sessions.

**Symptoms:**
- Test data in production analytics
- Inflated metrics from content team
- Duplicate events during preview

```javascript
// Check if in preview mode
const isPreview = new URLSearchParams(window.location.search).get('preview') === 'true'
console.log('Is preview mode:', isPreview)
```

#### A. Detect and Exclude Preview Mode

```typescript
'use client'

export function Analytics() {
  const searchParams = useSearchParams()
  const isPreview = searchParams.get('preview') === 'true' ||
                    searchParams.get('contentful_preview') === 'true'

  if (isPreview) {
    console.log('Preview mode detected, analytics disabled')
    return null
  }

  return <AnalyticsScript />
}
```

#### B. Next.js Preview Mode

```typescript
// Check Next.js preview mode
import { useRouter } from 'next/router'

export function Analytics() {
  const router = useRouter()
  const isPreview = router.isPreview

  if (isPreview) return null

  return <AnalyticsScript />
}
```

#### C. Cookie-Based Detection

```typescript
function isPreviewMode(): boolean {
  if (typeof document === 'undefined') return false

  return document.cookie.includes('contentful_preview=true') ||
         document.cookie.includes('__next_preview_data')
}

export function Analytics() {
  if (isPreviewMode()) return null

  return <AnalyticsScript />
}
```

### 5. Missing Analytics Scripts

**Problem**: Analytics scripts not loading.

**Symptoms:**
- `gtag is not defined` error
- `fbq is not defined` error
- No network requests to analytics domains

```javascript
// Check if scripts loaded
console.log('gtag exists:', typeof window.gtag !== 'undefined')
console.log('fbq exists:', typeof window.fbq !== 'undefined')
console.log('dataLayer exists:', typeof window.dataLayer !== 'undefined')

// Check network tab for script requests
// Look for requests to:
// - googletagmanager.com
// - google-analytics.com
// - connect.facebook.net
```

#### A. Verify Script Tags

Check that scripts are present in HTML:

```typescript
// app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        {/* Verify these scripts are present */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
```

#### B. Check Environment Variables

```typescript
// Verify environment variables are set
const GA_ID = process.env.NEXT_PUBLIC_GA_ID

if (!GA_ID) {
  console.error('GA_ID not found in environment variables')
}

console.log('GA_ID:', GA_ID?.substring(0, 5) + '...')  // Log partial ID
```

#### C. Check CSP Headers

Content Security Policy might block scripts:

```javascript
// next.config.js
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com;
  connect-src 'self' https://www.google-analytics.com;
  img-src 'self' data: https://www.google-analytics.com;
`

module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: ContentSecurityPolicy.replace(/\s{2,}/g, ' ').trim(),
          },
        ],
      },
    ]
  },
}
```

### 6. Duplicate Events

**Problem**: Events firing multiple times.

**Symptoms:**
- Inflated metrics
- Same event firing 2-3 times
- Multiple analytics implementations

```javascript
// Monitor all gtag calls
const originalGtag = window.gtag
window.gtag = function() {
  console.log('gtag call:', arguments)
  if (originalGtag) {
    return originalGtag.apply(window, arguments)
  }
}

// Monitor dataLayer pushes
const originalPush = window.dataLayer.push
window.dataLayer.push = function() {
  console.log('dataLayer push:', arguments[0])
  return originalPush.apply(window.dataLayer, arguments)
}
```

#### A. Prevent Multiple useEffect Calls

```typescript
'use client'

import { useEffect, useRef } from 'react'

export function ContentTracker({ contentfulData }) {
  const tracked = useRef(false)

  useEffect(() => {
    // Only track once
    if (tracked.current) return
    tracked.current = true

    if (window.gtag) {
      window.gtag('event', 'content_view', {
        content_id: contentfulData.sys.id,
      })
    }
  }, [contentfulData.sys.id])  // Only depend on ID

  return null
}
```

#### B. Check for Multiple Implementations

```typescript
// Check if analytics already initialized
if (!window.analyticsInitialized) {
  window.analyticsInitialized = true

  // Initialize analytics
  window.gtag('config', 'G-XXXXXXXXXX')
}
```

#### C. Remove Duplicate Scripts

Check for:
- Multiple GTM containers
- Both GA4 and GTM tracking same events
- Analytics in both code and GTM

### 7. Async Content Loading

**Problem**: Events not firing for dynamically loaded Contentful content.

**Symptoms:**
- Events fire on initial page but not for new content
- Infinite scroll content not tracked
- Modal content not tracked

```javascript
// Log when content loads
console.log('Contentful content loaded:', contentfulData.sys.id)

// Check if event fires
setTimeout(() => {
  console.log('Did event fire?')
}, 1000)
```

#### A. Track in useEffect with Dependencies

```typescript
export function ContentfulArticle({ articleId }) {
  const [article, setArticle] = useState(null)

  useEffect(() => {
    fetchContentfulArticle(articleId).then(data => {
      setArticle(data)
    })
  }, [articleId])

  // Track when article loads
  useEffect(() => {
    if (article && window.gtag) {
      window.gtag('event', 'content_view', {
        content_id: article.sys.id,
        content_type: article.sys.contentType.sys.id,
      })
    }
  }, [article])  // Fires when article changes

  return article ? <Article data={article} /> : <Loading />
}
```

#### B. Intersection Observer for Infinite Scroll

```typescript
export function InfiniteScrollTracker({ contentfulItems }) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const contentId = entry.target.getAttribute('data-content-id')

            if (window.gtag) {
              window.gtag('event', 'content_impression', {
                content_id: contentId,
              })
            }

            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 }
    )

    // Observe all items
    document.querySelectorAll('[data-content-id]').forEach(el => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [contentfulItems])

  return null
}
```

## Debugging Tools & Techniques

### Browser Console Debugging

**Check Analytics Objects:**
```javascript
// Check if analytics loaded
console.log({
  gtag: typeof window.gtag,
  fbq: typeof window.fbq,
  dataLayer: typeof window.dataLayer,
})

// View dataLayer
console.table(window.dataLayer)

// Monitor all events
window.dataLayer.push = function() {
  console.log('Event:', arguments[0])
  return Array.prototype.push.apply(window.dataLayer, arguments)
}
```

**Test Event Firing:**
```javascript
// Manually trigger event
if (window.gtag) {
  window.gtag('event', 'test_event', {
    test_param: 'test_value'
  })
  console.log('Test event sent')
}

// Check if it appears in Network tab
```

### GTM Preview Mode

1. Open GTM workspace
2. Click **Preview**
3. Enter your site URL
4. Navigate and check:
   - Tags firing
   - Variables populating
   - Data layer updates
   - Triggers activating

### Browser Extensions

**GA4:**
- [Google Analytics Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger/)
- Enables GA debug mode
- Shows events in console

**Meta Pixel:**
- [Meta Pixel Helper](https://chrome.google.com/webstore/detail/meta-pixel-helper/)
- Shows pixel events
- Displays parameters

**GTM:**
- [Tag Assistant Legacy](https://chrome.google.com/webstore/detail/tag-assistant-legacy/)
- Shows tags firing
- Validates setup

**Data Layer:**
- [dataLayer Inspector](https://chrome.google.com/webstore/detail/datalayer-inspector/)
- Real-time data layer view
- Shows all pushes

### Network Tab Verification

Open Chrome DevTools → Network:

**GA4:**
```
Filter: google-analytics.com
Look for: /collect?
Check: Payload contains event data
```

**Meta Pixel:**
```
Filter: facebook.net
Look for: /events?
Check: Event parameters present
```

**GTM:**
```
Filter: googletagmanager.com
Look for: gtm.js
Check: Container loads successfully
```

## Environment-Specific Issues

### Development vs Production

**Problem**: Different behavior in dev vs prod.

```typescript
// Use different analytics IDs
const GA_ID = process.env.NODE_ENV === 'production'
  ? process.env.NEXT_PUBLIC_GA_PRODUCTION_ID
  : process.env.NEXT_PUBLIC_GA_DEV_ID

// Enable debug mode in development
if (process.env.NODE_ENV === 'development' && window.gtag) {
  window.gtag('config', GA_ID, {
    debug_mode: true,
  })
}

// Log events in development
function trackEvent(event: string, params: any) {
  if (process.env.NODE_ENV === 'development') {
    console.log('Track:', event, params)
  }

  if (window.gtag) {
    window.gtag('event', event, params)
  }
}
```

### Build-Time vs Runtime Variables

**Problem**: Environment variables not available at runtime.

```typescript
// Next.js: Use NEXT_PUBLIC_ prefix
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX  // Available at runtime

// Don't use
GA_ID=G-XXXXXXXXXX  // Only available at build time

// Check if variable exists
if (!process.env.NEXT_PUBLIC_GA_ID) {
  console.error('GA_ID not found')
}
```

## Framework-Specific Issues

### Next.js

**App Router Client Components:**
```typescript
'use client'  // Required for analytics

import { useEffect } from 'react'

export function Analytics() {
  useEffect(() => {
    // Analytics code here
  }, [])

  return null
}
```

**Pages Router Hydration:**
```typescript
// Avoid hydration errors
const [mounted, setMounted] = useState(false)

useEffect(() => {
  setMounted(true)
}, [])

if (!mounted) return null

return <Analytics />
```

### Gatsby

**Build vs Runtime:**
```javascript
// Check if browser
if (typeof window !== 'undefined') {
  // Analytics code
}

// Use gatsby-browser.js for client-side code
export const onClientEntry = () => {
  // Initialize analytics
}
```

### React SPA

**Initial Load:**
```typescript
// Wait for DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAnalytics)
} else {
  initAnalytics()
}
```

## Common Fixes Checklist

Quick checklist for most common issues:

- [ ] Check `window` exists before using analytics
- [ ] Use `useEffect` for client-side code
- [ ] Track route changes in SPA
- [ ] Initialize data layer before GTM
- [ ] Exclude preview mode from tracking
- [ ] Verify environment variables are set
- [ ] Check CSP headers allow analytics
- [ ] Prevent duplicate useEffect calls
- [ ] Test in incognito (no ad blockers)
- [ ] Check browser console for errors
- [ ] Verify scripts in network tab
- [ ] Use GTM Preview mode
- [ ] Test with browser extensions

## Next Steps

- [GA4 Setup](doc:google-analytics/setup/install)
- [GTM Setup](doc:google-tag-manager/setup/install)
- [Data Layer Structure](doc:google-tag-manager/setup/install)

### 8. Webhook-Based Event Tracking Issues

**Problem**: Server-side events triggered by Contentful webhooks not reaching analytics.

**Symptoms:**
- Content publish events not tracked
- Entry updates not triggering analytics
- Webhook payload not forwarded to analytics
- Server-side tracking inconsistent

```javascript
// Test webhook endpoint
curl -X POST https://your-site.com/api/contentful-webhook \
  -H "Content-Type: application/json" \
  -d '{
    "sys": {
      "type": "Entry",
      "id": "test-entry-id",
      "contentType": {
        "sys": {
          "id": "blogPost"
        }
      }
    },
    "fields": {
      "title": {
        "en-US": "Test Post"
      }
    }
  }'

// Check webhook logs in Contentful
// Settings → Webhooks → Your webhook → Activity log
```

#### A. Server-Side GA4 Tracking with Webhooks

Track content publishing events server-side when Contentful webhooks fire:

```typescript
// pages/api/contentful-webhook.ts or app/api/contentful-webhook/route.ts
import { NextApiRequest, NextApiResponse } from 'next'

const GA4_MEASUREMENT_ID = process.env.GA4_MEASUREMENT_ID
const GA4_API_SECRET = process.env.GA4_API_SECRET

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  try {
    const payload = await req.json()

    // Verify Contentful signature (important!)
    const isValid = verifyContentfulSignature(req)
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid signature' })
    }

    const contentType = payload.sys.contentType?.sys.id
    const entryId = payload.sys.id
    const action = req.headers['x-contentful-topic'] // e.g., 'ContentManagement.Entry.publish'

    // Send to GA4 Measurement Protocol
    await fetch(
      `https://www.google-analytics.com/mp/collect?measurement_id=${GA4_MEASUREMENT_ID}&api_secret=${GA4_API_SECRET}`,
      {
        method: 'POST',
        body: JSON.stringify({
          client_id: 'contentful-webhook', // Unique client identifier
          events: [
            {
              name: 'content_published',
              params: {
                content_type: contentType,
                content_id: entryId,
                action: action,
                environment: payload.sys.environment?.sys.id || 'master',
                timestamp: new Date().toISOString(),
              },
            },
          ],
        }),
      }
    )

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return res.status(500).json({ error: 'Webhook processing failed' })
  }
}

function verifyContentfulSignature(req: NextApiRequest): boolean {
  // Implement signature verification
  // https://www.contentful.com/developers/docs/webhooks/webhook-signatures/
  const signature = req.headers['x-contentful-webhook-signature']
  const body = JSON.stringify(req.body)

  // Verify using your webhook secret
  // ...implementation

  return true // Replace with actual verification
}
```

#### B. Track Content Workflow Events

Track editorial workflow events (draft, review, publish):

```typescript
// api/contentful-webhook.ts
export async function POST(req: NextApiRequest, res: NextApiResponse) {
  const payload = await req.json()
  const topic = req.headers['x-contentful-topic'] as string

  const eventMap: Record<string, string> = {
    'ContentManagement.Entry.create': 'content_created',
    'ContentManagement.Entry.save': 'content_saved',
    'ContentManagement.Entry.publish': 'content_published',
    'ContentManagement.Entry.unpublish': 'content_unpublished',
    'ContentManagement.Entry.delete': 'content_deleted',
  }

  const eventName = eventMap[topic]

  if (eventName) {
    await trackToGA4({
      event: eventName,
      content_type: payload.sys.contentType?.sys.id,
      content_id: payload.sys.id,
      user_id: payload.sys.updatedBy?.sys.id,
      environment: payload.sys.environment?.sys.id,
    })
  }

  return res.status(200).json({ success: true })
}
```

#### C. Forward Webhook Data to Data Layer

For client-side tracking of webhook-triggered updates:

```typescript
// Real-time content updates via WebSocket or polling
export function useContentfulLivePreview() {
  useEffect(() => {
    const ws = new WebSocket(process.env.NEXT_PUBLIC_WEBHOOK_WS_URL!)

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data)

      // Push to data layer when content updates
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'content_updated',
          content: {
            type: data.sys.contentType.sys.id,
            id: data.sys.id,
            action: data.action,
          },
        })
      }
    }

    return () => ws.close()
  }, [])
}
```

#### D. Contentful App Framework Integration

Use Contentful's App Framework to track in-app events:

```typescript
// contentful-app/src/locations/EntryEditor.tsx
import { useSDK } from '@contentful/react-apps-toolkit'
import { useEffect } from 'react'

export function EntryEditor() {
  const sdk = useSDK()

  useEffect(() => {
    // Track when entry is opened
    trackEvent('entry_opened', {
      content_type: sdk.entry.getSys().contentType.sys.id,
      entry_id: sdk.entry.getSys().id,
    })

    // Track when entry is published
    sdk.entry.onSysChanged((sys) => {
      if (sys.publishedVersion && !previouslyPublished) {
        trackEvent('entry_published_in_app', {
          content_type: sys.contentType.sys.id,
          entry_id: sys.id,
        })
      }
    })
  }, [])

  return <div>Entry Editor</div>
}

function trackEvent(eventName: string, params: Record<string, any>) {
  // Send to your analytics endpoint
  fetch('/api/analytics', {
    method: 'POST',
    body: JSON.stringify({ event: eventName, params }),
  })
}
```

#### E. Common Webhook Issues

**Issue**: Webhook not firing

**Checks:**
- Webhook is active in Contentful settings
- URL is accessible (not localhost)
- Webhook filters are configured correctly
- No SSL certificate errors

**Issue**: Webhook fires but analytics not updated

**Checks:**
```typescript
// Add logging to webhook handler
console.log('Webhook received:', {
  topic: req.headers['x-contentful-topic'],
  entryId: payload.sys.id,
  contentType: payload.sys.contentType?.sys.id,
})

// Verify GA4 Measurement Protocol response
const response = await fetch(GA4_ENDPOINT, {...})
console.log('GA4 Response:', response.status, await response.text())
```

**Issue**: Duplicate webhook events

**Solution**: Implement idempotency

```typescript
const processedWebhooks = new Set<string>()

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  const webhookId = req.headers['x-contentful-webhook-name']
  const entryId = payload.sys.id
  const version = payload.sys.version

  const key = `${webhookId}-${entryId}-${version}`

  if (processedWebhooks.has(key)) {
    console.log('Duplicate webhook, skipping')
    return res.status(200).json({ duplicate: true })
  }

  processedWebhooks.add(key)

  // Process webhook
  // ...

  return res.status(200).json({ success: true })
}
```

#### F. Webhook Setup in Contentful

1. Go to **Settings** → **Webhooks**
2. Click **Add Webhook**
3. Configure:
   - **Name**: GA4 Analytics Webhook
   - **URL**: `https://your-site.com/api/contentful-webhook`
   - **Triggers**: Select events (Entry publish, save, delete, etc.)
   - **Content type**: Filter by specific content types (optional)
   - **Headers**: Add authentication headers if needed

4. Add signature verification:
   - Generate secret key
   - Store in environment variables
   - Verify signature in webhook handler

5. Test webhook:
   - Use Contentful's webhook testing tool
   - Check Activity log for delivery status
   - Verify analytics endpoint receives data

**Example Webhook Configuration:**

```json
{
  "name": "Analytics Webhook",
  "url": "https://your-site.com/api/contentful-webhook",
  "topics": [
    "Entry.publish",
    "Entry.unpublish",
    "Entry.delete"
  ],
  "filters": [
    {
      "equals": [
        { "doc": "sys.contentType.sys.id" },
        "blogPost"
      ]
    }
  ],
  "headers": [
    {
      "key": "X-Webhook-Secret",
      "value": "your-secret-key"
    }
  ]
}
```

For general tracking troubleshooting, see the [global tracking issues guide](doc:concepts/tracking/events-not-firing).
