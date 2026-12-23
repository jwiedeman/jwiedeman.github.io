---
title: "CMS Made Simple"
summary: "A free PHP content management system for small sites, using Smarty templates and maintained by a volunteer foundation."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.cmsmadesimple.org/about/cms-made-simple
    quotes:
      - "It's built using PHP and the Smarty Engine"
      - "first released in July 2004 as an open source"
      - "an international team of professionals who volunteer their time"
  - url: https://www.cmsmadesimple.org/support/faq
    quotes:
      - "semi-static websites and applications with dozens to hundreds of pages"
      - "There are other content management packages that specialize in building portals, blogs and other article-based content."
      - "A basic understanding of HTML and CSS"
  - url: https://www.cmsmadesimple.org/announcements/cms-made-simple-2.2.24-oshawa
    quotes:
      - "Posted: September 8, 2026"
      - "the currently supported versions are now CMSMS 2.2.23 and 2.2.24"
  - url: https://www.cmsmadesimple.org/about/roadmap
    quotes:
      - "The 2.3 beta has been officially discontinued."
      - "Minor bug fixes and security patches only."
      - "3.0 Initial Release"
  - url: https://www.cmsmadesimple.org/2025/01/CMS-Made-Simple-Joins-GitHub-Ushering-in-a-New-Era-of-Community-Collaboration
    quotes:
      - "Posted: January 31, 2025"
      - "is now set up and available as a GitHub project"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/doc/CHANGELOG.txt
    quotes:
      - "News is now an optional module, no longer installed by default"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/functions/test.functions.php
    quotes:
      - "'php_version' => ['minimum' => '7.4.4', 'recommended' => '8.1.0']"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/modules/DesignManager/lang/en_US.php
    quotes:
      - "$lang['friendlyname'] = 'Design Manager';"
      - "is associated with each content page; this determines the content blocks and types of content blocks that are displayed in the editcontent page"
      - "this is used to determine the stylesheets that will be associated with the content page"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/lang/tags/en_US.php
    quotes:
      - "Both global metadata from the global settings page and metadata for each page will be shown."
      - "It behaves similarly to the content plugin, for additional content blocks."
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/lang/help/en_US.php
    quotes:
      - "are never cached.  Additionally, content blocks are never cached."
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/lib/classes/class.usertagoperations.inc.php
    quotes:
      - "$code = 'function ' . $functionname . '($params,$smarty) {' . $row['code']"
  - url: https://github.com/cmsmadesimple/cmsmadesimple/blob/da5671906ce5cfa008dbc0bb61a5b4aa1b923b45/admin/lang/en_US.php
    quotes:
      - "$lang['usertags'] = \"User Defined Tags\";"
      - "$lang['extensions'] = \"Extensions\";"
      - "$lang['layout'] = \"Layout\";"
---

CMS Made Simple, or CMSMS, was first released in July 2004.[^1] It runs on your own PHP hosting, and whoever builds the site needs to know basic HTML and CSS.[^2] The project describes its target as semi-static sites of dozens to hundreds of pages, and points people who mainly want a blog or a portal to other systems.[^2]

Volunteers build it.[^1] Version 2.2.24 came out in September 2026, and only 2.2.23 and 2.2.24 are supported.[^3] The 2.x line gets minor fixes and security patches only. The planned 2.3 was dropped after its beta, and the roadmap lists a version 3.0 without a date.[^4] The code has been on GitHub since January 2025.[^5] The admin's own check asks for PHP 7.4.4 or later and recommends 8.1.[^7]

For a new site that depends on many plugins, choose a system with a larger market for them.

## How pages are built

- **Templates and designs.** Each page has a template, which decides which fields the editor sees, and a design, which decides the stylesheets.[^8] Both are managed in **Layout > Design Manager**.[^8][^12]
- **`{content}`** prints the page text. A template can have more blocks, such as `{content block='sidebar'}`, and image fields with `{content_image}`.[^9]
- **`{metadata}`** prints the site-wide and page-specific head code.[^9] [Scripts usually go there](doc:cms-made-simple/setup/add-scripts).
- **Modules** add their own tags. News is one of them, and since 2.2.20 it is optional and not installed by default.[^6]
- **User Defined Tags** are small pieces of PHP[^11] that you write under **Extensions > User Defined Tags**[^12] and call from a template.

Smarty reads `{` and `}` as its own tags, so [inline JavaScript needs protection](doc:cms-made-simple/setup/add-scripts#curly-braces).

## Page details for a data layer

Create a User Defined Tag named `page_data`. We wrote this from the source code and have not run it on a live site:

```php
$page = CmsApp::get_instance()->get_content_object();
if (is_object($page)) {
    $data = array(
        'page_id'    => $page->Id(),
        'page_title' => $page->Name(),
        'page_alias' => $page->Alias(),
    );
    echo '<script>window.dataLayer = window.dataLayer || [];'
       . 'window.dataLayer.push(' . json_encode($data, JSON_HEX_TAG) . ');</script>';
}
```

Call `{page_data}` in the head of the template, before the tag that reads it. PHP prints the braces after Smarty has done its work, so they need no `{literal}`.

User Defined Tags run on every request, even when Smarty caching is on.[^10] The output is therefore always fresh on the server. A visitor's browser may still [keep a copy of the whole page](doc:cms-made-simple/troubleshoot/common-problems#a-change-does-not-show), so do not print anything here that belongs to one visitor.
