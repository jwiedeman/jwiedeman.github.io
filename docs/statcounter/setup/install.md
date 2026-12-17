---
title: Install
summary: Install the StatCounter tracking tag or SDK — step-by-step embed instructions, verification, and troubleshooting.
status: imported
order: 2
---

## Overview

StatCounter uses a JavaScript-based tracking code that must be installed on every page you want to track. The code is lightweight, loads asynchronously, and has minimal impact on page performance.

### What You'll Need

- Your StatCounter project ID
- Your security code
- Access to edit your website's HTML
- The tracking code snippet from your StatCounter dashboard

## Getting Your Tracking Code

### Step 1: Access Your Project

1. Log in to [StatCounter](https://statcounter.com)
2. Navigate to your project dashboard
3. Click on "Config" or "Settings"
4. Select "Install Code"

### Step 2: Copy Your Code

StatCounter will display your unique tracking code:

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

### Code Components

- **sc_project**: Your unique project identifier
- **sc_invisible**: Set to 1 for invisible tracking, 0 for visible counter
- **sc_security**: Security code to protect your stats
- **async**: Ensures non-blocking script loading
- **noscript**: Fallback tracking for users with JavaScript disabled

## Installation Methods

### Method 1: Direct HTML Installation

For static HTML sites, add the code before the closing `</body>` tag:

```html
<!DOCTYPE html>
<html>
<head>
  <title>My Website</title>
</head>
<body>
  <!-- Your page content -->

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
</body>
</html>
```

### Method 2: WordPress Installation

**Using a Plugin** (Recommended):

1. Install the "StatCounter - Free Web Tracker" plugin
2. Activate the plugin
3. Go to Settings > StatCounter
4. Enter your Project ID and Security Code
5. Save changes

**Manual Installation**:

1. Go to Appearance > Theme Editor
2. Open footer.php or functions.php
3. Add code before `</body>` in footer.php, or use `wp_footer` hook:

```php
function add_statcounter() {
  ?>
  <script type="text/javascript">
  var sc_project=12345678;
  var sc_invisible=1;
  var sc_security="abcd1234";
  </script>
  <script type="text/javascript"
  src="https://www.statcounter.com/counter/counter.js" async></script>
  <?php
}
add_action('wp_footer', 'add_statcounter');
```

### Method 3: Google Tag Manager

1. In GTM, create a new Custom HTML tag
2. Paste the StatCounter code
3. Set trigger to "All Pages"
4. Publish your container

```html
<script type="text/javascript">
var sc_project=12345678;
var sc_invisible=1;
var sc_security="abcd1234";
</script>
<script type="text/javascript"
src="https://www.statcounter.com/counter/counter.js" async></script>
```

### Method 4: React/Next.js

For React applications, add to your layout component or use a script tag in `_document.js`:

```javascript
// pages/_document.js (Next.js)
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html>
      <Head />
      <body>
        <Main />
        <NextScript />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              var sc_project=12345678;
              var sc_invisible=1;
              var sc_security="abcd1234";
            `,
          }}
        />
        <script
          src="https://www.statcounter.com/counter/counter.js"
          async
        />
      </body>
    </Html>
  )
}
```

### Method 5: Shopify

1. From your Shopify admin, go to Online Store > Themes
2. Click Actions > Edit code
3. Open `theme.liquid` file
4. Paste the code before `</body>`
5. Save the file

### Method 6: Wix

1. In Wix Editor, click Settings
2. Go to Custom Code under Advanced Settings
3. Click "Add Custom Code"
4. Paste StatCounter code
5. Set to load on "All Pages"
6. Place code in "Body - end"

## Configuration Options

### Invisible Counter

For professional sites without visible counter badge:

```javascript
var sc_invisible=1;
```

### Visible Counter

To display a visitor counter on your site:

```javascript
var sc_invisible=0;
```

The counter will appear where the code is placed.

### Custom Counter Design

In your StatCounter dashboard:

1. Go to Config > Counter Design
2. Choose from preset designs or create custom
3. Select counter type (total visits, unique visitors, online now)
4. Customize colors and style

## Validation

### Verify Installation

**1. Check Page Source**:
- Visit your website
- Right-click and select "View Page Source"
- Search (Ctrl+F) for "statcounter" or your project ID
- Confirm the code is present

**2. Browser Developer Tools**:
- Open Developer Tools (F12)
- Go to Network tab
- Reload the page
- Look for requests to `statcounter.com/counter/counter.js`
- Status should be 200 (success)

**3. StatCounter Verification Tool**:
- In your project dashboard, click "Verify Installation"
- StatCounter will check if code is detected on your URL
- Green checkmark confirms successful installation

**4. Check Dashboard**:
- Visit your website
- Wait 5-10 minutes
- Check StatCounter dashboard for your visit in "Recent Visitor Activity"

### Common Installation Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| Code not loading | Incorrect placement | Move code to just before `</body>` |
| 404 error on script | Typo in script URL | Copy fresh code from dashboard |
| No data after 24 hours | Wrong project ID | Verify project ID matches dashboard |
| Counter visible when should be invisible | sc_invisible=0 | Change to sc_invisible=1 |
| Multiple counters appearing | Code duplicated | Remove duplicate code instances |
| HTTPS warnings | Site is HTTPS, StatCounter using HTTP | Use HTTPS in script URL |

## Best Practices

### Code Placement

- **Recommended**: Before closing `</body>` tag
- **Why**: Ensures page content loads first, improving user experience
- **Alternative**: In `<head>` with async attribute (acceptable but not ideal)

### Performance Optimization

```html
<!-- Use async attribute for non-blocking load -->
<script type="text/javascript"
src="https://www.statcounter.com/counter/counter.js" async></script>
```

The `async` attribute ensures StatCounter loads without blocking page rendering.

### Security

- Never share your security code publicly
- Use environment variables in code repositories
- Regenerate security code if compromised (in project settings)

### Maintenance

- Document where code is installed (theme file, plugin, etc.)
- Test after theme/platform updates
- Keep backup of your project ID and security code
- Set up alerts for tracking interruptions

## Testing Your Installation

### Step-by-Step Test

1. **Clear Browser Cache**: Ensures fresh code load
2. **Disable Ad Blockers**: May block analytics scripts
3. **Visit Your Site**: Navigate to several pages
4. **Check Console**: Verify no JavaScript errors
5. **View Dashboard**: Confirm visits appear within 10 minutes

### Multi-Browser Test

Test installation across browsers:
- Chrome
- Firefox
- Safari
- Edge

### Mobile Testing

Verify tracking works on mobile devices:
- iOS Safari
- Android Chrome
- Mobile browsers

## Troubleshooting

### Code Not Executing

**Check for JavaScript errors**:
```javascript
// Open browser console (F12)
// Look for errors related to StatCounter
```

**Verify script loading**:
- Check Network tab in DevTools
- Confirm counter.js returns 200 status

### Data Not Appearing

- Wait up to 24 hours for first data
- Confirm you're viewing correct project
- Check timezone settings
- Verify you haven't blocked your own IP

### Duplicate Tracking

If seeing double pageviews:
- Search for duplicate code instances
- Check plugins that might auto-insert code
- Verify code isn't in both header and footer

## Advanced Configuration

### Content Security Policy (CSP)

If using CSP headers, whitelist StatCounter:

```
Content-Security-Policy: script-src 'self' https://www.statcounter.com;
img-src 'self' https://c.statcounter.com;
```

### Cookie Compliance

StatCounter uses cookies for tracking. Ensure your cookie consent banner includes analytics cookies and blocks StatCounter until consent is given.

## Support

For installation assistance:
- [StatCounter Installation Guide](https://statcounter.com/support/installation/)
- [Platform-Specific Guides](https://statcounter.com/support/platform-guides/)
- [Video Tutorials](https://statcounter.com/support/videos/)
- Email support for paid plans
