---
title: Add scripts and tags
summary: "Custom code needs the Pro or VIP plan and goes in Settings > Advanced > Custom Code; blog posts have separate fields."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.strikingly.com/hc/en-us/articles/215046517-Add-Custom-Code-HTML-CSS-and-JavaScript
  - https://support.strikingly.com/hc/en-us/articles/115000104001-Custom-Code-for-Blog-Posts
  - https://support.strikingly.com/hc/en-us/articles/115000126241-Using-jQuery-in-Custom-Code-with-strk
  - https://support.strikingly.com/hc/en-us/articles/17871227158683-Premium-Pro-Features
  - https://support.strikingly.com/hc/en-us/articles/214364558-Edit-Site-After-Publishing
order: 1
---

Custom code is available on the Pro and VIP plans.

## Every page

In the site editor, go to **[[fact:strikingly#custom_code_path]]**:

| Field | Use for |
|---|---|
| **Header** | Code that must be inside `<head>` |
| **Footer** | Code that goes before `</body>`, such as chat widgets |

```html
<script async src="https://example.com/tag.js"></script>
```

Save, then publish. The live site does not change until you publish.

## Blog posts are separate

Code in the site settings does **not** run on blog posts. Add it again under **Settings > Blog > Blog Settings**, in **Header Code** and **Footer Code**. This is the first thing to check when a tag works on the home page and is missing from the blog.

## One place on a page

Choose **Add New Section > App Store & HTML > HTML** to embed a widget where the section sits.

## jQuery is not ready when your code runs

Strikingly delays jQuery, so code that uses `$` straight away fails. Wait for the page:

```html
<script>
  _strk.push('Page.didMount', function () {
    $('.s-section-1 h1').addClass('seen');
  });
</script>
```

This works in both the site and the blog fields. Plain JavaScript does not need it.

## Check that it is live

Publish, then open the live site in a private window and look for the script in the source. Check a blog post as well.

[Google Analytics](doc:strikingly/with/google-analytics) and the [Meta pixel](doc:strikingly/with/meta-ads) have their own settings. Use those instead of custom code.
