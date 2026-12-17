---
title: Add scripts and tags
summary: Paste the script in Global Metadata for every page, or in a page's own metadata field, wrapped in literal tags.
status: reviewed
checked: 2026-12-16
applies_to: CMS Made Simple 2.2
sources:
  - https://github.com/cmsmadesimple/cmsmadesimple/blob/HEAD/lib/plugins/function.metadata.php
  - https://github.com/cmsmadesimple/cmsmadesimple/blob/HEAD/lib/plugins/function.global_content.php
  - https://github.com/cmsmadesimple/cmsmadesimple/blob/HEAD/admin/lang/en_US.php
  - https://github.com/cmsmadesimple/cmsmadesimple/blob/HEAD/index.php
order: 1
---

1. Go to **Site Admin > Global Settings** and find **Global Metadata**.
2. Add the script below what is already there:

```smarty
{literal}
<script async src="https://example.com/tag.js"></script>
{/literal}
```

3. Submit.

The `{metadata}` tag in a template prints this field, so the script reaches every template that has the tag in its head. A custom template without it gets nothing.

## One page

Edit the page and use **Page Specific Metadata**. The `{metadata}` tag prints it after the global text.

## Curly braces

CMS Made Simple runs templates, and this field, through Smarty, which treats `{` as the start of its own tag. Inline JavaScript can break the page or lose code. Wrap it in `{literal}` and `{/literal}`, as above. A script kept in a separate `.js` file avoids the problem.

## In a template

For control over the position, or to share code between some templates only, save the script as a template in **Layout > Design Manager** and call it by name:

```smarty
<head>
  {metadata}
  {global_content name='example_tag'}
</head>
```

Older guides call these Global Content Blocks. In version 2 the tag loads an ordinary template by its name.

A User Defined Tag (**Extensions > User Defined Tags**) can run PHP, for example to leave the script out on a test server:

```php
if ($_SERVER['HTTP_HOST'] === 'www.example.org') {
    echo '<script async src="https://example.com/tag.js"></script>';
}
```

Call it in the template by its name, such as `{example_tag}`.

## Caching and previews

- If **Enable Smarty Caching** is on in Global Settings, saved pages keep the old code. Clear the cache under **Site Admin > System Maintenance**.
- The page preview in the admin renders the real template, so tags run there too. Editors' previews will show in your data.

Each click loads a full page. If a script is blocked by a Content Security Policy, look in the server's configuration.

## Check that it works

View the source in a private window and look for `tag.js`. Check a page from every template in use.
