---
title: Add scripts and tags
summary: In Sitebuilder+, add site-wide snippets under Settings → Custom Code; Sitebuilder Classic has only an HTML widget.
status: reviewed
checked: 2026-12-16
sources:
  - https://helpcenter.yola.com/hc/en-us/articles/21532055568028-Adding-custom-code-to-your-site
  - https://helpcenter.yola.com/hc/en-us/articles/21532000519196-HTML-embed-block
  - https://helpcenter.yola.com/hc/en-us/articles/21532055632412-HTML-widget
  - https://helpcenter-classic.yola.com/hc/en-us/articles/21581659227548-Adding-HTML
  - https://helpcenter.yola.com/hc/en-us/articles/23537003551260-Rendering-custom-HTML-in-the-editor
  - https://www.yola.com/pricing
order: 1
---

Yola has two editors, and they handle code differently.

## Sitebuilder+

1. Click the menu button at the top left, then [[fact:yola#custom_code_path]].
2. Click **Add code** under **Inside `<head>`**, **After `<body>`** or **Before `</body>`**.
3. Name the snippet and paste the code:

   ```html
   <script async src="https://example.com/tag.js"></script>
   ```

4. Set **Rendering** to **Website only**.
5. Click **Submit**, then publish.

The other rendering choice, **Website & Editor**, also runs the code while you are editing. For a tracker, that records your own work as visits.

Custom code comes with the Business and Business Elite plans, according to the [pricing page](https://www.yola.com/pricing). Free and Personal do not have it.

### One page

Click **Pages** in the top bar, open the page's settings, and use its **Custom Code** tab. It has the same three positions.

### Inside the page

Use an **HTML embed** block, or the **HTML widget** inside a Custom block. Both need the same plans. Here too, a **Rendering** setting decides whether the code runs in the editor. If it freezes the editor, click **Pause** in the banner at the bottom.

## Sitebuilder Classic

Classic has no documented field for site-wide code. Drag an **HTML** widget from **Widgets → Popular** onto each page that needs the script. It runs in the body, and any page you forget has no tag. If the site uses the separate mobile version, also check **Display in Mobile** in the widget, or [phones do not get the code](doc:yola/troubleshoot/common-problems#a-snippet-works-on-desktop-but-not-on-phones).

## Check that it works

Open the published address in a private window and look for `tag.js` in the Network panel. Yola does not guarantee that third-party code will keep working after it updates the builder, so check again from time to time.
