---
title: Slow loading and layout shift
summary: Check that the CDN is on, keep photos and slides small and all one shape, test signed out, trim old carts and child products, and reserve space for late content.
status: proven
checked: 2026-12-22
order: 3
sources:
  - url: https://help.volusion.com/s/cdncontentdistributionnetworkinvolusion
    quotes:
      - CDN is enabled by default when your store is set up
      - This is also the case when you visit the storefront while logged in to your admin account. If you would like to experience your storefront using CDN, you must first log out of your Admin Area or use a different browser.
      - Toggling between enabling and disabling CDN is not recommended.
      - Any hard-coded links to the CDN site (on blogs, Facebook, etc.) won't be redirected and will result in an error message.
      - Under Maintenance, click Enable next to CDN.
  - url: https://help.volusion.com/s/volusiontoolbar
    quotes:
      - Any time you're viewing your storefront while logged in with an admin account, if you have not upgraded to Site Designer, you'll see a blue box with an arrow on the right side of the screen.
      - If you have not upgraded to Site Designer, the Site Designer feature is replaced by access to the Themes, Navigation Menu, File Editor, and Homepage Slideshow pages.
  - url: https://help.volusion.com/s/uploadingproductimages
    quotes:
      - Under the Image Management section, click Add.
      - Volusion automatically resizes product images when you upload them to your site
      - you can generally save to as low as 80% ("Very High") without any noticeable deterioration in image quality
      - default High Resolution Zoom Image (large) image size is set to 1200px
  - url: https://help.volusion.com/s/images-developer
    quotes:
      - You must resize and correctly name each of your photos before you upload them.
  - url: https://help.volusion.com/s/productimagefilenames
    quotes:
      - This photo size displays as the main product image when viewing the product page.
      - Displays on any category or search results pages that show a grid/list of images
      - "Photo Name Extension: -2T"
      - "Full File Name: [productcode]-1.[fileextension]"
  - url: https://help.volusion.com/s/howtoconfigurecustomproductimagesizes
    quotes:
      - enter the maximum height or width for each version of the product image
      - you will not have access to those dimensions unless you delete all the images from a product record
      - select Remember These Advanced Settings
  - url: https://help.volusion.com/s/yourhomepageslideshowandmainimage
    quotes:
      - Files must be .PNG, .GIF, or .JPG format, and should be no more than 2mb in file size.
      - you can do so by uploading a single slide
      - go to Design > Homepage Slideshow in your Admin Area
      - your slide images will be scaled when they load on the storefront
  - url: https://help.volusion.com/s/homepageslideshowimagedimensionsforyourtheme
    quotes:
      - Just make sure that all your images are the same width and height!
      - a complete list of our themes and the ideal dimensions for the Homepage Slideshow on that theme
      - "Boost Width: 1440 px Height: 620 px"
      - "Royal Width: 2600 px Height: 1516 px"
  - url: https://help.volusion.com/s/tipsonreducingyourstoressqlusage
    quotes:
      - These should be deleted after a few days.
      - delete from cartidlog where lastmodified < DATEADD(day,DATEDIFF(day,0,GETDATE())-2,0)
      - "Or, to remove ALL abandoned carts, use this script instead: DELETE FROM CartIdLog WHERE LastModified > DATEADD(day,DATEDIFF(day,0,GETDATE())-0,0)"
      - Use options rather than creating child products.
      - avoid creating categories with just have a few products
      - Before deleting anything in your store you should first back up the table that contains it.
  - url: https://help.volusion.com/s/troubleshootingwebsiteslowness
    quotes:
      - Rebuilding your store's search index can help your store reorganize changes
  - url: https://help.volusion.com/s/productdisplaysettings
    quotes:
      - You can display a maximum of 102 featured products on your homepage
  - url: https://help.volusion.com/s/howtoaccessthewebsiteheaderandfooter
    quotes:
      - You can find your store's template.html file at Design > File Editor in your store Admin Area.
      - template_xx.css
  - url: https://web.dev/articles/optimize-cls?hl=en
    quotes:
      - Always include width and height size attributes on your images and video elements.
      - reserve the required space with CSS aspect-ratio or similar
  - url: https://help.volusion.com/s/creatingpage-specificcssstyleorhtmlcode
    quotes:
      - If you need to add page-specific CSS code, you can add some JavaScript into your template_###.htm file
      - location.pathname.indexOf("-p/") != -1
      - location.pathname.indexOf("_p/") != -1
      - location.pathname.indexOf("-s/") != -1
      - location.pathname.indexOf("_s/") != -1
  - url: https://www.volusion.com/themes
    quotes:
      - Upload one high-quality image, and the theme will optimize it for all devices/pages.
  - url: https://help.volusion.com/s/site-designer-updating-blocks
    quotes:
      - If there is an update, a message will display prompting you to update
      - you can click the Purple Gear Icon to change between versions
