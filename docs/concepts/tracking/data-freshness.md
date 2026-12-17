---
title: "Stale data"
group: "Pipelines and APIs"
order: 2
summary: Understanding and resolving data processing delays and latency in analytics platforms
status: imported
---

Data freshness issues occur when analytics data is delayed, outdated, or unavailable when needed, impacting real-time decision-making, reporting accuracy, and business operations.

## What This Means

Data freshness problems manifest as:
- **Processing delays** - Data takes hours or days to appear in reports
- **Real-time vs batch discrepancies** - Real-time shows different numbers than standard reports
- **BigQuery export delays** - Daily exports arrive late or incomplete
- **API data lag** - Reporting API returns stale data
- **Retroactive data changes** - Yesterday's numbers change today

### Business Impact

**Decision-making delays:**
- Can't react quickly to campaign performance
- Miss optimization windows
- Can't troubleshoot issues in real-time
- Delayed incident detection

**Reporting challenges:**
- Stakeholder reports show incomplete data
- Dashboards display "data processing" messages
- SLA violations for scheduled reports
- Inconsistent numbers across time periods

**Operational impact:**
- Automated alerts fire late
- Integration pipelines fail
- Real-time personalization uses stale data
- A/B tests can't be monitored live

### Understanding Data Latency

| Platform | Real-Time | Standard Reports | API | Exports |
|----------|-----------|------------------|-----|---------|
| GA4 | < 1 minute | 24-48 hours | 24-48 hours | 24-48 hours |
| Adobe Analytics | < 5 minutes | 30-90 minutes | 30-90 minutes | 4 hours |
| Google Ads | < 3 hours | < 3 hours | < 3 hours | 24 hours |
| Meta Ads | Real-time | 24 hours | 24 hours | N/A |

**Note:** These are typical latencies; actual times vary by data volume and platform load.

## How to Diagnose

### 1. Check Platform Status

**Verify platform is operational:**

