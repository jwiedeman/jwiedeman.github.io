---
title: "Autoplay"
group: "Media and forms"
order: 2
summary: Diagnose and fix autoplay accessibility problems that disrupt users with disabilities and violate WCAG guidelines
status: imported
---

## What This Means

Autoplay occurs when audio or video content begins playing automatically without user interaction. While autoplay can create engaging experiences, it creates serious accessibility barriers, especially for screen reader users, people with cognitive disabilities, and users with attention disorders.

### Types of Autoplay Issues

**Audio Autoplay:**
- Background music starting automatically
- Video audio playing without consent
- Sound effects triggering on page load
- Chat notifications with sound

**Video Autoplay:**
- Video playing without user initiation
- Autoplaying with sound
- Looping videos with no pause control
- Animated content that can't be stopped

### Impact on Your Business

**Accessibility Impact:**
- **WCAG 2.1 Level A violation** (1.4.2 Audio Control)
- Screen reader users can't hear their assistive technology
- Users with cognitive disabilities get distracted/confused
- People with attention disorders can't focus on content
- Creates anxiety and stress for sensitive users

**Legal Compliance:**
- Violates WCAG 2.1 Level A requirement
- ADA and Section 508 compliance issue
- High-risk accessibility violation
- Common cause of accessibility lawsuits

**User Experience:**
- Startles and annoys users
- Disrupts users in public spaces (libraries, offices, transit)
- Embarrassing in quiet environments
- Wastes mobile data
- Drains battery life

**SEO & Performance:**
- Poor user engagement signals
- High bounce rates
- Negative user reviews
- Reduced time on site

**Business Consequences:**
- Immediate user abandonment
- Negative brand perception
- Lost conversions
- Social media backlash
- Accessibility complaints

## How to Diagnose

### Method 1: Manual Testing (Recommended)

1. **Fresh page load test:**
   - Open page in new incognito window
   - Don't interact with page
   - Listen for audio
   - Watch for video playback

2. **With screen reader:**
   - Enable VoiceOver (macOS) or NVDA (Windows)
   - Navigate to page
   - Try to hear screen reader over autoplay

3. **Mobile testing:**
   - Test on actual mobile device
   - Check data usage during autoplay
   - Verify battery impact

**What to Look For:**
- Any audio playing within 3 seconds of page load
- Videos starting automatically
- No visible pause/stop control
- Sound that continues for > 3 seconds

### Method 2: Lighthouse Accessibility Audit

1. Open Chrome DevTools (`F12`)
2. Navigate to "Lighthouse" tab
3. Run "Accessibility" audit
4. Look for audio/video-related issues

**What to Look For:**
- No specific autoplay audit (manual check needed)
- Check "Best Practices" for autoplay policy warnings

### Method 3: axe DevTools

