---
title: "Built-in variables"
summary: "Every built-in variable in a web container, the data layer key behind it, and what it contains."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/7182738
    quotes:
      - "Page Hostname: Provides the hostname portion of the current URL."
      - "Page Path: Provides the path portion of the current URL."
      - "Event: Accesses the event key in the dataLayer, which is the name of the current dataLayer event"
      - "Container Version: Provides the version number of the container, as a string."
      - "if the container request was made from an environment \"Share Preview\" link or from an environment snippet"
      - "For the built-in environments, it will return \"Live\", \"Latest\", or \"Now Editing\". In all other cases it returns an empty string."
      - "Allows custom HTML tags to signal if they had succeeded or failed; used with tag sequencing."
      - "Debug Mode: Returns true if the container is currently in preview mode."
      - "Provides the client ID from the default Google Analytics client ID cookie."
      - "the variable returns a string value that contains all relevant session IDs"
      - "the variable returns a string value that contains all relevant session numbers"
      - "Accesses the gtm.elementClasses key in the dataLayer, which is set by Click triggers."
      - "Accesses the gtm.elementClasses key in the dataLayer, which is set by Form triggers."
      - "Accesses the gtm.elementId key in the dataLayer, which is set by Click triggers."
      - "Accesses the gtm.elementTarget key in the dataLayer, which is set by Click triggers."
      - "Accesses the gtm.elementUrl key in the dataLayer, which is set by Click triggers."
      - "Accesses the gtm.elementText key in the dataLayer, which is set by Click triggers."
      - "This will be a reference to the DOM element where the click occurred."
      - "Accesses the gtm.historyChangeSource key in the dataLayer"
      - "Accesses the gtm.newUrlFragment key in the dataLayer"
      - "Will be the string value of the fragment (aka hash) portion of the page's URL before the history event."
      - "Will be the state object that the page pushed onto the history to cause the history event."
      - "Accesses the gtm.oldHistoryState key in the dataLayer"
      - "Accesses the gtm.scrollThreshold key in the dataLayer"
      - "Accesses the gtm.scrollUnits key in the dataLayer"
      - "Accesses the gtm.scrollDirection key in the dataLayer"
      - "Accesses the gtm.visibleRatio key in the dataLayer"
      - "Accesses the gtm.visibleTime key in the dataLayer"
      - "Accesses the gtm.videoCurrentTime key in the dataLayer, which is an integer that represents the time in seconds"
      - "an integer that represents the total duration of the video in seconds"
      - "Accesses the gtm.VideoPercent key in the dataLayer, which is an integer (0-100)"
      - "This will be the name of the video provider, i.e. 'YouTube'."
      - "Access the gtm.videoTitle key in the dataLayer"
      - "Access the gtm.videoUrl key in the dataLayer"
      - "This will be set to true if the video is visible in the viewport"
      - "Accesses the gtm.errorMessage key in the dataLayer"
      - "Accesses the gtm.errorUrl key in the dataLayer"
      - "Accesses the gtm.errorLine key in the dataLayer"
  - url: https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
    quotes:
      - "returns a string containing the full URL of the current page without hash fragment"
      - "returns a string containing the URL of the page which brought the visitor to the current page"
      - "if the Built-in variable cannot be resolved (e.g. there was no Click action and you want to use Click ID), the variable returns the JavaScript undefined type"
      - "returns a number, randomized between 0 and 2147483647"
      - "Could be one of 'start', 'pause', 'buffering', 'progress', or 'complete'."
      - "returns a string containing the URL of the script where the error was thrown"
      - "returns a string describing the event that initiated the history change (e.g. popstate or pushState)"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm
    quotes:
      - "In your workspace, navigate to Variables. Under Built-In Variables, click Configure."
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "Visitor Country and Visitor Region (Built-in variables): Available under Utilities, these variables return the visitor's country code (ISO 3166-1 alpha-2, such as US or DE) and region code (ISO 3166-2, such as US-CA)."
      - "December 8, 2026"
      - "December 11, 2025"
      - "Google Tag Manager now includes three new built-in variables in the Utilities category: Client ID, Session ID, and Session Number."
  - url: https://ppc.land/google-tag-manager-hands-tags-the-visitors-country-and-region/
    quotes:
      - "Just note that as these are based on an IP lookup, they're not 100% accurate."
  - url: https://support.google.com/tagmanager/answer/7683362
    quotes:
      - "Element Classes: Returns the list of classes found in the element's class attribute."
      - "Element Target: Returns the value of the target attribute"
      - "Element URL: Returns the URL of the element, gathered from the href or action attribute."
      - "Element Text: Returns the value of the text content of the element."
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "matches CSS selector only works against an HTML element."
      - "Only Click / Form Element will do."
  - url: https://support.google.com/tagmanager/answer/7679217
    quotes:
      - "Form Text: The visible text inside the form."
  - url: https://www.googletagmanager.com/gtm.js?id=GTM-PZ7GMV9
    quotes:
      - "\"vtp_name\":\"gtm.videoPercent\""
