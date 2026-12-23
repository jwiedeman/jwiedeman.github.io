---
title: Common problems
summary: Saving fails on PHP 8, errors are hidden and not logged, every page but the home page is missing, menus show old titles, and data files are open to the public.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/basic.php
    quotes:
      - 'function safe_slash_html($text) { if (get_magic_quotes_gpc()==0) {'
  - url: https://www.php.net/manual/en/function.get-magic-quotes-gpc.php
    quotes:
      - 'REMOVED as of PHP 8.0.0'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/README.md
    quotes:
      - 'Now supporting php7.4-8.x.'
      - 'Nginx may not support working with .htaccess files'
      - 'Apache mod_rewrite (Needed if you want to use FancyURLs)'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/temp.gsconfig.php
    quotes:
      - "#define('GSDEBUG', TRUE);"
      - "define('GSSUPPRESSERRORS',true);"
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/common.php
    quotes:
      - "error_reporting(0); ini_set('display_errors', 0);"
      - "ini_set('error_log', GSDATAOTHERPATH .'logs/errorlog.txt');"
      - 'if ($SITEURL == '''' &&  get_gs_version() >= 3.0)'
      - "if (file_exists(GSADMINPATH.'update.php') && !isset($_GET['updated']) && !getDef('GSDEBUGINSTALL')) { serviceUnavailable();"
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/temp.htaccess
    quotes:
      - 'if getting 500 error comment them out one by one'
      - "Usually RewriteBase is just '/', but # replace it with your subdirectory path"
      - 'RewriteRule /?([A-Za-z0-9_-]+)/?$ index.php?id=$1 [QSA,L]'
      - 'blocks direct access to the XML files - they hold all the data!'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/lang/en_US.php
    quotes:
      - '"USE_FANCY_URLS" => "Use Fancy URLs'
      - '"SERVICE_UNAVAILABLE" => "This page is temporarily unavailable"'
      - '"LABEL_BASEURL" => "Website URL"'
  - url: https://raw.githubusercontent.com/wiki/GetSimpleCMS-CE/GetSimpleCMS-CE/Caching-Indexing.md
    quotes:
      - 'Each time you edit or update a page the indexing file (/data/other/pages.xml) is updated.'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/caching_functions.php
    quotes:
      - 'if (count($pagesArray)!=count($filenames)) {'
      - 'no page cache, regen and then load it'
  - url: https://cveawg.mitre.org/api/cve/CVE-2026-27161
    quotes:
      - 'these protections are silently ignored, allowing unauthenticated attackers to list and download sensitive files including authorization.xml, which contains cryptographic salts and API keys'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/data/uploads/.htaccess
    quotes:
      - '# Deny access to all script files'
      - '# GetSimple CMS htaccess ALLOW file'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/theme_functions.php
    quotes:
      - "exec_action('theme-header');"
      - "exec_action('theme-footer');"
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/template/error_checking.php
    quotes:
      - "GSNOAPACHECHECK == false) and !server_is_apache()) {"
  - url: https://www.php.net/eol.php
    quotes:
      - '7.4 28 Nov 2022'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/theme-edit.php
    quotes:
      - '$FileContents = get_magic_quotes_gpc() ? stripslashes($_POST[''content'']) : $_POST[''content''];'
  - url: https://raw.githubusercontent.com/nginxinc/nginx-wiki/master/source/start/topics/examples/likeapache-htaccess.rst
    quotes:
      - 'You can''t do this.'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/cookie_functions.php
    quotes:
      - '$saltUSR = sha1($USR.$SALT);'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/admin/health-check.php
    quotes:
      - '''data/other/authorization.xml'' => ''API Keys & Salts'','
      - 'This means .htaccess files are being ignored by your server (AllowOverride likely disabled).'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/admin/lang/en_US.php
    quotes:
      - '"SIDE_HEALTH_CHK" => "Website Health Check",'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/plugins/.htaccess
    quotes:
      - '# GetSimple CMS htaccess DENY file'
      - '# prevent breaking plugin htaccess, prefer compat'
order: 1
---

We checked these on the original 3.3.16 and on Community Edition (CE) 3.3.23.1.

## Saving gives an error 500 or a blank page

