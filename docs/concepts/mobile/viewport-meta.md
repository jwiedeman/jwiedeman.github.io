---
title: "Viewport tag"
group: "Pages on phones"
order: 1
summary: Fix viewport meta tag issues to ensure your website displays correctly on mobile devices
status: imported
---

## What This Means

The viewport meta tag tells mobile browsers how to scale and size your web page. Without it or with incorrect settings, your website will display as a tiny desktop version on mobile devices, requiring users to pinch and zoom to read content.

### Impact on Your Business

**User Experience:**
- Users must pinch and zoom to read content
- Text appears too small to read comfortably
- Touch targets are too small to interact with
- Creates immediate frustration and poor first impression

**Mobile Search:**
- Google's Mobile-Friendly Test will fail
- Marked as "not mobile-friendly" in search results
- Lower mobile search rankings
- Reduced mobile traffic and visibility

**Conversions:**
- Mobile users abandon sites that require zooming
- Difficult navigation reduces engagement
- Poor mobile experience damages brand perception
- Lost mobile revenue opportunities

## Common Causes

### Missing Viewport Tag
The most common issue - no viewport meta tag exists in the HTML `<head>` section.

### Incorrect Width Setting
```html
<!-- Wrong: Fixed width -->
<meta name="viewport" content="width=600">

<!-- Wrong: No width specified -->
<meta name="viewport" content="initial-scale=1">
```

### Disabling User Scaling
```html
<!-- Wrong: Prevents accessibility zooming -->
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
```

### Platform-Specific Issues
- Theme or template doesn't include viewport tag
- Custom code removed or overrode viewport tag
- Conflicting viewport tags (multiple declarations)
- Server-side rendering issues

## How to Diagnose

### Method 1: Google Mobile-Friendly Test

1. Navigate to [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
2. Enter your website URL
3. Click "Test URL"
4. Review results - will show "Page is not mobile-friendly" if viewport is missing
5. Click "View tested page" to see mobile rendering

**What to Look For:**
- "Text too small to read" error
- "Viewport not set" error
- Screenshot shows desktop version shrunk down

### Method 2: Chrome DevTools

1. Open your website in Chrome
2. Press `F12` to open DevTools
3. Click the device toggle button (or press `Ctrl+Shift+M`)
4. Select a mobile device from dropdown
5. Observe page rendering

**What to Look For:**
- Page appears zoomed out (tiny text)
- Horizontal scrolling required
- Content doesn't adapt to viewport width
- Layout doesn't respond to device size

### Method 3: View Page Source

1. Right-click on your page
2. Select "View Page Source"
3. Look in the `<head>` section
4. Search for "viewport"

**What to Look For:**
```html
<!-- Correct -->
<meta name="viewport" content="width=device-width, initial-scale=1">

<!-- Missing (no viewport tag found) -->
<!-- Incorrect settings -->
```

### Method 4: Browser Extensions

Install the [META SEO Inspector](https://chrome.google.com/webstore/detail/meta-seo-inspector/ibkclpciafdglkjkcibmohobjkcfkaef) extension:

1. Visit your website
2. Click the extension icon
3. Check "Meta Tags" section
4. Verify viewport tag presence and settings

## General Fixes

### Fix 1: Add Correct Viewport Tag

Add this tag in the `<head>` section of your HTML, before other CSS or JavaScript:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Your Page Title</title>
  <!-- Other head elements -->
</head>
```

**Explanation:**
- `width=device-width` - Sets viewport width to device screen width
- `initial-scale=1` - Sets initial zoom level to 100%

### Fix 2: Update Incorrect Viewport Tag

Replace incorrect viewport tags with the standard version:

```html
<!-- Before: Incorrect -->
<meta name="viewport" content="width=600, initial-scale=1">

<!-- After: Correct -->
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### Fix 3: Remove User Scaling Restrictions

For accessibility, users should be able to zoom:

```html
<!-- Before: Blocks accessibility -->
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">

<!-- After: Allows user zoom -->
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### Fix 4: Remove Duplicate Viewport Tags

If multiple viewport tags exist, keep only one:

```html
<!-- Before: Multiple tags cause conflicts -->
<meta name="viewport" content="width=device-width">
<meta name="viewport" content="initial-scale=1">

<!-- After: Single combined tag -->
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### Advanced Viewport Options

For specific use cases:

```html
<!-- Prevent landscape orientation issues -->
<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">

<!-- Allow limited user zooming (5x max) -->
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5">

<!-- Optimize for iOS Safari -->
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

## Testing & Validation

After implementing the viewport tag:

### Step 1: Validate HTML

1. Visit [W3C Validator](https://validator.w3.org/)
2. Enter your URL or paste HTML
3. Verify no viewport-related errors

### Step 2: Mobile-Friendly Test

1. Run [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
2. Verify "Page is mobile-friendly" result
3. Check screenshot shows properly scaled mobile view

### Step 3: Real Device Testing

1. Test on actual mobile devices (iOS and Android)
2. Verify text is readable without zooming
3. Check that content fits viewport width
4. Ensure no horizontal scrolling

### Step 4: DevTools Testing

1. Open Chrome DevTools (`F12`)
2. Enable device toolbar (`Ctrl+Shift+M`)
3. Test multiple device sizes:
   - iPhone SE (375x667)
   - iPhone 12 Pro (390x844)
   - Pixel 5 (393x851)
   - iPad Air (820x1180)
4. Verify proper responsive behavior

### Step 5: Cross-Browser Testing

Test viewport behavior in:
- Chrome (Android and desktop)
- Safari (iOS and macOS)
- Firefox (Android and desktop)
- Samsung Internet (Android)

## Common Mistakes

1. **Adding viewport tag to wrong location** - Must be in `<head>`, not `<body>`
2. **Setting fixed width** - Use `device-width`, not pixel values
3. **Disabling user zoom** - Fails accessibility requirements
4. **Multiple viewport tags** - Only use one viewport meta tag
5. **Missing initial-scale** - Should include both width and initial-scale
6. **Adding viewport without responsive CSS** - Viewport alone doesn't make site responsive
7. **Platform override** - Some platforms inject their own viewport, check for conflicts
