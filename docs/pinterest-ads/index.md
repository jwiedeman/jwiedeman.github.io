---
title: Pinterest Ads
summary: Pinterest's self-serve advertising, bought in Ads Manager and measured with the Pinterest Tag on your site and the Conversions API from your server.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.pinterest.com/en/business/article/campaign-structure
    quotes:
      - 'Every ad campaign has three levels: Campaign, ad group, and ad.'
      - 'choose where your ads will show on Pinterest and set the budget, bid, run dates, and targeting'
      - 'Ads are the Pins people see.'
  - url: https://help.pinterest.com/en/business/article/campaign-objectives
    quotes:
      - 'Your campaign objective determines how you bid in the ad auction and what ad formats are available to promote.'
      - 'Help increase the number of completed views (95% completion marker) for your video ads.'
      - 'Drive people to take actions like checkout, sign up, or add to cart on your website.'
  - url: https://help.pinterest.com/en/business/article/create-an-advertiser-account
    quotes:
      - 'Once you create a business account, you can choose to run ads on Pinterest.'
      - 'you need to set up a separate Pinterest Tag and create audiences for each of your ad accounts'
      - 'you will need to create a new account in the correct country and/or currency'
  - url: https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
    quotes:
      - 'The base code that you place on every page on your website'
      - 'The event code that you place on pages where you want to track conversions'
      - 'you only need one Pinterest Conversion Tag'
  - url: https://developers.pinterest.com/docs/api-features/conversion-overview/
    quotes:
      - 'You also can use the API with Pinterest Tag for additional coverage.'
      - 'Pinterest retains the first event captured and removes duplicates within 48 hours'
  - url: https://help.pinterest.com/en/business/article/pinterest-tag-parameters-and-cookies
    quotes:
      - 'When someone clicks on a Pinterest ad, information is added to the URL to help the Pinterest tag find a match. The Pinterest tag caches this information in this cookie.'
  - url: https://help.pinterest.com/en/business/article/eqs
    quotes:
      - 'Event Quality indicates how effective the customer information and event insights (metadata) passed'
  - url: https://help.pinterest.com/en/business/article/conversion-insights
    quotes:
      - 'If you have not selected a conversion window in Ads Manager, we''ll show data for 1-day view and 30-day click.'
  - url: https://help.pinterest.com/en/business/article/install-the-base-code
    quotes:
      - 'It looks like you''re viewing this from a region that Pinterest Tag isn''t available in yet.'
  - url: https://developers.pinterest.com/docs/ads/ads-overview/
    quotes:
      - 'Pinterest Ads are only available in select countries'
  - url: https://help.pinterest.com/en/business/article/simplified-objectives
    quotes:
      - 'We replaced the Conversions and Catalog sales objectives (now known as legacy objectives) with the Leads and Sales objectives.'
      - 'you can use Pinterest Catalogs to create shopping ads in both the Consideration and Sales objectives'
---

Pinterest Ads promotes Pins to people browsing and searching on Pinterest. You need a Pinterest business account and an ad account.[^3] Campaigns contain ad groups, which set placement, budget, bid, dates and targeting. Ad groups contain ads, and each ad is a Pin.[^1]

The campaign objective decides how you bid in the auction.[^2] The objectives are app promotion, brand awareness, video completion, consideration, leads and sales.[^2] Leads and Sales replaced the older Conversions and Catalog sales objectives, and product catalog ads now run under Consideration or Sales.[^11]

## How measurement works

1. Each ad account needs its own **Pinterest Tag**.[^3] One tag covers the whole site.[^4]
2. The tag's base code goes on every page. Event code on certain pages reports actions such as `checkout`.[^4]
3. A click on an ad adds an identifier to the landing address, which the tag keeps in [the `_epik` cookie](doc:pinterest-ads/setup/click-ids).[^6]
4. The [Conversions API](doc:pinterest-ads/setup/server-side) sends the same events from your server.[^5]
5. A shared `event_id` lets Pinterest [count each event once](doc:pinterest-ads/setup/deduplication).[^5]
6. **Event Quality** in Ads Manager grades how well your events can be matched to Pinterest users.[^7]

## Who it suits

Businesses that sell things people plan and look for ideas about, such as homes, clothes, food and weddings, and that have good pictures of them.

## When to use something else

- **You cannot share visitor data with Pinterest.** The tag works by sending it.
- **You need ad numbers that match your books.** Unless you choose other windows, Pinterest counts conversions up to 30 days after a click and one day after a view with no click.[^8] See [attribution windows](doc:pinterest-ads/use/attribution).
- **Your country is not covered.** Both the ads[^10] and the tag[^9] are limited to certain countries.

An ad account's currency cannot be changed later; you have to open a new account.[^3] Check it before you spend.

Start with [installing the tag](doc:pinterest-ads/setup/install).
