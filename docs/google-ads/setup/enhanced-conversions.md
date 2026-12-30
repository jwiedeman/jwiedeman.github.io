---
title: Enhanced conversions
summary: Send a hashed email, phone or address with each conversion so Google can match it to a signed-in account when the click ID is missing. One setting now covers web and leads.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/9888656
    quotes:
      - "It supplements your existing conversion by sending hashed first party conversion data"
      - "The data is then used to match your customers to Google accounts, which were signed-in to when they engaged with one of your ads."
      - "Relevant for advertisers who want to track sales and events that happen on a website."
      - "Relevant for advertisers who want to track sales that happen off a website"
      - "together with imported offline lead conversions"
  - url: https://support.google.com/google-ads/answer/13258081
    quotes:
      - "As of April 2026, enhanced conversions for web and leads have been combined into a single setting."
      - "all users have been migrated to this unified setting"
      - "Conversions measured by importing Google Analytics goals aren't supported for enhanced conversions."
      - "If you set up conversion using URL, you can only set up enhanced conversions using the JavaScript or CSS selectors options or automatic enhanced conversions."
      - "Go to Settings within the the Goals icon"
      - "Expand the “Enhanced conversions” section."
      - "The Google Ads Data Processing Terms apply to enhanced conversions. Select Agree"
      - "If you send Google enhanced conversions data in a way that's different from what you've already selected in Google Ads, that data may not be processed."
      - "Google Ads now accepts user-provided data from website tags, Data Manager, and API connections simultaneously."
      - "Inspects the page for strings matching configured data types."
      - "You can exclude specific CSS selectors by clicking Add exclusions."
      - "This improves accuracy by consistently sending properly formatted data when the tag fires."
      - "Code snippet data is always prioritized."
      - "Address (first name, last name, postal code, and country are required)"
      - "A phone number can also be provided along with an email or full name and address (but not by itself)"
      - "You can either send unhashed data for Google to normalize and hash or encrypt automatically, or you can send pre-hashed data."
      - "it must be 11 to 15 digits including a plus sign (+) prefix and country code with no dashes, parentheses, or spaces"
      - "Use 2-letter country codes, per the ISO 3166-1 alpha-2 standard."
      - "remove the field entirely rather than leaving it blank"
      - "up to 3 for phone and email and 2 for address"
      - "the ads cookie will be subject to the ad_storage consent status"
      - "Google will by default use an ads cookie to collect hashed, first-party customer data on your behalf"
      - 'Look for a parameter "em" with a hashed string as the value.'
      - "then you're sending the enhanced conversions parameter but it's empty"
      - "About 72 hours after implementing enhanced conversions, you'll be able to view the tag diagnostics report"
      - "After about 30 days you'll be able to view the impact of enhanced conversions on your reporting."
      - "googleadservices.com/pagead/conversion/"
      - "google.com/pagead/1p-conversion/"
      - "The value should start with “tv.1~em” followed by a long string of characters."
      - "This may happen if user-provided data isn’t available at the time of conversion."
      - "sha256_email_address"
      - "address.street User street address."
      - "sha256_phone_number"
      - "turning them off will not affect your existing conversion data"
      - "make sure it's available in your code on the conversion page"
  - url: https://support.google.com/google-ads/answer/13262500
    quotes:
      - "A phone number can also be provided as a standalone match key but is recommended alongside an email"
      - "isn't available on the conversion event page, but is available on a previous page"
      - "Select Google Ads User-Provided Data Event."
      - "You must select “form submission” for enhanced conversions to work properly."
  - url: https://support.google.com/google-ads/answer/13802165
    quotes:
      - "Using personal data for online advertising is disabled, including use cases supported by user_id and user-provided data"
  - url: https://developers.google.com/google-ads/api/docs/conversions/enhanced-conversions/web-setup
    quotes:
      - "within 24 hours of the conversion event, instead of at the same time"
      - "Google Ads doesn't support enhanced conversions for web when a click populates the gbraid or wbraid parameter instead of the gclid parameter"
      - "Don't hash the following data: Country (country_code, formatted as a two-letter ISO 3166-1 alpha-2 code) State (state) City (city) Postal code or ZIP code (postal_code)"
      - "Remove leading and trailing whitespaces. Convert the text to lowercase."
      - "Remove periods (.): From the username portion"
      - "remove the first plus sign (+) and all subsequent characters up to the @ symbol"
      - "do not remove periods or plus suffixes from the username"
  - url: https://support.google.com/google-ads/answer/16884284
    quotes:
      - "Enhanced conversions for web and leads will be combined into a single feature with a simple on/off switch. You will no longer see different method selections in your Google Ads account."
      - "Starting in June 2026"
      - "Expand the Customer data use panel."
  - url: https://developers.google.com/tag-platform/tag-manager/server-side/ads-setup
    quotes:
      - "sha256_street: await hashString(streetAddress)"
order: 3
---

Cookies get blocked, expire or never get written. Enhanced conversions add a second way to match: the customer details typed into your checkout or form, hashed with SHA-256, which Google compares with accounts that were signed in when the person engaged with your ad.[^1] For the general idea and how other platforms differ, see [enhanced conversions](doc:concepts/tracking/enhanced-conversions).

There are two uses:[^1]

