---
title: Add scripts and tags
summary: Paste code into the head field in Site Settings, or use a T123 block for one spot, then republish every page.
status: imported
sources:
  - https://help.tilda.cc/html
  - https://help.tilda.cc/tips/javascript
  - https://tilda.cc/en/answers/a/html-in-head-en/
order: 1
---

## Every page

1. Open **Site Settings > More > HTML code for the head section**.
2. Paste the code and save:

```html
<script async src="https://example.com/tag.js"></script>
```

3. **Republish all pages.** Tilda builds static pages when you publish. Saving the setting changes nothing on the live site, and a page you forget to republish keeps the old code.

## One page or one spot

- For one page's head, open **Page Settings > Additional > HTML code for the head section**, then publish that page.
- For code at a point in the page, add a **T123 (Embed HTML code)** block from **Block Library > Other**. Zero Block has an HTML element that works the same way.

T123 code goes in the body where the block sits. It shows as plain text in the editor and in preview, and runs only on the published page.

If your code looks for a button or form elsewhere on the page, wait until the page has loaded:

```html
<script>
  function exampleTagReady() {
    document.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { console.log(link.href); });
    });
  }
  if (document.readyState !== 'loading') exampleTagReady();
  else document.addEventListener('DOMContentLoaded', exampleTagReady);
</script>
```

## Limits

- There is no server-side code. PHP cannot run in a page.
- Tilda support does not help with code you add, and warns that Tilda updates can break it.
- Analytics tools with their own field in **Site Settings > Analytics** should use that field. Adding the same tool here as well counts visits twice.

We could not confirm which plans include custom code. Check Tilda's pricing page before you buy for this.

## Check that it works

Open the published address in a private window, not the preview, and look for `tag.js` in the page source. Check one page you did not edit, to be sure all pages were republished.
