---
title: Common problems
summary: Scripts missing on some pages, a different theme when logged in, debug comments in the source, and templates that print nothing.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.textpattern.com/administration/sections-panel
    quotes:
      - "you’re able to define what Pages and Styles will be used for the Articles published in a given section"
      - "Uses page: Textpattern assigns its default page template automatically"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lib/txplib_misc.php
    quotes:
      - "$out = fetch_page(\"error_{$code}\", $skin) or $out = fetch_page('error_default', $skin);"
      - "// Disable caching when not in production"
      - "trigger_error(gTxt('form_not_found', array('{theme}' => $theme, '{form}' => $form)));"
      - "// Default is 'testing': display everything except notices."
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/publish.php
    quotes:
      - "// Logged-in users with enough privs use the skin they're currently editing."
      - "empty($rs['dev_skin']) or $rs['skin'] = $rs['dev_skin'];"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lib/admin_config.php
    quotes:
      - "0 => '1,2, 6', 'skin.preview' => true"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/vendors/Textpattern/DB/Data/core.prefs
    quotes:
      - '"production_status": { "val": "testing",'
      - '"enable_dev_preview": { "val": "1",'
  - url: https://docs.textpattern.com/administration/preferences-panel
    quotes:
      - "Performance information will be included in HTML comments at the end of every Textpattern page"
      - "Any PHP errors and selected Textpattern warnings will be displayed on public pages"
      - "In ‘Live’ mode, no errors or diagnostics will be displayed to your visitors"
      - "a Textpattern tag trace (i.e. all Textpattern tags processed while building the page)"
      - "This allows you to turn off all support for Textpattern plugins"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/HISTORY.txt
    quotes:
      - "Fixed: Single <txp:output_form /> tag regression in 4.9.2."
  - url: https://docs.textpattern.com/tags/article_custom
    quotes:
      - "If you have only <txp:article_custom /> on a page, rather than <txp:article />, then you will never reach the permalinked article page"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lang/en.ini
    quotes:
      - 'enable_dev_preview="Enable development theme preview?"'
      - 'uses_page="Uses page"'
  - url: https://www.php.net/manual/en/function.trigger-error.php
    quotes:
      - "int $error_level = E_USER_NOTICE"
order: 1
---

## A script is missing on some sections or on error pages

Each section is assigned its own page template.[^1] A tag added only to `default` is missing wherever another template is used. Open **Presentation > Sections**, note every name in the **Uses page** field,[^9] and [add the form call](doc:textpattern/setup/add-scripts) to each.

A missing address uses a page named `error_404` if the theme has one, and otherwise `error_default`.[^2] Check that one too.

## You see a different page from your visitors

A section can have a development theme as well as its live one. Logged-in users with enough rights get the development theme on the public site.[^3] Those are Publishers, Managing Editors and Designers,[^4] and the preview is on by default.[^5]

So a script can appear for you and for nobody else, or the other way round. Test in a private window. To stop it, turn off **Enable development theme preview?**[^9] in **Preferences**.

## Errors or timing comments show on the public site

A new site starts with the production status **Testing**.[^5] In that mode visitors can see PHP errors and some Textpattern warnings, and every page ends with HTML comments about run time and queries.[^6] Browser caching is off as well.[^2]

Set **Admin > Preferences > Production status** to **Live** before launch.

## A form or tag prints nothing

In **Live** mode errors are hidden,[^6] so a misspelled form name simply leaves a gap. On a copy of the site, or for a moment at a quiet time, switch the production status to **Debugging**. Textpattern then prints a notice that names the missing form. **Testing** is not enough: a missing form raises only a notice,[^10] and Testing hides notices.[^2]

**Debugging** also lists every tag processed for the page.[^6] Look for your tag there. If it is absent, a condition around it was false or the section uses another page template.

Three causes to rule out:

- The form is in another theme. Textpattern looks for it in the current theme.[^2]
- The site runs 4.9.2, which has a fault in the single `<txp:output_form />` tag. 4.9.3 fixes it.[^7]
- A plugin that supplies the tag is off, or **Use plugins?** is set to No.[^6]

## Article links open a list instead of the article

The page template has only `<txp:article_custom />`, which always outputs a list. Single articles need `<txp:article />`.[^8] Wrap the two in `<txp:if_article_list>` and `<txp:if_individual_article>` to use both in one template.
