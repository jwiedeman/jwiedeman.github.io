---
title: Google Analytics on Fork CMS
summary: "Fork adds the Google tag from one settings field. Its privacy dialog does not hold the tag back, and the reports inside Fork no longer work."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Installer/Data/locale.xml
    quotes:
      - "Google tracking options"
      - "Google Analytics Tracking Id"
      - "it will look like: UA-000000-2."
      - "You should only enable one option."
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Actions/Index.php
    quotes:
      - "so only allow the id format (e.g. G-XXXX, UA-1234-1, GTM-XXXX)"
      - "'/^[A-Z]{1,3}-[A-Z0-9-]+$/i',"
      - "if ($this->form->getField('google_tracking_google_analytics_tracking_id_enabled')->isChecked()) {"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Header/GoogleAnalytics.php
    quotes:
      - '<script async src="https://www.googletagmanager.com/gtag/js?id=%1$s"></script>'
      - "if ($this->shouldAnonymize()) {"
      - "{ \\'anonymize_ip\\': true });"
      - "// if the consent dialog is disabled we will anonymize by default"
      - "if ($this->consentDialog->hasAgreedTo('statistics')) { return false; }"
      - "return ($googleAnalyticsTrackingId !== '');"
  - url: https://www.fork-cms.com/blog/detail/the-consent-dialog
    quotes:
      - "The DPA decided that anonymizeIp is not enough, therefor you should ask permission before tracking!"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Header/Header.php
    quotes:
      - "$siteHTMLHead .= $googleTagManager->generateHeadCode()"
      - "$siteHTMLHead .= new GoogleAnalytics("
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Analytics/Installer/Installer.php
    quotes:
      - "$this->setNavigation($navigationMarketingId, 'Analytics', 'analytics/index');"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Analytics/GoogleClient/Connector.php
    quotes:
      - "$results['metrics']['ga:pageviews']"
      - "use Google_Service_Analytics;"
  - url: https://developers.google.com/analytics/devguides/reporting/core/v3
    quotes:
      - "Universal Analytics has sunset and is no longer available as of July 1, 2024."
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Js/frontend.js
    quotes:
      - "if (typeof _gaq === 'object' || typeof ga === 'function') {"
      - "// track all outbound links"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/CHANGELOG.md
    quotes:
      - "Settings: Validate the Google Analytics and Tag Manager ids"
---

Go to [[fact:fork-cms#general_path]] and look for **Google tracking options**. Tick the box beside **Google Analytics Tracking Id**, enter the ID and save. Without the tick, the ID is not saved.[^1][^2] Fork then adds the standard Google tag to the head,[^3] provided the theme prints [the script variables](doc:fork-cms/setup/add-scripts#every-page).

The help text under the field still shows a `UA-` example.[^1] Enter your `G-` ID. Since 5.12.1 Fork checks the format, so a pasted script or a stray space is refused.[^10][^2]

## The privacy dialog does not block it

Fork has a [consent dialog](doc:fork-cms/setup/add-scripts#consent) with levels such as `statistics`, and you might expect the tag to wait for it. It does not. The tag loads on the first page view, whatever the visitor has chosen. The only difference is one setting:[^3]

| Situation | What Fork sends |
|---|---|
| Dialog off | `config` with `anonymize_ip: true` |
| Dialog on, visitor has not agreed to `statistics` | `config` with `anonymize_ip: true` |
| Dialog on, visitor agreed | `config` without it |

`anonymize_ip` belongs to Universal Analytics and is not among [the settings of GA4](doc:google-analytics/reference/tag-settings#settings), so for a `G-` ID the visitor's choice changes nothing. Even for the old product the makers of Fork warned that it was not enough in Belgium, and that you should ask before tracking.[^4]

If you need consent first, leave this field empty and load the tag from the **End of `<body>`** field, with [the sample that waits for a yes](doc:fork-cms/setup/add-scripts#consent). Replace its `load()` function with this one, which also runs the Google commands:

```js
function load() {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX';
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXX');
}
```

We have not run this on a live Fork site.

## Choose one option

The same screen has a field for Google Tag Manager, with the advice to enable only one.[^1] Fork does not enforce it: the page header prints whichever IDs are saved.[^5] With both filled in, page views are [counted twice](doc:concepts/tracking/duplicate-events) if the container also sends them.

## Parts that stopped working

- **The reports inside Fork.** **Marketing → Analytics**[^6] asks Google for Universal Analytics figures such as `ga:pageviews`.[^7] Google closed that service in July 2024.[^8] The module cannot show GA4 data. Read the reports in Google Analytics, and remove the module's widgets from the [group's dashboard](doc:fork-cms/admin/roles#make-a-group-for-editors).
- **Clicks on links to other sites.** Fork has its own code for these, but it runs only if it finds one of the two older Google scripts.[^9] The tag that Fork adds now is neither. Use [enhanced measurement](doc:google-analytics/setup/track-events) in GA4 instead.
