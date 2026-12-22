---
title: Streaming media (Heartbeat)
summary: Adobe's paid streaming media add-on, long known as Heartbeat, turns player events and 10-second pings into one summarized record per playback session.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/media-analytics.en/blob/main/help/media-overview.md
    quotes:
      - 'the Customer Journey Analytics Streaming Media Collection Add-on or the Adobe Analytics for Streaming Media Add-on'
      - 'All granular data (up to 10 seconds) is sent either to the Media Analytics Service or Experience Edge'
      - 'which collect and process the data for each individual playback session'
      - 'After a playback session ends, the computed tracking data is sent either to Adobe Analytics or Customer Journey Analytics'
  - url: https://github.com/Adobe-Marketing-Cloud/media-sdks/blob/master/README.md
    quotes:
      - 'the Video Heartbeat Library (VHL) SDKs are renamed to Media SDKs'
  - url: https://github.com/AdobeDocs/media-analytics.en/blob/main/help/implementation/events/overview.md
    quotes:
      - 'each representing a transition in the player''s state'
      - 'Every event belongs to an active session opened by a'
      - '(session, playback, ads, chapters, player state, and quality)'
  - url: https://github.com/AdobeDocs/media-analytics.en/blob/main/help/implementation/events/playback/ping.md
    quotes:
      - 'The ping event is a heartbeat that keeps the session alive and tracks playback progress.'
      - 'first ping 10 seconds after playback starts, then every 10 seconds thereafter'
      - 'every 1 second during ad tracking'
      - 'on all other platforms they must be sent manually on the specified interval'
      - 'The Media SDK sends ping events automatically.'
  - url: https://github.com/AdobeDocs/media-analytics.en/blob/main/help/implementation/events/session/session-start.md
    quotes:
      - 'It must be the first event sent for any playback.'
      - 'if there is **no playhead movement for 30 minutes**'
  - url: https://github.com/AdobeDocs/media-analytics.en/blob/main/help/implementation/events/session/session-end.md
    quotes:
      - 'a session closes automatically after 10 minutes of no events or 30 minutes of no playhead movement'
      - 'Session end is a hard close'
      - 'If the viewer finishes the content, call [Session complete]'
      - 'it is safer to allow the session to expire naturally'
  - url: https://github.com/AdobeDocs/media-analytics.en/blob/main/help/implementation/overview.md
    quotes:
      - 'Adobe recommends using Edge Network implementation methods for all new Adobe Analytics or Customer Journey Analytics customers.'
      - 'Collects data from the web, iOS and Android devices, or Roku devices and sends it to Edge Network.'
      - 'Can be customized to collect data from any device or format'
      - 'provides the functionality for adding the Media tracker instance to a tags-enabled site or project'
      - 'they can be used for applications that require custom tracking capabilities and for devices not supported by the Media SDKs'
      - 'by creating an [Analytics source connection]'
  - url: https://github.com/AdobeDocs/media-analytics.en/blob/main/help/implementation/analytics-only/overview.md
    quotes:
      - 'These methods remain fully supported.'
      - '| Chromecast | [Chromecast]'
      - '| Roku | [Roku 2.x]'
      - '`[your_namespace].hb-api.omtrdc.net`'
  - url: https://github.com/AdobeDocs/media-analytics.en/blob/main/help/reporting/setup/analytics-reporting.md
    quotes:
      - '**[!UICONTROL Media Management]** &rarr; **[!UICONTROL Media Reporting]**'
      - 'Required for all streaming media tracking. It reserves solution variables for content playback and session data.'
      - 'Enables tracking of advertisements within the media content.'
      - '[[!UICONTROL Content time spent]]'
      - '[[!UICONTROL Average minute audience]]'
      - '[[!UICONTROL Ad time spent]]'
  - url: https://github.com/AdobeDocs/media-analytics.en/blob/main/help/use-cases/track-schedule-data.md
    quotes:
      - 'You can upload schedule data of past live Streaming Media content'
      - 'The ability to upload schedule data is not available with Adobe Analytics.'
order: 19
---

Adobe's media measurement tracks video and audio players. Adobe now calls it "streaming media services". Its libraries were once the Video Heartbeat Library,[^2] so people still say Heartbeat. It is licensed separately, as the **Adobe Analytics for Streaming Media Add-on** or the Customer Journey Analytics equivalent.[^1]

## How it differs from page tracking

A player does not send ordinary hits. It sends a **session start**,[^5] then an event for each change of state, such as play, pause, ad break, chapter or bitrate change.[^3] A **ping** goes out every 10 seconds during content and every second during ads.[^4] Adobe's media servers process these into one playback session and send the computed data to Analytics after the session ends.[^1] Expect media metrics only after that.

The result fills built-in dimensions and metrics such as Media Starts, Content Starts, Content Completes, Content Time Spent, Ad Time Spent and Average Minute Audience.[^9]

## Ways to implement

| Method | Sends to | Notes |
|---|---|---|
| Media for Edge Network (web, iOS, Android, Roku) | Edge Network, then Analytics or Customer Journey Analytics | Adobe's recommendation for new work[^7] |
| Media Edge API | Edge Network | Any device or format[^7] |
| Media extension in Tags (3.x) | Analytics | Websites that use Tags[^7] |
| Media SDKs | Analytics | Web, Chromecast and Roku 2.x[^8] |
| Media Collection API | Analytics | Custom players and unsupported devices[^7] |

The Analytics-only methods remain supported.[^8] Their data can still reach Customer Journey Analytics through the Analytics source connection.[^7]

## Turn it on in the report suite

For the Analytics-only methods, enable the reports before any data arrives:[^9]

1. Go to **Admin → Report suites** and select the suites that will receive media data.
2. Open **Edit Settings → Media Management → Media Reporting**.
3. Enable **Media Core**, which all media tracking needs, plus modules such as **Media Ads** if you track ads, and save. Media Core reserves variables in the report suite for media data.

Then connect your player's events to the tracker calls. The mobile SDKs and the older Media SDKs send pings for you. With the Web SDK's `sendEvent` or the APIs, your own code must send them on a timer.[^4]

## End sessions properly

Send **session complete** when the viewer finishes, and **session end** only when you are sure nothing more will follow, because it closes the session for good. Otherwise Adobe closes the session after 10 minutes without events or 30 minutes without playhead movement. Adobe says letting it expire is usually safer than ending it too early.[^6] The cost is that the data arrives later.

## Schedule data needs Customer Journey Analytics

Adobe documents uploading a program schedule for past live content, to report viewing by program or segment. It works only with Customer Journey Analytics, not Adobe Analytics.[^10]
