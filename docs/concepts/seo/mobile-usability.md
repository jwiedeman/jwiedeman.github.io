---
title: "Mobile usability"
group: "Site health"
order: 2
summary: Understanding and fixing mobile usability issues that affect SEO and user experience.
status: imported
---

## What This Means

Mobile usability issues prevent users from effectively using your website on mobile devices. Since Google uses mobile-first indexing, these issues directly impact search rankings. Common problems include content wider than the screen, touch targets too small, and text too small to read.

**Impact:**
- Lower mobile search rankings
- Poor mobile user experience
- Higher bounce rates on mobile
- Lost conversions from mobile users
- Google Search Console warnings

## How to Diagnose

### Google Search Console

1. Go to Search Console
2. Navigate to **Experience > Mobile Usability**
3. Review reported issues

### Mobile-Friendly Test

1. Go to [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
2. Enter your URL
3. Review issues found

### Chrome DevTools

1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test various mobile sizes
4. Look for horizontal scroll, tiny text, overlapping elements

### Lighthouse

1. Open DevTools > Lighthouse
2. Select "Mobile" device
3. Run audit
4. Check for mobile-specific issues

## General Fixes

### 1. Add Viewport Meta Tag

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

### 2. Use Responsive Design

```css
/* Fluid widths */
.container {
  width: 100%;
  max-width: 1200px;
  padding: 0 16px;
}

/* Responsive images */
img {
  max-width: 100%;
  height: auto;
}

/* Mobile breakpoints */
@media (max-width: 768px) {
  .sidebar {
    width: 100%;
  }
}
```

### 3. Size Touch Targets Appropriately

```css
/* Minimum 48x48px touch targets */
button, a, input[type="checkbox"], input[type="radio"] {
  min-height: 48px;
  min-width: 48px;
}

/* Add padding for small elements */
.small-link {
  padding: 12px;
}
```

### 4. Use Readable Font Sizes

```css
/* Base font size */
body {
  font-size: 16px;
  line-height: 1.5;
}

/* Never go below 12px */
small {
  font-size: 14px;
}
```

### 5. Prevent Horizontal Scroll

```css
/* Prevent overflow */
html, body {
  overflow-x: hidden;
}

/* Constrain wide elements */
table {
  max-width: 100%;
  overflow-x: auto;
  display: block;
}

pre {
  max-width: 100%;
  overflow-x: auto;
}
```

### 6. Space Content Appropriately

```css
/* Adequate spacing between links */
nav a {
  display: block;
  padding: 12px 0;
}

/* List items need space */
li {
  margin-bottom: 8px;
}
```

### 7. Avoid Fixed-Width Elements

```css
/* Bad: Fixed width */
.card { width: 400px; }

/* Good: Flexible width */
.card {
  width: 100%;
  max-width: 400px;
}
```

## Platform-Specific Guides

| Platform | Guide |
|----------|-------|
| Shopify | Use responsive themes, test mobile preview |
| WordPress | Use responsive theme, check mobile settings |
| Wix | Enable mobile optimization in editor |
| Squarespace | Check mobile view in site editor |

## Common Issues

### Content Wider Than Screen

**Causes:**
- Fixed-width elements
- Large images without max-width
- Tables without overflow handling
- Horizontal scrolling carousels

**Fix:**
```css
/* Universal fix */
* {
  box-sizing: border-box;
  max-width: 100%;
}
```

### Clickable Elements Too Close

**Causes:**
- Inline links without spacing
- Dense navigation menus
- Small buttons

**Fix:**
```css
/* Adequate spacing */
.nav-links a {
  padding: 12px;
  margin: 4px;
}
```

### Text Too Small

**Causes:**
- Base font size below 16px
- Scaled down text in containers
- !important overrides

**Fix:**
```css
@media (max-width: 768px) {
  body {
    font-size: 16px !important;
  }
}
```

### Viewport Not Set

**Cause:** Missing or incorrect viewport meta tag.

**Fix:**
```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

## Testing Checklist

- [ ] Viewport meta tag present
- [ ] No horizontal scrolling
- [ ] Text readable without zooming (16px+)
- [ ] Touch targets 48px minimum
- [ ] Links not too close together
- [ ] Forms usable on mobile
- [ ] Images responsive
- [ ] Videos responsive
- [ ] Tables scroll horizontally if needed

## Verification

After fixing:
1. Re-run Mobile-Friendly Test
2. Check Search Console for resolved issues
3. Test on actual mobile devices
4. Check Core Web Vitals on mobile
