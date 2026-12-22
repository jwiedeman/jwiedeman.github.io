---
title: Install event pixels
summary: Create an event pixel for the advertiser, take the tag MediaMath generates, place it on every page or on the conversion page, and check the load count in reporting.
status: proven
checked: 2026-12-22
sources:
  - url: https://apidocs.mediamath.com/guides/mobile-pixel-sdk
    quotes:
      - 'in the form of an <img> or <script> tag loaded on an advertiser’s website'
      - 'TerminalOne Advertiser ID (value from &mt_adid= of a JS pixel from a website)'
      - 'TerminalOne Pixel ID (value from &mt_id= portion of a JS pixel from a website)'
      - 'include something like v1=99.99&s1=USD'
      - "must be the SHA-256 hashed email address of the consumer"
      - 'The hashing of the email address is not performed by the MediaMath Pixel SDK.'
      - 'In this case, the mt_exem and mt_excl parameters are automatically SHA-256 hashed.'
      - 'MediaMath provides libraries via the SDK that trigger pixels fires directly from iOS and Android apps'
      - 'https://pixel.mathtag.com/event/mob?mt_adid=ADVERTISER_ID&mt_id=PIXEL_ID&mt_uuid=UUID&mt_idt=idfa&ADDITIONAL_PARAMETERS'
      - 'your app installation pixel should only fire the first time your app is run after installation'
      - 'Last updated 2 years ago'
  - url: https://apidocs.mediamath.com/apis/campaigns-api/openapi/pixel-bundles
    quotes:
      - 'pixel_typestringrequired Enum:"creative""event""data""segment""dynamic"'
      - 'tag_typestringrequired Enum:"dfa""uat""image""iframe""js"'
      - 'currencystring or null Enum:"S1""S2""V1""V2"'
      - 'revenuestring or null Enum:"S1""S2""V1""V2"'
      - 'currency_fixedstring or null'
      - 'post /pixel_bundles'
  - url: https://apidocs.mediamath.com/guides/audience-onboarding
    quotes:
      - 'a pixel ID in the Audiences section of the MediaMath platform'
      - 'locate their advertiser ID in the Admin section of the MediaMath platform'
      - 'Do not include a currency symbol when passing revenue'
      - 'All hashed values should be salted & hashed with SHA256'
      - 'we recommend only passing one of the hashed values'
      - 'Currency v2 string'
      - 'MediaMath supports either fixed or dynamic currency'
      - 'including up to 40 custom attributes per MediaMath event pixel'
  - url: https://docs.tealium.com/client-side-tags/mediamath-tag-basic-configuration/
    quotes:
      - 'add the MediaMath (Adroit Digital) Tag to your profile'
      - 'Tag Type: Choose the type of MediaMath pixel you are loading. The default selection is Image.'
      - 'Pixel ID (formerly Event ID)'
  - url: https://apidocs.mediamath.com/guides/mcp/tool-reference
    quotes:
      - 'Queries pixel load and unique user metrics for data and event pixels with referrer breakout and daily granularity.'
      - "Reviewing a pixel's tag snippet before implementation"
  - url: https://apidocs.mediamath.com/_bundle/apis/campaigns-api/openapi.yaml
    quotes:
      - 'Each `pixel_id` must reference an event pixel that belongs to the campaign''s advertiser.'
  - url: https://apidocs.mediamath.com/_bundle/apis/reporting-api/openapi.yaml
    quotes:
      - 'Loads and Uniques metrics for `data` and `event` pixels, broken out by referrer and referrer rank, available by day.'
      - '`uniques`<br>|Any|Any|\n\n### Pageable\nYes\n\n### Time Windows\n`current_day`, `yesterday`, `last_X_days`, `last_X_days_inclusive`, `month_to_date`\n\n### Rollups\n`all`, `by_day`, `by_week`, `by_month`\n\n\n### Data Retention / Lookback Window\n90 days'
order: 1
---

MediaMath tracks a site with **event pixels**, also called MathTags. A pixel belongs to an advertiser. The tag carries two numbers: the pixel ID (`mt_id`) and the advertiser ID (`mt_adid`).[^1]

## Create the pixel

1. Find the advertiser ID in the **Admin** section of the platform. Pixels are in the **Audiences** section.[^3]
2. Create a pixel of type **event**. The API has five types (`creative`, `event`, `data`, `segment` and `dynamic`),[^2] and only event pixels can count as [conversions](doc:mediamath/setup/track-events).[^6]
3. Choose the tag format. Pick JavaScript for a normal page and image where scripts cannot run. The API calls these `js` and `image`, next to `iframe`, `dfa` and `uat`.[^2]
4. Copy the tag that MediaMath generates.

Through the API, the same thing is `POST /pixel_bundles`.[^2] We had no account to check the current screens or tag, so this page does not print a snippet. Use the generated one.

## Place it

Put a general pixel in the shared template of every page to build audiences. Use a separate pixel for each conversion, and fire it only on the confirmation page or event. If one pixel does both jobs and you make it a merit pixel, ordinary page views count as sales.

Tealium has a ready-made tag called **MediaMath (Adroit Digital)**. It loads the image version unless you change **Tag Type**. Its **Pixel ID** field used to be called Event ID.[^4]

If you use a Content Security Policy, start with `pixel.mathtag.com`, the host in MediaMath's own examples.[^1] We found no complete list of hosts, so watch the browser console for others.

## Pass values

Extra values go in numbered parameters, such as `v1` and `s1`. MediaMath's guides disagree on currency. The app guide sends it as `s1`, as in `v1=99.99&s1=USD`,[^1] and the server guide lists it as `v2`.[^3] What counts is the pixel's own setup: its `revenue` and `currency` settings each point at `V1`, `V2`, `S1` or `S2`. MediaMath supports a fixed or a dynamic currency.[^3] The pixel has a `currency_fixed` setting for the first case,[^2] so a shop with one currency should not need the parameter.

Send the amount without a currency symbol.[^3]

## Hashed email

You can send a hashed email address as `mt_exem` or a hashed customer ID as `mt_excl`. MediaMath recommends sending only one of the two.[^3]

There is a trap here. The app guide asks for a plain SHA-256 hash,[^1] while the server guide asks for a salted one.[^3] The same address hashed in two ways gives two values that can never match. Ask MediaMath which one your account expects, and use it everywhere.

## Apps

There are SDKs for iOS and Android, or the app can request `https://pixel.mathtag.com/event/mob` itself with the device's advertising ID.[^1] Check two points before you build on the guide:

- In the iOS SDK, hashing depends on how you pass the parameters. As a dictionary, `mt_exem` and `mt_excl` are hashed for you. As a string, you must hash them yourself.[^1] Mixing this up sends either a raw email address or a double hash.
- The guide was last updated about two years ago.[^1] Ask for the current SDK version. Read [consent](doc:mediamath/setup/consent#apps) too, because the Android sample has a privacy bug.

Fire an install pixel only on the first launch.[^1]

## Check that it works

The Pixel Loads report shows loads and unique users per pixel, by day and by referring page.[^5] It goes back 90 days.[^7] Look for two things: a count close to the page views you expect, and referrers that should not be there, such as a test site.
