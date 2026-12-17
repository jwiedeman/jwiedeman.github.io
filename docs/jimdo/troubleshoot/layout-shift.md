---
title: Layout shift (CLS)
summary: Stabilize Jimdo layouts by sizing Creator template images, preloading custom fonts, and constraining Dolphin AI-generated sections.
status: imported
order: 4
---

Cumulative Layout Shift (CLS) measures visual stability. Layout shifts frustrate users and hurt conversion rates, especially on Jimdo sites with dynamic content.

## Jimdo-Specific CLS Issues

### 1. Images Without Dimensions

The most common CLS issue on Jimdo is images loading without reserved space.

**Problem**: Images load and push content down as they appear.

**Diagnosis**:
- Run PageSpeed Insights
- Look for "Image elements do not have explicit width and height"
- Watch page load and observe content shifting
- Use Chrome DevTools Layout Shift Regions

#### A. Use Jimdo's Image Settings (Creator)

**When adding images in Jimdo Creator:**

1. **Upload image** through Jimdo editor
2. **Click image** → **Settings**
3. **Set Display Width** (don't leave as "Original")
4. **Choose appropriate size**:
   - Full width: 100%
   - Content width: 800px
   - Sidebar: 300px

**This helps Jimdo reserve space**, but not perfect.

#### B. Upload Correctly Sized Images

**Best practice**: Upload images at display size (or 2x for retina)

**For Jimdo:**
- Full-width images: 1920px
- Content images: 1200px
- Thumbnails: 600px

**Correctly sized images** = less browser resizing = less shift.

#### C. Custom CSS for Images (Creator)

If you have access to custom CSS:

```css
/* Reserve space for images with aspect ratio */
.cc-image-wrapper {
  position: relative;
  width: 100%;
}

.cc-image-wrapper::before {
  content: "";
  display: block;
  padding-top: 66.67%; /* 3:2 aspect ratio, adjust as needed */
}

.cc-image-wrapper img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

**Note**: Requires CSS knowledge and may not work with all Jimdo templates.

#### D. Jimdo Dolphin Image Handling

**Jimdo Dolphin:**
- Automatically handles image sizing
- Limited customization
- Generally better CLS out of the box
- Ensure uploaded images aren't excessively large

**Best practice**: Upload correctly sized images and let Jimdo handle the rest.

### 2. Font Loading Layout Shifts

Custom fonts can cause layout shifts as they load.

**Problem**: Text reflows when custom font replaces fallback font.

**Diagnosis**:
- Text appears to "jump" when page loads
- Font changes noticeably after initial render
- PageSpeed Insights flags font loading

#### A. Use System Fonts (Best for CLS)

**Fastest option** - no font download, no shift:

**Jimdo Creator:**
- In theme settings, choose system fonts
- Or use CSS:
```css
body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
}
```

**Benefits:**
- No download needed
- No layout shift
- Fast rendering
- Good cross-platform appearance

#### B. Use font-display: optional

If using custom fonts, prevent layout shifts:

**For Google Fonts:**
```html
<!-- Add to Head section -->
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=optional" rel="stylesheet">
```

**`font-display: optional`:**
- Shows fallback font immediately
- Uses custom font only if loaded quickly
- Prevents layout shift
- May not always use custom font (acceptable trade-off)

**Alternative: `font-display: swap`**
```html
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
```

**`font-display: swap`:**
- Shows fallback immediately
- Swaps to custom font when loaded
- May cause slight shift
- But ensures custom font always appears

#### C. Preload Critical Fonts

Reduce shift by loading fonts faster:

```html
<!-- Add to Head section (before font stylesheet) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

**Benefits:**
- Faster font loading
- Reduces time in fallback font
- Minimizes shift window

#### D. Jimdo Dolphin Font Handling

**Jimdo Dolphin:**
- Limited font options
- Pre-optimized fonts
- Generally minimal CLS from fonts
- Less customization = fewer issues

### 3. Third-Party Widgets and Embeds

External widgets are a major cause of CLS on Jimdo sites.

**A. Social Media Embeds**
- Facebook posts/feeds
- Instagram feeds
- Twitter timelines
- TikTok embeds

**B. Forms and Popups**
- Contact form integrations
- Newsletter signup popups
- Cookie consent banners
- Exit-intent popups

**C. Maps and Multimedia**
- Google Maps embeds
- YouTube videos
- Vimeo embeds
- Audio players

**D. Marketing Widgets**
- Live chat widgets
- Review widgets
- Social proof notifications
- Announcement bars

#### A. Reserve Space for Embeds

**Add placeholder with minimum height:**

**Jimdo Creator (custom CSS):**
```css
/* Reserve space for embedded content */
.embed-container {
  min-height: 400px; /* Adjust based on content */
  width: 100%;
}

/* For responsive embeds (16:9 aspect ratio) */
.video-embed {
  position: relative;
  padding-bottom: 56.25%; /* 16:9 ratio */
  height: 0;
  overflow: hidden;
}

.video-embed iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
```