order: 4
---

Enable them under **Variables → Built-In Variables → Configure**.[^3] Many read a data layer key that the matching trigger writes. Until that trigger has fired they are `undefined`:[^2] Click ID has no value on a page view.

The tables follow Google's list,[^1] except where a row says otherwise.

## Pages

| Variable | Contains |
|---|---|
| Page URL | Full address, without the part after `#`[^2] |
| Page Hostname | Host only |
| Page Path | Path only |
| Referrer | Address of the page that brought the visitor here[^2] |

### Which address should a trigger match?

Suppose the current page is `https://shop.example.com/cart?coupon=spring#delivery` and the visitor clicks a link to `https://shop.example.com/checkout`.[^1][^2][^6]

| Question | Variable | Expected value |
|---|---|---|
| Which site displayed the link? | Page Hostname | `shop.example.com` |
| Which page displayed it, regardless of coupon? | Page Path | `/cart` |
| Was the coupon in the current address? | Page URL | `https://shop.example.com/cart?coupon=spring` |
| Where did the link point? | Click URL on the link click | `https://shop.example.com/checkout` |

To measure clicks **from** the cart **to** checkout, put the source path and destination conditions on the [same trigger](doc:google-tag-manager/use/triggers#conditions). A Page Path condition alone would also include clicks to other destinations.

## Utilities

| Variable | Contains |
|---|---|
| Event | Name of the current data layer event |
| Container ID | `GTM-XXXXXXX` |
| Container Version | Version number, as text |
| Environment Name | Name of the [environment](doc:google-tag-manager/use/environments), if the container came from an environment snippet or a Share Preview link. Google's own environments return `Live`, `Latest` or `Now Editing`. Otherwise empty |
| HTML ID | Lets Custom HTML report success or failure in [tag sequencing](doc:google-tag-manager/use/tags) |
| Random Number | 0 to 2147483647[^2] |
| Debug Mode | `true` in preview |
| Analytics Client ID | GA4 client ID from the default cookie. The three Analytics variables came in December 2025[^4] |
| Analytics Session ID, Analytics Session Number | From the default GA4 cookies. With several cookies, all values come back in one string. To read one property, use the [Analytics Storage](doc:google-tag-manager/reference/variable-types) type |
| Visitor Country | Country code such as `US`. Added December 8, 2026[^4] |
| Visitor Region | Region code such as `US-CA`. Added December 8, 2026[^4] |

The two visitor variables rest on an IP lookup, according to Simo Ahava as quoted by PPC Land, so they are sometimes wrong.[^5]

## Clicks and forms

The two groups read the same keys. Click triggers fill them on a click, Form triggers on a submission.[^1]

| Variables | Key | Contains |
|---|---|---|
| Click Element, Form Element | `gtm.element` | The element itself. The only ones that work with `matches CSS selector`[^7] |
| Click Classes, Form Classes | `gtm.elementClasses` | Text of the class attribute |
| Click ID, Form ID | `gtm.elementId` | The id attribute |
| Click Target, Form Target | `gtm.elementTarget` | The target attribute[^6] |
| Click URL, Form URL | `gtm.elementUrl` | The link's address, or the form's action[^6] |
| Click Text, Form Text | `gtm.elementText` | Text of the element.[^6] Form Text is the visible text of the whole form[^8] |

## History

| Variable | Key |
|---|---|
| New History Fragment, Old History Fragment | `gtm.newUrlFragment`, `gtm.oldUrlFragment` |
| New History State, Old History State | `gtm.newHistoryState`, `gtm.oldHistoryState` |
| History Source | `gtm.historyChangeSource`, for example `pushState`[^2] |

Fragments are the part after `#`, not the path.[^1] For an app that changes the path, use Page Path instead.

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
| Video Status | `gtm.videoStatus` | `start`, `pause`, `buffering`, `progress` or `complete`[^2] |
| Video Title, Video URL | `gtm.videoTitle`, `gtm.videoUrl` | |
| Video Duration, Video Current Time | `gtm.videoDuration`, `gtm.videoCurrentTime` | Whole seconds |
| Video Percent | `gtm.videoPercent` in the container code.[^9] Google's list writes `gtm.VideoPercent` | 0 to 100 |
| Video Visible | `gtm.videoVisible` | `true` if it is on screen |

## Errors

| Variable | Key | Contains |
|---|---|---|
| Error Message | `gtm.errorMessage` | Text of the error |
| Error URL | `gtm.errorUrl` | Address of the script that failed[^2] |
| Error Line | `gtm.errorLine` | Line number in that file |
