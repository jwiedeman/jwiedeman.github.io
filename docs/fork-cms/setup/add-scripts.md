---
title: Add scripts and tags
summary: "Three script fields under Settings > General cover the whole site. One page has its own field on the SEO tab."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Installer/Data/locale.xml
    quotes:
      - "<![CDATA[<code>&lt;head&gt;</code> script(s)]]>"
      - "<![CDATA[Start of <code>&lt;body&gt;</code> script(s)]]>"
      - "<![CDATA[End of <code>&lt;body&gt;</code> script(s)]]>"
      - "Show the privacy preferences dialog"
      - "Privacy consents"
      - "You can't use spaces or other illegal characters."
      - "<![CDATA[Technical name]]>"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Settings/Layout/Templates/Index.html.twig
    quotes:
      - "{{ 'lbl.Scripts'|trans|ucfirst }}"
      - "{% form_field site_html_head %}"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Header/Header.php
    quotes:
      - "$this->template->assignGlobal('siteHTMLHead', trim($siteHTMLHead));"
      - "// @deprecated remove this in Fork 6, use siteHTMLHead $this->template->assignGlobal('siteHTMLHeader', trim($siteHTMLHead));"
      - "$this->template->assignGlobal('siteHTMLStartOfBody', trim($siteHTMLStartOfBody));"
      - "$siteHTMLHead .= \"\\n\" . $this->jsData;"
      - "'privacyConsent' => $this->get(ConsentDialog::class)->getJsData(),"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Engine/Footer.php
    quotes:
      - "$this->template->assignGlobal('siteHTMLEndOfBody', $siteHTMLEndOfBody);"
      - "// @deprecated remove this in Fork 6, use siteHTMLEndOfBody"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Core/Layout/Templates/Head.html.twig
    quotes:
      - "{{ metaCustom|raw }}"
      - "{{ siteHTMLHead|raw }}"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Themes/Fork/Core/Layout/Templates/Base.html.twig
    quotes:
      - "{{ siteHTMLStartOfBody|raw }}"
      - "{# General Javascript #} {% for js in jsFiles %}"
      - "{# Site wide HTML just before closing body tag #} {{ siteHTMLEndOfBody|raw }}"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Installer/Data/locale.xml
    quotes:
      - "extra metatags"
      - "These custom metatags will be placed in the <code><head></code> section of the page."
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Modules/Pages/Layout/Templates/Edit.html.twig
    quotes:
      - "{{ 'lbl.SEO'|trans|ucfirst }}"
  - url: https://docs.fork-cms.com/documentation/detail/theming-guide/creating-a-template
    quotes:
      - "All template files which come with a theme are located in /src/Frontend/Themes/mycustomtheme/Core/Layout/Templates/."
  - url: https://www.fork-cms.com/blog/detail/the-consent-dialog
    quotes:
      - "it is still your responsibility to respect the visitors choices"
      - "For each level you need to add 2 translations"
      - "PrivacyConsentLevelStatisticsTitle"
      - "PrivacyConsentLevelStatisticsText"
      - "If you change the levels the consent dialog will be shown again to all visitors."
      - "visitorChoices, this contains the choice a user has made per level. The default is false."
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/ForkCMS/Privacy/ConsentDialog.php
    quotes:
      - "// no levels mean there should not be any consent if (empty($this->getLevels())) { return false; }"
      - "'privacy_consent_level_' . $level . '_agreed', '0') === '1'"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Backend/Core/Installer/CoreInstaller.php
    quotes:
      - "strpos(mb_strtolower(date_default_timezone_get()), 'europe') === 0"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Js/frontend.js
    quotes:
      - "utils.cookies.setCookie('privacy_consent_level_' + name + '_agreed', isChecked ? 1 : 0, 6 * 30)"
      - "var eventName = 'privacyConsentLevel' + niceName if (isChecked) { eventName += 'Agreed'"
      - "$(document).trigger(eventName)"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Engine/Page.php
    quotes:
      - "if (!$this->getContainer()->get('fork.settings')->get('Core', 'show_consent_dialog', false)) { // set tracking cookie Model::getVisitorId(); }"
  - url: https://github.com/forkcms/forkcms/blob/5.12.3/src/Frontend/Core/Engine/Model.php
    quotes:
      - "$cookie->set('track', self::$visitorId, 86400 * 365);"
      - "if ($cookie->hasAllowedCookies() || !self::get('fork.settings')->get('Core', 'show_cookie_bar', false)) {"
