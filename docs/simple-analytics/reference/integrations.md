---
title: Integrations
summary: Connect Simple Analytics with third-party tools — CRM, marketing, CMS, and data warehouse integration guides.
status: imported
---

Simple Analytics provides API access, embeddable dashboards, and official plugins for popular platforms. This guide covers integration options for connecting Simple Analytics to your website, applications, and third-party tools.

## API Access

### Authentication

Simple Analytics API uses API keys for authentication.

**Generate API Key:**

1. Log into Simple Analytics dashboard
2. Navigate to Account → API Keys
3. Click "Create API Key"
4. Select permissions (read, write, or both)
5. Copy and securely store the key

### Statistics API

**Retrieve Website Statistics:**

```bash
curl "https://simpleanalytics.com/api/websites/example.com/stats" \
  -H "Api-Key: YOUR_API_KEY"
```

**Response:**

```json
{
  "pageviews": 12543,
  "visitors": 3421,
  "pages": [
    {
      "path": "/",
      "pageviews": 4532
    },
    {
      "path": "/blog",
      "pageviews": 2341
    }
  ],
  "referrers": [
    {
      "referrer": "google.com",
      "pageviews": 2134
    }
  ]
}
```

**Query Parameters:**

- `start` - Start date (YYYY-MM-DD)
- `end` - End date (YYYY-MM-DD)
- `fields` - Comma-separated fields to include
- `timezone` - Timezone for date ranges (e.g., "America/New_York")

**Example with Parameters:**

```bash
curl "https://simpleanalytics.com/api/websites/example.com/stats?start=2024-01-01&end=2024-01-31&fields=pageviews,visitors,pages" \
  -H "Api-Key: YOUR_API_KEY"
```

### Events API

**Retrieve Custom Events:**

```bash
curl "https://simpleanalytics.com/api/websites/example.com/events" \
  -H "Api-Key: YOUR_API_KEY"
```

**Send Events via API:**

```bash
curl -X POST "https://queue.simpleanalyticscdn.com/events" \
  -H "Content-Type: application/json" \
  -H "Api-Key: YOUR_API_KEY" \
  -d '{
    "type": "event",
    "hostname": "example.com",
    "event": "signup",
    "metadata": {
      "plan": "pro",
      "source": "homepage"
    }
  }'
```

### Export Data

**CSV Export:**

```bash
curl "https://simpleanalytics.com/api/websites/example.com/export.csv?start=2024-01-01&end=2024-01-31" \
  -H "Api-Key: YOUR_API_KEY" \
  -o analytics.csv
```

**JSON Export:**

```bash
curl "https://simpleanalytics.com/api/websites/example.com/export.json?start=2024-01-01&end=2024-01-31" \
  -H "Api-Key: YOUR_API_KEY" \
  -o analytics.json
```

### Rate Limits

**Limits:**
- 100 requests per minute per API key
- 10,000 requests per day per API key

**Rate Limit Headers:**

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 87
X-RateLimit-Reset: 1640995200
```

## Embedded Dashboards

Share analytics publicly or with password protection.

### Public Dashboard

**Create Public Link:**

1. Dashboard → Settings → Sharing
2. Enable "Public dashboard"
3. Copy public URL
4. Share with stakeholders

**Embed in Website:**

```html
<iframe
  src="https://simpleanalytics.com/example.com?embed=true"
  width="100%"
  height="600"
  frameborder="0">
</iframe>
```

### Password-Protected Dashboard

**Setup:**

1. Dashboard → Settings → Sharing
2. Enable "Password protection"
3. Set password
4. Share link and password separately

### Embed Options

**Customization Parameters:**

```html
<iframe
  src="https://simpleanalytics.com/example.com?embed=true&period=30d&timezone=America/New_York&theme=dark"
  width="100%"
  height="600">
