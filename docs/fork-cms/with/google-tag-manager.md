---
title: Google Tag Manager on Fork CMS
summary: "The built-in field adds the container and passes consent choices to it, but it overwrites any data layer set earlier."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Installer/Data/locale.xml
    quotes:
      - "Google tracking options"
      - "Google Tag Manager Container Id"
      - "You should only enable one option."
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/ForkCMS/Google/TagManager/TagManager.php
    quotes:
      - "public function generateStartOfBodyCode(): string"
      - "$this->dataLayer->set('anonymizeIp', $this->shouldAnonymizeIp());"
      - "$this->dataLayer->set('privacyConsentLevel' . ucfirst($level) . 'Agreed', $choice);"
      - "if ($this->consentDialog->hasAgreedTo('statistics')) { return false; }"
      - "$code = $this->dataLayer->generateHeadCode() . \"\\n\" . $code;"
      - "return ($googleAnalyticsTrackingId !== '');"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/ForkCMS/Privacy/ConsentDialog.php
    quotes:
      - "$choices = [ 'functional' => true, ];"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/ForkCMS/Google/TagManager/DataLayer.php
    quotes:
      - "dataLayer = [%1$s];"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Js/frontend.js
    quotes:
      - "dataLayer.push({'event': 'privacyConsentLevel' + niceName + 'Agreed'})"
      - "gtmData['privacyConsentLevel' + niceName + 'Agreed'] = isChecked"
  - url: https://www.fork-cms.com/blog/detail/the-consent-dialog
    quotes:
      - "If you use Google Tag Manager it is completely up to you to adhere the visitors preferences."
      - 'Enable "Set Default Value", and set the Default Value to "false"'
      - 'Use ".*" as Event name, and tick "Use regex matching"'
      - "This will prevent the tag from loading when the user did not agree."
      - "we will fire an event per agreed level: privacyConsentLevelXXXAgreed"
      - "If the visitor visits another page the exception won't be triggered as the variable is true."
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Header/Header.php
    quotes:
      - "$siteHTMLHead .= $googleTagManager->generateHeadCode() . \"\\n\";"
      - "$siteHTMLHead .= (string) $this->get('fork.settings')->get('Core', 'site_html_head',"
      - "$siteHTMLStartOfBody .= $googleTagManager->generateStartOfBodyCode()"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Core/Layout/Templates/Head.html.twig
    quotes:
      - "{{ metaCustom|raw }}"
      - "{{ siteHTMLHead|raw }}"
---

Go to [[fact:fork-cms#general_path]], find **Google tracking options**, tick the box beside **Google Tag Manager Container Id** and enter the ID.[^1] Fork adds the script to the head and the `noscript` frame to the start of the body.[^2][^7] A theme that does not print [the script variables](doc:fork-cms/setup/add-scripts#every-page) gets neither.

## Variables Fork provides

Before the container loads, Fork writes these to the data layer:[^2]

| Variable | Value |
|---|---|
| `anonymizeIp` | `true` unless the visitor agreed to the `statistics` level |
| `privacyConsentLevelFunctionalAgreed` | Always `true`,[^3] when the dialog is on |
| `privacyConsentLevel<Level>Agreed` | `true` or `false` for each level you defined, when the dialog is on |

When a visitor saves the [consent dialog](doc:fork-cms/setup/add-scripts#consent), Fork also pushes the new value and an event for each level they agreed to. The event has the same name as the variable.[^5] A refused level pushes nothing.

## Make tags wait for consent

The container loads whatever the visitor chose, and Fork leaves the rest to you.[^6] The makers describe this setup, here for a level called `statistics`:[^6]

1. Create a Data Layer Variable for `privacyConsentLevelStatisticsAgreed`, with the default value `false`.
2. Create a Custom Event trigger with the event name `.*`, regex matching on, and the condition that this variable equals `false`. Add it as an **exception** to each analytics tag.
3. Create a second Custom Event trigger for the event `privacyConsentLevelStatisticsAgreed`. Add it as a firing trigger, next to the usual one.

The third step catches the page on which the visitor says yes. Without it, that first page view is lost, because the normal trigger was already blocked. On later pages the variable is `true` from the start.[^6]

## It replaces the data layer

Fork writes `dataLayer = [...]`, a new array, instead of adding to the existing one.[^4] Anything pushed earlier in the head is lost. That includes a `dataLayer.push()` in a page's **Extra metatags** field, which is printed first.[^8]

The **`<head>` script(s)** field comes after the container's code,[^7] so a push from there is safe. But the container is already loading by then. Its first page view trigger can run before your values arrive, so [push them with an event name](doc:google-tag-manager/setup/data-layer) and trigger on that.

## Choose one option

Leave the [Google Analytics](doc:fork-cms/with/google-analytics) field empty if the container sends Analytics data. Fork advises enabling only one[^1] but does not stop you from using both.
