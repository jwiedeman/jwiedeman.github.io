---
title: Common problems
summary: "Changes that do not show, another member's name on the page, scripts broken by curly braces, and wrong addresses that still show a page. Suspect the cache and the parsing order first."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/legacy/libraries/Template.php
    quotes:
      - "return $this->convert_xml_declaration($cache_contents);"
      - "// Retrieve template file if necessary"
      - "// Remove whitespace from variables."
      - "// do not use cache with Pro editing if (ee('pro:Access')->hasDockPermission()) {"
      - "$added_globals = array_merge($added_globals, $this->getMemberVariables());"
      - "$vars['logged_in'] = (ee()->session->userdata['member_id'] != 0);"
      - "$vars['logged_in_' . $user_var] = ee()->session->userdata[$user_var];"
  - url: https://docs.expressionengine.com/latest/optimization/caching.html
    quotes:
      - "Updating a Template (clears all caches)"
      - "Running a Template Sync (clears all caches)"
      - "Enable this feature only if you do not use future entries, expiring entries, or random entries."
  - url: https://docs.expressionengine.com/latest/cli/built-in-commands/cache-clear.html
    quotes:
      - "php eecli.php cache:clear --type=all"
  - url: https://docs.expressionengine.com/latest/control-panel/utilities/data-operations.html
    quotes:
      - "Tools > Utilities > Cache Manager"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Service/Permission/Permission.php
    quotes:
      - "if ($this->has('can_access_cp') && $this->has('can_access_dock')) {"
  - url: https://docs.expressionengine.com/latest/templates/engine.html
    quotes:
      - "Member variables"
      - "Write template to cache file"
      - "Process embedded templates {embed=}"
      - "If present, get cached template, then skip to the second conditionals parsing stage"
  - url: https://docs.expressionengine.com/latest/troubleshooting/error-messages.html
    quotes:
      - "One common cause is whitespace in Javascript code that is causing the Javascript to be parsed as a conditional."
      - "Add whitespace around the curly bracket to fix the error"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Library/Parser/Conditional/Lexer.php
    quotes:
      - "$this->peekRegex('\\{(if(:elseif)?\\s)')"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Service/Template/Variables/StandardGlobals.php
    quotes:
      - "'lang' => ee()->config->item('xml_lang'),"
      - "'version' => APP_VER,"
      - "$this->variables[$val] = $replace;"
  - url: https://docs.expressionengine.com/latest/control-panel/settings/content-design.html
    quotes:
      - "If set to “no”, the new entry will not appear on your site until any cache expires."
      - "Settings > Content & Design"
  - url: https://docs.expressionengine.com/latest/control-panel/settings/template.html
    quotes:
      - "for legacy reasons, Strict URLs are disabled by default"
      - "ExpressionEngine only validates the first two segments of your URLs when determining whether to show a 404 page"
      - "Settings > Template Settings"
      - "Enabling Strict URLs requires that the first URL segment be a valid Template Group only, or a 404 page is shown."
  - url: https://docs.expressionengine.com/latest/channels/entries.html
    quotes:
      - "Normally, the channel tag will show something, even if the URL doesn’t point to a particular entry."
      - "If an ID is not found in the URL, the tag will not display any data."
  - url: https://docs.expressionengine.com/latest/templates/globals/single-variables.html
    quotes:
      - '{redirect="404"}'
  - url: https://docs.expressionengine.com/latest/msm/overview.html
    quotes:
      - "Each Site is has its own set of preferences, templates, and channels."
  - url: https://docs.expressionengine.com/latest/templates/partials.html
    quotes:
      - "make it available to all your MSM sites or this site only"
  - url: https://docs.expressionengine.com/latest/templates/overview.html
    quotes:
      - "_global_variables holds variables that are shared through all MSM sites"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/installer/controllers/wizard.php
    quotes:
      - "'strict_urls' => 'y',"
order: 1
---

Suspect two things first in ExpressionEngine: a cached copy of the page, and the fixed order in which template tags are read. Speed has [its own page](doc:expressionengine/troubleshoot/slow-loading).

## A template file was changed and the site did not

You edited a template file on the server or deployed it from a repository, and the page stays the same. If caching is on for that template, ExpressionEngine returns the saved copy before it looks at the file.[^1] Editing the template in the control panel clears all caches. Copying a file to the server does not appear among the events that do.[^2]

Clear the caches as the last step of every deployment:[^3]

```bash
php system/ee/eecli.php cache:clear --type=all
```

In the control panel, the same tool is under **Tools → Utilities → Cache Manager**.[^4]

## You see the change and visitors do not

While the front-end editing Dock is enabled, ExpressionEngine skips the template and tag caches for people who may use it.[^1] That means Super Admins, and roles with access to both the control panel and the front-end tools.[^5] You see a fresh page while the public gets the cached one. The same thing makes the site feel slow to staff and fast to visitors.

Test in a private window, then clear the caches.

## A page shows another member's name

A cached template holds values from whoever loaded it first. Variables that start with `logged_in_`, such as `{logged_in_screen_name}`, are filled in before the page is saved to the cache.[^1][^6] Tests such as `{if logged_in}` can be fixed the same way when a logged-in member triggers the save. The next visitor then gets that member's version. This is our reading of the 7.6.0 code, not a test on a live site.

Turn off caching for any template that contains them. If the rest of the page is heavy, move the personal part to an uncached layout or embed. Both are added after the cached page is fetched.[^6]

## Script comes out broken

ExpressionEngine and JavaScript both use curly braces. Three patterns cause damage:

| In your code | What happens |
|---|---|
| `{if (ready) …` | `{if` followed by a space is read as a template conditional.[^8] Without the space, as in most minified code, it is left alone |
| `{version}`, `{lang}`, `{email}` | Replaced by the built-in variable of that name.[^9] Short object syntax such as `const { email } = user` is a typical case, because spaces inside the braces are removed first[^1] |
| `{title}` inside a channel tag | Replaced by the entry's title |

The vendor's fix for the first is to add spaces around the brace: `{ if (ready)`.[^7] A better fix for all three is to move the code to an external `.js` file, which ExpressionEngine never reads.

## A new entry does not appear

Look at two settings under **Settings → Content & Design**:

- **Clear cache for new entries?** If this is off, new entries wait until the cache expires.[^10]
- **Cache dynamic channel queries?** Leave this off if entries are scheduled for the future, set to expire or shown in random order.[^2]

## Wrong addresses show a page instead of a 404

Look at **Enable strict URLs?** under **Settings → Template Settings**. When it is off, the first part of the address does not have to be a real template group. The 7.6.0 installer turns it on, but the documentation still lists it as off by default for legacy reasons, so check older sites.[^11][^17] Choose a **404 page** in the same place. ExpressionEngine checks only the first two parts of the address even then.[^11]

For entry pages, the channel tag normally shows something even if the address matches no entry. Add `require_entry="yes"` and redirect when nothing is found:[^12][^13]

```html
{exp:channel:entries channel="news" require_entry="yes"}
  {if no_results}{redirect="404"}{/if}
  <h1>{title}</h1>
{/exp:channel:entries}
```

Without this, search engines can index many addresses with the same content.

## One site in a group has no tracking

With the Multiple Site Manager, each site has its own templates.[^14] A script in the first site's layout is not in the others. Keep the code in a template variable or partial that is available to all sites, and print it in each layout.[^15][^16] If the sites need different tracking IDs, create a variable with the same name in each site instead.
