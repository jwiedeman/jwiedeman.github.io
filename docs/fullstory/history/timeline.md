---
title: Timeline
summary: Dated changes to Fullstory that matter when reading old code and guides, from default form privacy in 2021 to Browser API version 2 in 2023 and snippet 2.1 in 2026.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.fullstory.com/about-us/
  - https://help.fullstory.com/hc/en-us/articles/360044349073
  - https://developer.fullstory.com/server/getting-started/
  - https://help.fullstory.com/hc/en-us/articles/360020828113
  - https://help.fullstory.com/hc/en-us/articles/360020623354
  - https://developer.fullstory.com/browser/getting-started/
  - https://developer.fullstory.com/browser/changelog/2026-08-10/
  - https://github.com/fullstorydev/fullstory-browser-sdk
---

Fullstory's about page names Scott Voigt (chief executive) and Joel Webber as co-founders and lists offices in Atlanta, London, Sydney and Singapore. It does not give a founding date; third-party company profiles say 2014. The company spells its name "Fullstory" today, and code and older pages still use "FullStory"; the npm package exports both spellings.

| Date | What changed |
|---|---|
| 10 November 2021 | New accounts start with **Form Privacy**, which masks form fields by default |
| August 2022 | An EU data center opens; org IDs ending `-eu1` live there |
| 3 August 2023 | Fullstory's cut-off for snippet versions: accounts set up before it should check whether their snippet supports the version 2 Browser API |
| 1 November 2023 | Version 2 of the identify API (`FS('setIdentity')`) is released, replacing `FS.identify()` |
| 10 August 2025 | Free plan terms change, giving Fullstory rights to use anonymized data |
| Second half of 2026 | Snippet 2.1: configuration moves into `FS('init')` and Internet Explorer 11 support ends |

## Old calls you may find

| Version 1 | Version 2 |
|---|---|
| `FS.identify(uid, vars)` | `FS('setIdentity', { uid, properties })` |
| `FS.setUserVars(vars)` | `FS('setProperties', { type: 'user', properties })` |
| `FS.event(name, props)` | `FS('trackEvent', { name, properties })` |
| `FS.anonymize()` | `FS('setIdentity', { anonymous: true })` |
| `FS.consent(true)` | `FS('setIdentity', { consent: true })` |
| `FS.shutdown()`, `FS.restart()` | `FS('shutdown')`, `FS('restart')` |
| Property names with `_str`, `_int`, `_real`, `_bool` | No suffixes |
| `.fs-block`, `.fs-record-with-consent` | `.fs-exclude`, `.fs-exclude-without-consent` |
