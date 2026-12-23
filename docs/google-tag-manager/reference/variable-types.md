---
title: "Variable types"
summary: "Every user-defined variable type in a web container, with what it returns and what to watch for."
status: reviewed
checked: 2026-12-16
sources:
  - url: https://www.simoahava.com/analytics/variable-guide-google-tag-manager/
    quotes:
      - "The value is retrieved from the document.referrer property."
      - "In this selector, you can choose the variable whose return value the URL variable will access."
      - "returns the value for the first browser cookie with the name you specify"
      - "the script must be wrapped in an anonymous function block"
      - "The JavaScript variable returns the value stored in the global JavaScript variable you specify."
      - "Auto-Event variables are used to access the target element of an auto-event action"
      - "If no DOM Element with the given ID or CSS selector is found, the variable returns the null value."
      - "The variable returns either True / False indicating if the element was visible or not, respectively, or a percentage"
      - "The Constant variable returns the string you choose to type in the Value field."
      - "The Custom Event variable returns the value of the 'event' key in the Data Layer."
      - "It won't return anything for Live or Latest versions."
      - "can only be used in a Universal Analytics tag"
      - "the value lookup is always exact match and case-sensitive"
      - "The Random Number variable returns a random number between 0 and 2147483647."
      - "or QUICK_PREVIEW if you are previewing the workspace draft"
      - "Its sole purpose is to return the JavaScript undefined value."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy
    quotes:
      - "For cross-origin requests send the origin (only) when the protocol security level stays same"
      - "This is the default policy if no policy is specified"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/measure-spa-gtm
    quotes:
      - "captures the initial source that led the user to your site"
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "they will evaluate to undefined in the presence of a CSP unless the 'unsafe-eval' directive is given"
  - url: https://www.simoahava.com/gtm-tips/data-layer-variable-versions-explained/
    quotes:
      - "Version 1 doesn't let you access nested keys"
      - "it recursively merges information in the new push with information in the existing object"
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "All Elements, on the other hand, listens to all clicks and returns the element that was actually clicked."
  - url: https://www.analyticsmania.com/post/auto-event-variable-google-tag-manager/
    quotes:
      - "Returns the value of a particular attribute of the auto-event element."
  - url: https://releasebot.io/updates/google/tag-manager
    quotes:
      - "Returns true or false based on whether a visitor's location matches your selected countries, regions, or predefined geographic groups"
      - "Dec 8, 2026"
  - url: https://ppc.land/google-tag-manager-hands-tags-the-visitors-country-and-region/
    quotes:
      - "Just note that as these are based on an IP lookup, they're not 100% accurate."
  - url: https://www.simoahava.com/analytics/settings-variables-for-ga4-in-google-tag-manager/
    quotes:
      - "variable lets you create a set of configurations that should be applied to any Google Tags that reference the variable"
      - "you can configure a list of event parameters (and settings) and apply them to multiple tags"
      - "it has a dedicated field for adding Google Analytics User Properties"
  - url: https://www.simoahava.com/analytics/the-regex-table-variable-in-google-tag-manager/
    quotes:
      - "As you can see, the RegEx Table returns the first match that is made."
      - "you'll know something is wrong if the Preview mode output for the variable is boolean false"
  - url: https://www.simoahava.com/analytics/format-value-option-in-google-tag-manager-variables/
    quotes:
      - "The option is titled Format Value."
      - "This lets you change the case of the string output of the variable to either lowercase or UPPERCASE."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/send-data
    quotes:
      - "In Variable Configuration, select the variable type Event Data."
  - url: https://www.simoahava.com/analytics/server-side-tagging-google-tag-manager/
    quotes:
      - "Set to the value of the first query parameter in the incoming HTTP request that matches the name."
      - "Returns the value(s) of the header name from the incoming HTTP request."
      - "Set to the value of the first cookie that matches the name."
  - url: https://support.google.com/tagmanager/answer/7683362
  - url: https://support.google.com/tagmanager/answer/9121006
  - url: https://support.google.com/tagmanager/answer/13438166
  - url: https://support.google.com/tagmanager/answer/13438771
  - url: https://www.simoahava.com/analytics/enrich-server-side-data-with-cloud-firestore/
    quotes:
      - "there's a new Firestore Lookup variable in server-side Google Tag Manager"
order: 3
---

How to choose one is in [variables](doc:google-tag-manager/use/variables). Rows without a marker of their own come from Simo Ahava's variable guide.[^1]

| Type | Returns | Watch for |
|---|---|---|
| HTTP Referrer | The previous page's address, or a part of it | By default browsers send only the domain when the visitor comes from another site.[^2] On single-page apps it does not change[^3] |
| URL | A part of the page address: full, protocol, host, port, path, file extension, query, fragment | **URL Source** lets it parse another variable, such as Click URL |
| 1st Party Cookie | A cookie's value | First one only if there are several. `HttpOnly` cookies are invisible |
| Custom JavaScript | The result of your function | Needs `unsafe-eval` under a [security policy](doc:google-tag-manager/setup/content-security-policy)[^4] |
| Data Layer Variable | A value from the [data layer](doc:google-tag-manager/setup/data-layer) | Version 2 reads nested keys and merges. Version 1 does neither[^5] |
| JavaScript Variable | A global variable, such as `document.title` | Stops working if the site renames it |
| Auto-Event Variable | A detail of the clicked, submitted or visible element, including any attribute[^7] | With All Elements clicks, reads the innermost element that was clicked[^6] |
| DOM Element | Text or an attribute of an element, by ID or CSS selector | `null` if the element does not exist yet |
| Element Visibility | True/false or percent for one element | |
| Analytics Storage | GA4 client ID, session ID or session number | Give a measurement ID, or several properties come back in one string[^15] |
| Constant | Fixed text | |
| Custom Event | The current event's name | Same as the built-in Event |
| Undefined Value | `undefined` | Useful as a table output, to leave a field out |
| Environment Name | The [environment](doc:google-tag-manager/use/environments) | Empty with the standard snippet |
| Geographic Match | True if the visitor is in chosen countries, regions or groups | Added December 8, 2026.[^8] Based on an IP lookup, according to Simo Ahava, so it can be wrong[^9] |
| Google Tag: Configuration Settings | Reusable tag settings[^10][^17] | |
| Google Tag: Event Settings | Reusable event parameters and user properties[^10][^18] | |
| Google Analytics Settings | Universal Analytics settings | Obsolete |
| Lookup Table | An output for an exact input | Case-sensitive. Set a default value |
| RegEx Table | An output for the first matching pattern[^11] | Full match and ignore case are on by default.[^15][^16] A broken pattern returns `false`[^11] |
| Random Number | 0 to 2147483647 | |
| User-Provided Data | Email, phone, name and address for enhanced conversions | Personal data: needs consent and accepted terms[^15] |
| Container ID, Container Version Number, Debug Mode | Facts about the container | Version shows `QUICK_PREVIEW` while previewing a workspace |

## Format Value

Every type above has **Format Value** at the bottom: lowercase or uppercase, and replace `null`, `undefined`, `true` or `false` with another value.[^12] It can also convert to a number or to true/false. The conversions apply from top to bottom.[^15][^16]

For numbers, choose the decimal separator. "Automatic (currency)" treats three digits after a separator as thousands, so `1.234` becomes 1234.[^15][^16]

## Server containers

Instead of page-based types, they have **Event Data** for values in the event,[^13] plus types for request details such as headers, cookies and query parameters,[^14] and **Firestore Lookup**.[^19]
