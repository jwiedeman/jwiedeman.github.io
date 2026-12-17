---
title: Plan the implementation
summary: How to set up the Microsoft Advertising UET tag for Bing Ads conversion tracking, audience targeting, and campaign optimization.
status: imported
order: 1
---

## Overview

Microsoft Advertising uses Universal Event Tracking (UET) tags as the foundation for conversion tracking, remarketing, and automated bidding. Proper UET implementation ensures accurate measurement of ROAS and enables Microsoft's AI-powered campaign optimization features.

## Implementation Phases

### Discovery & Access

- Obtain Microsoft Advertising account access (Manager account preferred for agencies)
- Confirm conversion goals align with business objectives
- Decide between direct UET tag embed or GTM deployment
- Verify website platform and technical constraints

### Instrumentation Build

- Create UET tag in Microsoft Advertising interface
- Deploy UET tag on all pages (base tracking)
- Configure conversion goals for key business events
- Implement custom event tracking for advanced measurement
- Set up revenue tracking with dynamic values

### QA & Launch

- Test UET tag with UET Tag Helper browser extension
- Verify tag firing in GTM Preview mode (if using Tag Manager)
- Complete test conversions and validate in Microsoft Advertising
- Confirm conversions appear in reporting within 24-48 hours
- Enable auto-tagging for click ID tracking (MSCLKID)

## Deployment Artifacts

- **UET tag ID**: Unique identifier for your tracking tag
- **UET tag code**: JavaScript snippet for website implementation
- **Conversion goals**: Configured in Microsoft Advertising interface
- **GTM container**: If using Tag Manager deployment
- **Custom event parameters**: For advanced event tracking
- **Revenue tracking variables**: For dynamic conversion values

## Technical Requirements

### Browser Compatibility

- All modern browsers (Chrome, Firefox, Safari, Edge)
- Internet Explorer 11+ (legacy support)
- Mobile browsers (iOS Safari, Chrome Mobile, Samsung Internet)

### Performance Considerations

- UET tag loads asynchronously (non-blocking)
- Average load time: under 100ms
- Tag size: ~25KB (bat.js library)
- No impact on page speed scores when implemented correctly

### Privacy & Compliance

- Respects Do Not Track browser settings
- Compatible with consent management platforms
- GDPR-compliant data processing
- User opt-out mechanisms supported
- First-party cookie storage (7-day default)

## UET Tag Architecture

### Base Tag Components

1. **Tag ID**: Unique identifier assigned by Microsoft Advertising
2. **Script loader**: Asynchronous JavaScript loader
3. **Event queue**: `window.uetq` array for event buffering
4. **Data collection**: Page URL, referrer, user agent, timestamp

### Event Tracking Layer

- **Custom events**: Named events for specific user actions
- **Event parameters**: Additional data (category, label, value)
- **Variable revenue**: Dynamic conversion values
- **Custom parameters**: User-defined data points

## Implementation Strategies

### Strategy 1: Direct Embed (Simple)

**Best for**:
- Small websites with few pages
- Limited technical resources
- Quick deployment needs

**Process**:
1. Generate UET tag in Microsoft Advertising
2. Add tag to website `<head>` section
3. Deploy to all pages via site template
4. Configure conversion goals in interface

**Pros**: Simple, fast deployment
**Cons**: Hard to manage, requires code changes for updates

### Strategy 2: Google Tag Manager (Recommended)

**Best for**:
- Medium to large websites
- Multiple marketing tags
- Non-technical marketers needing flexibility

**Process**:
1. Create UET tag in Microsoft Advertising
2. Add Custom HTML tag in GTM with UET code
3. Set trigger for All Pages
4. Create additional tags for conversion events
5. Test in Preview mode and publish

**Pros**: Centralized management, no code deployment, flexible
**Cons**: Requires GTM knowledge, adds dependency

### Strategy 3: Server-Side Implementation

**Best for**:
- High-traffic websites
- Privacy-focused implementations
- Advanced tracking requirements

**Process**:
1. Implement UET tag client-side for basic tracking
2. Use Microsoft Advertising API for server-side conversions
3. Send conversion data from server after validation
4. Include MSCLKID for attribution

**Pros**: Server-side validation, enhanced privacy, reduced client-side scripts
**Cons**: Complex implementation, requires backend development

## Conversion Goal Types

### URL Destination Goals

Track when users reach specific pages:

**Example**: Thank you page after purchase
- **Goal type**: Destination URL
- **URL condition**: Equals `/thank-you`
- **Value**: Fixed ($50) or Variable
- **Count**: Unique or All

### Event Goals

Track specific user actions via custom events:

