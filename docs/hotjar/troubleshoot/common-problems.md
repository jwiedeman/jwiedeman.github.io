---
title: Missing recordings, broken playback and survey problems
summary: Check whether Hotjar captured the visit before debugging playback. Use the browser console to distinguish missing assets, sampling and survey targeting.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.hotjar.com/hc/en-us/articles/36820019419537-Troubleshooting-FAQs-for-Tracking-Code-Installation
    quotes:
      - "Inactive if nobody has visited your site for 1 or more hours"
      - "Try visiting your site and waiting for up to 60 minutes."
      - "you should check you're looking at the correct site"
      - "Content Security Policies (CSPs) that block WebSockets"
  - url: https://help.hotjar.com/hc/en-us/articles/36819965976977-Troubleshooting-FAQs-for-Recordings
    quotes:
      - "Hotjar servers do need access to your site assets (CSS, images, fonts)"
      - "the file Hotjar is trying to access is no longer available from the URL captured"
      - "cannot be accessed without additional permissions"
      - "file is behind a login"
      - "unable to track iframe content"
      - "Hotjar cannot replicate user interaction with video player controls"
      - "Canvas content is not exposed to the DOM"
      - "both the HTML and body elements of a page have overflow-x: hidden"
      - "usually be fixed by allowing insights.hotjar.com to access your images or fonts"
      - "To fix this, you will need to enable CORS"
      - "Session capture is enabled in your Site Settings"
      - "This also applies to development environments that are using HTTP, such as testing with localhost."
      - "numbers 9 characters or longer will always be suppressed"
      - "Removing overflow-x: hidden from either the body or HTML in your CSS should resolve this issue."
      - "The Hotjar Tracking Code is not on all pages"
  - url: https://help.hotjar.com/hc/en-us/articles/36819964544913-Hotjar-Debug-Mode
    quotes:
      - "Open your browser Developer Tools"
      - "POLL: Poll #xxxxxx has matched."
      - "A survey on the page has matched the targeting criteria"
      - "POLL: Poll was already submitted."
      - "configured to no longer appear after the user has already responded"
  - url: https://help.hotjar.com/hc/en-us/articles/36819991204881-What-Is-a-Session
    quotes:
      - "Do Not Track enabled in their browser or if their IP address is blocked"
      - "Does not interact with your site for 30 minutes"
      - "The maximum length for a session is four hours."
      - "Moving to a page on your website without the Hotjar tracking code installed"
      - "Moving to a page on your website with a different Hotjar tracking code installed"
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - "Multiple Hotjar tracking codes were detected on this page"
      - "Included in session/CC sample?"
      - 'new h({key:"_hjDonePolls"'
      - "window.localStorage.getItem(this.key)"
  - url: https://static.hotjar.com/c/hotjar-14.js?sv=6
    quotes:
      - "bot|google|headless"
      - "suspicious userAgent"
  - url: https://help.hotjar.com/hc/en-us/articles/36819990504593-Does-Hotjar-Track-All-Your-Users
    quotes:
      - "Hotjar ignores sessions shorter than 30 seconds by default"
      - "Cookies were disabled in the browser."
      - "The visitor has disabled use of localStorage or sessionStorage in their browser."
      - "ad-block/privacy tools have blocked the Hotjar Tracking Code"
      - "Surveys which won't display on pages using HTTP"
order: 1
---

First check whether the visit appears in the recordings list. If it does, skip installation checks and [inspect the missing resources](doc:hotjar/troubleshoot/common-problems#recordings-look-unstyled-or-images-are-missing).

## No recordings at all

An **Inactive** badge can appear after an hour without visitors, even with a working installation.[^1] Make a test visit, [enable debug mode](doc:hotjar/setup/install#4-check-it) and open the browser console.

| What you see | Next check |
|---|---|
| Multiple tracking codes detected[^5] | Look for both a tag manager installation and a snippet in the page template. Keep one copy. |
| The session sample message reports false[^5] | [Check traffic coverage](doc:hotjar/reference/limits#sampling) before reinstalling. |
| A suspicious user agent warning during an automated test[^6] | Repeat the visit manually in a regular browser. |
| A blocked script or WebSocket[^1] | [Review the content security policy](doc:hotjar/setup/install#3-allow-it-through-your-content-security-policy). |
| No errors, but no data[^1] | Compare the site ID in the page source with the site selected in Hotjar, then wait up to an hour. |
| Session capture is off in **Site Settings**[^2] | Turn it on. |
| The page uses plain HTTP, including `http://localhost`[^2] | Test on HTTPS. |
| The test visit lasted under 30 seconds[^7] | Stay longer and interact, or allow short sessions. |

Hotjar also excludes sessions when Do Not Track is active or the visitor's IP is blocked.[^4] Confirm the intended privacy settings before treating a missing visit as a defect.

## Far fewer sessions than analytics

Compare [sampling and session rules](doc:hotjar/reference/limits) with the traffic you are counting. Hotjar also misses visitors who turn off cookies or browser storage, or whose ad blocker stops its script.[^7] Try a visit that lasts a minute, includes a click and reaches a targeted page. A successful test confirms that path only. Repeat on a different template before assuming full coverage.

## Recordings look unstyled or images are missing

Open the browser console during playback and inspect a failed request. Hotjar needs access to the stylesheets, images and fonts used by the page.[^2]

- A **404** often means the original URL no longer serves the asset.[^2] Compare the recorded URL with the current deployment.
- A **403** suggests a permissions problem, such as an image behind a login.[^2] Check whether the affected asset was meant to be public before changing access. If it was, allow `insights.hotjar.com` to load it.[^2]
- **Fonts or icons shown as boxes** usually mean the font file is refused to other domains. Enable CORS for it.[^2]

## Blank areas in recordings

Hotjar cannot reproduce the contents of an iframe or a canvas, or interactions with video controls.[^2] Compare the blank rectangle with those elements on the live page before investigating a missing stylesheet.

## Recordings split or stop early

Check for [[fact:hotjar#session_timeout]] of inactivity, or a session that reached the [[fact:hotjar#session_max]] maximum. Then compare the tracking code immediately before and after the gap. A missing or different site code counts as leaving the tracked site.[^4] For an external checkout, [check domain boundaries](doc:hotjar/setup/cross-domain).

## Scrolling looks stuck

Hotjar documents a scrolling issue when both `html` and `body` use `overflow-x: hidden`.[^2] Temporarily disable the rule on one element in a test environment, record a new session and compare playback. Removing it from either element should fix the problem.[^2]

## Survey does not appear

In debug mode, a poll message containing the survey ID and **has matched** confirms the targeting criteria matched. **Poll was already submitted** means the survey is configured to stop appearing once answered.[^3] Check the ID before changing the targeting rules. To see the survey again in the same browser, delete both the `_hjDonePolls` cookie and the local storage item of the same name. The script restores one from the other.[^5]

Surveys do not display on plain HTTP pages.[^7] If the survey is targeted by both an event and a user attribute, [send `identify` first](doc:hotjar/setup/track-events).

## Text shows as asterisks

[Review the masking rules](doc:hotjar/setup/masking) before changing the page. Numbers of nine or more digits are always hidden, whatever you configure.[^2] Use fictitious input to test what the recording reveals.