**Cause:** version 3.3.16 on PHP 8. It calls `get_magic_quotes_gpc()` when it saves a page, a component[^1] or a theme file,[^15] and PHP 8.0 removed that function.[^2] The public pages keep working, so nobody notices until an edit is lost. In our test on PHP 8.3, saving each of the three failed with an error 500, and so did signing in with a wrong password. **Settings** still saved.

**Fix:** upgrade to CE, which supports PHP 7.4 to 8.[^3] Going back to PHP 7.4 also works, but PHP 7.4 has been out of support since November 2022,[^14] so do that only for the time it takes to move.

## A blank page and nothing in the error log

GetSimple writes errors to `data/other/logs/errorlog.txt`. But the setting `GSSUPPRESSERRORS` is on by default,[^4] and it switches error reporting off completely,[^5] so fatal errors never reach the log.

1. Open `gsconfig.php` and remove the `#` in front of `define('GSDEBUG', TRUE);`.[^4]
2. Repeat the action. The error now shows on the page and in the log.
3. Put the `#` back. Until you do, visitors see the errors too.

If the message names a file in `plugins/`, rename that file to turn the plugin off.

## Only the home page works

**Settings → Use Fancy URLs**[^7] needs Apache's `mod_rewrite` and the rules in the root `.htaccess` file.[^3][^6]

- **The site moved to another folder.** Change `RewriteBase` in `.htaccess` to the new path.[^6]
- **The server runs Nginx.** It does not read `.htaccess`.[^16] Use the [rules below](#nginx-rules).
- **You need the site working now.** Untick **Use Fancy URLs**. Links change to `index.php?id=contact`, which needs no rules.

If links lead to the old domain after a move, correct **Settings → Website URL**.[^7]

## Error 500 on every page after installing or moving

The host does not allow one of the instructions in `.htaccess`. The file itself says to comment them out one at a time to find it.[^6] Start with the two `Options` lines.

## "This page is temporarily unavailable"

You uploaded an upgrade and did not finish it. While `admin/update.php` exists, visitors get this message.[^5][^7] Open `/admin/` in your browser to run the update. The message also appears when `data/other/website.xml` is missing or has no site address in it.[^5]

## The menu shows an old title

You changed a page's XML file over FTP. The page itself reads that file, but menus come from an index, `data/other/pages.xml`, which is written when you save in the admin.[^8] GetSimple rebuilds it only if the number of pages differs.[^9]

Delete `data/other/pages.xml`. The next visit builds a new one.[^9]

## A plugin prints nothing

Check that it is activated on the **Plugins** tab. Then check that the theme calls `get_header()` before `</head>` and `get_footer()` before `</body>`. Plugins print from inside those two functions.[^12]

## The data folder is public

Open `https://example.com/data/other/authorization.xml` on your own domain. You should get an error 403 or 404. If you see XML, anybody can read your site's salt,[^10] and the password hashes in `data/users/` are just as open. The login cookie is made from that salt and a username,[^17] so whoever has both can sign in without a password.

On Apache, ask the host to allow `.htaccess` files (`AllowOverride All`). GetSimple warns in the admin when the server is not Apache.[^13] Version 3.3.16 says nothing when Apache ignores the files. CE requests the private files itself and marks them "EXPOSED" under **Support → Website Health Check**.[^18][^19]

### Nginx rules

Put these above the block that runs PHP, in place of any `location /` you already have. They follow the `.htaccess` files in the root, `data/` and `data/uploads/`.[^6][^11] We ran them on Nginx 1.28 with both editions installed at the root of the domain. GetSimple also closes `plugins/` to visitors, with exceptions that each plugin sets,[^20] and these rules do not copy that.

```nginx
# private folders; uploads and thumbs stay public
location ~ ^/(backups/|data/(?!uploads/|thumbs/)) { deny all; }

# no scripts among the uploads
location ~* ^/data/(uploads|thumbs)/.*\.(php?[0-9]?|phtml?|phar|pl|py|jsp|asp|s?html?|sh|cgi)$ { deny all; }

# XML files, except the sitemap
location = /sitemap.xml { }
location ~ \.xml$ { deny all; }

# Fancy URLs
location / { try_files $uri $uri/ @getsimple; }
location @getsimple { rewrite "([A-Za-z0-9_-]+)/?$" /index.php?id=$1 last; }
```

If the files were public, assume they were copied: set new passwords and a new `GSUSECUSTOMSALT`, as described under [remove somebody](doc:getsimple-cms/admin/add-users#remove-somebody).
