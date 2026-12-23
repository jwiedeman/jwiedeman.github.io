---
title: 'Calls and standard events'
summary: 'The six Segment calls, the reserved page properties and user traits, and every standard event name Segment defines for ecommerce, B2B software, mobile apps, video, email, live chat and A/B tests.'
status: proven
checked: 2026-12-22
sources:
  - url: https://www.twilio.com/docs/segment/connections/spec/common
    quotes:
      - 'Type of message, corresponding to the API method: ''identify'', ''group'', ''track'', ''page'', ''screen'' or ''alias''.'
      - 'A userId or an anonymousId is required.'
      - 'Every API call has four timestamps, originalTimestamp, timestamp, sentAt, and receivedAt.'
      - 'receivedAt - (sentAt - originalTimestamp)'
      - 'Segment recommends using timestamp for analysis when chronology does matter.'
      - 'Context is a dictionary of extra information that provides useful context about a datapoint'
      - 'IP Address isn''t collected by Segment''s libraries, but is instead filled in by Segment''s servers'
      - 'Other libraries only collect context.library, any other context variables must be sent manually.'
  - url: https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/server/http-api
    quotes:
      - 'Identify lets you tie a user to their actions and record traits about them.'
      - 'Track lets you record the actions your users perform.'
      - 'The Page method lets you record page views on your website'
      - 'The Screen method let you record whenever a user sees a screen of your mobile app.'
      - 'Group lets you associate an identified user with a group.'
      - 'Alias is how you associate one identity with another.'
      - 'Previous unique identifier for the user'
  - url: https://www.twilio.com/docs/segment/connections/spec/track
    quotes:
      - 'We map these events to tools that support them whenever possible.'
      - 'Amount of revenue an event resulted in.'
      - 'If this isn''t set, Segment assumes the revenue to be in US dollars.'
      - 'An abstract "value" to associate with an event.'
      - 'You should only use reserved properties for their intended meaning.'
  - url: https://www.twilio.com/docs/segment/connections/spec/page
    quotes:
      - 'Segment first looks for the canonical URL. If the canonical URL is not provided, Segment uses location.href from the DOM API.'
      - 'Reserved for future use.'
      - 'Query string portion of the page''s URL.'
      - 'A list/array of keywords describing the page''s content.'
      - 'Segment automatically sends the following properties: title, path, url, referrer, and search.'
  - url: https://www.twilio.com/docs/segment/connections/spec/identify
    quotes:
      - 'Only use reserved traits for their intended meaning.'
      - 'URL to an avatar image for the user.'
      - 'Date the user''s account was first created.'
      - 'User''s username. This should be unique to each user, like the usernames of Twitter or GitHub.'
      - 'You can pass these reserved traits using camelCase or snake_case.'
  - url: https://www.twilio.com/docs/segment/connections/spec/ecommerce/v2
    quotes:
      - 'Browsing overview Action Description Products Searched User searched for products Product List Viewed User viewed a product list or category Product List Filtered'
      - 'Promotion Viewed User viewed promotion Promotion Clicked User clicked on promotion'
      - 'Checkout Step Completed User completed a checkout step Payment Info Entered User added payment information Order Completed User completed the order Order Updated User updated the order Order Refunded User refunded the order Order Cancelled User cancelled the order'
      - 'Coupon Denied Coupon was denied from a user''s shopping cart or order'
      - 'Wishlist Product Added to Cart User added a wishlist product to the cart'
      - 'Product Shared Shared a product with one or more friends Cart Shared'
      - 'Product Reviewed User reviewed a product'
      - 'Order total after discounts but before taxes and shipping'
      - 'Subtotal ($) with shipping and taxes added in.'
      - 'Not all destinations support every event listed here and accept arrays as properties.'
  - url: https://www.twilio.com/docs/segment/connections/spec/b2b-saas
    quotes:
      - 'Account Created Account Deleted Signed Up Signed In Signed Out Invite Sent Account Added User Account Removed User Trial Started Trial Ended'
  - url: https://www.twilio.com/docs/segment/connections/spec/mobile
    quotes:
      - 'Application Installed Application Opened Application Backgrounded Application Foregrounded Application Updated Application Uninstalled Application Crashed'
      - 'Install Attributed Push Notification Received Push Notification Tapped Push Notification Bounced Deep Link Opened Deep Link Clicked'
      - 'The following events will be tracked automatically when lifecycle events are enabled in all mobile libraries: Application Installed Application Opened Application Updated'
      - 'In Kotlin, Swift, and React Native, the following additional events are tracked: Application Backgrounded'
      - 'In Swift, the following event is also tracked: Application Foregrounded'
      - 'Segment does not collect any campaign events automatically unless configured to do so.'
  - url: https://www.twilio.com/docs/segment/connections/spec/video
    quotes:
      - 'Below is the full list of Video Playback Events.'
      - 'Below is the full list of Video Content Events.'
      - '"event": "Video Playback Buffer Completed"'
      - '"event": "Video Playback Exited"'
      - '"event": "Video Content Completed"'
      - '"event": "Video Ad Completed"'
      - 'To track changes in video quality, send a Video Quality Updated event whenever the quality changes'
      - 'Heartbeats that you can fire every n seconds to track how far into the content the user is currently viewing'
      - 'User views content for 20 seconds and we have 10 second heartbeats'
  - url: https://www.twilio.com/docs/segment/connections/spec/email
    quotes:
      - 'This guide explains what data should be sent to Segment from Email tools'
      - 'Email Bounced Email Delivered Email Link Clicked Email Marked as Spam Email Opened Unsubscribed'
  - url: https://www.twilio.com/docs/segment/connections/spec/live-chat
    quotes:
      - 'Live Chat Conversation Started Live Chat Conversation Ended Live Chat Message Sent Live Chat Message Received'
      - 'targeted to partners who send Live Chat data back into Segment'
  - url: https://www.twilio.com/docs/segment/connections/spec/ab-testing
    quotes:
      - 'The one semantic event for recording A/B Test experiments is Experiment Viewed.'
      - 'targeted to partners who send A/B testing data back into Segment'
      - 'experiment_id String The experiment''s ID. experiment_name String'
      - 'variation_id String The variation''s ID. variation_name String'