**Apply to Jimdo HTML blocks:**
```html
<div class="video-embed">
  <iframe src="https://www.youtube.com/embed/VIDEO_ID"></iframe>
</div>
```

#### B. Use Lazy Loading for Below-Fold Embeds

**For content not immediately visible:**

```html
<!-- YouTube with lazy loading -->
<iframe src="https://www.youtube.com/embed/VIDEO_ID"
        loading="lazy"
        width="560"
        height="315">
</iframe>
```

**Benefits:**
- Delays loading until near viewport
- Reduces initial CLS
- Better performance

#### C. Replace Heavy Widgets with Lightweight Alternatives

**Instead of:**
- Instagram feed embed → ✓ Link to Instagram profile
- Google Maps embed → ✓ Static map image with link
- Facebook page plugin → ✓ Simple social icons
- Heavy chat widget → ✓ Contact form or email link

**Trade-offs:**
- Less functionality
- But better performance
- Improved CLS
- Faster page loads

#### D. Load Widgets After Page Load

**Delay non-critical widgets:**

**Jimdo Creator (add to Head section):**
```html
<script>
// Load chat widget after 3 seconds
window.addEventListener('load', function() {
  setTimeout(function() {
    // Load widget script here
    var script = document.createElement('script');
    script.src = 'https://widget.example.com/chat.js';
    document.body.appendChild(script);
  }, 3000);
});
</script>
```

**Use for:**
- Chat widgets
- Social proof widgets
- Newsletter popups
- Non-essential features

### 4. Jimdo Template Layout Issues

Jimdo templates can cause layout shifts during rendering.

**Problem**: Template elements appearing or shifting as page loads.

**A. Navigation Menu Rendering**
- Mobile menu icon appearing late
- Dropdown menus loading after page render
- Menu items shifting during load

**B. Content Blocks Loading**
- Jimdo blocks appearing sequentially
- Content pushing other elements down
- Dynamic sections causing shifts

**C. Template Customizations (Creator)**
- Custom CSS conflicting with template
- JavaScript animations causing shifts
- Third-party template modifications

#### A. Choose Stable Templates

**When selecting Jimdo template:**
- Preview template thoroughly
- Test page loading behavior
- Check for animations or transitions
- Prefer simple, static layouts

**Jimdo Creator:**
- Test multiple templates
- Choose one with minimal transitions
- Avoid heavy animation templates

**Jimdo Dolphin:**
- AI-generated layouts usually stable
- Limited templates = fewer issues
- Less customization = more predictable

#### B. Minimize Template Customizations (Creator)

**Custom code can cause shifts:**
- Complex CSS animations
- JavaScript DOM manipulations
- Third-party scripts modifying layout

**Best practices:**
- Use Jimdo's built-in features
- Minimize custom CSS/JavaScript
- Test custom code thoroughly
- Use Chrome Layout Shift Regions to identify issues

#### C. Optimize Content Structure

**In Jimdo editor:**
- Reduce number of content blocks
- Combine similar sections
- Remove empty/unused blocks
- Simplify page structure

**Benefits:**
- Fewer elements = less shifting
- Simpler rendering path
- Better performance

### 5. Dynamic Content and Injected Elements

Content appearing after page load causes shifts.

**Common issues on Jimdo:**

**A. Announcement Bars**
- Appearing after initial render
- Pushing header down
- Notification banners

**B. Cookie Consent Banners**
- Loading late
- Shifting footer up
- Overlay appearing

**C. Promotional Popups**
- Email capture popups
- Sale announcements
- Exit-intent overlays

#### A. Use Fixed Positioning for Overlays

**Instead of pushing content:**

```css
/* Fixed positioning doesn't shift layout */
.announcement-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

/* Add padding to body to compensate */
body {
  padding-top: 40px; /* Height of announcement bar */
}
```

**Benefits:**
- No layout shift
- Overlay floats above content
- Content stays in place

#### B. Reserve Space for Dynamic Elements

**If element appears in document flow:**

```css
/* Reserve minimum height */
.dynamic-section {
  min-height: 50px;
}
```

**For Jimdo:**
- Add empty block with minimum height
- Element loads into reserved space
- No shift when content appears

#### C. Load Critical Content First

**Prioritize above-fold content:**
- Load essential content immediately
- Delay non-critical elements
- Use lazy loading for below-fold
- Consider removing unnecessary dynamic content

### 6. Mobile-Specific CLS Issues

Mobile devices often experience worse CLS.

**Problem**: Good CLS on desktop, poor on mobile.

**Causes:**
- Smaller viewport = more noticeable shifts
- Slower connections = longer loading
- Touch interactions causing shifts
- Mobile-specific layouts

#### A. Test on Mobile Devices

