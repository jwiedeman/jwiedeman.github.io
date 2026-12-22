---
title: "Autoplay"
group: "Media and forms"
order: 2
summary: "What WCAG says about media that starts by itself, and what browsers will and will not play."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "If any audio on a web page plays automatically for more than 3 seconds, either a mechanism is available to pause or stop the audio, or a mechanism is available to control audio volume independently from the overall system volume level."
      - "lasts more than five seconds, and (3) is presented in parallel with other content"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html
    quotes:
      - "Individuals who use screen reading software can find it hard to hear the speech output if there is other audio playing at the same time."
      - "Muting the system volume is not pausing or stopping the autoplay audio."
      - "we discourage the practice of automatically starting sounds"
      - "refers to audio that is not started/played as a direct result of a user's intentional activation"
  - url: https://developer.chrome.com/blog/autoplay
    quotes:
      - "Muted autoplay is always allowed."
      - "The user has interacted with the domain (click, tap, etc.)."
      - "threshold has been crossed, meaning the user has previously played video with sound"
      - "Don't ever assume a video will play, and don't show a pause button when the video is not actually playing."
      - "When the permissions policy for autoplay is disabled, calls to play() without a user gesture will reject the promise with a NotAllowedError DOMException. And the autoplay attribute will also be ignored."
      - "it can delegate that permission to cross-origin iframes"
      - "The user has added the site to their home screen on mobile or installed the PWA on desktop."
      - "Top frames can delegate autoplay permission to their iframes to allow autoplay with sound."
  - url: https://webkit.org/blog/6784/new-video-policies-for-ios/
    quotes:
      - "<video muted> elements will also be allowed to autoplay without a user gesture."
      - "becomes un-muted without a user gesture, playback will pause"
      - "elements will only begin playing when visible on-screen"
      - "<video> elements without playsinline attributes will continue to require fullscreen mode for playback on iPhone."
  - url: https://html.spec.whatwg.org/multipage/media.html
    quotes:
      - "Authors are urged to use the autoplay attribute rather than using script to trigger automatic playback, as this allows the user to override the automatic playback when it is not desired, e.g. when using a screen reader."
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "elements do not autoplay audio for more than 3 seconds without a control mechanism to stop or mute the audio"
---

Do not start sound until someone asks for it. A person who uses a screen reader has to hear the page through your audio, including the directions to the button that stops it.[^2]

## What WCAG requires

- **Sound** that starts by itself and lasts over 3 seconds needs a way to pause or stop it, or a volume control of its own. This is 1.4.2 Audio Control, Level A.[^1] The computer's mute key does not count.[^2]
- **Silent video** that runs over five seconds next to other content needs a way to pause, stop or hide it. This is 2.2.2, Level A.[^1] Muting a background video solves the first rule and not this one. [Motion and animation](doc:concepts/accessibility/motion-preference#what-needs-a-pause-button) has the button and its code.

Sound counts as automatic unless it is the direct result of something the visitor chose to do, such as pressing a button that clearly plays something.[^2] Starting on page load or on scroll is therefore automatic.

## What browsers allow

WCAG allows sound with a control beside it, but browsers mostly block it:

| Browser | Starts by itself | With sound |
|---|---|---|
| Chrome[^3] | Muted video, always | After a click or tap on the site, on desktop if the visitor often plays media with sound there, or if the site is installed or on the phone's home screen |
| Safari on iPhone[^4] | Muted video, or video with no audio track, once it is on screen | Only after a tap |

Safari on iPhone also needs `playsinline`, or the video can only play in full screen.[^4] Those rules are from WebKit's announcement for iOS 10. So a silent loop needs all four attributes:

```html
<video autoplay muted loop playsinline src="/loop.mp4"></video>
```

Use the `autoplay` attribute and not a script that calls `play()`. The HTML standard asks for this, because visitors can then turn autoplay off in the browser.[^5]

An embedded player from another domain needs permission from your page to start with sound:[^3]

```html
<iframe src="https://player.example.com/123" allow="autoplay" title="Product tour"></iframe>
```

Without it, Chrome's documentation says, a `play()` call without a click is refused and the `autoplay` attribute is ignored.[^3] Leave the permission out if the embed should wait for a click.

## When a script has to start playback

`play()` returns a promise, and the browser may refuse. Chrome's advice is never to assume that a video plays, and never to show a pause button when it does not.[^3] Let the player's own events set the button:

```js
async function start(video, button) {
  video.addEventListener('playing', () => { button.textContent = 'Pause'; });
  video.addEventListener('pause', () => { button.textContent = 'Play'; });
  try {
    await video.play();
  } catch {
    button.textContent = 'Play'; // blocked: wait for a click
  }
}
```

## Test it

Open the page in a private window, where the site has no history with the browser. Do not click anything. Note every item that makes a sound or moves, then try to stop each one with only the keyboard. Do it again after you accept cookies, because consent often loads ads and players.

axe checks for sound that starts by itself, but it reports "needs review" and leaves the decision to you.[^6]
