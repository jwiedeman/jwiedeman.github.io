---
title: "Slow loading (LCP)"
summary: "Turn on Smarty caching, resize images before they go in a page, and measure the server with the built-in timing line."
status: proven
checked: 2026-12-22
applies_to: CMS Made Simple 2.2
sources:
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/siteprefs.php
    quotes:
      - "$use_smartycache             = 0;"
      - "$use_smartycompilecheck      = 1;"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/lang/en_US.php
    quotes:
      - "$lang['prompt_use_smartycaching'] = \"Enable Smarty Caching\";"
      - "$lang['smarty_settings'] = \"Smarty Settings\";"
      - "$lang['prompt_smarty_compilecheck'] = \"Do a Compilation Check\";"
      - "$lang['cachable'] = \"Cachable\";"
      - "$lang['thumbnail_width'] = \"Thumbnail Width\";"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/lang/help/en_US.php
    quotes:
      - "This only applies to output on content pages marked as cachable, and only for non-Admin users."
      - "user defined tags <em>(UDTs)</em> are never cached.  Additionally, content blocks are never cached."
      - "If disabled, smarty will not check the modification dates of templates"
      - "may require a cache clearing"
      - "this functionality may interfere with the behaviour of some modules or plugins, or plugins that use non-inline forms"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.CMSModule.php
    quotes:
      - "final public function RegisterModulePlugin($forcedb = FALSE,$cachable = false)"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/News/method.install.php
    quotes:
      - "$this->RegisterModulePlugin(TRUE);"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/News/action.default.php
    quotes:
      - "$pagelimit = 1000;"
      - "else if( isset( $params['number'] ) ) {"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/index.php
    quotes:
      - "isset($config['log_performance_info']) || (isset($config['show_performance_info']) && ($showtemplate == true))"
      - "$filename = TMP_CACHE_LOCATION.'/performance.log';"
      - "\"Time: $time / SQL: {$sql_time}s for $sql_queries queries"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/FileManager/action.upload.php
    quotes:
      - "// remove image handling, we're gonna handle this another way"
      - "$options['image_versions'] = array();"
      - "if( $mod->GetPreference('create_thumbnails') ) {"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/FileManager/lib/class.filemanager_utils.php
    quotes:
      - "$width = cms_siteprefs::get('thumbnail_width',96);"
      - "$dest = $dn.'/thumb_'.$bn;"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/FileManager/lang/en_US.php
    quotes:
      - "$lang['resizecrop'] = 'Resize/Crop';"
      - "$lang['friendlyname'] = 'File Manager';"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/lang/tags/en_US.php
    quotes:
      - "this plugin will accept any number of additional arguments and forward them directly to the generated img tag"
      - "CSS minification is opt-in and disabled by default."
      - "When a user is logged in, the system automatically disables minification, caching, and preload"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/v2.2.23/lib/plugins/function.cms_stylesheet.php
    quotes:
      - "if( !empty($params['minify']) ) $minify = cms_to_bool($params['minify']);"
      - "$key = md5($mq);\n                    $all_media[$key][] = $one;"
      - "// combine all matches into one stylesheet."
      - "$stylesheet .= '<link rel=\"preload\" href=\"'.$root_url.$filename.'\" as=\"style\" onload=\"this.onload=null;this.rel=\\'stylesheet\\'\" />'.\"\\n\";\n\t\t\t\t$stylesheet .= '<link rel=\"stylesheet\""
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/functions/misc.functions.php
    quotes:
      - "if(!@session_id()) session_start();"
      - "header(\"Cache-Control: no-cache, no-store, must-revalidate\"); // HTTP 1.1."
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/doc/htaccess.txt
    quotes:
      - "It attempts to optimize traffic and configuration for your CMS Made Simple"
      - "The following allows the browser to cache images, scripts, stylesheets and videos."
      - "Header set Cache-Control \"public\""
  - url: https://developers.cloudflare.com/cache/concepts/default-cache-behavior/
    quotes:
      - "The Cache-Control header is set to private, no-store, no-cache, or max-age=0."
      - "The Set-Cookie header exists."
      - "The Cloudflare CDN does not cache HTML or JSON by default."
  - url: https://httpd.apache.org/docs/2.4/mod/mod_headers.html
    quotes:
      - "The response header is set, replacing any previous header"
  - url: https://www.cmsmadesimple.org/about/roadmap
    quotes:
      - "Smarty Caching: fix or remove."
