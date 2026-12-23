---
title: Slow loading (LCP)
summary: Check the bandwidth meter first, because Webnode can slow a site that is over its limit. Then fix background images, video and added scripts.
status: proven
checked: 2026-12-22
sources:
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000518975-bandwidth
    quotes:
      - "Your site may load more slowly, images may not appear in high resolution, or the site may be blocked if the limit is repeatedly exceeded."
      - "this is a monthly limit, which means that it will reset at the beginning of the next calendar month"
      - "You will see it in the Basic Overview section"
      - "Free websites and lower tier Premium Plans have limited bandwidth."
      - "average size of one website subpage (in MB) × average monthly website traffic × average page views per user"
      - "certain data is stored in the browser cache"
      - "Images and videos from the Webnode gallery often have a very high resolution to be usable on the background of the pages"
      - "especially on the background of the pages, where the original quality and size of the source file is preserved"
      - "Data is also transferred while you are working within the editor itself."
  - url: https://www.tooltester.com/en/reviews/webnode-review/
    quotes:
      - "Webnode limits the amount of data that you can send each month (1 GB, 3 GB & 10 GB) for the different plans (Limited, Mini & Standard)."
      - "there is a bandwidth limit (1 GB, 3 GB, 10 GB and unlimited)"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430751-how-to-change-the-header
    quotes:
      - "The recommended resolution for a header image is 1920×1280 px, with a file size around 600 KB."
      - "Header Type Here you can change the type of header. Available options include Navline only, Navline & heading, or Navline & content."
      - "Setting the header background (or the background of sections) is done independently for each page of the website."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000518969-storage
    quotes:
      - "The recommended resolution for photos on the page is 900x600px, while the size of one file should be around 250 KB. In general, it is advisable to use images in .webp format."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000565019-how-to-insert-a-background-video-on-your-pages
    quotes:
      - "Background video is a feature available starting from Premium Plan Mini."
      - "Paste a YouTube or Vimeo link and confirm by clicking OK."
      - "in the published version it will loop continuously (without sound)"
order: 3
---

Webnode hosts the site, so the server is not yours to tune. You control the size of the pictures, the video and the scripts, and whether the site stays inside its bandwidth. What the measurement means is on [Largest Contentful Paint](doc:concepts/web-performance/lcp).

## Check the bandwidth limit first

If a site was fast and has become slow, look here before you change any page. The free version and the cheaper plans have a monthly allowance of transferred data. Once a site is over it, Webnode says pages may load more slowly and pictures may appear in lower resolution. If it happens repeatedly, the site can be blocked. The count starts again on the first of the month.[^1]

In the editor, click **Settings** and read the meter under **Basic Overview**.[^1] Tooltester lists 1 GB a month for Limited, 3 GB for Mini and 10 GB for Standard, and also mentions an unlimited level.[^2] [Webnode's price list](https://www.webnode.com/pricing/) showed the same three figures on 22 December 2026, and no limit for Profi and Business.

Webnode's estimate is page size times visits times pages per visit.[^1] With 2 MB pages and two pages a visit, 10 GB lasts about 2,500 visits, or more if people come back, because browsers keep some files.[^1] Halving the page size doubles that, so the work below pays twice. Your own time in the editor counts as traffic too.[^1]

## Background images

Start with the picture behind the header, which is often the largest thing on the screen. Webnode keeps background files at their original quality and size, and warns that pictures from its own gallery are often very large.[^1] So a gallery picture is not a safe choice, and a camera original is worse.

Webnode's own targets are:

| Picture | Size | File |
|---|---|---|
| Header background | 1920 × 1280 px | About 600 KB[^3] |
| Picture on the page | 900 × 600 px | About 250 KB, preferably WebP[^4] |

Treat these as upper limits. A header photo saved as WebP can often be much smaller with no visible loss; [Images](doc:concepts/web-performance/image-optimization) covers how. Headers are set page by page,[^3] so repeat the change on each one.

A header without a picture is the quickest option. Set the header type to **Navline only** on pages that do not need one.[^3]

## Background video

From the Mini plan up, a background video is a YouTube or Vimeo link that loops without sound on the published page.[^5] That adds another company's server to the first screen. Use a still picture on the pages where people arrive.

## Scripts you added

Look through [the header and footer fields](doc:webnode/setup/add-scripts) and delete tags for tools you no longer use. Code there runs on every page. If a widget is needed on one page, move it to an HTML element on that page.
