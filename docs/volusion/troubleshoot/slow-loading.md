---
title: Slow pages (LCP)
summary: Check that the CDN is on, keep FTP images and the homepage slideshow small, test signed out, and trim old carts and child products.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.volusion.com/s/cdncontentdistributionnetworkinvolusion
    quotes:
      - 'CDN is enabled by default when your store is set up'
      - 'This is also the case when you visit the storefront while logged in to your admin account. If you would like to experience your storefront using CDN, you must first log out of your Admin Area or use a different browser.'
      - 'Toggling between enabling and disabling CDN is not recommended.'
      - 'Any hard-coded links to the CDN site (on blogs, Facebook, etc.) won''t be redirected and will result in an error message.'
      - 'Under Maintenance, click Enable next to CDN.'
  - url: https://help.volusion.com/s/uploadingproductimages
    quotes:
      - 'Under the Image Management section, click Add.'
      - 'Volusion automatically resizes product images when you upload them to your site'
      - 'you can generally save to as low as 80% ("Very High") without any noticeable deterioration in image quality'
      - 'default High Resolution Zoom Image (large) image size is set to 1200px'
  - url: https://help.volusion.com/s/images-developer
    quotes:
      - 'You must resize and correctly name each of your photos before you upload them.'
  - url: https://help.volusion.com/s/productimagefilenames
    quotes:
      - 'This photo size displays as the main product image when viewing the product page.'
      - 'Displays on any category or search results pages that show a grid/list of images'
      - 'Photo Name Extension: -2T'
      - 'Full File Name: [productcode]-1.[fileextension]'
  - url: https://help.volusion.com/s/yourhomepageslideshowandmainimage
    quotes:
      - 'Files must be .PNG, .GIF, or .JPG format, and should be no more than 2mb in file size.'
      - 'you can do so by uploading a single slide'
      - 'go to Design > Homepage Slideshow in your Admin Area'
  - url: https://www.volusion.com/themes
    quotes:
      - 'Upload one high-quality image, and the theme will optimize it for all devices/pages.'
  - url: https://help.volusion.com/s/tipsonreducingyourstoressqlusage
    quotes:
      - 'These should be deleted after a few days.'
      - 'delete from cartidlog where lastmodified < DATEADD(day,DATEDIFF(day,0,GETDATE())-2,0)'
      - 'Or, to remove ALL abandoned carts, use this script instead: DELETE FROM CartIdLog WHERE LastModified > DATEADD(day,DATEDIFF(day,0,GETDATE())-0,0)'
      - 'Use options rather than creating child products.'
      - 'avoid creating categories with just have a few products'
      - 'Before deleting anything in your store you should first back up the table that contains it.'
  - url: https://help.volusion.com/s/troubleshootingwebsiteslowness
    quotes:
      - 'Rebuilding your store''s search index can help your store reorganize changes'
  - url: https://help.volusion.com/s/productdisplaysettings
    quotes:
      - 'You can display a maximum of 102 featured products on your homepage'
order: 3
---

Volusion runs the servers, so what you can change is images, scripts and how much data the store has to search. Work out first [which element is late](doc:concepts/web-performance/lcp). Look first at the slideshow on the homepage and the main photo on a product page.

## Test signed out

While you are signed in to the admin, the storefront skips Volusion's CDN and comes straight from its data center.[^1] You will see a slower store than your customers do. Sign out or use another browser before you measure anything.

## Check the CDN

It is on by default. Look under **Settings → Maintenance**, next to **CDN**.[^1] If somebody turned it off, turn it on and leave it. Volusion advises against switching back and forth, because image addresses on the CDN that were copied to blogs or social posts stop working when it is off.[^1]

## Product photos

Photos uploaded in the admin are resized automatically.[^2] Photos sent by FTP, or dragged into the product window, are not. You have to make each size yourself,[^3] so a store that was filled that way can be serving full camera files.

Check two of them. The file ending in `-2T` is the main photo on the product page, and `-1` is the one in category and search grids.[^4] If a `-1` file is several hundred kilobytes, replace it. Uploading it again through **Image Management → Add** on the product creates all sizes.[^2]

Save JPGs at about 80% quality.[^2] The large zoom image is 1,200 pixels by default,[^2] so nothing bigger is needed as a source.

## Homepage slideshow

On a classic theme, slides are set under **Design → Homepage Slideshow**. Volusion allows files up to 2 MB in PNG, GIF or JPG.[^5] That is a limit, not a target: one such slide is heavier than most whole pages should be. Export at the [exact size for your theme](doc:volusion/troubleshoot/layout-shift#homepage-slideshow) and [compress it well](doc:concepts/web-performance/image-optimization).

A single slide gives you a still image instead of a slideshow.[^5] It is the quickest improvement if nobody clicks the later slides.

Site Designer themes are different. Volusion says they take one high-quality image and optimize it for each device.[^6] There, look at the number of blocks and outside scripts instead.

## Less for the store to search

Each page is put together from the store's database. Volusion's advice for a large catalog:[^7]

- Use product options instead of child products.
- Avoid many categories with only a few products each.
- Delete abandoned carts after a few days, and products you no longer sell.
- Export a table before deleting from it.

If the store became slow after many category changes, [rebuild the search index](doc:volusion/troubleshoot/common-problems#categories-are-wrong-after-an-import).[^8]

**Do not run the second cart script in Volusion's article.** It says it removes all abandoned carts, but its condition is `LastModified > ` the start of today.[^7] That deletes today's carts, including those of people shopping right now, and keeps the old ones. The first script, which uses `<` and removes carts older than two days, does what it says.

## Number of products and scripts

The homepage can show up to 102 featured products,[^9] and each adds a photo. Two or three rows are enough.

Each tag in the template or in Article 130 loads on every page of the store. Remove those of services you have left, and see [third-party scripts](doc:concepts/web-performance/third-party-scripts) for how to load the rest.
