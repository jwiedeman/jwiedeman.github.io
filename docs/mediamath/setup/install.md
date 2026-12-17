---
title: Install event pixels
summary: Create an event pixel (MathTag) for the advertiser in the MediaMath platform, copy the generated JavaScript, image or iframe tag, and place it on every page, or fire the same pixel from an app or server.
status: reviewed
checked: 2026-12-16
sources:
  - https://apidocs.mediamath.com/apis/campaigns-api/openapi
  - https://apidocs.mediamath.com/guides/mobile-pixel-sdk
  - https://apidocs.mediamath.com/guides/audience-onboarding
  - https://docs.tealium.com/client-side-tags/mediamath-tag-basic-configuration/
order: 1
---

MediaMath tracking uses **event pixels**, also called MathTags. Each belongs to one advertiser and has a numeric pixel ID (`mt_id`). The advertiser ID (`mt_adid`) travels with it. One pixel can serve as an audience source, a conversion goal, or both.

## Create the pixel

Create it in the MediaMath platform for the advertiser, or through the Campaigns API (`POST /pixel_bundles`). Infillion's step-by-step help for the interface is in its support knowledge base, which is not public; ask your account team if you have no access.

The platform generates the tag. The API lists these forms:

| `tag_type` | Use |
|---|---|
| `js` | Standard JavaScript tag. Supports passing values |
| `image` | `<img>` tag for pages that cannot run scripts |
| `iframe` | Loads in a frame |
| `dfa`, `uat` | Other formats. The API lists them without explanation |

The JavaScript tag is served from `pixel.mathtag.com`. Copy the generated tag rather than writing one; this page does not reproduce it because we could not see a current copy from the platform.

## Place it

- **Every page**, in the shared template, for a site-wide audience and as a base for URL-based segments.
- **On the conversion page** or event, for a pixel used as a merit pixel. See [conversions](doc:mediamath/setup/track-events).

In a tag manager, Tealium has a built-in MediaMath tag that takes the advertiser ID, pixel ID and tag type; in Google Tag Manager use a Custom HTML or Custom Image tag with the generated code.

## Pass values

Pixels accept numbered variables: `v1`, `v2`, ... for numbers and `s1`, `s2`, ... for strings. MediaMath's mobile guide gives `v1=99.99&s1=USD` as the pattern for order value and currency. Which variable means revenue and which means currency is set on the pixel (`revenue` and `currency` fields, each pointing at `V1`, `V2`, `S1` or `S2`), so agree the mapping before you code it.

For deterministic matching, MediaMath's ConnectedID accepts a SHA-256 hash of the email in `mt_exem`, or of an account ID in `mt_excl`.

## Apps and servers

- **Apps:** MediaMath has a pixel SDK for iOS and Android, or you can call the MathTag server directly with the device advertising ID.
- **Servers:** the [Event API](doc:mediamath/setup/server-side) takes the same pixel ID.

## Content Security Policy

Allow `pixel.mathtag.com` for the tag. MediaMath does not publish a full list of domains the tag may call.
