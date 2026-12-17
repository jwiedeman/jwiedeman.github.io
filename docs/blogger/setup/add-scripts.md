---
title: Add scripts and tags
summary: "Edit the theme HTML for code in the head, or add an HTML/JavaScript gadget for code in the body."
status: imported
sources:
  - https://support.google.com/blogger/answer/176245
  - https://support.google.com/blogger/answer/46995
order: 1
---

## In the head, on every page

1. In the left menu, click **Theme**.
2. Under **My theme**, open the **More** menu and choose **Edit HTML**.
3. Paste the script before `</head>` and save.

```xml
<script async='async' src='https://example.com/tag.js'></script>
```

The theme is XML, which is stricter than HTML:

- Every attribute needs a value, so write `async='async'`.
- Write `&` as `&amp;` in addresses.
- Wrap inline JavaScript in `//<![CDATA[` and `//]]>`. Otherwise characters such as `<` and `&&` make the XML invalid.

Copy the whole theme into a text file before you edit it. Your edits belong to that theme, so switching themes loses them.

## In the body

Click **Layout**, then **Add a Gadget**, and choose **HTML/JavaScript**. The code runs where the gadget sits. Use this for widgets, or if you do not want to touch the theme.

## Some pages only

```xml
<b:if cond='data:blog.pageType == "item"'>
  <script async='async' src='https://example.com/tag.js'></script>
</b:if>
```

`item` is a post. See the [theme data tags](doc:blogger#theme-data-tags) for other values.

## Check that it is live

Open the blog in a private window and search the source for the script's address. The theme applies to all posts at once, including old ones.

Google Analytics has its own setting and needs no code: see [Google Analytics on Blogger](doc:blogger/with/google-analytics).
