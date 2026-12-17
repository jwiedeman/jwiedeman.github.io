---
title: Google Analytics on Liferay
summary: Liferay's built-in Google Analytics 4 field works, but it does not report page changes itself, and older versions show only a field for the retired Universal Analytics.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/liferay/liferay-portal/blob/master/portal-web/docroot/html/common/themes/top_js.jspf
  - https://github.com/liferay/liferay-portal/blob/master/modules/apps/site/site-admin-web/src/main/resources/META-INF/resources/site_settings/analytics.jsp
  - https://github.com/liferay/liferay-portal/blob/master/portal-impl/src/portal.properties
  - https://learn.liferay.com/en/kb-article/how-to-use-google-analytics-4-in-liferay
---

Liferay can place the Google tag itself, from **Site Settings → Analytics**.

| Field | Use |
|---|---|
| Google Analytics 4 ID | Your `G-` measurement ID |
| Google Analytics 4 custom configuration | Extra JavaScript, run after the tag is configured |
| Google Analytics ID | Leave empty. It loads Universal Analytics, which no longer collects data. |

A `G-` ID in the old field does nothing useful.

## The GA4 field is missing

Older versions offer only the old field and Piwik. Liferay's fix is to add the type in `portal-ext.properties` and restart:

```properties
admin.analytics.types=google\npiwik\nga4
```

This gives a plain box named after the type, where you paste the complete Google tag. Current versions list `googleAnalytics4` by default and have the proper fields.

## Page views depend on a GA4 setting

Liferay changes pages without a reload. For Universal Analytics it listened for those changes and sent a page view each time. **The GA4 version has no such code.** It configures the tag once.

Later page views are recorded only by GA4's enhanced measurement, through **Page changes based on browser history events**. Keep that option on. With it off, GA4 sees only the first page after each full load.

Do not add your own `endNavigate` page view while that option is on, or each page is counted twice.

## The custom configuration runs too late for some settings

It runs after `gtag('config', ...)`, when the first page view has already been queued. Use it for events or `gtag('set', ...)` values for later events. It cannot turn off the first page view or set consent defaults. If you need either, leave the GA4 field empty and load the tag with [a client extension](doc:liferay/setup/add-scripts).

## Scope

The setting belongs to one site. Each site in the instance needs its own, and a new site starts without one.

Liferay Analytics Cloud is a separate product with its own script. Both can run together, and their visitor numbers will not match.
