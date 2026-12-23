---
title: "Common problems"
summary: "The \"Oops!\" error page, changes that do not show, scripts that never load, page links that jump to the home page and 404s after turning on pretty URLs."
status: proven
checked: 2026-12-22
applies_to: CMS Made Simple 2.2
sources:
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/assets/templates/cmsms-error-console.tpl
    quotes:
      - "It looks like something went wrong and an error has occurred."
      - "A notification has been added to the admin log."
      - "{if $loggedin}"
  - url: https://www.cmsmadesimple.org/announcements/cms-made-simple-2.2.24-oshawa
    quotes:
      - "compatibility issues introduced in CMSMS 2.2.23 that could affect existing Smarty templates, particularly those using custom modifiers, trusted files, or permissive Smarty mode"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/index.php
    quotes:
      - "if( $page == __CMS_PREVIEW_PAGE__ || $uid || $_SERVER['REQUEST_METHOD'] != 'GET' ) $cachable = false;"
      - "$tpl = $smarty->createTemplate('tpl_top:'.$tpl_id,$cache_id);"
      - "$html = $top.$head.$body;"
      - "$tpl = $smarty->createTemplate('tpl_body:'.$tpl_id,$cache_id);"
      - "echo $smarty->errorConsole($e);\n        exit();"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/smarty/sysplugins/smarty_internal_templatebase.php
    quotes:
      - "public $cache_lifetime = 3600;"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/ad9a121ee8a666f5f335cc6c04c6564c78260309/phar_installer/app/install/base.php
    quotes:
      - "cms_siteprefs::set('allow_browser_cache',1); // allow browser to cache cachable pages\ncms_siteprefs::set('browser_cache_expiry',60); // browser can cache pages for 60 minutes."
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/plugins/function.metadata.php
    quotes:
      - "$result .= \"\\n<base href=\\\"\".$base.\"/\\\" />\\n\";"
      - "if( isset($config['showbase']))  $showbase = $config['showbase'];"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/base
    quotes:
      - "are resolved with the <base>, triggering an HTTP request to the base URL with the fragment attached"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/lang/tags/en_US.php
    quotes:
      - "If set to false, The base tag will not be output."
      - "Makes a proper anchor link."
      - "to copy the data to the global smarty object for subsequent use throughout the page"
      - "Generated stylesheets are uniquely named according to the last modification date in the database"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/internal/class.CmsTemplateResource.php
    quotes:
      - "$pos2 = stripos($tpl->content,'</head>');"
      - "$source = trim(substr($tpl->content,$pos+7));"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/doc/htaccess.txt
    quotes:
      - "only applicable if url_rewriting is set to 'mod_rewrite' in the config.php"
      - "If your CMSMS installation is in a subdirectory of your domain, you need to specify the relative path"
      - "ExpiresDefault \"access plus 1 month\""
      - "ExpiresByType image/gif \"access plus 1 year\""
      - "ExpiresByType image/png \"access plus 1 year\""
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.cms_config.php
    quotes:
      - "case 'url_rewriting':\n      case 'admin_csp_header':\n        return 'none';"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/lang/en_US.php
    quotes:
      - "$lang['browser_cache_expiry'] = \"Browser Cache Expiry Period <em>(minutes)</em>\";"
      - "$lang['setup'] = \"Advanced Setup\";"
      - "$lang['zz_3options_tab__'] = \"Options\";"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/lang/help/en_US.php
    quotes:
      - "repeat visitors to your site may not immediately see changes to the content of the pages"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/contenttypes/Content.inc.php
    quotes:
      - "$this->AddProperty('template',0,self::TAB_OPTIONS);"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/plugins/function.anchor.php
    quotes:
      - "$url = $content->GetURL().'#'.trim($params['anchor']);"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/smarty/sysplugins/smarty_internal_templatecompilerbase.php
    quotes:
      - "$this->trigger_template_error(\"unknown tag '{$tag}'\", null, true);"
order: 1
---

## The page says "Oops!"

A template error replaces the whole page with a message that something went wrong. Visitors see no details. Log in to the admin and reload the page in the same browser to see the message, or read it in **Site Admin > Admin Log**.[^1] The code that prints this page sets no error status,[^3] so a monitor that only checks for status 200 may miss the fault. We read this in the source and did not test it.

Usual causes:

- **JavaScript without `{literal}`.** This is likely if the fault began when somebody added a script. See [curly braces](doc:cms-made-simple/setup/add-scripts#curly-braces). If the script is in Global Metadata, every page is down, and the admin still works so that you can take it out.
- **A tag that no longer exists**, because a module or User Defined Tag was removed while a template still calls it. The message says "unknown tag".[^16]
- **The update to 2.2.23.** That release broke some templates that use custom modifiers, trusted files or `permissive_smarty`. Version 2.2.24 restores them.[^2]

## A change does not show

There are up to three copies between your edit and the visitor.

| Copy | How long it lasts | How to clear it |
|---|---|---|
| Smarty's stored output, if caching is on | One hour[^4] | **[[fact:cms-made-simple#clear_cache_path]]** |
| A cachable page in the visitor's browser | 60 minutes as set by the 2.2.21 installer, the last one in the public repository[^5] | You cannot. It has to run out |
| Images and your own CSS files in the browser, if you use the supplied `.htaccess` rules | One month, or a year for PNG and GIF[^10] | Give the changed file a new name |

Stylesheets from Design Manager are not in this list, because an edited one gets a new file name by itself.[^8]

You may not notice the problem yourself, because pages are never cached for someone who is logged in to the admin.[^3] Check in a private window.

The second row is a trade-off that the admin mentions in its help: faster repeat visits, but visitors may see old text.[^13] For a site with news or prices, lower **Browser Cache Expiry Period** in Global Settings, on the **Advanced Setup** tab.[^12]

## A script never appears in the page

Look at the page source first. If the code is missing, check in this order:

1. Does the page's template contain `{metadata}`? Global Metadata prints nowhere else.
2. Is the block or User Defined Tag called in the template? Saving one does not place it on a page.
3. Is this the right template? Sites often have old copies. The page's **Options** tab names the one in use.[^14][^12]

## Links to a section jump to the home page

`{metadata}` also prints a `<base>` tag with the address of the site.[^6] A plain link such as `<a href="#prices">` then points to the home page plus `#prices`.[^7] It also breaks "skip to content" links, which keyboard users need.

Write the link with `{anchor anchor='prices' text='Prices'}`, which adds the page's address.[^15] Or turn the tag off with `{metadata showbase=false}`.[^8] Test your images and menus after that, since relative addresses may depend on it.

## A template fails although every tag is closed

CMS Made Simple cuts a page template into three parts, before `<head>`, the head, and after `</head>`, and runs each one as a separate template.[^9][^3] An `{if}` or `{literal}` that opens in the head and closes in the body therefore fails. Close it in the part where you opened it and start a new one.

The body is run before the head,[^3] so a variable set in the head is not ready when the body needs it. Set it at the very top of the template, above `<head>`, and copy it to the global scope with `{share_data scope='global' vars='name'}` so that the other parts can read it.[^8]

## All pages except the home page return 404

This happens after turning on readable addresses. They need two things: `$config['url_rewriting'] = 'mod_rewrite';` in `config.php`, since the default is `none`,[^11] and the rewrite rules from `doc/htaccess.txt` in a file named `.htaccess` in the site's folder. If the site is in a subfolder, put that folder's name in `RewriteBase`.[^10] The file is for Apache. Other servers need their own version of the rule.
