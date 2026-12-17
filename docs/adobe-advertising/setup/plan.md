---
title: Plan the implementation
summary: How to implement Adobe Advertising Cloud conversion tracking with DSP integration, Adobe Analytics connection, and Audience Manager activation.
status: imported
order: 1
---

Adobe Advertising Cloud sits at the center of Adobe's programmatic ecosystem, tying together DSP buying, search management, and creative optimization under a single platform. A broken implementation here does not just lose conversion data -- it severs the feedback loop between Adobe Analytics attribution, Audience Manager segment activation, and the DSP's algorithmic bidding. Getting the conversion tags, analytics integration, and audience pipes right from day one determines whether the platform can optimize spend or is flying blind.

## Why Proper Implementation Matters

### Campaign Optimization Depends on Conversion Signals

Adobe Advertising Cloud's optimization algorithms use conversion data to adjust bidding across display, video, connected TV, and audio inventory. Without accurate conversion tracking:

- **Custom bidding goals** cannot calculate effective CPA or ROAS targets
- **Audience suppression** fails because the platform cannot identify converters
- **Cross-channel attribution** in Adobe Analytics loses the advertising dimension data
- **Viewthrough conversions** go unrecorded, undervaluing upper-funnel display and video spend

### The Adobe Ecosystem Multiplier

Adobe Advertising Cloud is not a standalone platform. It shares data with:

- **Adobe Analytics** -- advertising dimensions (AMO ID) flow into Analysis Workspace for attribution modeling
- **Adobe Audience Manager** -- segments built from Analytics traits activate directly in DSP campaigns
- **Adobe Experience Platform** -- Real-Time CDP audiences can be pushed to Advertising Cloud for targeting
- **Adobe Target** -- personalization audiences can overlap with media suppression lists

A misconfigured integration in any one of these connections creates data mismatches that compound across the entire stack.

### Privacy and Compliance

Adobe Advertising Cloud operates across regulatory jurisdictions:

- GDPR requires consent before dropping conversion cookies in the EU
- CCPA mandates opt-out mechanisms for California users
- The Adobe Experience Cloud ID Service (ECID) must be configured to respect consent signals
- ITP and ETP browser restrictions affect first-party cookie duration for conversion attribution

## Pre-Implementation Planning

### Access and Permissions

**Adobe Admin Console Setup**:
1. Confirm your Organization ID in the Admin Console at `adminconsole.adobe.com`
2. Request Product Admin access to Adobe Advertising Cloud
3. Ensure you have access to the relevant Advertiser accounts within the platform
4. Verify Adobe Analytics product profile access includes the report suites that will receive advertising data

**Required Roles**:
- **Advertising Cloud Admin**: Full access to conversion tags, DSP campaigns, and account settings
- **Analytics Admin**: Ability to configure advertising integrations and manage report suite settings
- **Audience Manager Admin**: Permission to create and share audience segments with DSP
- **Tag Manager Publisher**: Ability to publish conversion tags via Adobe Launch or GTM

**Cross-Team Coordination**:
- Media team: Owns DSP campaign structure and bidding goals
- Analytics team: Owns report suite configuration and eVar/event allocation
- Engineering team: Deploys conversion tags and server-side API endpoints
- Legal/Privacy team: Approves consent configuration and data processing agreements

### Account Structure Decisions

Before deploying any tags, resolve these structural questions:

**Advertiser Hierarchy**:
- How many Advertiser accounts exist (one per brand, region, or business unit)?
- Which Campaign Manager 360 (CM360) Floodlight configuration will be used for shared conversion tracking?
- Are there existing Floodlight activities that should be reused vs. new ones created for Advertising Cloud?

**Attribution Windows**:
- Click-through window: 30 days (default) or custom
- View-through window: 14 days (default) or custom -- this is where display and video get credit
- Cross-device attribution: Enabled via ECID identity graph or disabled

**Conversion Event Inventory**:

| Event | Type | Value | Priority |
|-------|------|-------|----------|
| Purchase | Transaction | Dynamic (revenue) | Primary |
| Lead Submit | Counter | Estimated ($50) | Primary |
| Add to Cart | Counter | None | Secondary |
| Product View | Counter | None | Audience building |
| Newsletter Signup | Counter | Estimated ($5) | Secondary |

## Implementation Walkthrough

### Step 1: Deploy the Adobe Experience Cloud ID Service

ECID is the foundation for cross-solution identity. Without it, Analytics for Advertising integration and cross-device tracking will not function.

**Via Adobe Launch (Tags)**:

In Adobe Experience Platform Data Collection (Launch), add the Experience Cloud ID Service extension:

