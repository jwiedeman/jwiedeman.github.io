---
title: Add scripts and tags
summary: Add code to the storefront head with a template hook in the My Changes add-on, so upgrades do not remove it.
status: imported
sources:
  - https://docs.cs-cart.com/latest/developer_guide/addons/hooking/tpl_hooks.html
  - https://docs.cs-cart.com/latest/user_guide/addons/my_changes/index.html
  - https://docs.cs-cart.com/latest/user_guide/addons/full_page_cache/technical_info.html
  - https://docs.cs-cart.com/marketplace-addons/addons/google_tag_manager/index.html
order: 1
---

CS-Cart is self-hosted and its pages are built from Smarty templates (`.tpl` files). The safe way to add a script is a hook file inside an add-on. Core files stay untouched and upgrades leave your code alone.

1. Enable the built-in **My Changes** add-on.
2. Create this file, replacing `[theme]` with your active theme's folder:

   ```
   design/themes/[theme]/templates/addons/my_changes/hooks/index/head_scripts.post.tpl
   ```

3. Put the script in it:

   ```smarty
   {literal}
   <script async src="https://example.com/tag.js"></script>
   {/literal}
   ```

4. Clear the template cache and reload the storefront.

The path follows a fixed pattern: `hooks/[template name]/[hook name].[pre|post|override].tpl`. This one adds to the `index:head_scripts` hook. Check that your theme's `index.tpl` contains `{hook name="index:head_scripts"}`; if it does not, the file is ignored.

Smarty treats `{` as the start of a tag, so inline JavaScript needs the `{literal}` wrapper. To print a store value inside the script, close `{literal}` around it.

## One page or one area

Blocks in the layout editor can hold HTML and can be limited to certain pages. Use one for a widget that belongs in the page body. To edit a block that is in the header or footer, open the Default layout page.

## Caching

Stores with the **Performance Booster** add-on serve storefront pages from Varnish to visitors who have not signed in. Two effects:

- A change to a template may not show until the cache is cleared.
- A value printed by the template is the same for everyone who gets the cached copy. Read visitor-specific values in the browser.

## Consent

CS-Cart has its own cookie consent settings, and new international installations use explicit consent by default. A script in a template hook runs whatever the visitor chose unless you add a check.

## Check that it works

View the source of a storefront page while signed out and search for `tag.js`. Signed-in customers skip the full-page cache, so testing as an administrator can hide a caching problem.
