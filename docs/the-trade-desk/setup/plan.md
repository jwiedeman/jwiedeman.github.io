---
title: Plan the implementation
summary: How to implement The Trade Desk with Universal Pixel and UID2 identity. Covers pixel deployment, first-party data onboarding, Unified ID 2.
status: imported
order: 1
---

## Overview

The Trade Desk measurement relies on the Universal Pixel for conversion tracking, audience building, and attribution. Proper implementation ensures accurate campaign performance data and enables advanced targeting strategies including UID2.0 identity resolution. TTD provides robust client-side and server-side tracking options for flexible deployment.

## Implementation Phases

### Discovery & Access

- Obtain TTD partner or advertiser-level platform access
- Identify Universal Pixel ID or create new tracker
- Confirm conversion goals align with business objectives
- Decide between client-side pixel, server-side API, or hybrid approach
- Review data privacy requirements (GDPR, CCPA, consent management)
- Assess UID2.0 integration opportunity for improved identity resolution

### Instrumentation Build

- Deploy Universal Pixel base code on all website pages
- Create tracker events for key conversion actions (purchase, lead, signup)
- Set up custom event parameters for enhanced tracking (revenue, product ID, user attributes)
- Configure attribution windows (click and view-through lookback)
- Implement cross-domain tracking for multi-site measurement
- Integrate UID2.0 for cookieless identity and improved match rates
- Set up dynamic remarketing with product catalogs

### QA & Launch

- Test Universal Pixel with Chrome Developer Tools and TTD Pixel Helper
- Verify tracker events fire correctly on conversion pages
- Validate event parameters populate with accurate data
- Confirm conversions appear in TTD reporting within 24 hours
- Test UID2 token generation and passing to pixel
- Set up automated monitoring for pixel health and event volume
- Document pixel configuration and custom parameters

## Deployment Artifacts

- Universal Pixel ID and advertiser ID
- Tracker event names and parameter definitions
- Custom variable implementations and data layer mappings
- UID2.0 integration documentation (if implemented)
- Attribution window settings and conversion counting methodology
- Privacy consent implementation and CMP integration
- Server-side API credentials and endpoint configuration (if applicable)

## Linked Runbooks

- [Install or Embed Tag or SDK](doc:the-trade-desk/setup/install)
- [Event Tracking](doc:the-trade-desk/setup/track-events)
- [Data Layer Setup](doc:the-trade-desk/setup/data-layer)
- [Cross-Domain Tracking](doc:the-trade-desk/setup/cross-domain)
- [Server-Side vs Client-Side](doc:the-trade-desk/setup/server-side)

## Key Considerations

### Universal Pixel vs. Conversion API

- Universal Pixel is JavaScript-based for client-side tracking
- Conversion API (S2S) enables server-side event transmission
- Hybrid approach recommended for maximum accuracy and resilience
- Server-side reduces impact of ad blockers and browser restrictions
- Client-side provides richer behavioral data and session context

### Attribution Models

- Last click attribution (default for click-through conversions)
- View-through attribution for impression-based conversions
- Customizable lookback windows (1-30 days for clicks, 1-7 days for views)
- Multi-touch attribution available with custom reporting
- Cross-device attribution enabled with UID2 and device graphs

### UID2.0 Identity Solution

- Cookieless identity framework built on encrypted email addresses
- Improves match rates and targeting accuracy
- Requires user consent and email collection
- Client-side or server-side integration options available
- Enables cross-device tracking and frequency management
- Participates in privacy-preserving measurement ecosystem

### Privacy & Consent

- Implement consent management platform (CMP) integration
- Configure Universal Pixel to respect user consent signals
- Honor opt-out requests through UID2 transparency portal
- Set up consent mode for EU users and GDPR compliance
- Document data retention policies and user rights
- Regular privacy compliance audits and updates
