---
title: Common problems
summary: Tags that vanish, pages that look fine only to you, and settings that take a Voog site offline.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.voog.com/support/stats-and-maintenance/cookies-notification
    quotes:
      - 'As anything written in the header and external statistics code blocks are run only in logged out view'
  - url: https://www.voog.com/developers/markup/basic-examples/common-page
    quotes:
      - 'should almost always be present in all page layouts: site.stats_header, sitejs_include and site.analytics.'
  - url: https://www.voog.com/developers/markup/basic-examples/blog-article
    quotes:
      - '{% stylesheet_link "style.css" %} {{ blog.rss_link }} </head>'
      - '<title>{{ page.title }} - {{ article.title }}</title>'
      - '<a href="{{ blog.rss_url }}">Subscribe to RSS feed</a> {% sitejs_include %} </body>'
  - url: https://www.voog.com/developers/markup
    quotes:
      - 'If this layout is missing, then a system default Auto-generated product layout is used.'
      - 'this means the page object refers to the listing page, not the article itself.'
      - 'If this layout is missing, then a system default Error 404 layout is used.'
      - 'output elements are being used to render variables and properties of objects to HTML'
      - 'Scripts - for javascripts (.js files). These files are all available from path /javascripts.'
  - url: https://www.voog.com/support/your-subscriptions/cancelling-your-subscriptions
    quotes:
      - "When your website's subscription expires, the public view will be closed. You can always access it by logging in"
      - 'you can do so in the Settings > Billing menu'
  - url: https://www.voog.com/support/your-website-addresses/ssl-certificate
    quotes:
      - 'Make sure the SSL certificate is activated before you force SSL.'
      - 'Otherwise, you lose access to your website.'
      - 'from the Settings > Domains > SSL certificates view'
  - url: https://www.voog.com/support/seo/seo-optimization-in-voog
    quotes:
      - "Note that redirects don't work in edit mode"
      - 'By default, the setting is off, and automatically generated product page links are not added to the sitemap.'
      - 'SEO > Sitemap > Show automatically generated product pages in the sitemap'
      - 'The product is in Live status.'
  - url: https://www.voog.com/support/all-about-languages/choosing-the-default-language-for-your-visitors
    quotes:
      - "it will automatically detect your visitor's language based on their browser settings or location."
      - 'go to Content > Structure and select the preferred language'
      - 'click the Language settings button, then set the value of the What language visitor see? field to Always this language.'
  - url: https://www.voog.com/support/your-websites-design/voog-design-editor
    quotes:
      - 'rolling back to a standard design will result in removing customizations such as social media widgets, stylesheet changes etc. from your design.'
  - url: https://raw.githubusercontent.com/Voog/design-boilerplate/master/components/html-head.tpl
    quotes:
      - 'content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"'
  - url: https://www.voog.com/developers/kit
    quotes:
      - 'kit pull downloads all files from the site provided'
order: 1
---

Log out before you investigate anything. Several of these faults exist only in one of the two views, because Voog treats a logged-in editor differently from a visitor.

## A tag is missing from every page

If you are logged in, this is normal: Voog runs the header and tracking code only in the logged-out view.[^1] Look again in a private window. If it is still missing, check whether a custom layout has lost the tags that print it. [Add scripts and tags](doc:voog/setup/add-scripts#if-nothing-appears) has the lines to restore.

## Tags are missing on one type of page

Each layout has to print the code from the site settings itself. Voog says `site.stats_header` and `site.analytics` belong in nearly all of them,[^2] but its own sample for a blog article contains neither.[^3] A layout copied from that sample prints none of that code.

Check the layouts for blog lists, blog articles, products and error pages one by one. If the design has no layout for product pages or the 404 page, Voog uses a built-in one,[^4] so look at the source of a real product page and a made-up address too.

## Every blog article reports the same page title

In a blog article layout, `page` means the blog's listing page, not the article.[^4] A data layer that prints `{{ page.title }}` therefore sends the name of the blog for every post. Use `article.title` there.[^3]

## A script breaks when moved into a layout

Voog's template language reads `{{ }}` as a value to print.[^4] A script that contains double braces, as many JavaScript templates do, is changed before it reaches the browser. Put a space between the braces where the script allows it, or move the code to a `.js` file. A design's own script files are served from `/javascripts`.[^4]

## Visitors cannot open the site, but you can

When the subscription expires, Voog closes the public view and still lets you in when you log in.[^5] Check **Settings > Billing** first.

If the site stopped loading right after someone turned on **Force SSL**, the certificate was probably not active. Voog warns that this locks you out.[^6] Add the certificate under **Settings > Domains > SSL certificates**, confirm that the `https://` address opens, and only then force it.[^6]

## A redirect does nothing

Redirects do not work in edit mode.[^7] Test them logged out.

## Product pages are missing from Google

Automatically generated product pages are left out of the sitemap by default. Turn on **Show automatically generated product pages in the sitemap** under **SEO > Sitemap**. The store must be active and the product Live.[^7]

## The site opens in the wrong language

A site with several languages picks one from the visitor's browser settings or location.[^8] Two people testing the same address can therefore see different pages. To fix one language, open **Content > Structure**, select that language, click **Language settings** and set the field for what visitors see to **Always this language**.[^8]

## Phone visitors cannot zoom

Voog's boilerplate design ships with a viewport tag that says `maximum-scale=1, user-scalable=no`,[^10] and a site built from it keeps that line until someone edits it. In a customized design, delete those two settings from the `html-head` component. [Zoom restrictions](doc:concepts/accessibility/viewport-zoom) explains who they hurt.

## Custom design work disappeared

Switching from a customized design back to a standard one removes your changes to code and styles.[^9] Before anyone does that, save a copy with Voog's command-line kit: `kit pull` downloads the site's design files.[^11]
