---
title: CMS Made Simple
summary: A free PHP content management system for small sites, using Smarty templates and maintained by a volunteer foundation.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.cmsmadesimple.org/
  - https://www.cmsmadesimple.org/about/cms-made-simple
  - https://github.com/cmsmadesimple/cmsmadesimple
  - https://github.com/cmsmadesimple/cmsmadesimple/blob/HEAD/lib/plugins/function.metadata.php
---

CMS Made Simple, or CMSMS, started in 2004. It runs on your own hosting and targets small sites whose HTML is written by a designer. Editors get a page tree, a news module and file management.

Development is slow but alive. Version 2.2.24 is current, all recent releases belong to the 2.2 line, and the code moved to GitHub in 2025. The module library is small compared with WordPress, and some modules are old. For a new site that depends on plugins, choose a larger system.

## How pages are built

- **Templates** are written in Smarty and managed in **Layout > Design Manager**. Each page is assigned one.
- **`{content}`** prints the page text. A template can have more blocks, such as `{content block='sidebar'}`.
- **`{metadata}`** prints the site-wide and page-specific head code. [Scripts usually go there](doc:cms-made-simple/setup/add-scripts).
- **Modules** such as News add their own tags.
- **User Defined Tags** are small pieces of PHP that you call from a template.

Smarty reads `{` and `}` as its own tags. JavaScript in a template needs `{literal}` around it.

## Page details for a data layer

Create a User Defined Tag named `page_data`:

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

Call `{page_data}` in the head of the template, before the tag that reads it. Because PHP prints the braces, they need no `{literal}`.

If Smarty caching is on, this output is stored with the page. That is fine for page details and wrong for anything about the visitor.
