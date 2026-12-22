---
title: "Add scripts and tags"
summary: "Paste the script in Global Metadata for every page, or in a page's own metadata field, wrapped in literal tags."
status: proven
checked: 2026-12-22
applies_to: CMS Made Simple 2.2
sources:
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/lang/en_US.php
    quotes:
      - "$lang['admin'] = \"Site Admin\";"
      - "$lang['globalconfig'] = \"Settings - Global Settings\";"
      - "$lang['globalmetadata'] = \"Global Metadata\";"
      - "$lang['general_settings'] = \"General Settings\";"
      - "$lang['page_metadata'] = \"Page Specific Metadata\";"
      - "$lang['zz_2logic_tab__'] = \"Logic\";"
      - "$lang['systemmaintenance'] = \"System Maintenance\";"
      - "$lang['clearcache'] = \"Clear Cache\";"
      - "$lang['usertags'] = \"User Defined Tags\";"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/plugins/function.metadata.php
    quotes:
      - "$result .= get_site_preference('metadata', '');"
      - "$content_obj->Metadata() != '') $result .= \"\\n\" . $content_obj->Metadata();"
      - "$result = $smarty->fetch('string:'.$result);"
      - "(!strpos($result,$smarty->left_delimiter) === false) and (!strpos($result,$smarty->right_delimiter) === false)"
  - url: https://www.smarty.net/docs/en/language.escaping.tpl
    quotes:
      - "the { and } braces will be ignored so long as they are surrounded by white space"
      - "A good practice for avoiding escapement altogether is by separating your Javascript/CSS into their own files"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/siteprefs.php
    quotes:
      - "$access = check_permission($userid, 'Modify Site Preferences');"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/contenttypes/Content.inc.php
    quotes:
      - "$this->AddProperty('pagemetadata',1,self::TAB_LOGIC);"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.ContentBase.php
    quotes:
      - "if( !check_permission(get_userid(),'Manage All Content') ) {"
      - "$basic_attributes = array('title','parent');"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/plugins/function.global_content.php
    quotes:
      - "$txt = $smarty->fetch('cms_template:'.$params['name']);"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/lang/help/en_US.php
    quotes:
      - "global content blocks <em>(GCBs)</em> are always cached by smarty, and user defined tags <em>(UDTs)</em> are never cached"
      - "This only applies to output on content pages marked as cachable, and only for non-Admin users."
      - "Additionally, most portions of compiled templates will be cached."
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/index.php
    quotes:
      - "$contentobj = unserialize($_SESSION['__cms_preview__']);"
      - "$tpl = $smarty->createTemplate('tpl_head:'.$tpl_id,$cache_id);"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/smarty/sysplugins/smarty_internal_templatebase.php
    quotes:
      - "public $cache_lifetime = 3600;"
order: 1
---

You need the **Modify Site Preferences** permission for this.[^4]

1. Go to **[[fact:cms-made-simple#global_settings_path]]** and find **Global Metadata** on the **General Settings** tab.[^1]
2. Add the script below what is already there:

```smarty
{literal}
<script async src="https://example.com/tag.js"></script>
{/literal}
```

3. Submit.

The `{metadata}` tag prints this field,[^2] so the script reaches every template that has the tag in its head. A custom template without it gets nothing.

A mistake in this field breaks every one of those pages at once. Open the site in another tab straight after saving, and undo the change if you see the [error page](doc:cms-made-simple/troubleshoot/common-problems#the-page-says-oops).

## One page

Edit the page and use **Page Specific Metadata** on the **Logic** tab.[^1][^5] `{metadata}` prints it after the global text.[^2] Only people with **Manage All Content** see the field, unless an administrator has [opened it to other editors](doc:cms-made-simple/admin/access-overview#pages-have-owners-and-editors).[^6]

## Curly braces

If the global and page metadata together contain both a `{` and a `}`, CMS Made Simple runs all of it through Smarty.[^2] Smarty leaves a brace alone when it has white space around it,[^3] so some scripts work by luck and others, such as minified ones, stop the page. Always wrap inline JavaScript in `{literal}` and `{/literal}`, as above. A script kept in a separate `.js` file avoids the problem.[^3]

## In a template

For control over the position, or to share code between some templates only, save the script as a template in **Layout > Design Manager** and call it by name:

```smarty
<head>
  {metadata}
  {global_content name='example_tag'}
</head>
```

Older guides call these Global Content Blocks. In version 2 the tag loads an ordinary template by its name.[^7]

A User Defined Tag (**Extensions > User Defined Tags**[^1]) can run PHP, for example to leave the script out on a test server:

```php
if ($_SERVER['HTTP_HOST'] === 'www.example.org') {
    echo '<script async src="https://example.com/tag.js"></script>';
}
```

Call it in the template by its name, such as `{example_tag}`.

## Caching and previews

With Smarty caching on, code from Global Metadata or a `{global_content}` block is stored with the page, while a User Defined Tag runs every time.[^8] Smarty keeps a stored copy for up to an hour.[^10] To see a metadata change at once, clear the cache under **[[fact:cms-made-simple#clear_cache_path]]**.[^1]

The page preview in the admin renders the page's real template, head included,[^9] so tags run there too. Editors' previews will show in your data.

## Check that it works

Look at the source in a private window, because the cache is skipped for people who are logged in to the admin.[^8] Search for `tag.js` on one page from every template in use.
