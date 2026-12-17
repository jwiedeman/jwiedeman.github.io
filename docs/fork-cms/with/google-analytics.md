---
title: Google Analytics on Fork CMS
summary: "Fork adds the Google tag from one settings field, and its privacy dialog does not stop the tag from running."
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/forkcms/forkcms/blob/master/src/Frontend/Core/Header/GoogleAnalytics.php
  - https://github.com/forkcms/forkcms/blob/master/src/Frontend/Core/Header/Header.php
  - https://github.com/forkcms/forkcms/blob/master/src/ForkCMS/Privacy/ConsentDialog.php
---

Go to **Settings > General** and look for **Google tracking options**. Tick the option for Google Analytics, enter the ID and save. Fork then adds the standard Google tag to the head. The help text under the field still shows a `UA-` example; enter your `G-` ID.

## The privacy dialog does not block it

Fork has a consent dialog with levels such as `statistics`, and you might expect the tag to wait for it. It does not. The tag loads on the first page view, whatever the visitor has chosen. The only difference is one setting:

| Situation | What Fork sends |
|---|---|
| Dialog off | `config` with `anonymize_ip: true` |
| Dialog on, visitor has not agreed to statistics | `config` with `anonymize_ip: true` |
| Dialog on, visitor agreed | `config` without it |

`anonymize_ip` dates from Universal Analytics, and Google Analytics 4 does not need it. In practice the choice changes nothing. If you need consent before tracking, leave the field empty and load the tag yourself after checking the visitor's choice. See [add scripts and tags](doc:fork-cms/setup/add-scripts#consent).

## Choose one option

The same screen has a field for Google Tag Manager, with the advice to enable only one. The page header outputs whichever IDs are saved, so with both filled in, page views are doubled if the container also sends them.
