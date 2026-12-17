---
title: Plan the implementation
summary: How to install StatCounter on your website for real-time visitor analytics.
status: imported
order: 1
---

## Overview

StatCounter is a web analytics service that provides detailed visitor statistics and real-time analytics. It's designed for simplicity and ease of use, making it ideal for small to medium-sized websites that need straightforward traffic analysis without complex configuration.

### Key Features

- **Real-time visitor tracking**: See who's on your site right now
- **Page view analytics**: Track popular pages and navigation paths
- **Visitor details**: Geographic location, browser, and device information
- **Exit link tracking**: Monitor outbound clicks
- **Keyword analysis**: Understand search terms bringing visitors
- **Download tracking**: Track file downloads automatically

### Use Cases

StatCounter is best suited for:

- Small business websites needing basic traffic insights
- Personal blogs and portfolio sites
- Marketing teams tracking campaign effectiveness
- Website owners who want simple, fast setup
- Sites requiring visitor-level detail without complex segmentation

## Prerequisites

Before setting up StatCounter, ensure you have:

- A website with access to edit HTML code
- Administrative access to your site's header or footer sections
- A StatCounter account (free or paid plan)

## Quick Start

### 1. Create Your Account

Visit [statcounter.com](https://statcounter.com) and create a free account:

1. Click "Sign Up" on the homepage
2. Choose between Invisible Counter or Visible Counter
3. Enter your email and create a password
4. Verify your email address

### 2. Add Your Website Project

After logging in, add your first project:

1. Click "Add Project" in the dashboard
2. Enter your website URL
3. Select your timezone
4. Choose counter visibility (invisible recommended for professional sites)
5. Configure advanced settings if needed

### 3. Get Your Tracking Code

StatCounter will generate a unique tracking code:

```html
<!-- StatCounter Code -->
<script type="text/javascript">
var sc_project=12345678;
var sc_invisible=1;
var sc_security="abcd1234";
</script>
<script type="text/javascript"
src="https://www.statcounter.com/counter/counter.js" async></script>
<noscript><div class="statcounter"><a title="Web Analytics"
href="https://statcounter.com/" target="_blank"><img class="statcounter"
src="https://c.statcounter.com/12345678/0/abcd1234/1/" alt="Web Analytics"
referrerPolicy="no-referrer-when-downgrade"></a></div></noscript>
<!-- End of StatCounter Code -->
```

### 4. Install the Code

Add the tracking code to your website before the closing `</body>` tag on all pages you want to track.

### 5. Verify Installation

After installation:

1. Visit your website
2. Return to StatCounter dashboard
3. Wait 5-10 minutes for your visit to appear
4. Check "Recent Visitor Activity" to confirm tracking

## Configuration Options

### Invisible vs Visible Counter

**Invisible Counter** (Recommended):
- No visible counter on your site
- Professional appearance
- All tracking features enabled
- Set `sc_invisible=1`

**Visible Counter**:
- Displays visitor count badge
- Shows total visitors or online users
- Customizable appearance
- Set `sc_invisible=0`

### Security Code

The `sc_security` parameter prevents unauthorized access to your statistics. Never share this code publicly.

### Project Settings

Configure in your StatCounter dashboard:

- **Timezone**: Ensures accurate reporting
- **Session timeout**: Default 30 minutes
- **Download tracking**: Automatically track PDF, ZIP, etc.
- **Exit link tracking**: Monitor outbound clicks
- **Filter settings**: Exclude specific IPs or users

## Validation

### Verify Tracking Code Installation

1. **View Page Source**:
   - Right-click on your webpage
   - Select "View Page Source"
   - Search for "statcounter" to find the code

2. **Check Browser Console**:
   - Open Developer Tools (F12)
   - Look for StatCounter script loading
   - Verify no JavaScript errors

3. **Use StatCounter's Verification**:
   - In your project settings, click "Verify Installation"
   - StatCounter will check if the code is present

### Monitor Real-Time Data

Visit your StatCounter dashboard and check:

- **Summary Stats**: Today's pageviews and visitors
- **Recent Visitor Activity**: See your test visit
- **Visitor Paths**: Confirm page tracking
- **Came From**: Verify referrer tracking

### Common Validation Issues

| Issue | Solution |
|-------|----------|
| No data after 24 hours | Verify code is on all pages, check project ID matches |
| Test visits not showing | Clear browser cache, disable ad blockers |
| Wrong statistics | Check timezone settings, verify correct project selected |
| Code visible on site | Check placement before `</body>`, ensure proper HTML formatting |

## Implementation Guide Links

Detailed setup guides for specific features:

- [Install Tracking Code](doc:statcounter/setup/install) - Detailed installation instructions
- [Event Tracking](doc:statcounter/setup/track-events) - Track custom page views
- [Data Layer Setup](doc:statcounter/setup/data-layer) - Configure custom data
- [Cross-Domain Tracking](doc:statcounter/setup/cross-domain) - Track across multiple domains
- [Server-Side vs Client-Side](doc:statcounter/setup/server-side) - Understand tracking approaches

## Next Steps

After successful installation:

1. **Customize Reports**: Set up email reports for daily or weekly summaries
2. **Set Goals**: Configure conversion tracking if needed
3. **Explore Features**: Familiarize yourself with visitor drill-down capabilities
4. **Mobile App**: Download StatCounter mobile app for on-the-go monitoring
5. **Upgrade Plan**: Consider upgrading for extended data retention and advanced features

## Best Practices

- Place code before `</body>` for accurate timing
- Use invisible counter for professional sites
- Set up IP filtering to exclude your own visits
- Configure download tracking for content sites
- Enable exit link tracking to monitor outbound referrals
- Regularly check for code presence after site updates
- Back up your security code in a secure location

## Support Resources

- [StatCounter Knowledge Base](https://statcounter.com/support/)
- [Installation Guide](https://statcounter.com/support/installation/)
- [FAQ](https://statcounter.com/support/faq/)
- Email support for paid accounts