</iframe>
```

**Available Parameters:**

- `embed=true` - Remove navigation and branding
- `period=30d` - Time period (7d, 30d, 90d, 12m)
- `theme=dark` - Light or dark theme
- `timezone=` - Display timezone
- `hide_referrers=true` - Hide referrer data
- `hide_pages=true` - Hide page data

## Official Plugins & Integrations

### WordPress

**Plugin Installation:**

1. Install from WordPress plugin directory
2. Search "Simple Analytics Official"
3. Activate plugin
4. Enter website hostname in settings
5. Configure tracking options

**Manual Integration:**

Add to theme's `header.php`:

```php
<script async defer src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
<noscript><img src="https://queue.simpleanalyticscdn.com/noscript.gif" alt="" referrerpolicy="no-referrer-when-downgrade" /></noscript>
```

**WordPress-Specific Features:**

- Automatic outbound link tracking
- Scroll depth tracking
- Download tracking
- 404 error tracking

### Ghost

**Installation:**

1. Ghost Admin → Settings → Code Injection
2. Add to Site Header:

```html
<script async defer src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
<noscript><img src="https://queue.simpleanalyticscdn.com/noscript.gif" alt="" referrerpolicy="no-referrer-when-downgrade" /></noscript>
```

### Gatsby

**Install Plugin:**

```bash
npm install gatsby-plugin-simple-analytics
```

**Configure (gatsby-config.js):**

```javascript
module.exports = {
  plugins: [
    {
      resolve: 'gatsby-plugin-simple-analytics',
      options: {
        trackPageViews: true,
        events: true,
        eventsGlobal: 'sa_event',
        ignorePages: ['/admin', '/preview']
      }
    }
  ]
}
```

### Next.js

**Install Package:**

```bash
npm install simple-analytics-js
```

**App Router (app/layout.js):**

```javascript
import Script from 'next/script';

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src="https://scripts.simpleanalyticscdn.com/latest.js"
          strategy="afterInteractive"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**Pages Router (_app.js):**

```javascript
import Script from 'next/script';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Script
        src="https://scripts.simpleanalyticscdn.com/latest.js"
        strategy="afterInteractive"
      />
      <Component {...pageProps} />
    </>
  );
}
```

**Track Route Changes:**

```javascript
import { useRouter } from 'next/router';
import { useEffect } from 'react';

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = () => {
      if (window.sa_event) {
        window.sa_event('pageview');
      }
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => router.events.off('routeChangeComplete', handleRouteChange);
  }, [router.events]);

  return <Component {...pageProps} />;
}
```

### Nuxt.js

**Install Module:**

```bash
npm install @simple-analytics/nuxt
```

**Configure (nuxt.config.js):**

```javascript
export default {
  modules: ['@simple-analytics/nuxt'],
  simpleAnalytics: {
    domain: 'example.com',
    autoCollect: true,
    trackEvents: true
  }
}
```

### Hugo

**Add to baseof.html:**

```html
{{ if not .Site.IsServer }}
<script async defer src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
<noscript><img src="https://queue.simpleanalyticscdn.com/noscript.gif" alt="" referrerpolicy="no-referrer-when-downgrade" /></noscript>
{{ end }}
```

### Webflow

1. Site Settings → Custom Code → Header Code
2. Paste:

```html
<script async defer src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
<noscript><img src="https://queue.simpleanalyticscdn.com/noscript.gif" alt="" referrerpolicy="no-referrer-when-downgrade" /></noscript>
```

3. Publish site

### Shopify

1. Online Store → Themes → Edit Code
2. Open `theme.liquid`
3. Add before `</head>`:

```html
<script async defer src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
<noscript><img src="https://queue.simpleanalyticscdn.com/noscript.gif" alt="" referrerpolicy="no-referrer-when-downgrade" /></noscript>
```

## Third-Party Integrations

### Zapier

**Connect Simple Analytics to Zapier:**

1. Create Zapier account
2. Search for Simple Analytics trigger
3. Authenticate with API key
4. Configure trigger (e.g., "New Event")
5. Connect to action in another app

**Example Workflows:**

- New goal completion → Send Slack notification
- Daily pageview report → Update Google Sheets
- New referrer detected → Create Airtable record

### Google Sheets

**Import Data via Apps Script:**

```javascript
function importSimpleAnalytics() {
  const API_KEY = 'YOUR_API_KEY';
  const DOMAIN = 'example.com';

  const url = `https://simpleanalytics.com/api/websites/${DOMAIN}/stats?start=2024-01-01&end=2024-01-31`;

  const options = {
    headers: {
      'Api-Key': API_KEY
    }
  };

  const response = UrlFetchApp.fetch(url, options);
  const data = JSON.parse(response.getContentText());

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.getRange(1, 1).setValue('Pageviews');
  sheet.getRange(1, 2).setValue(data.pageviews);
}
```

### Slack Notifications

**Webhook Integration:**

```javascript
// Server-side code to send daily reports
const fetch = require('node-fetch');

