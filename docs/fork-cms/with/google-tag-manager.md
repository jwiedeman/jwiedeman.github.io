---
title: Google Tag Manager on Fork CMS
summary: "The built-in field adds the container and passes consent choices to it, but it overwrites any data layer set earlier."
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/forkcms/forkcms/blob/master/src/ForkCMS/Google/TagManager/TagManager.php
  - https://github.com/forkcms/forkcms/blob/master/src/ForkCMS/Google/TagManager/DataLayer.php
  - https://github.com/forkcms/forkcms/blob/master/src/Frontend/Core/Header/Header.php
---

Go to **Settings > General**, find **Google tracking options**, tick Google Tag Manager and enter the container ID. Fork adds the script to the head and the `noscript` frame to the start of the body.

## Variables Fork provides

Before the container loads, Fork writes these to the data layer:

| Variable | Value |
|---|---|
| `anonymizeIp` | `true` unless the visitor agreed to the `statistics` level |
| `privacyConsentLevelFunctionalAgreed` | Always `true`, when the dialog is on |
| `privacyConsentLevel<Level>Agreed` | `true` or `false` for each level you defined, when the dialog is on |

The container loads either way. Nothing is held back until consent, so your triggers have to check these variables. For a level called `statistics`, read `privacyConsentLevelStatisticsAgreed` as a data layer variable and make it a condition on every analytics tag.

## It replaces the data layer

Fork writes `dataLayer = [...]`, a new array, instead of adding to the existing one. Anything a template pushed earlier in the head is lost. Put your own code after Fork's output. The **`<head>` script(s)** field comes after it, so code there is safe if it uses `dataLayer.push()`.

That code runs after the container's snippet. Values you push there can arrive later than the first page view trigger, so push them with an event name and trigger on that.

## Choose one option

Leave the Google Analytics field empty if the container sends Analytics data.
