---
title: Add scripts and tags
summary: "Paste site-wide code into the three script fields under Settings > General."
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/forkcms/forkcms/blob/master/src/Frontend/Core/Header/Header.php
  - https://github.com/forkcms/forkcms/blob/master/src/Backend/Modules/Settings/Layout/Templates/Index.html.twig
  - https://github.com/forkcms/forkcms/blob/master/src/Frontend/Core/Layout/Templates/Base.html.twig
  - https://github.com/forkcms/forkcms/blob/master/src/ForkCMS/Privacy/ConsentDialog.php
order: 1
---

## Every page

In the back end, go to **Settings > General** and find **Scripts**. There are three fields:

| Field | Template variable |
|---|---|
| `<head>` script(s) | `siteHTMLHead` |
| Start of `<body>` script(s) | `siteHTMLStartOfBody` |
| End of `<body>` script(s) | `siteHTMLEndOfBody` |

```html
<script async src="https://example.com/tag.js"></script>
```

The fields work only if the theme prints the variables. The default theme does. If a custom theme leaves one out, the code is saved but never appears. Check the theme's `Core/Layout/Templates/Head.html.twig` and `Base.html.twig`:

```twig
{{ siteHTMLHead|raw }}
```

Older themes may use `siteHTMLHeader` and `siteHTMLFooter`. They still work in version 5 but are marked for removal in version 6.

## One template

Add the script to that template in `src/Frontend/Themes/<YourTheme>/`. Change your own theme rather than the core templates, which an update overwrites.

## Consent

Fork has an optional privacy dialog with consent levels, but it does not block scripts pasted into these fields. The visitor's choices are stored in cookies named `privacy_consent_level_<level>_agreed`, with the value `1` for yes. Your own code has to check them.

## Google tags

Google Analytics and Tag Manager have fields on the same screen. Do not paste them here as well. See [Google Analytics](doc:fork-cms/with/google-analytics) and [Google Tag Manager](doc:fork-cms/with/google-tag-manager).

## Check that it is live

Open the site and search the page source for the script's address. The back end uses different templates, so these scripts do not run there.
