---
title: Add scripts and tags
summary: ExpressionEngine has no tracking code field. Put the script in the layout template, or in a template variable that the layout prints.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.expressionengine.com/latest/templates/layouts.html
  - https://docs.expressionengine.com/latest/templates/partials.html
  - https://docs.expressionengine.com/latest/templates/variable.html
  - https://docs.expressionengine.com/latest/templates/engine.html
  - https://docs.expressionengine.com/latest/control-panel/template-manager.html
  - https://docs.expressionengine.com/latest/development/extension-hooks/global/template.html
order: 1
---

You write the whole HTML page yourself in ExpressionEngine, so you decide where a script goes. Put it in one place that every page uses.

## Every page

Most sites have a **layout**: a template with `<html>` and `{layout:contents}`. Find it by opening a page template and reading the `{layout="group/template"}` tag at the top. Edit that layout:

```html
<head>
  <script async src="https://example.com/tag.js"></script>
</head>
<body>
  {layout:contents}
</body>
```

Older sites may use an embedded or included header template instead. If neither exists, each template has its own `<head>` and needs the script separately.

## Let others change the code

Create a **template variable** under **Developer → Templates → Template Variables**, for example `site_tags`, and print it in the layout with `{site_tags}`. The code can then be changed without touching the template.

Use a variable and not a **template partial** for this:

| | Parsed | Use for |
|---|---|---|
| Template partial | Early. Its tags and variables are run. | Pieces of template code |
| Template variable | At the end. Its content is printed as it is. | Static text and scripts |

JavaScript uses curly braces, and so does ExpressionEngine. Code that is parsed early can be changed if something inside braces matches a tag or variable name. If a script comes out damaged, move it to a variable or an external file.

## One page or section

Pass a value from the page template and test for it in the layout:

```html
{!-- page template --}
{layout="site/_html-layout" load_tag="yes"}
```

```html
{!-- layout --}
{if layout:load_tag == 'yes'}
  <script async src="https://example.com/tag.js"></script>
{/if}
```

## Leave out staff

```html
{if logged_out}
  <script async src="https://example.com/tag.js"></script>
{/if}
```

This also leaves out members who log in to the public site.

## From an add-on

The `template_post_parse` hook can add a script to every page. It runs for embedded and partial templates too, so stop early when `$is_partial` is true, or the script is added several times. Prefer the layout; code in a hook is easy to forget.

## Caching and plans

- Template caching is set per template. A cached template gives everyone the same HTML until the refresh interval ends, so do not print member details into a script there.
- After editing, clear the caches in the control panel.
- ExpressionEngine is free and self-hosted, so there are no plan limits. You need a role that may edit templates.

Pages reload fully on navigation.

## Check that it works

View the source in a private window and search for the script's domain. Check one page of each type, because an old section may use another layout.
