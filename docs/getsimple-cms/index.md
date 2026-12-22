---
title: GetSimple CMS
summary: A tiny PHP content management system that stores pages as XML files. The original project has stalled, and a community edition carries on with fixes.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/readme.txt
    quotes:
      - 'GetSimple CMS was developed by Chris Cagle'
      - 'is now passionately supported and developed by a loving community.'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/releases.atom
    quotes:
      - '<updated>2020-03-03T20:48:35Z</updated>'
      - '<title>Release 3.3.16</title>'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/commits/master.atom
    quotes:
      - '<updated>2025-02-28T17:12:37Z</updated>'
      - 'Update README.md discord'
      - 'Create jekyll-gh-pages.yml'
  - url: https://cveawg.mitre.org/api/cve/CVE-2022-41544
    quotes:
      - 'GetSimple CMS v3.3.16 was discovered to contain a remote code execution (RCE) vulnerability via the edited_file parameter in admin/theme-edit.php.'
      - '"privilegesRequired":"LOW"'
  - url: https://cveawg.mitre.org/api/cve/CVE-2026-53952
    quotes:
      - 'A logic flaw in GetSimple CMS (v3.4.0a and below) and GetSimpleCMS-CE (v3.3.22 and below) allows unauthenticated attackers to create a new administrator account.'
      - 'leaving the setup script accessible for unauthorized account creation'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/README.md
    quotes:
      - 'Now supporting php7.4-8.x.'
      - 'GetSimple CMS was created in 2009 by the US web developer Chris Cagle'
      - 'GetSimple v3.3.16 or newer required.'
      - 'CVE-2026-53952'
      - 'CVE-2026-56660'
      - 'visit the Update CE plugin from the side-menu and follow instructions'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/releases.atom
    quotes:
      - '<title>GetSimple CMS CE 3.3.23.1</title>'
      - '<updated>2026-12-16T14:55:20Z</updated>'
  - url: https://cveawg.mitre.org/api/cve/CVE-2026-27161
    quotes:
      - 'All versions of GetSimple CMS rely on .htaccess files to restrict access to sensitive directories such as /data/ and /backups/.'
      - 'If Apache AllowOverride is disabled (common in hardened or shared hosting environments), these protections are silently ignored'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/common.php
    quotes:
      - "define('GSUSERSPATH', GSROOTPATH. 'data/users/');"
      - "define('GSDATAPAGESPATH', GSROOTPATH. 'data/pages/');"
      - '$thisfilew = GSDATAOTHERPATH .''website.xml'';'
  - url: https://raw.githubusercontent.com/wiki/GetSimpleCMS-CE/GetSimpleCMS-CE/Caching-Indexing.md
    quotes:
      - 'The following fields are available as default:'
      - 'the indexing file (/data/other/pages.xml) is updated.'
      - 'Any extra fields saved by plugins'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/theme_functions.php
    quotes:
      - 'function get_page_title($echo=true) {'
      - 'function get_page_slug($echo=true) {'
      - 'function get_site_name($echo=true) {'
      - 'if (file_exists(GSDATAOTHERPATH.''components.xml'')) {'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/index.php
    quotes:
      - '$url = $data_index->url;'
      - '{ $template_file = "template.php"; }'
  - url: https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2022-41544
    quotes:
      - '"vectorString":"CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H"'
  - url: https://raw.githubusercontent.com/nginxinc/nginx-wiki/master/source/start/topics/examples/likeapache-htaccess.rst
    quotes:
      - 'You can''t do this.'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/changedata.php
    quotes:
      - '$note = $xml->addChild(''title'');'
      - '$note = $xml->addChild(''meta'');'
      - '$note = $xml->addChild(''menuStatus'');'
      - '$note = $xml->addChild(''template'');'
      - '$note = $xml->addChild(''parent'');'
      - '$note = $xml->addChild(''private'');'
---

GetSimple runs small sites on cheap PHP hosting without a database. Chris Cagle created it in 2009,[^6] and volunteers took it over.[^1]

## State of the project

The last stable release of the original is [[fact:getsimple-cms#last_release]].[^2] The latest changes to its main branch, in February 2025, touched only the readme and the project page.[^3] At least two serious flaws have no stable release that fixes them:

- CVE-2022-41544 lets someone run code on the server through the theme editor.[^4] That screen asks for a login, but the US vulnerability database rates the flaw as needing none.[^13] A stranger who reads the salt in an [open data folder](doc:getsimple-cms/troubleshoot/common-problems#the-data-folder-is-public) can forge a login.
- CVE-2026-53952 lets a stranger create an administrator account if the installer file `admin/setup.php` is still on the server.[^5] Delete that file.

**Do not start a new site on the original.** It also [cannot save pages on PHP 8](doc:getsimple-cms/troubleshoot/common-problems#saving-gives-an-error-500-or-a-blank-page).

**GetSimple CMS Community Edition (CE)** is a separate project that accepts upgrades from 3.3.16 and supports PHP 7.4 to 8.[^6] Its latest version, [[fact:getsimple-cms#ce_release]],[^7] closes a batch of flaws found in 3.3.22 and earlier, including the installer one.[^5][^6] Update from the **Support** tab with the **Update CE** plugin,[^6] and stay current.

If nobody will install updates, move the pages to a maintained system or to plain HTML.

## Close the data folder

Both editions rely on Apache `.htaccess` files to keep visitors out of `data/` and `backups/`. Where the host ignores `.htaccess`, those files do nothing and give no error,[^8] and Nginx does not read them at all.[^14] What leaks includes the logins in `data/users/`, with their password hashes. [Test it, and block the folders on Nginx](doc:getsimple-cms/troubleshoot/common-problems#the-data-folder-is-public).

## How it works

A site is a set of files:[^9]

| Folder | Holds |
|---|---|
| `data/pages/` | One XML file for each page |
| `data/users/` | One XML file for each login |
| `data/other/` | Site settings, components[^11] and the page index[^10] |
| `theme/` | Themes, with a `template.php` in each[^12] |
| `plugins/` | Plugins |

There are no content types or custom fields in the core. A page has a title, text, description, keywords, a parent, a template and a place in the menu, and it can be private.[^15] Plugins can add fields.[^10]

Templates call functions to print the page: `get_page_title()`, `get_page_slug()`, `get_site_name()`. They print by default and return the value when you pass `FALSE`.[^11]

The slug and the parent come back as XML objects, not as text.[^12] Put `(string)` in front of them, or a comparison with `===` always fails and `json_encode()` writes `{"0":"contact"}`. This data layer has the casts. We ran it on 3.3.16 and on CE 3.3.23.1:

```php
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push(<?php echo json_encode(array(
    'siteName'   => get_site_name(FALSE),
    'pageTitle'  => get_page_title(FALSE),
    'pageSlug'   => (string) get_page_slug(FALSE),
    'pageParent' => (string) get_parent(FALSE)
), JSON_HEX_TAG | JSON_HEX_AMP); ?>);
</script>
```

To load a tool on every page, see [add scripts and tags](doc:getsimple-cms/setup/add-scripts).