order: 1
---

Segment calls its event format the **Spec**. It maps the standard names below to each tool that supports them,[^3] for example `Order Completed` to a tool's purchase event. Copy the names exactly, capitals included: a different name is just a custom event.

## The six calls

| Call[^2] | Records | Key fields |
|---|---|---|
| `identify` | Who the person is | `userId`, `traits` |
| `track` | Something they did | `event`, `properties` |
| `page` | A web page view | `name`, `properties` |
| `screen` | An app screen view | `name`, `properties` |
| `group` | The company or account they belong to | `groupId`, `traits` |
| `alias` | That two IDs are one person | `previousId`, `userId` |

A call needs a `userId` or an `anonymousId`. Each also carries `messageId`, `integrations` and `context`: page, device, campaign, library and more. The website and mobile libraries fill in most of `context`; server libraries fill in only `library`. Segment's servers add the IP address, for browser and app events only.[^1]

There are four times: `originalTimestamp` (the device clock), `sentAt`, `receivedAt` (Segment's clock) and `timestamp`, which Segment corrects as `receivedAt − (sentAt − originalTimestamp)`. Use `timestamp` when the order of events matters.[^1]

## Reserved names

Use these only for their stated meaning.

| Where | Names |
|---|---|
| Track properties[^3] | `revenue`, `currency` (US dollars are assumed if it is missing), `value` |
| Page properties[^4] | `name`, `path`, `referrer`, `search`, `title`, `url`, `keywords` |
| User traits[^5] | `address`, `age`, `avatar`, `birthday`, `company`, `createdAt`, `description`, `email`, `firstName`, `gender`, `id`, `lastName`, `name`, `phone`, `title`, `username`, `website` |

The page `url` is taken from the canonical link when there is one, then from the address.[^4] Traits may be written in camelCase or snake_case, but pick one: some destinations treat the two as different traits.[^5]

## Ecommerce

Not every destination supports every event here, or accepts a list of products.[^6]

| Stage[^6] | Events |
|---|---|
| Browsing | `Products Searched`, `Product List Viewed`, `Product List Filtered` |
| Promotions | `Promotion Viewed`, `Promotion Clicked` |
| Ordering | `Product Clicked`, `Product Viewed`, `Product Added`, `Product Removed`, `Cart Viewed`, `Checkout Started`, `Checkout Step Viewed`, `Checkout Step Completed`, `Payment Info Entered`, `Order Updated`, `Order Completed`, `Order Refunded`, `Order Cancelled` |
| Coupons | `Coupon Entered`, `Coupon Applied`, `Coupon Denied`, `Coupon Removed` |
| Wishlists | `Product Added to Wishlist`, `Product Removed from Wishlist`, `Wishlist Product Added to Cart` |
| Sharing and reviews | `Product Shared`, `Cart Shared`, `Product Reviewed` |

Products use `product_id`, `sku`, `name`, `price`, `quantity`, `category`, `brand`, `variant`, `coupon`, `position`, `url` and `image_url`. `Order Completed` adds `order_id`, `checkout_id`, `affiliation`, `subtotal`, `revenue`, `total`, `shipping`, `tax`, `discount`, `coupon`, `currency` and a `products` list.[^6] See [Orders](doc:segment/setup/track-events#orders) for how `revenue` and `total` differ.

## B2B software

`Signed Up`, `Signed In`, `Signed Out`, `Account Created`, `Account Deleted`, `Invite Sent`, `Account Added User`, `Account Removed User`, `Trial Started`, `Trial Ended`.[^7]

## Mobile apps

| Kind[^8] | Events |
|---|---|
| Lifecycle | `Application Installed`, `Application Opened`, `Application Backgrounded`, `Application Foregrounded`, `Application Updated`, `Application Uninstalled`, `Application Crashed` |
| Campaigns | `Install Attributed`, `Push Notification Received`, `Push Notification Tapped`, `Push Notification Bounced`, `Deep Link Opened`, `Deep Link Clicked` |

With lifecycle tracking on, every mobile library sends Installed, Opened and Updated by itself. Kotlin, Swift and React Native also send Backgrounded, and Swift sends Foregrounded. Campaign events are not collected unless you configure them.[^8]

## Video

| Kind[^9] | Events |
|---|---|
| Playback | `Video Playback Started`, `Video Playback Paused`, `Video Playback Interrupted`, `Video Playback Buffer Started`, `Video Playback Buffer Completed`, `Video Playback Seek Started`, `Video Playback Seek Completed`, `Video Playback Resumed`, `Video Playback Completed`, `Video Playback Exited` |
| Content | `Video Content Started`, `Video Content Playing`, `Video Content Completed` |
| Ads | `Video Ad Started`, `Video Ad Playing`, `Video Ad Completed` |
| Quality | `Video Quality Updated` |

The `Playing` events are heartbeats you send every few seconds while content plays; Segment's examples use 10 seconds.[^9]

## Email, chat and tests

| Area | Events |
|---|---|
| Email[^10] | `Email Delivered`, `Email Opened`, `Email Link Clicked`, `Email Bounced`, `Email Marked as Spam`, `Unsubscribed` |
| Live chat[^11] | `Live Chat Conversation Started`, `Live Chat Conversation Ended`, `Live Chat Message Sent`, `Live Chat Message Received` |
| A/B tests[^12] | `Experiment Viewed`, with `experiment_id`, `experiment_name`, `variation_id`, `variation_name` |

Segment wrote these lists for the tools that send such data back to it,[^10][^11][^12] so these events usually arrive from those tools rather than from your code.