**Always test:**
- Real mobile devices (not just DevTools)
- Different screen sizes
- Slow 3G connection (throttling)
- Various mobile browsers

#### B. Mobile-Optimized Images

**Ensure responsive images:**
- Jimdo handles this automatically
- Verify images sized correctly
- Test image loading on mobile

#### C. Simplify Mobile Layout

**Jimdo Creator:**
- Hide non-essential content on mobile
- Use Jimdo's responsive design tools
- Test mobile view in editor

**Jimdo Dolphin:**
- Automatically mobile-optimized
- Minimal adjustments needed

#### D. Fixed Mobile Elements

**For sticky headers/footers:**

```css
/* Mobile sticky header */
@media (max-width: 768px) {
  .mobile-header {
    position: fixed;
    top: 0;
    width: 100%;
    height: 60px; /* Fixed height prevents shift */
  }

  body {
    padding-top: 60px; /* Compensate for fixed header */
  }
}
```

## Testing CLS

### Tools

**1. PageSpeed Insights**
- Lab data (simulated)
- Field data (real users, if available)
- Identifies specific shifting elements

**2. Chrome DevTools Layout Shift Regions**

Enable visualization:
1. **Open DevTools** (F12)
2. **More Tools** → **Rendering**
3. **Enable "Layout Shift Regions"**
4. **Reload page**
5. **Blue highlights show shifts**

**3. Web Vitals Extension**
- [Chrome Extension](https://chrome.google.com/webstore/detail/web-vitals/)
- Shows CLS score in real-time
- Monitor as you navigate

**4. WebPageTest**
- Filmstrip view shows shifts
- Frame-by-frame analysis
- Compare before/after optimizations

### Manual Testing Process

1. **Enable Layout Shift Regions** in Chrome
2. **Reload page and watch**
3. **Note which elements shift**
4. **Test interactions**:
   - Scroll down page
   - Click navigation
   - Load more content
   - Submit forms
5. **Test on mobile**
6. **Fix highest-impact shifts first**

### Test Multiple Scenarios

- Fresh page load (clear cache)
- Slow 3G connection (throttle in DevTools)
- Mobile devices (real devices)
- Different pages (home, about, contact, etc.)
- With/without ad blocker

## Quick Wins Checklist

- [ ] Upload correctly sized images (not oversized)
- [ ] Use system fonts or font-display: optional
- [ ] Reserve space for third-party embeds
- [ ] Use lazy loading for below-fold content
- [ ] Remove unnecessary widgets and embeds
- [ ] Fix announcement bars to top (position: fixed)
- [ ] Test with Layout Shift Regions enabled
- [ ] Simplify page structure (fewer blocks)
- [ ] Test on mobile devices
- [ ] Monitor CLS weekly

## Jimdo Platform-Specific Tips

### Jimdo Creator

**Advantages:**
- More control over layout
- Can add custom CSS for CLS fixes
- Access to HTML blocks for reserved space

**Focus areas:**
1. Optimize custom code
2. Reserve space for embeds
3. Use system fonts
4. Minimize widgets

### Jimdo Dolphin

**Characteristics:**
- Generally good CLS out of box
- AI-generated layouts optimized
- Limited customization = fewer CLS issues

**Focus areas:**
1. Upload correctly sized images
2. Limit widget usage
3. Test thoroughly
4. Minimal custom code (if any)

## Common CLS Patterns in Jimdo

| Page Type | Common CLS Source | Fix Priority |
|-----------|------------------|--------------|
| Homepage | Hero image, announcement bar | Highest |
| About | Team photos, bio sections | Medium |
| Services | Service images, icons | Medium |
| Contact | Map embed, form widgets | High |
| Blog | Featured images, embeds | Medium |
| Store | Product images, reviews | High |

## When to Get Help

Consider hiring a developer if:
- CLS consistently over 0.25 after optimizations
- Complex custom code causing shifts
- Template issues beyond your control
- Need advanced CSS solutions
- Multiple widgets causing problems

**Where to find help:**
- Jimdo support forums
- Freelance developers (Upwork, Fiverr)
- Web performance specialists

## Monitoring CLS Over Time

**Chrome User Experience Report (CrUX):**
- Real user CLS data
- Available in PageSpeed Insights
- 28-day rolling average
- Requires sufficient traffic

**Google Search Console:**
- Core Web Vitals report
- Shows pages with poor CLS
- SEO impact warnings

**Regular Testing:**
- Test weekly or after changes
- Monitor after Jimdo updates
- Track trends over time
- Set up alerts for regressions

## Next Steps

- [Fix LCP Issues](doc:jimdo/troubleshoot/slow-loading)
- [Debug Tracking Issues](doc:jimdo/troubleshoot/events-not-firing)
- [Test with PageSpeed Insights](https://pagespeed.web.dev/)
- [Learn about Core Web Vitals](https://web.dev/vitals/)
