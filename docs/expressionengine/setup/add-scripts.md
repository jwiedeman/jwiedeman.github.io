---
title: Add scripts and tags
summary: "ExpressionEngine has no tracking code field. Put the script in the layout template, or in a template variable that the layout prints."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.expressionengine.com/latest/templates/layouts.html
    quotes:
      - "A layout can be thought of as a wrapping template or a reverse embed."
      - "The most common usage for layouts is to provide the skeleton structure of your site."
      - "you must now specify a location where the template contents will be shown using the layout:contents tag"
      - "In your layout this will be available as a {layout:login_required} variable"
      - "The layout tag must come before any module or plugin tags."
  - url: https://docs.expressionengine.com/latest/templates/variable.html
    quotes:
      - "Developer --> Templates --> Template Variables"
      - "Template variables are one of the last tags on the template that are parsed"
      - "Template partials are one of the first tags parsed"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Service/Template/Variables/StandardGlobals.php
    quotes:
      - "Add in User-defined Global Variables first so that"
      - "they can use other standard globals"
      - "'version' => APP_VER,"
  - url: https://docs.expressionengine.com/latest/templates/globals/scripts.html
    quotes:
      - "ExpressionEngine Tags and PHP inside the Template will not be parsed."
      - "{script='template_group/js_template'}"
  - url: https://docs.expressionengine.com/latest/templates/globals/consent.html
    quotes:
      - "{if consent:ee:cookies_performance}"
      - "These cookies are the type that help a web site measure performance and metrics."
      - "These cookies are often referred to as “marketing” or “advertising” cookies."
      - "All Consent variables are boolean values"
  - url: https://docs.expressionengine.com/latest/templates/variable-modifiers.html
    quotes:
      - "Encode the content for JSON output."
      - "Whether the output is automatically enclosed in quotes"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Service/Formatter/Formats/Text.php
    quotes:
      - "$this->attributeEscape($double_encode); $this->content = json_encode($this->content, $json_options);"
  - url: https://docs.expressionengine.com/latest/templates/engine.html
    quotes:
      - "If present, get cached template, then skip to the second conditionals parsing stage"
      - "Write template to cache file"
      - "Process template layouts {layout=}"
      - "Parse conditional tags"
  - url: https://docs.expressionengine.com/latest/control-panel/template-manager.html
    quotes:
      - "This determines whether or not Template Caching is enabled for the Template."
  - url: https://docs.expressionengine.com/latest/development/extension-hooks/global/template.html
    quotes:
      - "Modify template after tag parsing"
      - "TRUE if the current template is an embed or a layout"
      - "The adjusted $final_template"
  - url: https://docs.expressionengine.com/latest/templates/globals/single-variables.html
    quotes:
      - "{if logged_in_primary_role_id == 1}"
  - url: https://docs.expressionengine.com/latest/add-ons/consent.html
    quotes:
      - "The Consent module allows you to build tools to allow visitors to manage their consent."
      - "{exp:consent:form consent='ee:cookies_functionality'}"
      - "must be enabled before any restrictions on will take effect"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Service/Consent/Consent.php
    quotes:
      - "public function hasGranted($request_ref)"
      - "return (isset($this->cookie[$rid]) && $this->cookie[$rid]['has_granted'] === true);"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/legacy/core/Input.php
    quotes:
      - "// only worry about it if consent is required if (bool_config_item('require_cookie_consent') !== true) { return true; }"
order: 1
---

You write the whole HTML page yourself in ExpressionEngine, so you decide where a script goes. Put it in one place that every page uses.

## Every page

Look for a **layout**: a template that wraps the others and prints them at `{layout:contents}`. Its most common use is the shared page skeleton.[^1] To find it, open a page template under **Developer → Templates** and read the `{layout="group/template"}` tag at the top. Edit that layout:

```html
<head>
  <script async src="https://example.com/tag.js"></script>
</head>
<body>
  {layout:contents}
</body>
```

Older sites may use an embedded header template instead. If there is neither, each template has its own `<head>` and needs the script separately.

## Let others change the code

Create a template variable under **Developer → Templates → Template Variables**, for example `site_tags`, and print it in the layout with `{site_tags}`. People can then change the code without touching the template, given [the right permission](doc:expressionengine/admin/roles#let-someone-manage-tags).

Do not use a **template partial** for this. A partial is read first, so everything inside it goes through the full template parser. A variable is read near the end.[^2]

Even a variable is not left entirely alone. Built-in names in braces are replaced after it is printed, so `{version}` in your JavaScript becomes the ExpressionEngine version number.[^3] To avoid that, put longer code in an external file, or in a template of type JavaScript that you load with `{script='group/name'}`. Files loaded that way are sent as they are.[^4] [Script comes out broken](doc:expressionengine/troubleshoot/common-problems#script-comes-out-broken) shows what else can go wrong.

## One page or section

Pass a value from the page template and test for it in the layout. The `{layout}` tag must come before any add-on or channel tag.[^1]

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

## Wait for consent

ExpressionEngine has a built-in Consent module, and templates can test what the visitor agreed to:

```html
{if consent:ee:cookies_performance}
  <script async src="https://example.com/analytics.js"></script>
{/if}
```

Use `ee:cookies_performance` for analytics and `ee:cookies_targeting` for advertising.[^5] You still have to build the form that asks, with `{exp:consent:form}`.[^12]

The setting **Require user consent to set cookies?** under **Settings → Security & Privacy** is a separate matter. It holds back cookies set through ExpressionEngine by the system and its add-ons,[^14] and does nothing to your scripts. The template test reads only the visitor's stored answer, so it works with the setting on or off.[^13] That is our reading of the 7.6.0 code. The test runs on the server, so the script first appears on the page load after the visitor agrees.

## Pass page values to a script

Inside a `{exp:channel:entries}` tag, print fields with the `:json` modifier. It escapes the value and adds the quotation marks:[^6]

```html
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({ entry_title: {title:json} });
</script>
```

Without it, one quotation mark in a title breaks the script. The modifier also applies HTML escaping first, so an ampersand reaches your reports as `&amp;`.[^7]

## Leave out staff

```html
{if logged_in_primary_role_id != 1}
  <script async src="https://example.com/tag.js"></script>
{/if}
```

Role 1 is Super Admin.[^11] To leave out everyone who is logged in, including public members, use `{if logged_out}`.

## Do not cache the template that holds these tests

Caching is set for each template separately.[^9] Tests like the ones above are worked out before the page is saved to the cache, so the first visitor's result can be served to everyone. The layout is processed after the cached page is fetched.[^8] Cache the page templates if you like, and leave caching off in the layout that holds the scripts.

## From an add-on

The `template_post_parse` hook lets an add-on change every page after its tags are parsed. It also runs for embeds and layouts, so the code must return the text unchanged when `$is_partial` is true, or the script is added several times.[^10] Prefer the layout. Code in a hook is easy to forget.

## Check that it works

View the source in a private window and search for the script's domain. Logged-in staff can [get a different copy](doc:expressionengine/troubleshoot/common-problems#you-see-the-change-and-visitors-do-not). Check one page of each type, because an old section may use another layout.

The code samples on this page follow the documentation and were not run on a live site.
