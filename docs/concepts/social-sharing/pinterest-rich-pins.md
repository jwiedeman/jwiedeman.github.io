---
title: "Pinterest Rich Pins"
group: "Link previews"
order: 4
summary: "Rich Pins now switch on from page markup alone. Which tags each type needs, and how to check them without the old validator."
status: proven
checked: 2026-12-22
sources:
  - url: https://help.pinterest.com/en/business/article/rich-pins
    quotes:
      - "Rich Pins are Pins that automatically sync information from your site."
      - "All content from pages that have the correct meta tags will appear as rich Pins when you create a new Pin. Existing Pins that link back to pages with rich meta tags will now appear as Rich Pins."
      - "It may take up to 24 hours for the content from your site to sync to your rich Pin."
      - "You can identify rich Pins by the extra information above and below the image when you click into the Pin."
      - "This info will only show up on your product Pins if your product is in stock, the price is accurate, we've updated the data recently and you meet our merchant guidelines."
      - "We do not consider listicles or pages with mostly images and little text to be articles."
      - "Only product Pins created using catalogs can be promoted as shopping ads."
      - "if you make a manual edit to a recipe or article rich Pin, the new information you add will overwrite the rich metadata"
      - "add Schema.org or h-recipe markups"
      - "Add Open Graph or Schema.org markups"
      - "Once this is done, our system should start to populate rich Pin content"
      - "ratings info can only be added using Schema.org markup (not h-recipe)"
      - "You do not need to add any markup if your site is hosted by Etsy, Teachers Pay Teachers, or eBay."
  - url: https://community.pinterest.biz/t/pinterest-rich-pin-validator/2098
    quotes:
      - "July 17, 2023"
      - "it is no longer necessary to apply to Rich Pins in order to get them to work"
      - "This process is done automatically as long as you have the necessary meta tags on your website."
  - url: https://developers.pinterest.com/tools/url-debugger/
    quotes:
      - "About Rich Pins"
      - "Once you've applied for Rich Pins"
      - "the type of Pin that appears will be based on priority"
      - "<meta name=\"pinterest-rich-pin\" content=\"false\" />"
      - "It isn't the same thing as the no-pin image attribute"
  - url: https://developers.pinterest.com/docs/web-features/product-rich-pins/
    quotes:
      - "Open Graph format only works for pages with a single product."
      - "The product price (without any currency sign"
      - "<meta property=\"og:availability\" content=\"instock\" />"
      - "Product Pins must link to the product landing page where a customer can actually purchase the product."
      - "Schema.org supports multiple products and offers on the same page."
      - "Must take the value of product or og:product"
      - "<div itemscope itemtype=\"http://schema.org/Product\">"
  - url: https://developers.pinterest.com/docs/web-features/article-rich-pins/
    quotes:
      - "The article description or summary."
      - "Must take the value of article or blog"
      - "The article title."
      - "<div itemscope itemtype=\"http://schema.org/Article\">"
  - url: https://developers.pinterest.com/docs/web-features/recipe-rich-pins/
    quotes:
      - "The ingredients used in the recipe. Annotate each individual ingredient separately."
      - "The name of the recipe."
      - "<span itemprop=\"ingredients\">1 Naan bread</span>"
  - url: https://help.pinterest.com/en/business/article/pinterest-crawler
    quotes:
      - "Pinterestbot will respect all requests to stop or limit crawling."
      - "making sure that details associated with Pins are up to date"
  - url: https://schema.org/ingredients
    quotes:
      - "This term has been superseded."
      - "recipeIngredient"
  - url: https://www.shopify.com/blog/what-are-rich-pins
    quotes:
      - "you ran a page through its rich pin validator, clicked Apply, and waited for approval. This validation process no longer exists."
---

A Rich Pin copies details from the page it links to, such as a price or a recipe's ingredients, and updates when the page changes.[^1] You turn it on with markup. Pinterest's instructions stop there: once the tags are in place, its system should start to fill in the details.[^1] There is no application any more, according to a July 2023 answer from the PinterestSusie account on Pinterest's business forum.[^2]

Older guides tell you to run a page through the Rich Pins validator and click Apply. Shopify also reports that this step is gone.[^9] The tool's address now opens the general Rich Pins documentation, which itself still contains the outdated phrase "once you've applied".[^3]

## Tags each type needs

| Type | Markup | Required |
|---|---|---|
| Product | Open Graph[^4] | `og:type` set to `product`, `og:title`, `product:price:amount`, `product:price:currency` |
| Article | Open Graph[^5] | `og:type` set to `article`, `og:title`, `og:description` |
| Recipe | Schema.org[^6] | `name` and `ingredients` |

Products and articles can use Schema.org instead. Recipes cannot use Open Graph: the choice is Schema.org or the h-recipe format, and only Schema.org carries ratings.[^1]

```html
<meta property="og:type" content="product" />
<meta property="og:title" content="Copper bookmark" />
<meta property="product:price:amount" content="15.00" />
<meta property="product:price:currency" content="USD" />
<meta property="og:availability" content="instock" />
```

Write the price without a currency sign. Availability is optional, and Pinterest's own example puts it in `og:availability`, not `product:availability`.[^4] Check which one your theme or plugin prints. A page that sells several products needs Schema.org, since the Open Graph form works for one product only.[^4]

## Two things Pinterest leaves unclear

**JSON-LD.** The Schema.org examples in Pinterest's Rich Pins pages all use `itemprop` attributes in the HTML,[^4][^5][^6] and none of those pages mention JSON-LD. We have not tested whether it works, so find out which of the two your site produces. For products and articles, Open Graph tags avoid the question. For recipes, test one Pin before relying on JSON-LD.

**The ingredients property.** Pinterest documents `ingredients`,[^6] which Schema.org has replaced with `recipeIngredient`.[^8] A recipe marked up for search engines may only have the newer name. If ingredients are missing from the Pin, that is the first thing to compare.

## Check that it worked

1. Save a Pin from the page, or find one that already links to it. Existing Pins convert too.[^1]
2. Wait up to 24 hours.[^1]
3. Open the Pin and look for the extra information above and below the image.[^1]

If it is missing:

- **Product details:** they show only while the item is in stock, the price is accurate and you meet the merchant guidelines.[^1] The Pin must also lead to a page where the product can be bought.[^4]
- **Articles:** list posts and pages that are mostly pictures do not count.[^1]
- **The wrong type:** a page with several kinds of markup becomes a product Pin first, then a recipe, then an article.[^3]
- **Stale or changed text:** on a recipe or article Pin, a manual edit on Pinterest overwrites the data from your site.[^1]
- **Nothing at all:** Pinterestbot obeys robots.txt, and it is also what keeps Pin details up to date.[^7]

## When not to bother, and how to opt out

Sites hosted by Etsy, eBay or Teachers Pay Teachers need no markup. If the goal is shopping ads, use a product catalog, because only catalog Pins can be promoted that way.[^1]

To keep one page out, add `<meta name="pinterest-rich-pin" content="false" />` to its head. This does not stop people saving your images, which is a separate no-pin attribute.[^3]
