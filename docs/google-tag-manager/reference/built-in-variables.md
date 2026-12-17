---
title: "Built-in variables"
summary: "Every built-in variable in a web container, the data layer key behind it, and what it contains."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
  - https://support.google.com/tagmanager/answer/7182738
  - https://support.google.com/tagmanager/answer/4620708
order: 4
---

Enable them under **Variables → Built-In Variables → Configure**. Most read a key that the matching trigger writes, so they are empty on other events.

## Pages

| Variable | Contains |
|---|---|
| Page URL | Full address, without the part after `#` |
| Page Hostname | Host only |
| Page Path | Path, without the query |
| Referrer | Address of the previous page |

## Utilities

| Variable | Contains |
|---|---|
| Event | Name of the current data layer event |
| Container ID | `GTM-XXXXXXX` |
| Container Version | Version number, as text |
| Environment Name | Name of the [environment](doc:google-tag-manager/use/environments), or empty |
| HTML ID | Used by Custom HTML to report success in [tag sequencing](doc:google-tag-manager/use/tags) |
| Random Number | A random number |
| Debug Mode | `true` in preview |
| Analytics Client ID | GA4 client ID from the default cookie |
| Analytics Session ID, Analytics Session Number | From the default GA4 cookies. Several properties come back in one string |
| Visitor Country | Country code such as `US`. Added December 8, 2026 |
| Visitor Region | Region code such as `US-CA`. Added December 8, 2026 |

## Clicks and forms

The two groups read the same keys. "Click" after a click, "Form" after a submission.

| Variables | Key | Contains |
|---|---|---|
| Click Element, Form Element | `gtm.element` | The element itself. Use with `matches CSS selector` |
| Click Classes, Form Classes | `gtm.elementClasses` | Text of the class attribute |
| Click ID, Form ID | `gtm.elementId` | The id attribute |
| Click Target, Form Target | `gtm.elementTarget` | The target attribute |
| Click URL, Form URL | `gtm.elementUrl` | The link's address, or the form's action |
| Click Text, Form Text | `gtm.elementText` | Visible text. Form Text can include a whole form |

## History

| Variable | Key |
|---|---|
| New History Fragment, Old History Fragment | `gtm.newUrlFragment`, `gtm.oldUrlFragment` |
| New History State, Old History State | `gtm.newHistoryState`, `gtm.oldHistoryState` |
| History Source | `gtm.historyChangeSource`, for example `pushState` |

Fragments are the part after `#`, not the path.

## Scrolling and visibility

| Variable | Key | Contains |
|---|---|---|
| Scroll Depth Threshold | `gtm.scrollThreshold` | The threshold reached, as a number |
| Scroll Depth Units | `gtm.scrollUnits` | `percent` or `pixels` |
| Scroll Direction | `gtm.scrollDirection` | `vertical` or `horizontal` |
| Percent Visible | `gtm.visibleRatio` | 0 to 100 |
| On-Screen Duration | `gtm.visibleTime` | Milliseconds |

## Videos

| Variable | Key | Contains |
|---|---|---|
| Video Provider | `gtm.videoProvider` | `YouTube` |
| Video Status | `gtm.videoStatus` | The state, such as `play` or `pause` |
| Video Title, Video URL | `gtm.videoTitle`, `gtm.videoUrl` | |
| Video Duration, Video Current Time | `gtm.videoDuration`, `gtm.videoCurrentTime` | Whole seconds |
| Video Percent | `gtm.videoPercent` | 0 to 100 |
| Video Visible | `gtm.videoVisible` | Whether it is on screen |

## Errors

| Variable | Key |
|---|---|
| Error Message | `gtm.errorMessage` |
| Error URL | `gtm.errorUrl` |
| Error Line | `gtm.errorLine` |
