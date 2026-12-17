---
title: Streaming media (Heartbeat)
summary: Adobe's paid streaming media add-on, long known as Heartbeat, turns player events and 10-second pings into one summarized record per playback session.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/media-analytics.en/blob/main/help/media-overview.md
  - https://github.com/AdobeDocs/media-analytics.en/blob/main/help/implementation/overview.md
  - https://github.com/AdobeDocs/media-analytics.en/blob/main/help/implementation/analytics-only/overview.md
  - https://github.com/AdobeDocs/media-analytics.en/blob/main/help/implementation/events/playback/ping.md
  - https://github.com/AdobeDocs/media-analytics.en/blob/main/help/implementation/events/session/session-start.md
  - https://github.com/AdobeDocs/media-analytics.en/blob/main/help/implementation/events/session/session-end.md
  - https://github.com/AdobeDocs/media-analytics.en/blob/main/help/release-notes.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/release-notes/latest.md
order: 19
---

Adobe's media measurement has had several names: Heartbeat, Media Analytics, Streaming Media Collection, and now "streaming media services". Older code and settings still say Heartbeat (`MediaHeartbeat`, a `mediaHeartbeat` block in mobile config). It is licensed separately: the **Adobe Analytics for Streaming Media Add-on**, or the Customer Journey Analytics equivalent, priced on video streams.

## How it differs from page tracking

A player does not send ordinary hits. It sends a **session start**, then an event for every change of state (play, pause, buffer, seek, ad break, chapter, bitrate change, error), and a **ping** every 10 seconds during content (every second during ads). Adobe's media servers assemble these into one playback session, compute time spent, completes, progress markers and quality metrics, and send the summary to Analytics when the session ends. That is why media metrics are accurate to roughly the ping interval, and why they appear in reports only after a session closes.

The result fills built-in media dimensions and metrics such as Media Starts, Content Starts, Content Completes, Content Time Spent, Ad Time Spent and Average Minute Audience, alongside the visitor's other data in the same report suite.

## Ways to implement

| Method | Sends to | Notes |
|---|---|---|
| Media for Edge Network (Web SDK, Mobile SDK, Roku) | Edge Network, then Analytics or Customer Journey Analytics | Adobe's recommendation for new work |
| Media Edge API | Edge Network | Any device you can code an HTTP client for |
| Media extension in Tags (Media Analytics 3.x) | Analytics | Web, with the Analytics extension |
| Media SDKs | Analytics | Web, iOS, Android, Chromecast, Roku and others |
| Media Collection API | Analytics | Custom players and unsupported devices |

The Analytics-only methods still work, and their data can reach Customer Journey Analytics through the Analytics source connector.

## Turn it on in the report suite

1. **Admin → Report suites**, select the suites that receive media data.
2. **Edit Settings → Media Management → Media Reporting**.
3. Enable **Media Core**, which every implementation needs, plus modules such as **Media Ads** if you track ads, and save. Media Core reserves solution variables in the report suite for media data.

Then map your player's events to the tracker calls. The player integration is where most of the work is. If the player never ends a session, Adobe closes it after 10 minutes without events or 30 minutes without playhead movement, so time spent and completes are reported late.

## Recent changes

In 2026 Adobe added uploads of **schedule data** for past live content, such as FAST channels, local streams and live sports, so viewing can be attributed to individual programs in a live stream.
