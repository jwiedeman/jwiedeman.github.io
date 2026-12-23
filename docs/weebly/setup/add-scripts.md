---
title: Add scripts and tags
summary: Use Header Code or Footer Code under Settings → SEO for the whole site, then publish. Third-party guides say this needs a paid plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://squareup.com/help/us/en/article/7338-site-settings-settings-tab
    quotes:
      - "open the site editor and click Settings at the top"
      - "Footer and Header Code - Use these fields to add a code when you need to verify your site with search engines or add Google Analytics tracking."
  - url: https://cookiechimp.com/docs/installation/weebly
    quotes:
      - "Paste the CookieChimp snippet there. Header Code is injected globally into <head>."
      - "Header Code is available on Weebly's paid plans. The free plan does not allow third-party script injection."
      - "CookieChimp will appear on storefront and checkout pages."
  - url: https://swetrix.com/docs/weebly-integration
    quotes:
      - "The free plan does not support custom header/footer code injection."
      - "The tracking script only runs on your published site."
  - url: https://squareup.com/help/us/en/article/7366-publish-your-weebly-site
    quotes:
      - "Whenever you make any changes to and want those changes to appear on your live site, click the Publish button."
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/troubleshooting-ssl-issues
    quotes:
      - "Each page has its own header and footer fields that you can access by clicking the page name and then SEO Settings."
  - url: https://squareup.com/help/us/en/article/7262-manage-blog-settings
    quotes:
      - "directly under Settings > Blogs in the site editor"
      - "There are also spots to add code to the header and footer of each blog post"
  - url: https://squareup.com/help/us/en/article/7341-create-widgets-embed-code-and-add-external-content
    quotes:
      - "click inside the Embed Code element and select Edit Custom HTML"
      - "there are some types of code that will not display anything in the editor"
  - url: https://www.weebly.com/pricing
    quotes:
      - "Add 3rd party embed code"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/add-a-cookie-banner-to-your-website
    quotes:
      - "go to __Settings__ > __General__ > __Cookie Banner__"
      - "Note that it might take up to 24 hours to see the banner."
      - "placed as the first element in the header area of your website"
  - url: https://squareup.com/help/us/en/article/6957-add-custom-tracking-code-to-your-website
    quotes:
      - "Sign in to Square Dashboard and go to Channels > Square Online."
      - "Select Settings > Tracking Tools."
      - "To place the code in the header, select head. To place the code in the footer, select End of body."
order: 1
---

1. Open the site editor, click **Settings** at the top and choose **SEO**.[^1]
2. Paste the code in **Header Code**, which goes into the `<head>` of every page,[^2] or in **Footer Code**:

   ```html
   <script async src="https://example.com/tag.js"></script>
   ```

3. Save, then click **Publish**. The live site does not change until you do.[^4]

## Plans

Two vendors that install this way, CookieChimp and Swetrix, say the free plan has no header and footer code.[^2][^3] Weebly's own help does not mention the limit. Its price page lists only "Add 3rd party embed code", and lists it for every plan, including Free.[^8] That appears to mean the Embed Code element below. If the two fields are missing, suspect the plan first.

## Which field to use

| Where the code should run | Field |
|---|---|
| Every page | **Settings → SEO**, Header Code or Footer Code[^1] |
| One page | **Pages**, the page's name, then **SEO Settings**. Each page has its own header and footer fields[^5] |
| Blog posts | The post header and footer fields under **Settings → Blog**[^6] |
| One spot on one page | An **Embed Code** element. Click it and choose **Edit Custom HTML**. Some code shows nothing in the editor[^7] |
| Consent banner | **Settings → General → Cookie Banner**[^9] |

The last field is for a banner from a consent service such as Cookiebot. Weebly says the code belongs first in the header, and that a new banner can take up to 24 hours to appear.[^9] Do not assume that a banner holds back your other tags. Set that up in the consent service, as [cookie consent](doc:concepts/consent-and-privacy/cookie-consent) explains.

CookieChimp says code in Header Code also runs on store and checkout pages.[^2] Weebly does not document this, so place a test order before you rely on it for purchase tracking.

## Square Online is a different product

A site built in Square Online has other menus: Square Dashboard → **Channels → Square Online → Settings → Tracking Tools → Add new code**, with a choice of **head** or **End of body**.[^10] A move there starts a new site, so list your Weebly code fields first and add each one again.

## Check that it works

Look at the published address, not the editor. Swetrix says its script runs only on the published site.[^3] Open it in a private window, find `tag.js` in the Network panel, then repeat on a second page and on a blog post. If nothing shows up, see [events not firing](doc:weebly/troubleshoot/events-not-firing).
