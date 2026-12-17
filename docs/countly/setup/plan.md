---
title: Plan the implementation
summary: How to install Countly for self-hosted or cloud analytics across web, mobile, and IoT.
status: imported
order: 1
---

## Implementation Overview

This guide covers setting up Countly for web, mobile, and desktop applications. Choose your platform and follow the implementation steps.
## Quick Start

### 1. Get Your Credentials

**Cloud Users:**
1. Log into [count.ly](https://count.ly)
2. Navigate to Management → Applications
3. Copy your App Key and Server URL

**Self-Hosted:**
1. Access your Countly dashboard
2. Go to Management → Applications
3. Create or select your application
4. Note the App Key (server URL is your Countly domain)

### 2. Install the SDK

**Web:**
```html
<script type="text/javascript" src="https://cdn.count.ly/countly.min.js"></script>
```

**npm:**
```bash
npm install countly-sdk-web
```

**Mobile:**
```bash
# iOS (CocoaPods)
pod 'Countly'

# Android (Gradle)
implementation 'ly.count.android:sdk:23.+'
```

### 3. Initialize

```javascript
Countly.init({
  app_key: 'YOUR_APP_KEY',
  url: 'https://your-countly-server.com'
});
Countly.track_sessions();
```
## Detailed Guides

- [Install SDK](doc:countly/setup/install) - Platform-specific installation
- [Event Tracking Setup](doc:countly/setup/track-events) - Configure custom events
- [Data Layer Setup](doc:countly/setup/data-layer) - User properties and data
- [Cross-Domain Tracking](doc:countly/setup/cross-domain) - Multi-domain setups
- [Server-Side vs Client-Side](doc:countly/setup/server-side) - Implementation approaches
## Platform Options

### Cloud (Recommended for Quick Start)

- Managed infrastructure
- Automatic updates
- No server maintenance
- [Sign up at count.ly](https://count.ly)

### Self-Hosted

For complete data control:

```bash
# Docker installation
wget -qO- https://c.ly/install | bash
```

Or manual installation following official documentation.
## Verification

After installation:

1. Open your application
2. Check Countly dashboard → Real-time
3. Verify session appears
4. Test an event:

```javascript
Countly.add_event({ key: 'test_event', count: 1 });
```

5. Confirm event appears in Events section