order: 3
---

[Largest Contentful Paint](doc:concepts/web-performance/lcp) explains the metric. Test in a private window, because CMS Made Simple switches off its caches for anyone logged in to the admin.[^3]

## Find out if the server is slow

Add this line to `config.php` for a few minutes:

```php
$config['show_performance_info'] = 1;
```

Every page then ends with the time it took and the number and duration of its database queries. Visitors see the line too. Use `log_performance_info` instead to write the figures to `tmp/cache/performance.log`. Delete the line when you are done. Setting it to `false` does not turn it off, because the code only checks that the setting exists.[^7]

If the time is short but the page is slow, go straight to the images.

## Turn on Smarty caching

It is off by default.[^1] Go to **[[fact:cms-made-simple#global_settings_path]]**, open **Smarty Settings** and set **Enable Smarty Caching**.[^2] It works only on pages whose **Cachable** option is ticked.[^2][^3]

The help text warns that it may upset some modules and forms,[^3] so test those pages after turning it on. The roadmap for version 3.0 says "fix or remove" about this cache.[^17] It is also not a full page cache:

- User Defined Tags and content blocks still run on every request.[^3]
- Module tags are not cached unless the module asks for it,[^4] and News does not.[^5]

If a page is still slow, look at its module and User Defined Tags. A common one is a `{News}` tag without a limit, which lists up to 1,000 articles. Write `{News number=5}`.[^6]

The setting below it, **Do a Compilation Check**,[^2] is on by default.[^1] Turning it off saves some time, but you then have to clear the cache after changing a template.[^3]

## Resize images before they go in a page

The File Manager stores an upload at its original size. The only smaller copy it makes is a thumbnail named `thumb_...`, 96 pixels wide unless you change the setting.[^8][^9] A photo from a phone is therefore sent to every visitor in full.

Shrink large photos before uploading, or select one in **Content > File Manager** and use **Resize/Crop**.[^10] There are no automatic sizes for phones. If the design needs them, a developer has to add an image module or write the `srcset` by hand. [Image optimization](doc:concepts/web-performance/image-optimization) covers sizes and formats.

For a large image at the top of the page, give the template a `{content_image}` field and add the attributes you want. The tag passes any it does not know to the `<img>`:[^11]

```smarty
{content_image block='hero' label='Top image' width='1600' height='900' fetchpriority='high' alt='Our workshop'}
```

## Stylesheets

`{cms_stylesheet}` already joins the stylesheets of a design, into one file for each media type or media query.[^12] From version 2.2.23 it can also shrink them, if you ask with `{cms_stylesheet minify=1}`.[^11][^12] The `preload=1` option will not stop CSS from delaying the page, since the normal blocking link is printed right after the preload.[^12]

## Browser and shared caches

The file `doc/htaccess.txt` has ready rules for compression and for keeping images, scripts and CSS in the browser on Apache servers.[^14] They do nothing until you copy them into `.htaccess` in the site's folder.

Read them first. One rule sets `Cache-Control: public` on every response,[^14] and Apache's `set` replaces the header that was there.[^16] That includes the `no-store` on pages that must not be kept, so take the rule out if the site has logins or forms. We read this in the file and did not test it.

A CDN will speed up images and CSS but probably not the pages. Every page starts a PHP session, and any page not marked cachable is sent with `no-store`.[^13] Cloudflare, for one, does not cache HTML by default, and skips any response that has `no-store` or sets a cookie.[^15] If you add a rule to override that, leave out pages with forms or logins.