| | For web | For leads |
|---|---|---|
| The sale happens | On your website | Later, off the website, from a website lead |
| What you send | Customer data with the online conversion | Customer data with the form, then the sale by [import](doc:google-ads/setup/server-side) |

Since April 2026 the two are one setting, and every account has been moved to it.[^2]

## When it cannot work

- **Conversions imported from GA4** are not supported. Create a separate action measured by the Google tag or Tag Manager.[^2]
- **Codeless actions**, the ones defined by a page URL, can use automatic detection, CSS selectors or JavaScript variables, but not the code snippet.[^2]
- **Clicks that carry only `gbraid` or `wbraid`** are excluded from the web version, according to the Google Ads API documentation.[^5]

## Turn it on

1. Go to [[fact:google-ads#goals_settings_path]] and expand **Enhanced conversions**.[^2] Another Google page calls this panel **Customer data use**.[^6]
2. Tick **Turn on enhanced conversions**, read the customer data terms and click **Agree**. You are accepting Google's data processing terms for this data, so involve whoever owns privacy.[^2]
3. If you are asked for a method, choose the one you will really use, such as **Google tag** or **Google Tag Manager**.[^2]
4. For the Google tag, open **Tag details** and choose how the tag finds the data.[^2]

Google's pages disagree about step 3. One announces that the choice of method disappears from June 2026.[^6] The setup page still lists it, and says both that tags, Data Manager and the API are accepted side by side and that data sent by a method you did not select may not be processed.[^2] If you still see the choice, make it match what you use, then check the diagnostics.

## How the tag finds the data

| Option | How | Judgment |
|---|---|---|
| Automatic detection | The tag scans the page for text that looks like customer data. You can exclude CSS selectors[^2] | Least effort, least control |
| CSS selectors or JavaScript variables | You point the tag at the fields[^2] | Selectors break when the layout changes |
| Code snippet | You pass the values yourself. Wins if you combine methods[^2] | Most accurate |

The details must be available on the page where the conversion fires.[^2] If the email is typed one page earlier, Tag Manager has a **Google Ads User-Provided Data Event** tag for that page. It needs a **Form Submission** trigger.[^3]

The snippet goes on the conversion page, before the conversion event:

```javascript
gtag('set', 'user_data', {
  email: 'customer@example.com',
  phone_number: '+15035550123',
  address: {
    first_name: 'Ana',
    last_name: 'Lopez',
    street: '123 Main St',
    city: 'Portland',
    region: 'OR',
    postal_code: '97201',
    country: 'US'
  }
});
```

This is Google's documented shape with made-up values; it has not been run against a real account. The rules for it:[^2]

- Send an email if you can. The alternative is an address, which needs at least first name, last name, postal code and country.
- Phone numbers are `+`, country code and digits only, 11 to 15 characters. `country` is a two-letter ISO code.
- Leave out fields you do not have. Do not send them blank.
- You can send up to three emails or phone numbers and two addresses, as arrays.
- Send plain values and Google hashes them, or hash them yourself and use keys such as `sha256_email_address` and `sha256_phone_number`.

Do not rely on a phone number alone. Google's page for the Google tag says it does not count by itself,[^2] while its page for Tag Manager says it does.[^3]

## Hashing it yourself

Normalize first, or the hashes will not match. Trim spaces and lowercase everything. For `gmail.com` and `googlemail.com` only, remove the dots in the name and anything from the first `+`. Then hash email, phone, first name, last name and street address with SHA-256. Do not hash country, state, city or postal code.[^5] That list is for the Google Ads API. For tags, the Google Ads help page lists no hashed key for the street,[^2] while Google's server-side tagging guide uses `sha256_street`.[^7] Sending the street plain, for the tag to hash, avoids the question.

## Consent and timing

- If the visitor denied `ad_user_data` in [consent mode](doc:google-ads/setup/consent), customer data is not used.[^4]
- Automatic detection and CSS selectors keep the hashed data in an advertising cookie until the conversion, so they depend on `ad_storage` as well.[^2]
- Through the Google Ads API you send the customer data separately, within 24 hours of the conversion.[^5]
- Keep the data out of the address. A thank-you page with `?email=` in its URL [leaks it](doc:concepts/consent-and-privacy/pii-exposure) to every other tag on the page.

## Check it

1. Make a test conversion with the browser's **Network** tab open and find the request to `googleadservices.com/pagead/conversion/`, or on some browsers `google.com/pagead/1p-conversion/`.
2. In its payload, look for `em`. Google describes a prefix of `tv.1~em` followed by a long string. A prefix alone indicates an empty parameter. Check whether the data was available when the conversion fired.[^2]
3. After about 72 hours, open the conversion action under **Goals → Summary** and read its **Diagnostics** tab. Allow about 30 days before judging the effect in reports.[^2]

Repeat the first two steps after any checkout change. A populated field confirms something was sent. It cannot show whether Google matched the conversion to a user or how much the reports will change. Use Diagnostics for processing issues and compare reporting only after the reporting window above.[^2]

For a checkout with separate contact and payment screens, test both guest and signed-in orders. Record the screen where the tag fires and whether the field was present, empty or populated. Leave the actual customer data and full request payload out of the test notes.

You can switch the feature off for one action or for the account. Conversions already recorded stay as they are.[^2]
