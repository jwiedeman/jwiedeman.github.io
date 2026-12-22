---
title: Slow loading
summary: About half of Weebly sites pass Google's loading test on phones. Start with what you added yourself, such as header backgrounds, apps, embeds and long blog pages.
status: proven
checked: 2026-12-22
sources:
  - url: https://almanac.httparchive.org/en/2025/cms
    quotes:
      - "Weebly was the only CMS to experience a slight decline, falling to 52%"
      - "1C-Bitrix and Weebly remain the lowest performers, both with scores of 71%"
      - "Duda leads with the highest performance, having 94% of its mobile sites meet the threshold"
  - url: https://squareup.com/help/us/en/article/7285-customize-your-backgrounds
    quotes:
      - "choose an image roughly 2,000 pixels wide and at least 1,000 pixels high"
      - "be sure that it's less than 1 GB in size"
      - "Backgrounds fill the entire width of the page and can be an image, a video (for Pro subscribers and up), or a solid color."
  - url: https://raw.githubusercontent.com/Weebly/base-css-theme/master/main_style.css
    quotes:
      - "background: url(images/$Color-background.jpg) center center / cover no-repeat;"
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - "The LCP element requires a CSS background image."
      - "In cases where the resource is only referenced from an external CSS or JavaScript file, the LCP resource should be preloaded with a high fetch priority"
  - url: https://squareup.com/help/us/en/article/7346-add-and-manage-apps
    quotes:
      - "Snippets add JavaScript that runs on every published page."
      - "the My Apps section of the Settings tab"
      - "Here you can remove or reconnect an app"
  - url: https://squareup.com/help/us/en/article/7267-start-a-blog
    quotes:
      - "You can choose how many posts will appear on a page at a time (from 1 - 25)"
  - url: https://squareup.com/help/us/en/article/7262-manage-blog-settings
    quotes:
      - "this defaults to 10, but can be changed"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/gdpr-faq
    quotes:
      - "All websites published after September 9, 2022 are using a new way to host fonts that follows the GDPR."
      - "simply republish your website from the site editor"
  - url: https://squareup.com/help/us/en/article/7284-create-a-flexible-header
    quotes:
      - "you can change the header type for any page from the Pages tab"
      - "The No Header page type, as the name implies, also doesn't include a header."
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/troubleshooting-ssl-issues
    quotes:
      - "Each page has its own header and footer fields that you can access by clicking the page name and then SEO Settings."
  - url: https://squareup.com/help/us/en/article/7249-adding-pictures-to-a-site
    quotes:
      - "Displays a group of photos as thumbnails in a grid"
      - "will display the full sized image in an overlay when someone clicks the image"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/weebly-website-builder-support-update
    quotes:
      - "for the best support experience and the most up-to-date features, we encourage you to build any new sites with Square Online"
order: 3
---

In the 2025 Web Almanac, 52% of Weebly sites had a good [LCP](doc:concepts/web-performance/lcp) on mobile. Weebly was the only CMS compared that slipped from the year before. The leader, Duda, had 94%. Weebly was also among the weakest for responsiveness, with 71% of sites passing.[^1]

We found no documented way to change the scripts Weebly itself adds. What you add is under your control, and it is best to start with the top of the page.

## The header background

If the header is the largest thing on the first screen, it sets the LCP. Weebly suggests a background image about 2,000 pixels wide and at least 1,000 high.[^2] That size is fine on a desktop, but it can be a heavy file on a phone.

- Shrink the file before you upload it. The [image guide](doc:concepts/web-performance/image-optimization) covers formats and quality.
- Avoid a video background at the top. They need a Pro plan, and Weebly accepts uploads of just under 1 GB,[^2] so nothing stops you from adding a very heavy one.
- On pages that do not need a banner, pick the **No Header** type in the **Pages** tab.[^9]

There is a second cost. Weebly's public Base theme sets the banner as a CSS background.[^3] A browser finds such an image late, because it must read the stylesheet first. Preloading helps.[^4] If PageSpeed Insights names the banner as the LCP element, add this to that page's own header field, under **Pages →** the page **→ SEO Settings**:[^10]

```html
<link rel="preload" as="image" fetchpriority="high" href="/uploads/your-banner.jpg">
```

Copy the exact address from the Network panel. A wrong one speeds up nothing and costs the visitor an extra request. We have not run this on a live Weebly site, so measure before and after. Change the line whenever you replace the image.

## Apps that load on every page

Some Weebly apps add JavaScript to every published page, even if you see their effect on only one.[^5] Remove those you no longer use under **Settings → My Apps**,[^5] then publish. For a chat bubble or popup you keep, compare a test with and without it to see what it costs.

The same goes for tags in the site-wide code fields. If a script serves one page, move it to that page's field.

## Long blog pages

A blog page shows 10 posts by default.[^7] With several photos in each, that is a lot to load. Choose a lower number in **Blog Settings**. The range is 1 to 25.[^6]

## Images further down

A gallery shows thumbnails and opens the full image on a click. A single picture with the lightbox on also has a full-size version behind it.[^11] We found nothing from Weebly on how far it compresses either one, so resize camera originals before you upload them.

## Sites not published since 2022

Weebly changed how it hosts fonts on 9 September 2022, for privacy reasons. A site last published before then keeps the old method until you publish it again.[^8] The change was not made for speed and may not alter your score, but it costs one click.

## When that is not enough

If the banner is small, the apps are gone and the page still fails, what remains belongs to Weebly. Square itself points people to Square Online for the most up-to-date features,[^12] so do not wait for a fix. Decide whether the site earns enough to be [built again elsewhere](doc:weebly#leaving).
