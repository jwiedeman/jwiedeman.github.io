---
title: Google Tag Manager on Kentico
summary: "Kentico's official package has a ready-made container type, but it sends no page data and is not built for Consent Mode."
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/Kentico/xperience-by-kentico-tag-manager/blob/main/docs/Google-Tag-Manager.md
  - https://github.com/Kentico/xperience-by-kentico-tag-manager/blob/main/docs/Google-Analytics-4.md
  - https://github.com/Kentico/xperience-by-kentico-tag-manager
---

The [Tag Management application](doc:kentico/setup/add-scripts) for Xperience by Kentico has a **Google Tag Manager** snippet type. You enter the container ID and it writes the snippet.

## What it leaves out

- **No data layer.** The package sends nothing extra to the container: no content type, no contact, no order. If your tags need those, a developer has to push them or build a custom module for the package.
- **No Consent Mode.** You can attach one Kentico consent to the snippet. That is all or nothing: without the consent, the container does not load, so no tag in it runs and no consent signals are sent. Kentico recommends a fully custom integration if you want Google Consent Mode.

## Do not add the Analytics type too

The package also has a **Google Analytics 4** type, which adds a default Google tag for page views and basic events. Use it only if you do not use a container. If both are active and the container sends page views, each one is counted twice.

The package does not cover Xperience 13. There, the container goes in the layout view.
