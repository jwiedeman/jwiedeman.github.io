---
title: Events and parameters
summary: 'The events the Spotify Pixel accepts, the parameters each one keeps, and the matching Conversions API names and fields.'
status: proven
checked: 2026-12-22
sources:
  - url: https://pixel.byspotify.com/ping.min.js
    quotes:
      - 'an=["configure","conf","click","view","alias","signup","custom","product","purchase","addtocart","checkout","lead","custom_event_1","custom_event_2","custom_event_3","custom_event_4","custom_event_5"]'
      - 'Unsupported event type: '''
      - 'action="product",n.fields=mt(mt({},n.fields),{value:g(),currency:_(),product_id:_(),product_name:_(),product_type:_(),product_vendor:_()'
      - 'action="addtocart",n.fields=gt(gt({},n.fields),{value:g(),quantity:y(),currency:_(),product_id:_(),product_name:_(),product_type:_(),product_vendor:_(),variant_id:_(),variant_name:_()'
      - 'action="purchase",n.fields=Ot(Ot({},n.fields),{value:g(),quantity:y(),currency:_(),discount_code:_(),order_id:_(),is_new_customer:w(),line_items:b({'
      - 'action="checkout",n.fields=Et(Et({},n.fields),{value:g(),quantity:y(),currency:_(),discount_code:_(),line_items:b({'
      - 'action="lead",n.fields=he(he({},n.fields),{type:_(),category:_(),value:g(),currency:_()})'
      - '{sign_up_method:_()}'
      - 'this.fields={event_id:_()}'
      - 'custom_event_name:_(),value:g(),quantity:y(),currency:_()'
      - 'action="click",n.fields=we(we({},n.fields),{type:_(),category:_()})'
      - 't.emit("configured",p),t.emit("view")'
      - 'n.fields=C({url:_(),referrer:_(),inIframe:w()'
      - 't.on("purchase",r),t.on("PURCHASE",r)'
      - 'variant_name:_(),id:_(),email:_(),line_items:b({'
      - '["True","true","1",1,!0].indexOf(t)>-1'
      - '"".concat("2.6.1","-")'
      - '{value:g(),quantity:y(),product_id:_(),product_name:_(),product_type:_(),product_vendor:_(),variant_id:_(),variant_name:_()}'
  - url: https://developer.spotify.com/documentation/ads-api/guides
    quotes:
      - 'Allowed values: VIEW, PRODUCT, CHECK_OUT, ADD_TO_CART, PURCHASE, LEAD, SIGN_UP, CUSTOM_EVENT_1, CUSTOM_EVENT_2, CUSTOM_EVENT_3, CUSTOM_EVENT_4, CUSTOM_EVENT_5'
      - 'the UUID for your data source (from Ads Manager)'
      - 'event_id [Required]'
      - 'event_time [Required]'
      - 'user_data [Required]'
      - 'device_id (SHA256 device id)'
      - '"device_id": "rawdeviceid123xyz"'
      - 'event_details [Optional]'
      - 'must start with "http://" or "https://"'
      - 'Allowed values:WEB, APP, OFFLINE'
      - 'If true, the event will not be used for retargeting, only for attribution.'
      - 'CAPI currently accepts four (4) identifier types'
  - url: https://help.adanalytics.spotify.com/how-does-the-alias-id-event-work
    quotes:
      - 'match Spotify Ad Analytics'' internal cookie ID with your own hashed internal user IDs'
order: 1
---

## Events

The pixel names are the ones in Spotify's own script, version 2.6.1. Anything else logs "Unsupported event type" in the browser console.[^1] The Conversions API spells several of them differently.[^2]

| Event | Pixel call | Conversions API `event_name` |
|---|---|---|
| Page view | `view` | `VIEW` |
| Product view | `product` | `PRODUCT` |
| Lead | `lead` | `LEAD` |
| Sign-up | `signup` | `SIGN_UP` |
| Add to cart | `addtocart` | `ADD_TO_CART` |
| Start checkout | `checkout` | `CHECK_OUT` |
| Purchase | `purchase` | `PURCHASE` |
| Custom event 1 to 5 | `custom_event_1` … `custom_event_5` | `CUSTOM_EVENT_1` … `CUSTOM_EVENT_5` |

Write names in lower case. The events in the table also work in capitals. A mixed form such as `Purchase` passes the script's name check, but nothing handles it, so the event is lost without a warning.[^1]

The script also accepts `alias`, which links a visitor to your own hashed user ID in Spotify Ad Analytics,[^3] and `click`, which takes `type` and `category`. `conf` sets the pixel up. `configure` does the same and also sends a page view, so do not follow it with `view`. `custom` is on the accepted list but does nothing.[^1]

## Pixel parameters

Each event keeps only the parameters in its row. The script drops any other name without a warning.[^1]

| Event | Parameters |
|---|---|
| All except `view` | `event_id` |
| `view` | `url`, `referrer`. Both are filled in for you |
| `product` | `value`, `currency`, `product_id`, `product_name`, `product_type`, `product_vendor` |
| `addtocart` | The same, plus `quantity`, `variant_id`, `variant_name` |
| `checkout` | `value`, `quantity`, `currency`, `discount_code`, `line_items` |
| `purchase` | The same as checkout, plus `order_id`, `is_new_customer` |
| `lead` | `type`, `category`, `value`, `currency` |
| `signup` | `sign_up_method` |
| `custom_event_1` to `5` | All of the commerce and lead fields above, plus `custom_event_name`, `url`, `id` and `email` |

Because `view` drops `event_id`, page views sent from both the browser and a server have no shared ID to match on. An `email` on a custom event is sent as you wrote it: only `alias` hashes it, so do not put a plain address there.[^1]

`value` is read as a decimal number and `quantity` as a whole number, so `"133.55"` works, `"$133.55"` becomes empty and `"1,299.00"` becomes 1. `is_new_customer` takes `true`, `"true"` or `1`. A line item can hold `value`, `quantity` and the product and variant fields.[^1]

## Conversions API fields

From Spotify's developer guide.[^2]

| Field | Required | Notes |
|---|---|---|
| `capi_connection_id` | Yes | UUID of the data source. Sent once per request |
| `event_name` | Yes | From the table above |
| `event_id` | Yes | Unique per event. Match the pixel's `event_id` for deduplication |
| `event_time` | Yes | ISO 8601, UTC recommended |
| `user_data` | Yes | At least one of `ip_address`, `device_id`, `hashed_emails`, `hashed_phone_number` |
| `event_details` | No | `currency`, `amount`, `content_category`, `content_name` |
| `event_source_url` | No | Must start with `http://` or `https://` |
| `action_source` | No | `WEB`, `APP` or `OFFLINE` |
| `opt_out_targeting` | No | `true` uses the event for attribution but not retargeting |

Money is called `value` in the pixel and `amount` in the API. The guide contradicts itself on `device_id`: the field list says it is SHA-256 hashed, while the sample request sends a raw ID.[^2]