**Example**: Video completion
- **Goal type**: Event
- **Event category**: video
- **Event action**: completed
- **Event label**: product_demo (optional)
- **Event value**: Variable

### Pages/Session Goals

Track engagement based on pages viewed:

**Example**: High-intent visitors
- **Goal type**: Pages/session
- **Condition**: Greater than or equal to 5 pages
- **Value**: $10 (engagement value)

### Duration Goals

Track time spent on site:

**Example**: Engaged sessions
- **Goal type**: Duration
- **Condition**: Greater than or equal to 180 seconds
- **Value**: $5 (engagement value)

## Recommended Implementation Path

### Week 1: Foundation

1. Create Microsoft Advertising account (if new)
2. Generate UET tag
3. Deploy base tag to all pages
4. Verify tag installation with UET Tag Helper
5. Wait for tag verification (24 hours)

### Week 2: Conversion Goals

1. Map business objectives to conversion goals
2. Create conversion goals in Microsoft Advertising
3. Implement destination URL goals (simple)
4. Test conversions with real user flows
5. Validate data in reporting interface

### Week 3: Advanced Tracking

1. Implement custom event tracking
2. Add revenue tracking with dynamic values
3. Set up remarketing audiences
4. Configure cross-domain tracking (if applicable)
5. Enable enhanced conversions (optional)

### Week 4: Optimization

1. Review conversion data accuracy
2. Adjust attribution models if needed
3. Set up automated rules and alerts
4. Create custom reports and dashboards
5. Train team on reporting and optimization

## Integration Points

### Analytics Platforms

- Google Analytics 4: UTM parameter tagging
- Adobe Analytics: Processing rules for campaign tracking
- Microsoft Clarity: Native integration for session insights

### Tag Management

- Google Tag Manager: Custom HTML tag deployment
- Adobe Launch: Custom code implementation
- Tealium: Tag template or custom JavaScript

### CRM Systems

- Microsoft Dynamics 365: Native integration
- Salesforce: Offline conversion import
- HubSpot: MSCLKID capture and import

## Success Metrics

Track these KPIs during implementation:

- **Tag verification status**: Active within 24 hours
- **Conversion goal recording**: Test conversions appearing within 4 hours
- **Data accuracy**: Conversion counts match GA4 or internal systems (±5%)
- **Attribution completeness**: MSCLKID capture rate >95%
- **Page coverage**: UET tag on 100% of site pages

## Common Pitfalls

### Incomplete Tag Deployment

**Issue**: UET tag missing from some pages
**Impact**: Incomplete conversion tracking, inaccurate remarketing audiences
**Solution**: Deploy via site-wide template or GTM All Pages trigger

### Incorrect Conversion Goal Configuration

**Issue**: Goal URL doesn't match actual conversion page
**Impact**: Zero conversions recorded despite tag firing
**Solution**: Use URL testing tool in goal settings to verify trigger

### Missing Revenue Values

**Issue**: Static or missing conversion values
**Impact**: Inaccurate ROAS reporting, suboptimal automated bidding
**Solution**: Implement variable revenue tracking with transaction data

### No Auto-Tagging

**Issue**: MSCLKID parameter not appended to URLs
**Impact**: Cannot upload offline conversions, limited attribution
**Solution**: Enable auto-tagging in account settings

### Duplicate Tag Implementation

**Issue**: UET tag added multiple times on same page
**Impact**: Inflated conversion counts, inaccurate data
**Solution**: Use Tag Manager to ensure single tag deployment, remove hardcoded tags

## Linked Runbooks

Detailed guides for each implementation aspect:

- [Install or Embed Tag or SDK](doc:microsoft-advertising/setup/install) - UET tag deployment methods
- [Event Tracking](doc:microsoft-advertising/setup/track-events) - Custom event implementation and conversion goals
- [Data Layer Setup](doc:microsoft-advertising/setup/data-layer) - Revenue tracking and custom parameters
- [Cross-Domain Tracking](doc:microsoft-advertising/setup/cross-domain) - Multi-domain and subdomain tracking
- [Server-Side vs Client-Side](doc:microsoft-advertising/setup/server-side) - API-based conversion tracking

## Support Resources

- **Microsoft Advertising Help**: [about.ads.microsoft.com/en-us/resources/training](https://about.ads.microsoft.com/en-us/resources/training)
- **UET Tag Helper**: Chrome extension for debugging
- **Community Forum**: [answers.microsoft.com](https://answers.microsoft.com/en-us/bing/forum)
- **API Documentation**: [docs.microsoft.com/en-us/advertising/guides/](https://docs.microsoft.com/en-us/advertising/guides/)
- **Account Support**: Available via Microsoft Advertising interface (Help menu)