async function sendDailyReport() {
  // Fetch Simple Analytics data
  const stats = await fetch('https://simpleanalytics.com/api/websites/example.com/stats', {
    headers: { 'Api-Key': process.env.SA_API_KEY }
  });
  const data = await stats.json();

  // Send to Slack
  await fetch(process.env.SLACK_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: `Daily Analytics Report`,
      attachments: [{
        fields: [
          { title: 'Pageviews', value: data.pageviews.toString(), short: true },
          { title: 'Visitors', value: data.visitors.toString(), short: true }
        ]
      }]
    })
  });
}
```

## Custom Integrations

### Server-Side Tracking

Send pageviews from your server:

**Node.js:**

```javascript
const fetch = require('node-fetch');

async function trackPageview(path, userAgent, ip) {
  await fetch('https://queue.simpleanalyticscdn.com/simple', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': userAgent,
      'X-Forwarded-For': ip
    },
    body: JSON.stringify({
      url: `https://example.com${path}`,
      ua: userAgent
    })
  });
}
```

**Python:**

```python
import requests

def track_pageview(path, user_agent, ip):
    requests.post('https://queue.simpleanalyticscdn.com/simple',
        headers={
            'Content-Type': 'application/json',
            'User-Agent': user_agent,
            'X-Forwarded-For': ip
        },
        json={
            'url': f'https://example.com{path}',
            'ua': user_agent
        }
    )
```

### Event Tracking

**Client-Side:**

```javascript
// Track custom event
window.sa_event('button_click');

// Event with metadata
window.sa_event('purchase', {
  amount: 99.99,
  currency: 'USD',
  product_id: 'PROD-123'
});
```

**Server-Side:**

```javascript
async function trackEvent(eventName, metadata) {
  await fetch('https://queue.simpleanalyticscdn.com/events', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      type: 'event',
      hostname: 'example.com',
      event: eventName,
      metadata: metadata
    })
  });
}
```

## Data Warehouse Integration

### Export to BigQuery

**Automated Daily Export:**

```python
from google.cloud import bigquery
import requests
import os

def export_to_bigquery():
    # Fetch data from Simple Analytics
    response = requests.get(
        'https://simpleanalytics.com/api/websites/example.com/export.json',
        headers={'Api-Key': os.getenv('SA_API_KEY')},
        params={'start': '2024-01-01', 'end': '2024-01-31'}
    )
    data = response.json()

    # Load to BigQuery
    client = bigquery.Client()
    table_id = 'project.dataset.simple_analytics'

    job = client.load_table_from_json(data, table_id)
    job.result()
```

### Snowflake Integration

```sql
-- Create external function to call Simple Analytics API
CREATE OR REPLACE EXTERNAL FUNCTION fetch_analytics()
  RETURNS VARIANT
  API_INTEGRATION = simple_analytics_api
  AS 'https://simpleanalytics.com/api/websites/example.com/stats';

-- Query analytics data
SELECT * FROM TABLE(fetch_analytics());
```

## Best Practices

**API Usage:**

- Cache responses to reduce API calls
- Use appropriate date ranges to minimize data transfer
- Store API keys securely (environment variables, secrets manager)
- Implement error handling and retry logic
- Monitor rate limit headers

**Embedded Dashboards:**

- Use password protection for sensitive data
- Customize embed parameters for your audience
- Consider mobile responsiveness when embedding
- Test iframe loading performance
- Provide context around embedded analytics

**Event Tracking:**

- Use consistent naming conventions
- Avoid tracking sensitive user data
- Limit metadata to necessary information
- Test events in development before production
- Document custom events for team reference

## Support Resources

- [Simple Analytics API Documentation](https://docs.simpleanalytics.com/api)
- [Plugin Directory](https://docs.simpleanalytics.com/integrations)
- [Contact Support](https://simpleanalytics.com/contact)
- [Community Forum](https://forum.simpleanalytics.com/)
