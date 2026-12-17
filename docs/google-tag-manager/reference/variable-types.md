---
title: "Variable types"
summary: "Every user-defined variable type in a web container, with what it returns and what to watch for."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm
  - https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
  - https://www.simoahava.com/analytics/server-side-tagging-google-tag-manager/
  - https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
  - https://support.google.com/tagmanager/answer/7683362
  - https://support.google.com/tagmanager/answer/9121006
  - https://support.google.com/tagmanager/answer/4620708
  - https://support.google.com/tagmanager/answer/13438166
  - https://support.google.com/tagmanager/answer/13438771
  - https://developers.google.com/tag-platform/tag-manager/server-side/send-data
order: 3
---

How to choose one is in [variables](doc:google-tag-manager/use/variables).

| Type | Returns | Watch for |
|---|---|---|
| HTTP Referrer | The previous page's address, or a part of it | By default browsers send only the domain when the visitor comes from another site. On single-page apps it does not change |
| URL | A part of the page address: full, protocol, host, port, path, file extension, query, fragment | **URL Source** lets it parse another variable, such as Click URL |
| 1st Party Cookie | A cookie's value | First one only if there are several. `HttpOnly` cookies are invisible |
| Custom JavaScript | The result of your function | Needs `unsafe-eval` under a [security policy](doc:google-tag-manager/setup/content-security-policy) |
| Data Layer Variable | A value from the [data layer](doc:google-tag-manager/setup/data-layer) | Version 2 reads nested keys and merges; version 1 does neither |
| JavaScript Variable | A global variable, such as `document.title` | Stops working if the site renames it |
| Auto-Event Variable | A detail of the clicked, submitted or visible element, including any attribute | With All Elements clicks, reads the innermost element that was clicked |
| DOM Element | Text or an attribute of an element, by ID or CSS selector | `null` if the element does not exist yet |
| Element Visibility | True/false or percent for one element | First match only |
| Analytics Storage | GA4 client ID, session ID or session number | Give a measurement ID, or several properties come back in one string |
| Constant | Fixed text | |
| Custom Event | The current event's name | Same as the built-in Event |
| Environment Name | The [environment](doc:google-tag-manager/use/environments) | Empty with the standard snippet |
| Geographic Match | True if the visitor is in chosen countries, regions or groups | Added December 8, 2026 |
| Google Tag: Configuration Settings | Reusable tag settings | |
| Google Tag: Event Settings | Reusable event parameters and user properties | |
| Google Analytics Settings | Universal Analytics settings | Obsolete |
| Lookup Table | An output for an exact input | Case-sensitive. Set a default value |
| RegEx Table | An output for the first matching pattern | Full match and ignore case are on by default |
| Random Number | 0 to 2147483647 | |
| User-Provided Data | Email, phone, name and address for enhanced conversions | Personal data: needs consent and accepted terms |
| Container ID, Container Version Number, Debug Mode | Facts about the container | Version shows the preview number while previewing |

## Format Value

Every type above has **Format Value** at the bottom: lowercase or uppercase, convert to a number, convert to true/false, and replace `null`, `undefined`, `true` or `false` with another value. They apply from top to bottom.

For numbers, choose the decimal separator. "Automatic (currency)" treats three digits after a separator as thousands, so `1.234` becomes 1234.

## Server containers

Instead of page-based types, they have **Event Data** for values in the event, plus types for request details such as headers, cookies and query parameters, and **Firestore Lookup**.
