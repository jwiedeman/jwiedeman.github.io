---
title: Add scripts and tags
summary: "Joomla's default template has no head-code field. Load scripts from a child template, a user.js file or a Custom module."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/templates/cassiopeia/index.php
    quotes:
      - '$wa    = $this->getWebAssetManager();'
      - '<jdoc:include type="modules" name="debug" style="none" />'
      - '$option   = $input->getCmd(''option'', '''');'
      - '$view     = $input->getCmd(''view'', '''');'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/mod_menu.ini
    quotes:
      - 'MOD_MENU_TEMPLATE_SITE_TEMPLATES="Site Templates"'
      - 'MOD_MENU_TEMPLATE_SITE_STYLES="Site Template Styles"'
      - 'MOD_MENU_EXTENSIONS_MODULE_MANAGER_SITE="Site Modules"'
      - 'MOD_MENU_CLEAR_CACHE="Clear Cache"'
      - 'MOD_MENU_CONFIGURATION="Global Configuration"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_templates.ini
    quotes:
      - 'COM_TEMPLATES_BUTTON_TEMPLATE_CHILD="Create Child Template"'
      - 'COM_TEMPLATES_BUTTON_FILE="New File"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_templates/src/Model/TemplateModel.php
    quotes:
      - 'Create the html folder'
      - 'Copy the template definition from the parent template'
      - 'Create an empty media folder structure'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_templates/src/Controller/TemplateController.php
    quotes:
      - 'return $this->app->getIdentity()->authorise(''core.admin'');'
  - url: https://manual.joomla.org/docs/general-concepts/web-asset-manager/
    quotes:
      - '$wa->registerAndUseScript(''bar'',''com_example/bar.js'', [], [''defer'' => true], [''core'']);'
      - '$wa->addInlineScript(''content of inline3'', [''position'' => ''before''], [], [''foobar'']);'
      - 'Inline script may be placed directly before the dependency, after the dependency, or (in the usual case) after all scripts.'
  - url: https://manual.joomla.org/docs/building-extensions/plugins/plugin-events/application/
    quotes:
      - 'This event is triggered when Joomla is processing the <jdoc:include type="metas"> tag'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/templates/cassiopeia/joomla.asset.json
    quotes:
      - 'The name of a file where a user can add their own javascript'
      - '"uri": "user.js"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/HTML/HTMLHelper.php
    quotes:
      - '"$templaPath/$template->template/$folder/$file"'
      - '"$templaPath/$template->parent/$folder/$file"'
      - 'JPATH_PUBLIC . "/media/templates/$client"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_modules.ini
    quotes:
      - 'COM_MODULES_MENU_ASSIGNMENT="Menu Assignment"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_config.ini
    quotes:
      - 'COM_CONFIG_TEXT_FILTERS="Text Filters"'
      - 'These text filter settings will be applied to all text editor fields in the selected groups.'
      - 'COM_CONFIG_FIELD_FILTERS_NO_FILTER="No Filtering"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/installation/sql/mysql/base.sql
    quotes:
      - '"7":{"filter_type":"BL","filter_tags":"","filter_attributes":""}'
      - '"8":{"filter_type":"NONE","filter_tags":"","filter_attributes":""}'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/plg_editors_tinymce.ini
    quotes:
      - 'If on, the text filter from the Joomla Global Configuration is applied.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/plugins/system/httpheaders/httpheaders.xml
    quotes:
      - 'name="contentsecuritypolicy" type="radio" label="PLG_SYSTEM_HTTPHEADERS_CONTENTSECURITYPOLICY" layout="joomla.form.field.radio.switcher" default="0"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/plg_system_httpheaders.ini
    quotes:
      - 'for all scripts and styles using the Joomla API'
      - 'Use the header ''Content-Security-Policy-Report-Only'' instead of ''Content-Security-Policy''.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/plugins/system/httpheaders/src/Extension/Httpheaders.php
    quotes:
      - '$this->params->get(''contentsecuritypolicy_report_only'', 1)'
  - url: https://github.com/joomla/joomla-cms/issues/46548
    quotes:
      - 'If you modify a core template, things will always be overwritten when updating the core. This applies to a parent template as well as to a child template.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/templates/cassiopeia_extended/index.php
    quotes:
      - 'require JPATH_THEMES . ''/cassiopeia/index.php'';'
