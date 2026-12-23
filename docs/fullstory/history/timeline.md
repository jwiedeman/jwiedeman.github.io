---
title: Timeline
summary: Dated changes to Fullstory that matter when reading old code and guides, from default form privacy in 2021 to Browser API version 2 in 2023 and snippet 2.1 in 2026.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.fullstory.com/about-us/
    quotes:
      - "Joel Webber Co-founder Scott Voigt CEO and Co-founder"
      - "Atlanta ◆ London ◆ Sydney ◆ Singapore"
  - url: https://www.fullstory.com/blog/series-d-announcement/
    quotes:
      - "August 04, 2021"
      - "a little over $100 million, resulting in a $1.8 billion valuation"
      - "led by new investor Permira"
  - url: https://help.fullstory.com/hc/en-us/articles/360044349073
    quotes:
      - "If your account was created on or after November 10, 2021"
      - ".fs-exclude is replacing the now deprecated (but still currently supported) CSS class .fs-block"
      - ".fs-exclude-without-consent is replacing the now deprecated (but still currently supported) CSS class .fs-record-with-consent"
  - url: https://help.fullstory.com/hc/en-us/articles/8901113940375
    quotes:
      - "As of August 2022, Fullstory also has a data center in the European Union"
      - "There is currently no migration path to transfer data from an account on one data center to another."
  - url: https://developer.fullstory.com/browser/system-requirements/
    quotes:
      - "Use a version of fs.js later than August 3rd, 2023"
      - "If you are self-hosting fs.js, you may need to update your version."
      - "If you see '2.0.0' or higher (the latest is 2.1.0), you meet the minimum requirement."
  - url: https://help.fullstory.com/hc/en-us/articles/360020828113
    quotes:
      - "We officially released V2 of our Identify Users Browser API"
      - "November 1st, 2023"
  - url: https://help.fullstory.com/hc/en-us/articles/360020623354
    quotes:
      - "effective August 10th, 2025"
      - "FullstoryFree: Fullstory owns anonymized data rights"
  - url: https://www.fullstory.com/fullstory-acquires-usetiful/
    quotes:
      - "Atlanta, GA – November 3, 2025"
      - "announced its acquisition of Usetiful"
  - url: https://help.fullstory.com/hc/en-us/articles/360020624594
    quotes:
      - "As of January 2026, Fullstory no longer officially supports Internet Explorer 11."
  - url: https://www.fullstory.com/fullstory-launches-guides-and-surveys/
    quotes:
      - "Atlanta, GA – February 19, 2026"
      - "a new product resulting from its acquisition of Usetiful in late 2025"
  - url: https://registry.npmjs.org/@fullstory/browser
    quotes:
      - '"2.1.0":"2026-08-31'
  - url: https://raw.githubusercontent.com/fullstorydev/fullstory-browser-sdk/main/README.md
    quotes:
      - "Version 2.1.0 updates the sdk to use v2.1 of the Fullstory snippet."
      - "The legacy spelling FullStory is also exported as an alias of Fullstory."
  - url: https://developer.fullstory.com/browser/getting-started/
    quotes:
      - "FS('init') is now the primary way to configure capture settings."
      - "Snippet 2.1 is largely backward compatible with snippet 2.0"
  - url: https://www.fullstory.com/fullstory-storyai-agents-mcp-generally-available/
    quotes:
      - "Atlanta, Ga. – November 10, 2026"
      - "both now generally available"
  - url: https://help.fullstory.com/hc/en-us/articles/360020828293
    quotes:
      - "The v2 snippet is fully backward compatible with existing v1 API calls"
  - url: https://developer.fullstory.com/browser/v1/identification/identify-users/
    quotes:
      - "FS.identify(uid, userVars?)"
  - url: https://developer.fullstory.com/browser/v1/identification/set-user-properties/
    quotes:
      - "FS.setUserVars(userVars)"
  - url: https://developer.fullstory.com/browser/v1/capture-events/analytics-events/
    quotes:
      - "FS.event(eventName, eventProperties)"
  - url: https://developer.fullstory.com/browser/v1/identification/anonymize-users/
    quotes:
      - "calling FS.anonymize() will release the identity of the current user"
  - url: https://developer.fullstory.com/browser/v1/fullcapture/user-consent/
    quotes:
      - "FS.consent(true) must be called to begin capturing elements"
  - url: https://developer.fullstory.com/browser/v1/fullcapture/capture-data/
    quotes:
      - "FS.restart() is used to begin data capture again after FS.shutdown() has been called."
  - url: https://developer.fullstory.com/browser/v1/get-session-details/
    quotes:
      - "FS.getCurrentSessionURL(now?)"
  - url: https://developer.fullstory.com/browser/custom-properties/
    quotes:
      - "it is actually required that you omit these annotations for all custom properties"
---

Fullstory's about page names Scott Voigt, the chief executive, and Joel Webber as co-founders, and lists Atlanta, London, Sydney and Singapore.[^1] The name is written "Fullstory" now. Older code says `FullStory`, and the npm package still exports both.[^12]

| Date | What changed |
|---|---|
| 4 August 2021 | Raises a little over $100 million at a $1.8 billion valuation, led by Permira[^2] |
| 10 November 2021 | Accounts created from this day on have **Form Privacy** rules, which mask form fields[^3] |
| August 2022 | An EU data center opens. There is still no way to move an account between regions[^4] |
| 3 August 2023 | `fs.js` files built before this date cannot run version 2 of the Browser API. This matters only if you host the file yourself[^5] |
| 1 November 2023 | Version 2 of the Browser API is released[^6] |
| 10 August 2025 | New free plan terms give Fullstory the rights to anonymized data[^7] |
| 3 November 2025 | Buys Usetiful, a maker of in-app guides and surveys[^8] |
| January 2026 | Official support for Internet Explorer 11 ends[^9] |
| 19 February 2026 | Launches Guides and Surveys, built on Usetiful[^10] |
| 31 August 2026 | The npm package 2.1.0 is published,[^11] with snippet 2.1.[^12] Settings move from `window._fs_*` globals to `FS('init')`, and most old globals keep working[^13] |
| 10 November 2026 | Announces general release of its AI agents and its MCP server[^14] |

## Old calls you may find

To see which snippet a site runs, type `FS._v` in the browser console. Version 2 calls need 2.0.0 or higher.[^5] The newer snippet still accepts version 1 calls, so you can update it first and rewrite the calls later.[^15]

| Version 1 | Version 2 |
|---|---|
| `FS.identify(uid, vars)`[^16] | `FS('setIdentity', { uid, properties })` |
| `FS.setUserVars(vars)`[^17] | `FS('setProperties', { type: 'user', properties })` |
| `FS.event(name, props)`[^18] | `FS('trackEvent', { name, properties })` |
| `FS.anonymize()`[^19] | `FS('setIdentity', { anonymous: true })` |
| `FS.consent(true)`[^20] | `FS('setIdentity', { consent: true })` |
| `FS.shutdown()`, `FS.restart()`[^21] | `FS('shutdown')`, `FS('restart')` |
| `FS.getCurrentSessionURL()`[^22] | `FS('getSession')` |
| Property names ending `_str`, `_int`, `_real`, `_bool` | The same names without the ending, which version 2 requires[^23] |

The version 2 forms are described under [events](doc:fullstory/setup/track-events), [identity](doc:fullstory/setup/user-id) and [consent](doc:fullstory/setup/consent). Two CSS classes were also renamed: `.fs-block` is now `.fs-exclude`, and `.fs-record-with-consent` is now `.fs-exclude-without-consent`. The old names still work.[^3]