1. Navigate to `experience.adobe.com` > Data Collection > Tags
2. Open your Launch property
3. Go to Extensions > Catalog
4. Install "Experience Cloud ID Service"
5. Configure with your Organization ID (format: `XXXXXXXXXXXXXXXXXXXXX@AdobeOrg`)

```html
<!-- ECID deploys automatically via Launch. Verify it loads by checking for this in the network tab: -->
<!-- Request to: dpm.demdex.net/id?... -->
<!-- Response includes: d_mid (Marketing Cloud ID) -->
```

**Verify ECID is working**:
- Open Adobe Experience Platform Debugger (Chrome extension)
- Navigate to the Summary tab
- Confirm "Experience Cloud ID" shows a valid MID value
- Verify the Organization ID matches your account

### Step 2: Configure Adobe Analytics for Advertising

This integration passes advertising dimensions (AMO ID, placement, creative) into Analytics for unified attribution.

**In Adobe Analytics Admin**:
1. Navigate to Admin > Report Suites > Edit Settings > Advertising Analytics
2. Enable "Analytics for Advertising Cloud"
3. Allocate reserved eVars and events:
   - **AMO ID eVar**: Stores the click-through tracking parameter (auto-populated)
   - **AMO Cost event**: Records cost data from Advertising Cloud
   - **AMO Impressions event**: Records impression data
   - **AMO Clicks event**: Records click data

**In Advertising Cloud Settings**:
1. Go to Settings > Integrations > Adobe Analytics
2. Select the report suite(s) to receive advertising data
3. Map the eVar and event numbers allocated in Analytics Admin
4. Enable viewthrough tracking (requires ECID on both the ad-served page and your site)

### Step 3: Deploy Conversion Tags

Adobe Advertising Cloud conversion tags fire on your website to record when users complete valuable actions after seeing or clicking an ad.

**Via Google Tag Manager**:

```html
<!-- Adobe Advertising Cloud Conversion Tag -->
<script>
  // Replace with your actual Advertiser ID and conversion event values
  var adcConversionTag = new Image(1, 1);
  adcConversionTag.src = 'https://ad.doubleclick.net/ddm/activity/src=ADVERTISER_ID'
    + ';type=ACTIVITY_GROUP'
    + ';cat=ACTIVITY_TAG'
    + ';qty=1'
    + ';cost=' + transactionValue
    + ';dc_lat=;dc_rdid=;tag_for_child_directed_treatment=;tfua='
    + ';npa=;gdpr=${GDPR};gdpr_consent=${GDPR_CONSENT_755}'
    + ';ord=' + (Math.random() * 10000000000000);
</script>
```

**GTM Configuration**:
1. Create a new Custom HTML tag in GTM
2. Paste the conversion tag code with dynamic variables
3. Set the trigger to fire on conversion events (e.g., purchase confirmation, form submission)
4. Pass dynamic values via GTM variables:
   - `transactionValue`: Data Layer Variable mapped to order total
   - `orderId`: Data Layer Variable mapped to transaction ID

**Tag Types**:
- **Counter tags**: Fire once per session (leads, signups). Use `ord=1` or a session-unique value.
- **Sales tags**: Fire on transactions with revenue. Use `cost=` for transaction value and `qty=` for item count.

### Step 4: Implement Server-Side Conversion API

For backend conversions that happen after the initial website visit (phone orders, CRM-qualified leads), use the Advertising Cloud Conversion API.

```python
import requests
import hashlib
import time

ADOBE_API_ENDPOINT = "https://api.advertising.adobe.com/v1/conversions"
API_KEY = "your_api_key"
API_SECRET = "your_api_secret"

def upload_offline_conversion(transaction_id, conversion_value, email, timestamp):
    """Upload an offline conversion to Adobe Advertising Cloud."""
    hashed_email = hashlib.sha256(email.lower().strip().encode()).hexdigest()

    payload = {
        "conversions": [{
            "advertiser_id": "ADV_123456",
            "activity_group": "sales",
            "activity_tag": "offline_purchase",
            "transaction_id": transaction_id,
            "conversion_value": conversion_value,
            "currency": "USD",
            "timestamp": timestamp,
            "user_identifiers": {
                "hashed_email": hashed_email
            }
        }]
    }

    headers = {
        "Authorization": f"Bearer {get_access_token()}",
        "Content-Type": "application/json",
        "x-api-key": API_KEY
    }

    response = requests.post(ADOBE_API_ENDPOINT, json=payload, headers=headers)
    return response.json()
```

### Step 5: Configure Audience Manager Integration

Audience Manager segments feed directly into Advertising Cloud DSP for targeting and suppression.