1. Install [axe DevTools Extension](https://chrome.google.com/webstore/detail/axe-devtools-web-accessib/lhdoppojpmngadmnindnejefpokejbdd)
2. Run scan
3. Look for "Users must be able to control audio"

**What to Look For:**
- Audio control violations
- Missing pause mechanisms
- Autoplay without controls

### Method 4: Browser Developer Tools

1. Open Chrome DevTools (`F12`)
2. Navigate to "Network" tab
3. Filter by "Media"
4. Refresh page
5. Watch for immediate media downloads

**What to Look For:**
- Video/audio files loading on page load
- Media playing without user interaction
- Background audio files

### Method 5: Code Inspection

1. View page source
2. Search for:
   ```html
   <video autoplay
   <audio autoplay
   muted autoplay
   ```

3. Check JavaScript for:
   ```javascript
   .play()
   autoplay: true
   ```

## General Fixes

### Fix 1: Remove Autoplay from Audio

**Never autoplay audio content:**

```html
<!-- Bad - autoplays audio -->
<audio autoplay>
  <source src="background-music.mp3" type="audio/mpeg">
</audio>

<!-- Good - requires user interaction -->
<audio controls>
  <source src="background-music.mp3" type="audio/mpeg">
  Your browser does not support the audio element.
</audio>

<!-- Better - with accessible label -->
<figure>
  <figcaption>Background Music</figcaption>
  <audio
    controls
    aria-label="Background music player"
  >
    <source src="background-music.mp3" type="audio/mpeg">
  </audio>
</figure>
```

**If you must play audio, add controls:**
```html
<audio
  controls
  aria-label="Podcast episode player"
>
  <source src="episode.mp3" type="audio/mpeg">
  <p>
    Your browser doesn't support HTML5 audio.
    <a href="episode.mp3">Download the audio file</a>.
  </p>
</audio>
```

### Fix 2: Handle Video Autoplay Properly

**Remove sound from autoplaying videos:**

```html
<!-- Bad - autoplays with sound -->
<video autoplay loop>
  <source src="hero-video.mp4" type="video/mp4">
</video>

<!-- Acceptable - autoplay ONLY if muted -->
<video
  autoplay
  muted
  loop
  playsinline
  aria-label="Decorative background video"
>
  <source src="hero-video.mp4" type="video/mp4">
</video>

<!-- Best - user-initiated playback -->
<video
  controls
  poster="thumbnail.jpg"
  aria-label="Product demonstration video"
>
  <source src="demo.mp4" type="video/mp4">
</video>
```

**Rules for autoplay video:**
1. Must be muted
2. Must have visible pause/stop control
3. Should be decorative (not primary content)
4. Add `playsinline` for mobile
5. Must not distract from primary content

### Fix 3: Provide User Controls

**Always provide pause/stop controls:**

```html
<!-- Video with custom controls -->
<div class="video-container">
  <video
    id="background-video"
    muted
    loop
    playsinline
  >
    <source src="background.mp4" type="video/mp4">
  </video>

  <button
    id="pause-button"
    aria-label="Pause background video"
    class="video-control"
  >
    Pause
  </button>
</div>

<script>
const video = document.getElementById('background-video');
const pauseButton = document.getElementById('pause-button');

pauseButton.addEventListener('click', () => {
  if (video.paused) {
    video.play();
    pauseButton.textContent = 'Pause';
    pauseButton.setAttribute('aria-label', 'Pause background video');
  } else {
    video.pause();
    pauseButton.textContent = 'Play';
    pauseButton.setAttribute('aria-label', 'Play background video');
  }
});
</script>

<style>
.video-control {
  position: absolute;
  bottom: 20px;
  right: 20px;
  padding: 12px 24px;
  font-size: 16px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  border: 2px solid white;
  border-radius: 4px;
  cursor: pointer;
  z-index: 10;
}

.video-control:hover,
.video-control:focus {
  background: rgba(0, 0, 0, 0.9);
}
</style>
```

### Fix 4: Respect Prefers-Reduced-Motion

**Disable autoplay for users who prefer reduced motion:**

```css
/* Pause video animations for users who prefer reduced motion */
@media (prefers-reduced-motion: reduce) {
  video {
    animation-play-state: paused !important;
  }
}
```

```javascript
// Check user's motion preference before autoplaying
const video = document.getElementById('background-video');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  // Only autoplay if user hasn't requested reduced motion
  video.play().catch(error => {
    console.log('Autoplay prevented:', error);
  });
} else {
  // Show play button for users who prefer reduced motion
  video.pause();
  showPlayButton();
}
```

### Fix 5: Implement User Preference Memory

**Remember user's autoplay preference:**

```javascript
// Check if user previously disabled autoplay
const autoplayPreference = localStorage.getItem('autoplayEnabled');

if (autoplayPreference === 'false') {
  // User disabled autoplay, don't start
  video.pause();
} else {
  // First visit or user allows autoplay
  video.play().catch(error => {
    console.log('Autoplay blocked by browser:', error);
  });
}

// Save preference when user pauses
pauseButton.addEventListener('click', () => {
  if (video.paused) {
    localStorage.setItem('autoplayEnabled', 'true');
    video.play();
  } else {
    localStorage.setItem('autoplayEnabled', 'false');
    video.pause();
  }
});
```

### Fix 6: Handle Browser Autoplay Policies

**Modern browsers block autoplay with sound:**

```javascript
// Handle autoplay promise rejection
const video = document.getElementById('hero-video');

video.play().then(() => {
  console.log('Autoplay started');
}).catch(error => {
  console.log('Autoplay was prevented:', error);

  // Show play button when autoplay blocked
  const playButton = document.getElementById('play-button');
  playButton.style.display = 'block';

  playButton.addEventListener('click', () => {
    video.play();
    playButton.style.display = 'none';
  });
});
```

**Muted autoplay with option to unmute:**

```html
<div class="video-wrapper">
  <video
    id="hero-video"
    muted
    autoplay
    loop
    playsinline
  >
    <source src="hero.mp4" type="video/mp4">
  </video>

  <button
    id="unmute-button"
    aria-label="Unmute video"
  >
    Tap to unmute
  </button>
</div>

<script>
const video = document.getElementById('hero-video');
const unmuteButton = document.getElementById('unmute-button');

unmuteButton.addEventListener('click', () => {
  if (video.muted) {
    video.muted = false;
    unmuteButton.textContent = 'Mute';
    unmuteButton.setAttribute('aria-label', 'Mute video');
  } else {
    video.muted = true;
    unmuteButton.textContent = 'Unmute';
    unmuteButton.setAttribute('aria-label', 'Unmute video');
  }
});
</script>
```

### Fix 7: Provide Alternatives to Autoplay

**Offer user-initiated playback:**

```html
<!-- Thumbnail with play button overlay -->
<div class="video-placeholder" data-video-src="demo.mp4">
  <img src="thumbnail.jpg" alt="Product demo video">
  <button class="play-overlay" aria-label="Play product demo video">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5v14l11-7z"/>
    </svg>
    <span>Play Video</span>
  </button>
</div>

<script>
document.querySelectorAll('.video-placeholder').forEach(placeholder => {
  placeholder.addEventListener('click', function() {
    const videoSrc = this.dataset.videoSrc;

    // Replace placeholder with actual video
    const video = document.createElement('video');
    video.src = videoSrc;
    video.controls = true;
    video.autoplay = true; // OK because user initiated
    video.setAttribute('aria-label', 'Product demo video');

    this.replaceWith(video);
  });
});
</script>
```

**Lazy load video iframes:**

```html
<!-- YouTube embed - load on click -->
<div class="youtube-placeholder" data-video-id="VIDEO_ID">
  <img
    src="https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg"
    alt="Video thumbnail"
  >
  <button class="play-button" aria-label="Play video">
    Play Video
  </button>
</div>

<script>
document.querySelectorAll('.youtube-placeholder').forEach(placeholder => {
  placeholder.querySelector('.play-button').addEventListener('click', function() {
    const videoId = placeholder.dataset.videoId;

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.setAttribute('title', 'YouTube video player');

    placeholder.replaceWith(iframe);
  });
});
</script>
```

## Verification

After fixing autoplay issues:

1. **Manual testing:**
   - Load page fresh (incognito mode)
   - Verify no audio plays automatically
   - Check videos are muted if autoplaying
   - Confirm pause controls are visible

2. **Screen reader testing:**
   - Enable screen reader
   - Navigate to page
   - Verify you can hear screen reader
   - No audio interference

3. **Mobile testing:**
   - Test on iPhone and Android
   - Verify autoplay behavior
   - Check data usage
   - Test in low-power mode

4. **Accessibility audit:**
   - Run axe DevTools
   - Check WAVE extension
   - Verify no audio control violations

5. **User preference testing:**
   - Set prefers-reduced-motion
   - Verify autoplay disabled
   - Test preference memory

## Common Mistakes

1. **Autoplaying audio** - Never do this, violates WCAG Level A
2. **Autoplaying video with sound** - Same as above
3. **No pause control** - Required even for muted autoplay
4. **Looping without stop button** - Distracting and annoying
5. **Hidden controls** - Controls must be visible and accessible
6. **Ignoring browser policies** - Modern browsers block autoplay
7. **Not respecting prefers-reduced-motion** - Ignores user preference
8. **Small or hard-to-click controls** - Accessibility issue
9. **Autoplay on mobile** - Wastes data and battery
10. **No alternative for autoplay content** - Must provide access to content

## WCAG Requirements

**WCAG 2.1 Success Criterion 1.4.2 (Level A):**
> "For any audio on a Web page that plays automatically for more than 3 seconds, either a mechanism is available to pause or stop the audio, or a mechanism is available to control audio volume independently from the overall system volume level."

**Requirements:**
- Audio autoplaying > 3 seconds needs pause/stop
- OR volume control independent of system volume
- Applies to all audio (including video sound)
- Level A requirement (mandatory for compliance)