order: 1
---

These steps are for Cassiopeia, the default template, and were checked against Joomla 6.2.2. Many commercial templates add their own head and body code fields. If yours has them, use those.

| Method | Good for | Needs |
|---|---|---|
| Child template | Tags that must be in the head | Super User, some PHP |
| `user.js` | One script everywhere, no PHP | Access to template files |
| Custom module | Chosen pages only | A group with no text filtering |
| Head-code extension | Non-developers | Support for your Joomla version |

## Child template

Do not edit Cassiopeia itself, or Cassiopeia Extended, the child template that Joomla ships. Both are core templates, and a core update overwrites changes to them.[^17]

1. As a Super User,[^5] go to **System > Site Templates**,[^2] open Cassiopeia and click **Create Child Template**.[^3]
2. The child starts almost empty: a definition file, an `html` folder and empty media folders.[^4] Open it, click **New File**[^3] and create `index.php`.
3. Load Cassiopeia's file, then add your tag. Cassiopeia Extended is built the same way.[^18] The fourth argument sets the attributes of the tag:[^6]

```php
<?php
defined('_JEXEC') or die;

require JPATH_THEMES . '/cassiopeia/index.php';

$wa = $this->getWebAssetManager();
$wa->registerAndUseScript('example.tag', 'https://example.com/tag.js', [], ['async' => true]);
```

4. Make the child the default under **System > Site Template Styles**.[^2]

Because the child loads the parent's file, later fixes to Cassiopeia still reach your site. Paste in a full copy of `index.php` only if you have to change the HTML, and then compare it with the original after updates.

A system plugin can make the same call in its `onBeforeCompileHead` handler, which runs while Joomla writes the head.[^7] That survives a change of template.

### Inline code runs last unless you say otherwise

Joomla prints inline scripts after all the script files.[^6] A data layer or a settings object that a tag reads at startup would arrive too late. Tie it to the tag with `position`:[^6]

```php
$wa->addInlineScript(
    'window.dataLayer = window.dataLayer || []; window.dataLayer.push('
        . json_encode(['component' => $option, 'view' => $view], JSON_HEX_TAG) . ');',
    ['position' => 'before'],
    [],
    ['example.tag']
);
```

Put it at the end of the child's `index.php`. Cassiopeia's file, loaded above it, sets `$option` and `$view`.[^1] We have not run these samples on a live site.

## user.js

Cassiopeia loads a file named `user.js` if you create one.[^8] Joomla looks in the media folder of the child template first, then in the parent's:[^9] `media/templates/site/cassiopeia/js/user.js`.

```js
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://example.com/tag.js';
  document.head.appendChild(s);
})();
```

## Custom module

1. Go to **Content > Site Modules**,[^2] click **New** and choose **Custom**.
2. Switch the editor to code view, or turn the editor off in your profile, and paste the script.
3. Choose the `debug` position, which Cassiopeia prints at the end of the body.[^1]
4. Use **Menu Assignment** to pick the pages.[^10]

If the script vanishes on save, your user group is filtered. The filters are under **System > Global Configuration > Text Filters**[^2] and apply to every editor field.[^11] On a new site only Super Users have **No Filtering**, and even Administrators are filtered.[^12] The TinyMCE editor follows the same setting unless you turn that off in its plugin.[^13] Unfiltered HTML lets a group run code on the site, so save the module as a Super User rather than open the filter.

## Caching and security headers

- **System - Page Cache** keeps serving old pages after you add a script. [Clear the cache](doc:joomla/troubleshoot/slow-loading#clear-it-after-a-change), and never print visitor data into a script.
- **System - HTTP Headers** can send a Content Security Policy. The policy is off by default[^14] and starts in report-only mode.[^16] Once it is enforced, add your tag's host to `script-src` and `connect-src`. Its nonce option covers only scripts added through Joomla's own functions,[^15] not ones pasted into a template or module.

## Check that it works

View the source while logged out and look for `tag.js`. With `user.js`, look in the Network panel instead, because the source shows only `user.js`.
