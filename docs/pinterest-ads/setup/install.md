---
title: Install the tag
summary: Copy the Pinterest Tag base code from Ads Manager's Conversions page, put it in the head of every page once, and expect it to show as verified within about three hours.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.pinterest.com/en/business/article/install-the-pinterest-tag
    quotes:
      - 'Get a Pinterest business account Create an advertiser account'
      - 'you’ll see these partners listed below Install your Pinterest tag'
      - 'it can take up to 24 hours to be reflected in Ads Manager'
      - 'you''ll need to use your desktop to install the Pinterest tag'
      - 'Email instructions: Click Email instruction at the bottom left corner'
  - url: https://help.pinterest.com/en/business/article/install-the-base-code
    quotes:
      - 'Click Tag manager at the left-side navigation. Click Install the Pinterest tag. Click Skip at the bottom-right of your screen. Click Copy code below the gray box.'
      - 'We do not recommend that you copy and paste this sample base code below.'
      - '!function(e){if(!window.pintrk){window.pintrk=function(){'
  - url: https://developers.pinterest.com/docs/track-conversions/pinterest-tag/
    quotes:
      - 'It must appear only once on a page and must run before the subsequent event code.'
      - 'We recommend putting the code on every page of your website.'
      - 'the Pinterest Conversion Tag can be added as a custom tag in every tag manager'
      - 'The JavaScript tag''s em parameter accepts both hashed and un-hashed email addresses.'
      - 'updating your base code to set the fp_cookie parameter to false'
      - 'updating your base code to set the fp_localStorage parameter to false'
      - 'Partners that use the img tag will need to format and hash the email address and external ID themselves.'
      - 'The em and external_id parameters should be added to both the base code and the event code img tags.'
      - 'your base code is correctly implemented if the tag shows a verified status in the conversion manager'
      - 'Your tag should be verified within 3 hours of its first use.'
      - 'how many raw pixels fired for the event in the past 24 hours'
  - url: https://help.pinterest.com/en/business/article/enhanced-match
    quotes:
      - 'match site events when there’s no Pinterest cookie present'
      - 'will hash any un-hashed <email_address> in the browser using SHA-256'
      - 'Click Enroll this feature next to the Enhanced match option'
  - url: https://help.pinterest.com/en/business/article/automatic-enhanced-match
    quotes:
      - 'automatic enhanced match and all customer information details will be enabled by default'
      - 'The Pinterest tag is loaded in the same environment as the tag on the page and not in an iFrame'
  - url: https://help.pinterest.com/en/business/article/create-an-advertiser-account
    quotes:
      - 'you need to set up a separate Pinterest Tag and create audiences for each of your ad accounts'
  - url: https://help.pinterest.com/en/business/article/verify-the-pinterest-tag
    quotes:
      - 'Enter your website’s URL below Website URL. Click Launch.'
      - 'The Pinterest tag Helper is a Google Chrome extension'
order: 1
---

You need a Pinterest business account and an ad account first,[^1] and each ad account has its own tag.[^6] Do this on a desktop computer; the set-up is not available on phones.[^1]

## 1. Get the base code

1. Log in to the business account and open [[fact:pinterest-ads#conversions_path]].[^1]
2. If your shop platform is listed as an integration partner,[^1] use that and do not paste code as well. Two installs can count everything twice.
3. Otherwise click **Tag manager → Install the Pinterest tag → Skip**, then **Copy code**.[^2] **Email instructions** sends the steps to a developer instead.[^1]
4. The next screen is about automatic enhanced match, which reads and hashes what visitors type into your forms. It is on by default, with every field, for a new advertiser.[^5] Decide on purpose, and read [consent](doc:pinterest-ads/setup/consent#form-data-is-collected-by-default) first.

## 2. Add it to every page

Paste the base code between `<head>` and `</head>` on every page, once per page. It must run before any [event code](doc:pinterest-ads/setup/track-events).[^3] It looks like this, but use your own copy from Ads Manager, as Pinterest asks:[^2]

```html
<script type="text/javascript">
!function(e){if(!window.pintrk){window.pintrk=function(){
window.pintrk.queue.push(Array.prototype.slice.call(arguments))};
var n=window.pintrk;n.queue=[],n.version="3.0";
var t=document.createElement("script");t.async=!0,t.src=e;
var r=document.getElementsByTagName("script")[0];
r.parentNode.insertBefore(t,r)}}("https://s.pinimg.com/ct/core.js");
pintrk('load', 'YOUR_TAG_ID');
pintrk('page');
</script>
<noscript>
<img height="1" width="1" style="display:none;" alt=""
src="https://ct.pinterest.com/v3/?tid=YOUR_TAG_ID&event=init&noscript=1" />
</noscript>
```

We have not run this against a live tag. Any tag manager can load it as a custom tag.[^3] Do not put it in an iframe, because automatic enhanced match does not work there.[^5]

## Options on load

The third argument to `load` takes settings:[^3]

```js
pintrk('load', 'YOUR_TAG_ID', {
  em: 'person@example.com',
  external_id: 'SHA256_OF_YOUR_CUSTOMER_ID'
});
```

| Option | Effect |
|---|---|
| `em` | Enhanced match: helps match visitors who have no Pinterest cookie. Takes a plain or hashed email address, and hashes a plain one in the browser with SHA-256[^4] |
| `external_id` | Your own customer or visitor ID. Pinterest's example passes it already hashed, and promises browser hashing only for the email, so hash it yourself[^3] |
| `fp_cookie: false` | Does without [first-party cookies](doc:pinterest-ads/setup/click-ids) on your domain[^3] |
| `fp_localStorage: false` | Does without local storage on your domain[^3] |

Pass `em` only when you know the address. Enhanced match also has to be enrolled in Ads Manager, under **Conversions → Event quality → Show more product features**.[^4] In the `<noscript>` image, you must remove spaces from the email, lowercase it, hash it and add it as `&pd[em]=`, in the base code and in every event image.[^3]

## 3. Check it

- **Status.** The tag should show as **verified** within three hours of first use,[^3] though Pinterest's help allows up to 24.[^1]
- **Tag event history.** Click the tag in Ads Manager to see each event, when it was last seen and how many fired in the past 24 hours.[^3]
- **Test events.** In **Conversions → Test events**, enter your site's address, click **Launch** and use the site. Your actions appear in the log.[^7]
- **Pinterest Tag Helper.** Pinterest's Chrome extension shows the events and data on any page.[^7]

## Next

[Add event code](doc:pinterest-ads/setup/track-events), then the [Conversions API](doc:pinterest-ads/setup/server-side).