**Create Trait-Based Segments**:
1. In Audience Manager, navigate to Audience Data > Traits
2. Create traits based on Analytics events (e.g., "Purchased in last 30 days")
3. Build segments combining multiple traits
4. Navigate to Destinations > Create Destination
5. Select "Adobe Advertising Cloud" as the destination type
6. Map segments to the destination

**Common Audience Strategies**:
- **Suppression**: Exclude recent purchasers from prospecting campaigns
- **Lookalike**: Use first-party segments as seeds for algorithmic audience expansion in DSP
- **Sequential messaging**: Target users who visited product pages but did not convert
- **Cross-sell**: Target past purchasers with complementary product campaigns

### Step 6: Configure DSP Campaign Tracking

In the Advertising Cloud DSP, link your conversion activities to campaign optimization goals:

1. Navigate to Campaigns > Campaign Settings > Goals
2. Under "Optimization Goal," select the conversion activity (e.g., "Purchase")
3. Set the target CPA or ROAS
4. Under "Conversion Attribution," configure:
   - Click lookback window
   - Impression lookback window
   - Cross-device attribution (if ECID is deployed)
5. Enable frequency capping to avoid oversaturation

## Verification and QA

### Tag Validation

**Adobe Experience Platform Debugger**:
1. Install the Chrome extension from the Chrome Web Store
2. Navigate to your conversion pages
3. Open the debugger and check:
   - ECID is present and consistent across pages
   - Advertising Cloud conversion tags fire on the correct pages
   - Analytics for Advertising variables (AMO ID eVar) populate on ad-clicked sessions
   - Consent signals pass correctly (GDPR consent string if applicable)

**Campaign Manager 360 Verification**:
1. In CM360, navigate to Floodlight > Activities
2. Check the "Last Activity" timestamp for each conversion tag
3. Use the "Floodlight Activity Verification" tool to test tag firing
4. Confirm that the activity counts match your expected test conversions

**Network Tab Inspection**:
- Filter for requests to `ad.doubleclick.net/ddm/activity/`
- Verify the `src=`, `type=`, and `cat=` parameters match your configuration
- Confirm `cost=` and `qty=` values are populated for sales tags
- Check that `gdpr=` and `gdpr_consent=` parameters are present for EU traffic

### Attribution Validation

**In Adobe Analytics**:
1. Navigate to Analysis Workspace
2. Create a report with the AMO ID dimension
3. Filter to sessions where AMO ID is populated
4. Verify that conversion events (purchases, leads) appear attributed to advertising campaigns
5. Check viewthrough conversions by filtering for AMO ID entries without a click-through referrer

**In Advertising Cloud Reports**:
1. Navigate to Reports > Conversion Reports
2. Set the date range to include your test period
3. Verify that conversion counts and values match what you recorded during testing
4. Check cross-device attribution metrics if ECID is enabled

### Audience Validation

1. In Audience Manager, navigate to Audience Data > Segments
2. Verify that segments are populating with expected member counts
3. In Advertising Cloud DSP, check that shared segments appear under Audiences
4. Create a test campaign targeting a known segment and verify the audience size matches

## Deployment Artifacts

After implementation, maintain these documents:

- **Tracking plan**: Conversion events, parameters, attribution windows, and tag IDs
- **GTM container documentation**: Workspace link, version history, and tag descriptions
- **Analytics integration settings**: Report suite IDs, eVar/event allocations, AMO ID configuration
- **Audience segment map**: Trait definitions, segment logic, and DSP destination mappings
- **Server-side API credentials**: API keys, endpoints, and upload schedule for offline conversions
- **Environment matrix**: Advertiser IDs, activity groups, and activity tags per environment
- **Consent implementation**: CMP integration details, consent signal flow, and GDPR parameter mapping

## Linked Runbooks

- [Install or Embed the Tag or SDK](doc:adobe-advertising/setup/install) -- Detailed conversion tag deployment for Adobe Advertising Cloud
- [Event Tracking](doc:adobe-advertising/setup/track-events) -- Custom conversion event configuration and parameter mapping
- [Data Layer Setup](doc:adobe-advertising/setup/data-layer) -- Data layer structure for dynamic conversion values
- [Cross-Domain Tracking](doc:adobe-advertising/setup/cross-domain) -- ECID configuration across multiple domains
- [Server-Side vs Client-Side](doc:adobe-advertising/setup/server-side) -- When to use conversion API vs. client-side tags

## Change Log and Owners

- Maintain a changelog with date, deployer, conversion tag updates, and event modifications
- Record outstanding questions about DSP integration, audience activation, or analytics attribution
- Document Admin Console permissions and product profile assignments for team members
- Track Adobe Analytics integration settings and any custom eVar or event configurations
- Review quarterly: tag health, attribution accuracy, audience segment freshness
