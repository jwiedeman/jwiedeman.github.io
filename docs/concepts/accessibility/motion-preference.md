---
title: "Motion and animation"
group: "Seeing and moving"
order: 7
summary: "Which animations need a pause button, how to respect the reduced motion setting, and why one does not replace the other."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "lasts more than five seconds, and (3) is presented in parallel with other content"
      - "Motion animation triggered by interaction can be disabled, unless the animation is essential to the functionality or the information being conveyed."
      - "Web pages do not contain anything that flashes more than three times in any one second period"
      - "Motion animation does not include changes of color, blurring, or opacity"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
    quotes:
      - "there is no five second exception for auto-updating"
      - "or when it starts as a result of an indirect interaction (such as focusing/hovering over an element, or scrolling an element into view)"
      - "Having an animation stop only so long as a user has focus on it (where it restarts as soon as the user moves the focus away) would not be considered a mechanism for the user to pause"
      - "turning the flash off is also not an option since the seizure could occur faster than most users could turn it off"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
    quotes:
      - "Vestibular (inner ear) disorder reactions include dizziness, nausea and headaches."
      - "Take advantage of the reduce motion feature in the user agent or operating system."
      - "Parallax scrolling occurs when backgrounds move at a different rate to foregrounds."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/css/C39
    quotes:
      - "define static styles, and then include a media query that only applies when the user has not set the reduced motion preference"
  - url: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
    quotes:
      - "It’s been available across browsers since January 2020."
      - "In Windows 11: Settings > Accessibility > Visual Effects > Animation Effects."
      - "In macOS up to 15 (Sequoia): System Settings > Accessibility > Display > Reduce motion."
      - "In macOS 26 (Tahoe) onwards: System Settings > Accessibility > Motion > Reduce motion."
      - "In iOS: Settings > Accessibility > Motion."
      - "In Android 9+: Settings > Accessibility > Remove animations."
  - url: https://www.w3.org/WAI/ARIA/apg/patterns/carousel/
    quotes:
      - "Has a button for stopping and restarting rotation."
      - "Stops rotating when keyboard focus enters the carousel."
      - "Stops rotating whenever the mouse is hovering over the carousel."
  - url: https://developer.chrome.com/docs/devtools/rendering/emulate-css
    quotes:
      - "Under the Emulate CSS media feature prefers-reduced-motion, select prefers-reduced-motion:reduce."
---

Give anything that keeps moving on its own a pause button, and turn off decorative movement for people who set "reduce motion" on their device. These are separate rules. The pause button is Level A, and the setting for movement that people trigger is Level AAA.

| Criterion | Level | Applies to | Requirement |
|---|---|---|---|
| 2.2.2 Pause, Stop, Hide | A | Movement that starts by itself, lasts over five seconds and runs beside other content | A way to pause, stop or hide it |
| 2.3.1 Three Flashes | A | Anything that flashes | No more than three flashes in a second, unless small or dim enough |
| 2.3.3 Animation from Interactions | AAA | Movement set off by scrolling, hovering or clicking | It can be turned off |

All three come from WCAG 2.2. The first and third exempt movement that is essential, such as an animation that carries the information itself.[^1] Movement on screen can cause dizziness, nausea and headaches in people with inner ear disorders.[^3]

## What needs a pause button

Carousels, looping background video, scrolling tickers and animated illustrations. Content that updates itself, such as a news feed, gets no five-second allowance.[^2] Movement that starts when someone scrolls to it or hovers over it counts as starting by itself.[^2]

Stopping only while the mouse or keyboard focus is on it does not pass.[^2] A carousel should do that as well, but it needs a real button.[^6] So does a visitor who has never heard of the system setting, which is why honoring reduced motion does not satisfy 2.2.2.

```html
<video id="hero" autoplay muted loop playsinline src="/hero.mp4"></video>
<button type="button" id="hero-toggle">Pause background video</button>
<script>
  const video = document.getElementById('hero');
  const button = document.getElementById('hero-toggle');
  const label = () => { button.textContent = (video.paused ? 'Play' : 'Pause') + ' background video'; };
  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  button.addEventListener('click', () => (video.paused ? video.play() : video.pause()));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
  }
  label();
</script>
```

A pause button does not rescue flashing content. The harm can come before anyone finds the button,[^2] so remove the flashing.

## Respect the reduced motion setting

Write the still version first and add movement only for people who have not asked for less. The W3C documents this order,[^4] and it means a forgotten animation fails safe:

```css
.card { opacity: 1; }

@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
  .card { animation: slide-in 300ms ease-out; }
}
@keyframes slide-in { from { transform: translateY(2rem); opacity: 0; } }
```

Browsers have supported the query since January 2020.[^5]

Reduced does not mean none. WCAG does not count changes of color or opacity as motion,[^1] so a fade can replace a slide. Remove parallax, zooming and anything that crosses the screen first.

CSS does not reach animation run by JavaScript. Check `matchMedia('(prefers-reduced-motion: reduce)').matches` before you start a canvas, a video or an animation library.

## Test it

In Chrome DevTools, open the Rendering tab and set "Emulate CSS media feature prefers-reduced-motion" to `reduce`.[^7] Reload, scroll the page and open the menus. To test on a device, the setting is here:[^5]

| System | Path |
|---|---|
| Windows 11 | Settings > Accessibility > Visual Effects > Animation Effects |
| macOS 26 and later | System Settings > Accessibility > Motion > Reduce motion |
| macOS 15 and earlier | System Settings > Accessibility > Display > Reduce motion |
| iOS | Settings > Accessibility > Motion |
| Android 9 and later | Settings > Accessibility > Remove animations |

Then turn the setting off, leave the page alone for ten seconds, and look for anything that still moves. Each one needs its button. For sound, see [autoplay](doc:concepts/accessibility/audio-video-autoplay).
