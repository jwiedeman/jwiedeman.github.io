---
title: Blogger
summary: Google's free hosted blogging service, customized through a single XML theme file.
status: imported
---

Blogger is a free hosted blogging service. It launched in 1999, and Google bought it in 2003. Blogs live on a `blogspot.com` address or a custom domain.

The whole design is one XML theme file. It has sections, the sections contain gadgets (called widgets in the theme code), and `data:` tags print values such as the post title. There are no plugins, no server access and no store.

It suits a simple blog that should cost nothing and need no upkeep. Choose something else if you need plugins, an editorial workflow, or a design that non-developers can change safely.

To add scripts, see [add scripts and tags](doc:blogger/setup/add-scripts).

## Theme data tags

Blogger exposes server-rendered data through template variables. These are available inside the XML template and render as plain text in the HTML output:

| Variable | Description |
|----------|-------------|
| `<data:blog.url/>` | Current page URL |
| `<data:blog.title/>` | Blog title |
| `<data:blog.homepageUrl/>` | Blog home URL |
| `<data:blog.pageType/>` | Page type: `index`, `item`, `static_page`, `archive`, `error_page` |
| `<data:post.title/>` | Current post title (on post pages) |
| `<data:post.url/>` | Current post URL |
| `<data:post.id/>` | Post ID |
| `<data:post.labels/>` | Post labels/tags (array) |
| `<data:post.author/>` | Post author name |
| `<data:post.timestampISO8601/>` | Post publish date in ISO format |

## Common Issues

**XML parsing errors from unescaped JavaScript** -- All JavaScript in Blogger templates must be wrapped in `<![CDATA[ ... ]]>` blocks. Angle brackets (`<`, `>`) in JavaScript comparisons will break XML parsing. A `data:` tag inside a CDATA block is treated as plain text and is not replaced, so print its value into an HTML attribute and read it from there.

**Gadget script loading order** -- HTML/JavaScript gadgets render in DOM order based on their position in the Layout editor. If your tracking script depends on the data layer being populated first, ensure the data layer gadget appears above the tracking script gadget.

**Duplicate pageviews from the built-in Google Analytics setting** -- If you use both the native Google Analytics field and a GTM container with GA configured, you will get duplicate pageviews. Disable the built-in GA when using GTM.

**Template data variables empty on non-post pages** -- Variables like `<data:post.title/>` and `<data:post.id/>` are only populated on individual post pages (`pageType == "item"`). On the homepage, archive, and static pages, these render as empty strings. Always use conditional `<b:if>` blocks.

**AdSense interaction tracking** -- Blogger integrates natively with Google AdSense, but there is no direct way to track ad click events in the data layer. AdSense operates in a cross-origin iframe, so JavaScript event listeners on the host page cannot detect clicks inside the ad frame.

**Mobile theme vs desktop theme** -- Older Blogger templates had a separate mobile theme. The mobile version may not include your custom template modifications. In Theme settings, ensure "Mobile" is set to "Desktop" or "Custom" to use a single template across devices.
