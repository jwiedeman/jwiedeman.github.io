---
title: Add scripts and tags
summary: Paste head code into the Custom HTML code field of the default layout page, or use a template hook when the script needs store data.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.cs-cart.com/latest/user_guide/look_and_feel/changing_attributes/add_custom_js_code.html
    quotes:
      - "This is done in the settings of layout pages, in the Custom HTML code field."
      - "If you're adding the code to the default layout page, you'll see the Copy to other locations checkbox."
      - "you'll be able to add the code to all the pages of your site quickly, without going through every layout page"
      - "the checkout page has only Content, and all other blocks are removed by default"
      - "can remove the \"unnecessary bits\" of the code and break it"
      - "Go to Settings → Appearance, set Default WYSIWYG editor to Do not use, and save your changes."
      - "HTML block is enough in most cases."
      - "The layout pages where you add the code determine which pages of your store will have that code."
      - "comes in handy when you need to receive some data from CS-Cart or Multi-Vendor with functions"
      - "make sure to tick the Apply to all languages checkbox on the Content tab"
      - "CS-Cart and Multi-Vendor move scripts to the end of the page code."
      - "to prevent the script from being moved to the end of the page, add the data-no-defer microformat"
      - "then surround the code with the following tags: {literal}...{/literal}"
      - "doesn't depend on the language selected by the customer"
  - url: https://docs.cs-cart.com/latest/user_guide/look_and_feel/layouts/layout_pages/layout_page_attributes.html
    quotes:
      - "To configure a layout page, select it in Website → Themes → Layouts and click the gear icon next to its name."
      - "This HTML code will be put between <head></head> tags."
  - url: https://docs.cs-cart.com/latest/developer_guide/addons/hooking/tpl_hooks.html
    quotes:
      - "Customer area: design/themes/[theme name]/templates/addons/[addon id]/hooks/[template name]/[hook name].[pre|post|override].tpl"
  - url: https://docs.cs-cart.com/latest/user_guide/addons/my_changes/index.html
    quotes:
      - "the changes are applied as a separate add-on"
      - "This considerably simplifies the upgrade process."
  - url: https://forum.cs-cart.com/t/how-to-add-a-live-chat-widget-before-the-body-tag/59956
    quotes:
      - "There is a special index:head_scripts hook for such scripts"
      - "Just do not forget to add data-no-defer parameter"
  - url: https://docs.cs-cart.com/latest/developer_guide/getting_started/cache_clearing.html
    quotes:
      - "If you try to use a new hook (for example, you add it to the init.php of an addon), clear the cache manually."
      - "cc—clear registry and miscellaneous cache"
      - "ctpl—clear template cache"
  - url: https://docs.cs-cart.com/latest/developer_guide/addons/compatibility/adapting_4143_to_4151.html
    quotes:
      - "Extend the gdpr/klaro_config.php schema."
      - "Marketing cookies — marketing"
      - "Performance cookies — performance"
      - "Enable the JS script that will set the cookie."
      - "type=\"text/plain\" data-type=\"application/javascript\" data-src=\"src\" data-name=\"cookie_name\""
      - "Add the required language variables to the scripts.post.tpl"
  - url: https://docs.cs-cart.com/latest/developer_guide/core/schemes.html
    quotes:
      - "And add the .post suffix to a file name."
      - "app/addons/seo/schemas/permissions/admin.post.php"
  - url: https://docs.cs-cart.com/latest/user_guide/addons/full_page_cache/technical_info.html
    quotes:
      - "Cached data can be used for handling requests of similar types."
      - "requests from these users will not involve caching"
  - url: https://docs.cs-cart.com/latest/user_guide/addons/gdpr/compliance.html
    quotes:
      - "Explicit—visitors can choose which services may use cookies."
      - "Visitors can change permissions for services integrated with the consent mechanism."
  - url: https://docs.cs-cart.com/latest/user_guide/addons/gdpr/index.html
    quotes:
      - "New international installations use explicit cookie consent by default."