**GA4:**
- [Google Analytics Status Dashboard](https://status.cloud.google.com/products/analytics)
- Check for "Data Processing Delays" alerts

**Adobe Analytics:**
- [Adobe Status](https://status.adobe.com/)
- Login → System Status
- Check for latency notices

**Google Ads:**
- [Google Ads Status Dashboard](https://ads.google.com/status)

**Meta Ads:**
- [Facebook Business Status](https://status.fb.com/)

**Signs of platform issues:**
- Status page shows degraded performance
- Many users reporting same issue on forums
- Sudden change in latency with no implementation changes

### 2. Compare Real-Time vs Standard Reports

**In GA4:**

**Real-time report:**
1. Reports → Realtime
2. Note current users, events

**Standard report (same metric):**
1. Reports → Engagement → Events
2. Date range: Today
3. Compare to real-time numbers

**Expected behavior:**
- Real-time: Immediate (< 1 minute)
- Standard reports: 24-48 hour delay for full processing

**Red flag:**
- Real-time shows 1,000 events in last 30 min
- Standard report shows 0 events for today
- Gap > 48 hours = processing issue

### 3. Check BigQuery Export Status

**For GA4 BigQuery exports:**

**Verify export schedule:**
1. GA4 Admin → BigQuery Links
2. Check "Streaming" vs "Daily" export type
3. Check export frequency

**Query last export time:**
```sql
-- Check most recent export
SELECT
  MAX(_TABLE_SUFFIX) AS last_export_date
FROM
  `project.dataset.events_*`
```

**Expected:**
- Daily exports: Arrive by 2 PM PT next day
- Streaming exports: Near real-time (minutes)

**Red flags:**
- Daily export missing for yesterday
- Streaming export delayed by hours
- Incomplete data in export tables

### 4. Review Data Processing Settings

**GA4 data collection:**

**Check data retention:**
1. Admin → Data Settings → Data Retention
2. Event data retention: 2 months vs 14 months
3. Verify not exceeded

**Check data filters:**
1. Admin → Data Settings → Data Filters
2. Filters in "Testing" state don't apply to reports
3. Filters must be "Active"

**Adobe Analytics processing rules:**
1. Admin → Processing Rules
2. Check if rules are causing delays
3. Complex rules can slow processing

### 5. Identify API Latency

**Test API response freshness:**

**GA4 Data API:**
```python
from google.analytics.data_v1beta import BetaAnalyticsDataClient
from google.analytics.data_v1beta.types import RunReportRequest
from datetime import datetime, timedelta

client = BetaAnalyticsDataClient()

# Request data from 1 hour ago
request = RunReportRequest(
    property=f"properties/{property_id}",
    date_ranges=[{"start_date": "1daysAgo", "end_date": "1daysAgo"}],
    metrics=[{"name": "activeUsers"}],
)

response = client.run_report(request)

# Check if data is available
if response.row_count == 0:
    print("Data not yet available (latency issue)")
```

**Expected latency:**
- GA4: 24-48 hours for complete data
- Adobe Analytics: 30-90 minutes
- Real-time endpoints faster but less complete

### 6. Monitor Data Completeness

**Check for data drops:**

**Create a monitoring query:**
```sql
-- GA4 BigQuery: Check daily event counts
SELECT
  PARSE_DATE('%Y%m%d', event_date) AS date,
  COUNT(*) AS event_count
FROM
  `project.dataset.events_*`
WHERE
  _TABLE_SUFFIX BETWEEN
    FORMAT_DATE('%Y%m%d', DATE_SUB(CURRENT_DATE(), INTERVAL 7 DAY))
    AND FORMAT_DATE('%Y%m%d', CURRENT_DATE())
GROUP BY
  date
ORDER BY
  date DESC
```

**Red flags:**
- Sudden drop in event count
- Days with 0 events
- Inconsistent daily patterns

### 7. Check Network and CDN Latency

**Client-side tracking delays:**

**Test tracking script load time:**
```javascript
// Measure GTM load time
const gtmStart = performance.now();

// After GTM loads
window.addEventListener('gtm.load', () => {
  const gtmEnd = performance.now();
  console.log(`GTM load time: ${gtmEnd - gtmStart}ms`);

  if (gtmEnd - gtmStart > 5000) {
    console.warn('GTM loading slowly, may delay tracking');
  }
});
```

**Check network requests:**
1. Open DevTools → Network tab
2. Filter by "analytics" or "collect"
3. Check timing for tracking requests
4. Look for failed/timed out requests

**Red flags:**
- Tracking requests taking > 5 seconds
- Failed requests (status 0 or 4xx/5xx)
- Requests blocked by ad blockers

### 8. Review Data Collection Volume

**High volume can cause delays:**

**GA4 property quotas:**
- Standard: 10M events per month
- GA4 360: Higher limits

**Check current usage:**
1. Admin → Property Settings
2. Review event count
3. Check for quota warnings

**Adobe Analytics:**
- Server call limits based on contract
- Overage can trigger throttling

**Signs of volume-related delays:**
- Delays correlate with traffic spikes
- Platform shows quota warnings
- Sampling increases during delays

## General Fixes

### 1. Use Real-Time Data When Needed

**GA4 Realtime Reporting:**

**Access real-time data:**
- Reports → Realtime (UI)
- Realtime Reporting API (programmatic)

**Use cases:**
- Incident detection and response
- Live campaign monitoring
- Real-time dashboard for events
- Immediate conversion tracking

**Limitations:**
- Limited dimensions and metrics
- Last 30 minutes only
- Not suitable for historical analysis
- May not match processed data exactly

**Implementation:**
```javascript
// GA4 Realtime API example
const { BetaAnalyticsDataClient } = require('@google-analytics/data');
const client = new BetaAnalyticsDataClient();

async function getRealtimeData() {
  const [response] = await client.runRealtimeReport({
    property: `properties/${propertyId}`,
    metrics: [{ name: 'activeUsers' }],
    dimensions: [{ name: 'country' }],
  });

  console.log('Active users by country:', response.rows);
}
```

### 2. Implement Streaming BigQuery Exports

**GA4 streaming export:**

**Enable streaming:**
1. Admin → BigQuery Links
2. Select link or create new
3. Enable "Streaming"
4. Check "Include advertising identifiers" if needed

**Benefits:**
- Data available within minutes (not 24-48 hours)
- Near real-time querying
- Better for time-sensitive analysis

**Costs:**
- Higher BigQuery streaming insert costs
- More frequent queries = higher query costs
- Calculate if cost worth the speed

**Query streaming data:**
```sql
-- Streaming data available in events_intraday_YYYYMMDD
SELECT
  event_name,
  COUNT(*) AS event_count
FROM
  `project.dataset.events_intraday_*`
WHERE
  _TABLE_SUFFIX = FORMAT_DATE('%Y%m%d', CURRENT_DATE())
  AND event_timestamp >= UNIX_MICROS(TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 1 HOUR))
GROUP BY
  event_name
```

### 3. Set Up Data Freshness Monitoring

**Automated monitoring:**

**BigQuery scheduled query:**
```sql
-- Run every hour, check for data freshness
CREATE OR REPLACE TABLE `project.dataset.data_freshness_check` AS
SELECT
  CURRENT_TIMESTAMP() AS check_time,
  MAX(TIMESTAMP_MICROS(event_timestamp)) AS last_event_time,
  TIMESTAMP_DIFF(
    CURRENT_TIMESTAMP(),
    MAX(TIMESTAMP_MICROS(event_timestamp)),
    MINUTE
  ) AS minutes_since_last_event
FROM
  `project.dataset.events_*`
WHERE
  _TABLE_SUFFIX = FORMAT_DATE('%Y%m%d', CURRENT_DATE())
```

**Set up alerts:**
```sql
-- Alert if no data in last 2 hours
SELECT
  *
FROM
  `project.dataset.data_freshness_check`
WHERE
  minutes_since_last_event > 120
```

**Send to monitoring tool:**
- Cloud Monitoring / Stackdriver
- Datadog
- PagerDuty
- Email/Slack webhooks

### 4. Use Data API with Proper Expectations

**Understand API latency:**

**GA4 Data API best practices:**
```python
from datetime import datetime, timedelta

# Don't query yesterday's data immediately
# Wait at least 48 hours for complete data
safe_end_date = datetime.now() - timedelta(days=2)

request = RunReportRequest(
    property=f"properties/{property_id}",
    date_ranges=[{
        "start_date": "7daysAgo",
        "end_date": safe_end_date.strftime("%Y-%m-%d")
    }],
    metrics=[{"name": "sessions"}],
)
```

**Cache API responses:**
```python
import hashlib
import json
from functools import lru_cache

@lru_cache(maxsize=100)
def get_ga4_report(property_id, start_date, end_date, cache_duration=3600):
    """Cache API responses for 1 hour"""
    # Make API request
    response = client.run_report(request)
    return response

# API data won't change minute-to-minute
# Cache for at least 30-60 minutes
```

### 5. Optimize Data Processing

**Reduce processing complexity:**

**GA4:**
- Limit custom dimensions/metrics
- Avoid excessive event parameters
- Use standard events when possible
- Reduce event volume (filter spam/bots)

**Adobe Analytics:**
- Simplify processing rules
- Reduce VISTA rule complexity
- Optimize classification imports
- Use server calls efficiently

**GTM:**
- Minimize number of tags firing per event
- Reduce complex custom JavaScript
- Use built-in variables when possible

### 6. Use Data Warehouse for Historical Data

**Offload historical queries:**

**Instead of querying live platform:**
1. Export data to BigQuery/Snowflake/Redshift
2. Run complex queries on warehouse
3. Use warehouse for historical analysis
4. Use platform for recent data

**Benefits:**
- No sampling in warehouse
- Faster complex queries
- More control over data
- Doesn't impact platform performance

**Implementation:**
```sql
-- Combine historical warehouse + recent platform data
WITH
  historical AS (
    SELECT * FROM `warehouse.historical_data`
    WHERE date < CURRENT_DATE() - 7
  ),
  recent AS (
    SELECT * FROM `platform.recent_data`
    WHERE date >= CURRENT_DATE() - 7
  )
SELECT * FROM historical
UNION ALL
SELECT * FROM recent
```

### 7. Implement Data Pipeline Monitoring

**Monitor ETL pipelines:**

**Cloud Composer/Airflow DAG:**
```python
from airflow import DAG
from airflow.operators.python import PythonOperator
from airflow.providers.google.cloud.sensors.bigquery import BigQueryTableExistenceSensor
from datetime import datetime, timedelta

# Wait for GA4 export before running pipeline
wait_for_export = BigQueryTableExistenceSensor(
    task_id='wait_for_ga4_export',
    project_id='project',
    dataset_id='analytics',
    table_id=f'events_{yesterday}',
    timeout=7200,  # Wait up to 2 hours
    poke_interval=300,  # Check every 5 minutes
)

# Run downstream tasks only after export arrives
wait_for_export >> run_transformations
```

**Set SLAs:**
```python
dag = DAG(
    'analytics_pipeline',
    default_args={
        'sla': timedelta(hours=3),  # Alert if takes > 3 hours
        'email_on_failure': True,
        'email': ['data-team@company.com'],
    }
)
```

### 8. Use Measurement Protocol for Server-Side

**Bypass client-side latency:**

**GA4 Measurement Protocol:**
```python
import requests
import time

def send_ga4_event(measurement_id, api_secret, client_id, event_name, params):
    """Send event directly to GA4, bypassing client-side delays"""

    url = f"https://www.google-analytics.com/mp/collect?measurement_id={measurement_id}&api_secret={api_secret}"

    payload = {
        "client_id": client_id,
        "events": [{
            "name": event_name,
            "params": params
        }]
    }

    response = requests.post(url, json=payload)

    # Data still takes 24-48 hours to process
    # But no client-side network delays
    return response.status_code

# Example: Track purchase from backend
send_ga4_event(
    measurement_id="G-XXXXXXXXXX",
    api_secret="your_api_secret",
    client_id="user_123",
    event_name="purchase",
    params={
        "transaction_id": "T12345",
        "value": 99.99,
        "currency": "USD"
    }
)
```

### 9. Plan Around Known Latency

**Build latency into workflows:**

**Reporting schedule:**
```
Daily Report Schedule:
- Don't report on "yesterday" data
- Wait 48 hours for complete GA4 data
- Monday report: Data through previous Friday
- Stakeholder expectation: 2-day reporting lag
```

**Automated reports:**
```python
from datetime import datetime, timedelta

# Always use completed data periods
report_end_date = datetime.now() - timedelta(days=3)
report_start_date = report_end_date - timedelta(days=7)

# This data is complete and won't change
generate_report(report_start_date, report_end_date)
```

### 10. Upgrade to Higher Tier if Needed

**Platform upgrades for better freshness:**

**GA4 360:**
- Higher processing priority
- Faster data availability
- Higher quotas
- SLA guarantees

**Adobe Analytics Prime → Ultimate:**
- Faster processing
- Higher server call limits
- Data Warehouse priority

**Consider if:**
- Current latency blocking business operations
- High-volume property causing delays
- Real-time decision-making critical
- Cost of upgrade < cost of delayed insights
