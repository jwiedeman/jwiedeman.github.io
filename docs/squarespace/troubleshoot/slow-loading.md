---
title: Slow loading
summary: You cannot tune the server, so page weight is what you control. Keep pages under 5 MB, images under 500 KB, fonts to two and third-party code to a minimum.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.squarespace.com/hc/en-us/articles/360022529371-Reducing-your-page-size-for-faster-loading
    quotes:
      - "You should aim for a page size of 5 MB or less. 1 MB is the safest size for cellular connections."
      - "Ensure there are no more than 60 blocks per page."
      - "Limit galleries to 50 images each."
      - "Keep images below 500 KB with a width of 1500px to 2500px."
      - "use blog excerpts to add teasers for each post"
      - "some tools can return false negatives"
      - "reduce the number of sections, especially sections with galleries"
      - "Click the Size column to sort the page content by size."
      - "If your site is on version 7.0 and your template supports it, enable Ajax loading."
      - "Embedded content like YouTube or Vimeo videos can increase load times"
  - url: https://support.squarespace.com/hc/en-us/articles/206542517-Formatting-images-for-display-on-the-web
    quotes:
      - "We create up to seven versions of every image you upload"
      - "When you upload an image, we convert it to WebP and display that version in your site content."
      - "Switch off the WebP image format toggle."
      - "You can upload narrower images to limit the largest size that displays on your site."
      - "You can’t change an image file after upload"
      - "images narrower than 1500px may look blurry"
  - url: https://support.squarespace.com/hc/en-us/articles/206545657-My-site-is-loading-slowly
    quotes:
      - "consider using no more than two fonts throughout your site"
      - "all of them must load behind the scenes before the page can appear in the browser"
      - "remove all custom code from your site, save it in a text document for safe keeping, then refresh the page"
      - "Too many URL redirects can cause page speed issues."
      - "These fonts are web-safe:"
  - url: https://almanac.httparchive.org/en/2025/cms
    quotes:
      - "Squarespace produces the heaviest websites by a significant margin, with a median weight of 3,974 KB on mobile"
      - "platforms such as Squarespace, 1C-Bitrix, and PrestaShop exhibit the lowest performance on mobile, with scores ranging between 30 and 32"
      - "Squarespace leads the group with an impressive 96% success rate"
      - "These lab scores are best read as context, not as a proxy for real-user experience."
  - url: https://support.squarespace.com/hc/en-us/articles/115000253288-Ajax-loading-in-version-7-0
    quotes:
      - "Ajax can also interfere with site analytics, logging hits on the first page only."
      - "Ajax is enabled by default for visitors."
  - url: https://support.squarespace.com/hc/en-us/articles/205815928-Ways-to-add-custom-code-to-your-site
    quotes:
      - "Squarespace doesn’t support server-side code"
order: 3
---

You have no access to the server,[^6] so the parts you control are images, blocks, fonts and added code. That is where the weight is. In the 2025 Web Almanac, Squarespace had the heaviest pages of the five large platforms compared, with a median of 3,974 KB on mobile.[^4]

## Do not panic over the Lighthouse score

The median Squarespace site scores between 30 and 32 out of 100 for mobile performance in Lighthouse. In the same report, 96% of Squarespace sites passed Google's test for responsiveness with real visitors, the best of the ten platforms compared. The authors warn against reading lab scores as a stand-in for real use.[^4] Squarespace also says that some speed tools give misleading results for its sites.[^1]

Judge by the field data at the top of PageSpeed Insights, if your site has enough visitors to show any. [LCP](doc:concepts/web-performance/lcp) explains the main loading measure.

## Find the weight

1. Log out, or open a private window.
2. Open Chrome's developer tools, click **Network** and load the page.
3. Read the total at the bottom, then click **Size** to sort.[^1]

Squarespace recommends 5 MB or less per page and calls 1 MB the safest size for mobile connections.[^1]

## Images

Squarespace makes up to seven sizes of each upload, from 100 to 2500 pixels wide, and shows them as WebP,[^2] so you do not have to convert files yourself. What you decide is the file you start from:

- Upload at 1500 to 2500 pixels wide and under 500 KB.[^1]
- The width you upload is the largest that can ever be shown.[^2] A photo that only appears small does not need 2500 pixels. Below 1500 it may look blurry in wide spots.[^2]
- You cannot swap the file behind an image. Export a smaller one and upload it again.[^2]
- If images arrive as JPEG or PNG, someone turned off **WebP image format** in the **Image settings** panel.[^2]

## Blocks and pages

Squarespace suggests these ceilings: 60 blocks on a page and 50 images in a gallery.[^1] On a blog landing page, show excerpts instead of whole posts. Spread embedded videos over several pages. On version 7.0, a stacked index page loads all its sections as one page, so cut sections there first.[^1]

## Fonts

Squarespace says that all the fonts you selected must load before the page appears, and advises no more than two.[^3] Each one you drop helps every page. Arial, Georgia, Verdana and other web-safe fonts are already on most devices.[^3]

## Your own code

Copy all custom code to a text file, remove it from the site and measure again.[^3] If the page is much faster, put the pieces back one at a time. Start with chat widgets, review widgets and old tags in a tag manager.

A long list in **URL Mappings** can also slow pages, so clear out redirects nobody needs.[^3]

## Ajax loading on version 7.0

Squarespace recommends Ajax loading for speed on the templates that have it, where it is on by default.[^1][^5] The price is that analytics may record only the first page of each visit.[^5] If you depend on your numbers, [turn it off](doc:squarespace/setup/add-scripts#page-loads).
