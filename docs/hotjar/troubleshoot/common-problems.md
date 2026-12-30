---
title: Missing recordings, broken playback and survey problems
summary: Check whether Hotjar captured the visit before debugging playback. Use the browser console to distinguish missing assets, sampling and survey targeting.
status: proven
checked: 2026-12-29
sources:
  - url: https://help.hotjar.com/hc/en-us/articles/36820019419537-Troubleshooting-FAQs-for-Tracking-Code-Installation
    quotes:
      - "Inactive if nobody has visited your site for 1 or more hours"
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
      - "Moving to a page on your website without the Hotjar tracking code installed"
      - "Moving to a page on your website with a different Hotjar tracking code installed"
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - "Multiple Hotjar tracking codes were detected on this page"
      - "Included in session/CC sample?"
  - url: https://static.hotjar.com/c/hotjar-14.js?sv=6
    quotes:
      - "bot|google|headless"
      - "suspicious userAgent"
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
| A blocked script or WebSocket | [Review the content security policy](doc:hotjar/setup/install#3-allow-it-through-your-content-security-policy). |

Hotjar also excludes sessions when Do Not Track is active or the visitor's IP is blocked.[^4] Confirm the intended privacy settings before treating a missing visit as a defect.

## Far fewer sessions than analytics

Compare [sampling and session rules](doc:hotjar/reference/limits) with the traffic you are counting. Try a visit that lasts a minute, includes a click and reaches a targeted page. A successful test confirms that path only. Repeat on a different template before assuming full coverage.

## Recordings look unstyled or images are missing

Open the browser console during playback and inspect a failed request. Hotjar needs access to the stylesheets, images and fonts used by the page.[^2]

- A **404** often means the original URL no longer serves the asset.[^2] Compare the recorded URL with the current deployment.
- A **403** suggests a permissions problem, such as an image behind a login.[^2] Check whether the affected asset was meant to be public before changing access.

## Blank areas in recordings

Hotjar cannot reproduce the contents of an iframe or a canvas, or interactions with video controls.[^2] Compare the blank rectangle with those elements on the live page before investigating a missing stylesheet.

## Recordings split or stop early

Check for [[fact:hotjar#session_timeout]] of inactivity. Then compare the tracking code immediately before and after the gap. A missing or different site code counts as leaving the tracked site.[^4] For an external checkout, [check domain boundaries](doc:hotjar/setup/cross-domain).

## Scrolling looks stuck

Hotjar documents a scrolling issue when both `html` and `body` use `overflow-x: hidden`.[^2] Temporarily disable the rule on one element in a test environment, record a new session and compare playback.

## Survey does not appear

In debug mode, a poll message containing the survey ID and **has matched** confirms the targeting criteria matched. **Poll was already submitted** means the survey is configured to stop appearing once answered.[^3] Check the ID before changing the targeting rules.

## Text shows as asterisks

[Review the masking rules](doc:hotjar/setup/masking) before changing the page. Use fictitious input to test what the recording reveals.