order: 1
---

Use the layout page setting for ordinary head code. It needs no file access. Use a template hook when the script has to print store data, or when you want it kept with your other code changes.

## Every page, from the admin panel

1. Go to **Website → Themes → Layouts**, select the default layout page, and click the gear icon next to its name.[^2]
2. Paste the code into **Custom HTML code**. CS-Cart prints it inside `<head>`.[^2]
3. Tick **Copy to other locations**, so that the other layout pages get it too.[^1]
4. Save, then open a product page, the cart and the checkout to check it.

```html
<script data-no-defer async src="https://example.com/tag.js"></script>
```

Without the copy option, the code runs only on pages that use the default layout page.[^1] If you add a layout page later, check whether it has the code.

CS-Cart moves scripts to the end of the page. The `data-no-defer` attribute keeps a script where you put it.[^1] Use it for anything that has to run early, such as a tag manager, a consent default or an A/B test. A chat widget can usually wait.

## One page type, or the body

For one page type, use the same field on that layout page. For something visible, add a block of the type **HTML block**:[^1]

- Set **Settings → Appearance → Default WYSIWYG editor** to **Do not use** first. The visual editors can strip code.
- A block in the default footer does not reach the checkout, which has only its own content by default. Add it there separately.
- Block content is stored per language. When you edit it, tick **Apply to all languages**, or the change shows up in one language only. The head field has no such split.
- **HTML block with Smarty support** can read store data. Wrap JavaScript that contains braces in `{literal}`.

A script that vanishes when a staff member saves is probably a [permission problem](doc:cs-cart/troubleshoot/common-problems#a-script-disappears-when-you-save).

## A template hook

The **My Changes** add-on keeps your code apart from the core, which makes upgrades simpler.[^4] Enable it, then create this file with your theme's folder in place of `[theme]`:[^3]

```
design/themes/[theme]/templates/addons/my_changes/hooks/index/head_scripts.post.tpl
```

```smarty
{literal}
<script data-no-defer async src="https://example.com/tag.js"></script>
{/literal}
```

It attaches to the `index:head_scripts` hook, which a developer on CS-Cart's forum recommends over editing `index.tpl`.[^5] We did not find this hook in the official documentation, so check that your theme's `index.tpl` contains it. If it does not, nothing is printed and no error appears.

Then clear the cache by hand. Automatic rebuilding does not pick up new hooks.[^6] CS-Cart does not say which of its caches holds them, so add both `?cc` and `?ctpl` to an admin address.

With the [full-page cache](doc:cs-cart/troubleshoot/slow-loading#cache-whole-pages), visitors share a stored copy of the page, but signed-in customers bypass it.[^9] Do not print a visitor's own data in the head, and test while signed out.

## Wait for consent

The cookie notice controls only services that are integrated with it,[^10] so a script you paste in runs whatever the visitor chose. If **Cookie consent** is set to **Explicit**, the default in new international installations,[^11] register the script as a service and let the notice start it:

1. Create `app/addons/my_changes/schemas/gdpr/klaro_config.post.php`. This extends the add-on's own list.[^7][^8]

   ```php
   <?php
   $schema['services']['example_tag'] = [
       'purposes' => ['marketing'],
       'name' => 'example_tag',
       'translations' => [
           'zz' => [
               'title' => 'example_tag_title',
               'description' => 'example_tag_description',
           ],
       ],
       'required' => false,
       'default' => false,
   ];
   return $schema;
   ```

2. Add the two language variables and pass them to JavaScript in a `scripts.post.tpl` hook, as CS-Cart's guide shows.[^7]
3. Write the script tag so that the browser ignores it until the visitor agrees:[^7]

   ```html
   <script type="text/plain" data-type="application/javascript"
           data-src="https://example.com/tag.js" data-name="example_tag"></script>
   ```

The purposes are `strictly_necessary`, `performance`, `functional` and `marketing`.[^7] We assembled this from the documentation and have not run it on a store. Check in the network panel that nothing loads before the choice.
