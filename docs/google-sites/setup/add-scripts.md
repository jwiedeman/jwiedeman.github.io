---
title: Add scripts and tags
summary: "You cannot add code to a Google Sites page itself; the only option is an embed, which runs in its own frame."
status: imported
sources:
  - https://support.google.com/sites/answer/90569
  - https://support.google.com/sites/answer/97459
order: 1
---

Google Sites has no field for head or body code, no theme files and no plugins.

## What you can do

**Insert > Embed** accepts HTML, CSS and JavaScript. The result is shown in a frame on that one page.

```html
<script async src="https://example.com/tag.js"></script>
```

This works for things that live in a box, such as a calculator or a booking form.

It does not work for tags that need to watch the page. A script in the frame sees the frame's own address, title and clicks. It cannot see the visitor's page, scroll depth or links, and it has to be added to every page by hand. An advertising pixel in an embed therefore reports visits to the wrong address.

Never put an API secret in an embed. Anyone who opens the page can read it.

## What you cannot do

- Install a tag manager, an advertising pixel or a cookie consent tool for the whole site.
- Set response headers such as Content-Security-Policy.

Google Analytics is the exception, because it has a setting of its own: see [Google Analytics on Google Sites](doc:google-sites/with/google-analytics).

If a tag is a requirement, send visitors to a landing page on a platform that allows it, or move the site.

## Check that it is live

Publish, then open the public address while signed out, and use the embed as a visitor would.
