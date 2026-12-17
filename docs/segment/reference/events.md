---
title: Calls and standard events
summary: The six Segment calls, the reserved page properties and user traits, and every standard event name Segment defines for ecommerce, B2B software, mobile apps, video, email, live chat and A/B tests.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.twilio.com/docs/segment/connections/spec/common
  - https://www.twilio.com/docs/segment/connections/spec/identify
  - https://www.twilio.com/docs/segment/connections/spec/track
  - https://www.twilio.com/docs/segment/connections/spec/page
  - https://www.twilio.com/docs/segment/connections/spec/semantic
  - https://www.twilio.com/docs/segment/connections/spec/ecommerce/v2
  - https://www.twilio.com/docs/segment/connections/spec/b2b-saas
  - https://www.twilio.com/docs/segment/connections/spec/mobile
  - https://www.twilio.com/docs/segment/connections/spec/video
  - https://www.twilio.com/docs/segment/connections/spec/email
  - https://www.twilio.com/docs/segment/connections/spec/live-chat
  - https://www.twilio.com/docs/segment/connections/spec/ab-testing
order: 1
---

Segment calls its event format the **Spec**. Destinations recognize the standard names below and translate them, for example `Order Completed` into a tool's purchase event. A name that differs by one letter or a capital is treated as a custom event.

## The six calls

| Call | Records | Key fields |
|---|---|---|
| `identify` | Who the person is | `userId`, `traits` |
| `track` | Something they did | `event`, `properties` |
| `page` | A web page view | `name`, `properties` |
| `screen` | An app screen view | `name`, `properties` |
| `group` | The company or account they belong to | `groupId`, `traits` |
| `alias` | That two IDs are one person | `previousId`, `userId` |

Every call needs a `userId` or an `anonymousId`. Each also carries `messageId`, `context` (page, device, IP, campaign, library and more, filled in by the libraries), `integrations` and four times: `originalTimestamp` (the device clock), `sentAt`, `receivedAt` (Segment's clock) and `timestamp`, which Segment corrects as `receivedAt − (sentAt − originalTimestamp)`. Use `timestamp` for analysis.

## Reserved names

Use these only for their stated meaning.

| Where | Names |
|---|---|
| Track properties | `revenue`, `currency`, `value` |
| Page properties | `name`, `path`, `referrer`, `search`, `title`, `url`, `keywords` |
| User traits | `address`, `age`, `avatar`, `birthday`, `company`, `createdAt`, `description`, `email`, `firstName`, `gender`, `id`, `lastName`, `name`, `phone`, `title`, `username`, `website` |

The page `url` is taken from the canonical link when there is one, then from the address.

## Ecommerce

| Stage | Events |
|---|---|
| Browsing | `Products Searched`, `Product List Viewed`, `Product List Filtered` |
| Promotions | `Promotion Viewed`, `Promotion Clicked` |
| Ordering | `Product Clicked`, `Product Viewed`, `Product Added`, `Product Removed`, `Cart Viewed`, `Checkout Started`, `Checkout Step Viewed`, `Checkout Step Completed`, `Payment Info Entered`, `Order Updated`, `Order Completed`, `Order Refunded`, `Order Cancelled` |
| Coupons | `Coupon Entered`, `Coupon Applied`, `Coupon Denied`, `Coupon Removed` |
| Wishlists | `Product Added to Wishlist`, `Product Removed from Wishlist`, `Wishlist Product Added to Cart` |
| Sharing and reviews | `Product Shared`, `Cart Shared`, `Product Reviewed` |

Products use `product_id`, `sku`, `name`, `price`, `quantity`, `category`, `brand`, `variant`, `coupon`, `position`, `url` and `image_url`. `Order Completed` adds `order_id`, `checkout_id`, `affiliation`, `subtotal`, `revenue`, `total`, `shipping`, `tax`, `discount`, `coupon`, `currency` and a `products` list. See [Orders](doc:segment/setup/track-events#orders) for how `revenue` and `total` differ.

## B2B software

`Signed Up`, `Signed In`, `Signed Out`, `Account Created`, `Account Deleted`, `Invite Sent`, `Account Added User`, `Account Removed User`, `Trial Started`, `Trial Ended`.

## Mobile apps

| Kind | Events |
|---|---|
| Lifecycle | `Application Installed`, `Application Opened`, `Application Backgrounded`, `Application Foregrounded`, `Application Updated`, `Application Uninstalled`, `Application Crashed` |
| Campaigns | `Install Attributed`, `Push Notification Received`, `Push Notification Tapped`, `Push Notification Bounced`, `Deep Link Opened`, `Deep Link Clicked` |

With lifecycle tracking on, every mobile library sends Installed, Opened and Updated by itself. Kotlin, Swift and React Native also send Backgrounded, and Swift sends Foregrounded.

## Video

| Kind | Events |
|---|---|
| Playback | `Video Playback Started`, `Video Playback Paused`, `Video Playback Interrupted`, `Video Playback Buffer Started`, `Video Playback Buffer Completed`, `Video Playback Seek Started`, `Video Playback Seek Completed`, `Video Playback Resumed`, `Video Playback Completed`, `Video Playback Exited` |
| Content | `Video Content Started`, `Video Content Playing`, `Video Content Completed` |
| Ads | `Video Ad Started`, `Video Ad Playing`, `Video Ad Completed` |
| Quality | `Video Quality Updated` |

The `Playing` events are heartbeats you send every few seconds while content plays; Segment's examples use 10 seconds.

## Email, chat and tests

| Area | Events |
|---|---|
| Email | `Email Delivered`, `Email Opened`, `Email Link Clicked`, `Email Bounced`, `Email Marked as Spam`, `Unsubscribed` |
| Live chat | `Live Chat Conversation Started`, `Live Chat Conversation Ended`, `Live Chat Message Sent`, `Live Chat Message Received` |
| A/B tests | `Experiment Viewed`, with `experiment_id`, `experiment_name`, `variation_id`, `variation_name` |

Email and chat events usually come from those tools as cloud sources rather than from your code.