order: 1
---

## Every page

In the back end, go to [[fact:fork-cms#general_path]] and find **Scripts**.[^2] There are three fields:[^1]

| Field | Template variable[^3][^4] |
|---|---|
| `<head>` script(s) | `siteHTMLHead` |
| Start of `<body>` script(s) | `siteHTMLStartOfBody` |
| End of `<body>` script(s) | `siteHTMLEndOfBody` |

Paste complete HTML, with the script tags:

```html
<script async src="https://example.com/tag.js"></script>
```

The fields work only if the theme prints the variables. The default theme does.[^5][^6] If a custom theme leaves one out, the code is saved but never appears. Check `Head.html.twig` and `Base.html.twig` in the theme's `Core/Layout/Templates/` folder:

```twig
{{ siteHTMLHead|raw }}
```

Older themes may use `siteHTMLHeader` and `siteHTMLFooter`. They still work in version 5 but are marked for removal in version 6.[^3][^4]

## One page

Edit the page, open the **SEO** tab[^8] and use **Extra metatags**. Fork prints the text unchanged in that page's head,[^7][^5] so a script works there too. It comes before everything in the `<head>` script(s) field, and before the container if you use [Google Tag Manager](doc:fork-cms/with/google-tag-manager#it-replaces-the-data-layer).[^5]

For all pages that share a template, edit the template in `src/Frontend/Themes/<YourTheme>/Core/Layout/Templates/`.[^9] Change your own theme and not the core templates, which an update overwrites.

## Consent

Fork has a privacy dialog, but it does not block scripts. The makers say so themselves: acting on the choices is your job.[^10] Set it up under **Privacy consents** on the same settings screen: tick **Show the privacy preferences dialog** and add a level under **Technical name**, such as `statistics`. Spaces are not allowed.[^1]

- Without a level the dialog never appears, even when it is switched on.[^11] Fork switches it on during installation if PHP's time zone on the server is in Europe,[^12] so look at the site and not only at the tick box.
- Each level needs two translations, for example `PrivacyConsentLevelStatisticsTitle` and `PrivacyConsentLevelStatisticsText`.[^10]
- If you change the levels, every visitor is asked again.[^10]

Choices are stored for 180 days in cookies named `privacy_consent_level_<level>_agreed`, with the value `1` for yes.[^13][^11] Scripts can also read them from `jsData.privacyConsent.visitorChoices`,[^10] and jQuery announces a yes as `privacyConsentLevel<Level>Agreed`.[^13] Put code that uses them in the **End of `<body>`** field, because `jsData` is printed after the head field[^3] and jQuery loads at the end of the page.[^6]

```html
<script>
(function () {
  function load() {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://example.com/tag.js';
    document.head.appendChild(s);
  }
  if (jsData.privacyConsent.visitorChoices.statistics) load();
  else $(document).one('privacyConsentLevelStatisticsAgreed', load);
})();
</script>
```

We wrote this from the 5.12.3 source and have not run it on a live Fork site.

Fork sets a cookie of its own as well. While the dialog is switched off, each visitor gets an identifier in a cookie called `track`, kept for a year.[^14][^15] The old cookie bar prevents that until the visitor agrees.[^15] Include it in your cookie list.

## Google tags

Google Analytics and Tag Manager have fields on the same screen. Do not paste them here as well. See [Google Analytics](doc:fork-cms/with/google-analytics) and [Google Tag Manager](doc:fork-cms/with/google-tag-manager).

## Check that it is live

Open the site and search the page source for the script's address. If it is missing, check the theme and then [the cache](doc:fork-cms/troubleshoot/common-problems#template-changes-do-not-show).