---

Volusion runs the servers, so what you can change is images, scripts and how much data the store has to search. Work out first [which element is late](doc:concepts/web-performance/lcp) or [what moved](doc:concepts/web-performance/cls#find-what-moved). Look first at the slideshow on the homepage and the main photo on a product page.

## Test signed out

While you are signed in to the admin, the storefront skips Volusion's CDN and comes straight from its data center,[^1] and a classic storefront shows extra editing controls.[^2] You will see a slower store than your customers do. Sign out or use another browser before you measure anything.

## Check the CDN

It is on by default. Look under **Settings → Maintenance**, next to **CDN**.[^1] If somebody turned it off, turn it on and leave it. Volusion advises against switching back and forth, because image addresses on the CDN that were copied to blogs or social posts stop working when it is off.[^1]

## Product photos

Photos uploaded in the admin are resized automatically.[^3] Photos sent by FTP, or dragged into the product window, are not. You have to make each size yourself,[^4] so a store that was filled that way can be serving full camera files.

Check two of them. The file ending in `-2T` is the main photo on the product page, and `-1` is the one in category and search grids.[^5] If a `-1` file is several hundred kilobytes, replace it. Uploading it again through **Image Management → Add** on the product creates all sizes.[^3]

Save JPGs at about 80% quality.[^3] The large zoom image is 1,200 pixels by default,[^3] so nothing bigger is needed as a source.

Resizing only sets a maximum height or width,[^6] so the shape stays yours to choose. A portrait photo and a landscape photo in the same grid can end up with different heights, and rows can move as the files arrive. Use one shape for all main photos, and pad odd ones with background before you upload.

To change the limits, use **Advanced Settings** in the upload window and tick **Remember These Advanced Settings** so the next products match. The sizes for category and cart photos can be changed only after deleting all images of that product,[^6] so decide before you load a catalog.

## Homepage slideshow

On a classic theme, slides are set under **Design → Homepage Slideshow**. Volusion allows files up to 2 MB in PNG, GIF or JPG.[^7] That is a limit, not a target: one such slide is heavier than most whole pages should be. [Compress it well](doc:concepts/web-performance/image-optimization).

Slides are scaled as they load,[^7] and Volusion's one firm rule is that all of them have the same width and height.[^8] If one is taller, everything below can jump each time it comes around. Volusion lists [the right size for each classic theme](https://help.volusion.com/s/homepageslideshowimagedimensionsforyourtheme). They differ a lot: Boost uses 1440 × 620 pixels, Royal 2600 × 1516.[^8] After a theme change, export the slides again.

A single slide gives you a still image instead of a slideshow.[^7] It is the quickest improvement if nobody clicks the later slides.

## Less for the store to search

Each page is put together from the store's database. Volusion's advice for a large catalog:[^9]

- Use product options instead of child products.
- Avoid many categories with only a few products each.
- Delete abandoned carts after a few days, and products you no longer sell.
- Export a table before deleting from it.

If the store became slow after many category changes, [rebuild the search index](doc:volusion/troubleshoot/common-problems#categories-are-wrong-after-an-import).[^10]

**Do not run the second cart script in Volusion's article.** It says it removes all abandoned carts, but its condition is `LastModified > ` the start of today.[^9] That deletes today's carts, including those of people shopping right now, and keeps the old ones. The first script, which uses `<` and removes carts older than two days, does what it says.

## Number of products and scripts

The homepage can show up to 102 featured products,[^11] and each adds a photo. Two or three rows are enough.

Each tag in the template or in Article 130 loads on every page of the store. Remove those of services you have left, and see [third-party scripts](doc:concepts/web-performance/third-party-scripts) for how to load the rest.

## Reserve space in the template

On a classic theme, you can fix logos, banners and trust badges in the HTML itself. Open `template_xx.html` in **Design → File Editor**,[^12] or the article under **Design → Site Content**, and give every image its size:[^13]

```html
<img src="/v/vspfiles/templates/yourtheme/images/banner.jpg"
     width="1200" height="200" alt="Free shipping over $50"
     style="max-width:100%; height:auto">
```

The numbers set the shape, so the browser can keep the space on any screen.

For a banner, review widget or chat box that a script adds later, reserve its height in `template_xx.css`. The template is shared by all pages. If the space is needed on one kind of page only, Volusion's way is to test the address in JavaScript: product pages contain `-p/` or `_p/`, category and search pages `-s/` or `_s/`.[^14]

## Site Designer themes

Volusion says these take one high-quality image and optimize it for each device,[^15] so for speed look at the number of blocks and outside scripts instead. There is no template file to edit.[^2]

If a Volusion block makes the page jump, open it and look for a message that a new version is available. You can go back to the old version with the purple gear icon if the new one is worse.[^16] If the block is up to date, report it to Volusion. For a block you filled yourself, start with pictures of one size.
