---
title: Layout shift (CLS)
summary: Product grids without image sizes and a home page carousel that opens late both move the page. Reserve the space for each in CSS.
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/3dcart/THEME-veniam-core/master/veniam-core/product_items.html
    quotes:
      - '<img src="[THUMBNAIL]" alt="[imagecaption1]" class="img-responsive" />'
      - '<div class="product-item" data-catalogid="[catalogid]"'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/150
    quotes:
      - 'it will resize the largest side of your image so that the overall image falls within the set parameter ranges'
      - 'go to Settings >General >Store Settings and click on the "Products Display " tab'
      - '(The default for Thumbnail is 150 pixels by 150 pixels.)'
  - url: https://raw.githubusercontent.com/3dcart/THEME-veniam-core/master/veniam-core/home.html
    quotes:
      - '<img width="425" height="220" srcset="'
      - '<div class="homeCarousel flexslider"'
  - url: https://apps.shift4shop.com/assets/templates/common-core/lib/flexslider/flexslider.css
    quotes:
      - '.flexslider .slides>li{display:none;'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/476
    quotes:
      - 'select the option titled templates/[your-template-name-here]/css'
      - 'remember to clear your store''s cache after editing the CSS file'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/63
    quotes:
      - 'The Homepage Carousel requires that all of the images be physically sized exactly the same as one another'
order: 4
---

[Layout shift](doc:concepts/web-performance/cls) on a Shift4Shop store can start in the theme's own templates. The examples here come from the copy of `veniam-core` in Shift4Shop's public GitHub account, and from the slider stylesheet on its App Store site. Your store may have a different theme or version, so view the page source first.

## Product grids

The product card in `veniam-core` prints the thumbnail with no width or height,[^1] so the browser cannot save space for it. Everything below moves as the images arrive.

Fixed numbers in the template would not be right for every product. The store shrinks the longest side to the limit, 150 pixels by default, and keeps the image's shape.[^2] A wide photo and a tall one therefore end up with different sizes. Reserve one square for all of them instead:

```css
.product-item .img img {
  width: 150px; /* your Thumbnail Image Size */
  aspect-ratio: 1 / 1;
  object-fit: contain;
}
```

This was written from the public template and not run on a live store. If your photos all have another shape, change the ratio to match. The thumbnail size is set in **Settings → General → Store Settings**, on the **Products Display** tab.[^2]

Add it to the theme's CSS file: open the template editor from **Settings → Design → Themes & Styles**, choose the `css` folder in the menu at the top right, and clear the cache after saving.[^5] CSS is safer than editing the card template, because an edited template [stops getting updates](doc:shift4shop/troubleshoot/common-problems#a-template-no-longer-gets-updates).

## Home page carousel

The slider's stylesheet hides every slide until its script starts.[^4] Until then the carousel has no height, and when it opens it pushes the rest of the page down. `veniam-core` prints a width and height on each slide,[^3] but that does not help, because a hidden slide takes up no space.

Hold the space on the carousel itself:

```css
.homeCarousel {
  aspect-ratio: 1700 / 880; /* width / height of your banners */
}
```

This assumes banners that fill the width of the carousel. It was written from the public template and not run on a live store.

Give all slides exactly the same dimensions. The carousel requires it,[^6] and one ratio has to be right for every slide.
