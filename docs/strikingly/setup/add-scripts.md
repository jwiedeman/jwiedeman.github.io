---
title: Add scripts and tags
summary: "Custom code needs Pro or VIP and goes in Settings > Advanced > Custom Code. Without a connected domain it waits for a review before it runs."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.strikingly.com/pricing
    quotes:
      - 'Pro accounts have access to custom code'
      - 'Everything in the Pro plan'
  - url: https://www.strikingly.com/blog/posts/make-money-with-google-adsense-strikingly
    quotes:
      - 'go to the Settings section of your site editor, select Advanced, and then paste the AdSense code into the Custom Code box'
  - url: https://static-assets.strikinglycdn.com/webpack/1287.e71ffd214aab95e92d1c-site-bundle.js
    quotes:
      - 'Editing custom code (header and footer code) is only available for Pro users.'
      - "Custom code isn't available during trial."
      - 'Blog|Header Code'
      - 'Blog|Footer Code'
      - "For security reasons, since your site doesn't have a custom domain, your custom code must be reviewed by us before going live. [link:Connect a domain to skip this step.]"
      - 'your blog post with your custom HTML code will be reviewed by our system before going live'
      - 'If you disconnect your custom domain,[strong: for security reasons, your site will be unpublished.]'
      - 'Once it passes review, your site will be live again.'
      - 'Custom code only takes effect in live site and preview, not in the editor.'
      - "You have %{script} tags in header code; it's recommended that you put these in the footer."
      - 'You must use %{strkLink} to be able to use jQuery in custom code.'
  - url: https://static-assets.strikinglycdn.com/webpack/1946.93db1c5f1b58f929b8c9-site-bundle.js
    quotes:
      - 'Excludes Custom Code: Site Header, Site Footer, Blog Header, Blog Footer, Embed HTML.'
  - url: https://www.strikingly.com/content/blog/make-money-with-google-adsense/
    quotes:
      - 'click the “Add New Section” option. Select “App Store & HTML” and click “Edit”. From that menu, select “HTML”'
  - url: https://static-assets.strikinglycdn.com/webpack/5117.c37bc44e97e5fcbd3891-site-bundle.js
    quotes:
      - 'case"Page.didMount":if("function"==typeof e[1])return e[1]()'
      - 'an.run("Page.didReMount"),this._logPageView()'
  - url: https://www.strikingly.com/content/blog/cookie-notification/
    quotes:
      - 'If you included an “App Store & HTML” area on your website, those third-party cookies are outside our control'
order: 1
---

Custom code comes with the Pro and VIP plans,[^1] but not with a free trial of them.[^3] [Google Analytics](doc:strikingly/with/google-analytics) and the [Meta pixel](doc:strikingly/with/meta-ads) have fields of their own. Use those instead.

Strikingly's help center could not be read for this page. The rules below come from its blog and from the text messages in the code of its editor. That code also keeps messages from older versions, so trust the screen if it says something else.

## Connect a domain first

On a site without its own domain, Strikingly reviews your code before it goes live. The same applies to blog posts that contain custom HTML. Connecting a domain skips the review.[^3]

The reverse is easy to miss: if you disconnect the domain from a site that uses custom code, **the site is unpublished**. You have to publish it again and wait for the review.[^3]

## Every page

In the site editor, go to **[[fact:strikingly#custom_code_path]]**.[^2] There are two fields, header code and footer code.

```html
<script async src="https://example.com/tag.js"></script>
```

If you put a script in the header, the editor suggests moving it to the footer.[^3] Follow that for chat widgets and the like. Ignore it for a consent tool or a tag manager, which should load early.

Publish when you are done. Custom code runs in the preview and on the live site, never in the editor.[^3]

## The blog has separate fields

Strikingly counts five places for custom code: site header, site footer, blog header, blog footer and embedded HTML.[^4] The blog's own fields are labeled **Header Code** and **Footer Code**.[^3] If a tag works on the home page and is missing from posts, look there first.

## One place on a page

Click **Add New Section**, choose **App Store & HTML**, click **Edit** and pick **HTML**.[^5] The code appears where the section sits.

## jQuery needs a wrapper

The editor warns that jQuery in custom code only works through Strikingly's own hook.[^3] That hook is `_strk`, and a function given to it for `Page.didMount` runs once the page has been built:[^6]

```html
<script>
  _strk.push('Page.didMount', function () {
    $('.s-section h1').addClass('seen');
  });
</script>
```

We wrote this sample from Strikingly's code and did not run it on a live site. On a site with several pages, `Page.didMount` runs once, not on every switch between pages. Push the same function for `Page.didReMount` to run it again after each switch.[^6]

Plain JavaScript that only loads a tag does not need the hook. Code that looks for something on the page does.

## Consent

Strikingly says third-party cookies from an **App Store & HTML** section are outside its control.[^7] Assume that the [cookie notification](doc:strikingly/troubleshoot/events-not-firing#a-cookie-notification-is-holding-them-back) does not hold back any code you add yourself.

## Check that it is live

Open the published site in a private window and look for the script in the browser's Network tab. Then check one blog post.
