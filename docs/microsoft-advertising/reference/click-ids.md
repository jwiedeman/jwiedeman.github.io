---
title: Click IDs and cookies
summary: Auto-tagging adds msclkid to landing page addresses, and UET stores it in the _uetmsclkid cookie for 90 days, beside visitor and session cookies.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_microsoftclickid
    quotes:
      - "Auto-tagging of MSCLKID is enabled by default."
      - "Select Settings > Account level options."
      - "Clear the Add Microsoft Click ID (MSCLKID) to URLs to allow conversion tracking checkbox."
      - "If you don't have auto-tagging of Microsoft Click ID enabled, these conversions aren't tracked."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_uetv2creategoal
    quotes:
      - "When you create a conversion goal, Microsoft Advertising automatically enables auto-tagging of Microsoft Click ID"
      - "Doing so will make it impossible to import offline conversions"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_microsoftclickidcheck
    quotes:
      - "The msclkid value is a guid and always 32 characters long."
      - "Auto-tagging appends the msclkid before any hash tag (#) fragments"
      - "Bat.js UET tags expect to observe the msclkid parameter as a top-level parameter in the page URL where the tags are loaded."
      - "If the appended msclkid parameter is still in the URL after the page loads, then auto-tagging works."
      - "configure your web server to simply pass in parameters"
      - "msclkid=01234567890123456789012345678901"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
    quotes:
      - "Cookie name: _uetmsclkid Cookie expiration date: 90 days"
      - "Format: GUID followed by extra byte indicating whether the current value is a new one (unique to that session)"
      - "if cookies are blocked by the browser or no ad select information exists in cookie, and the msclkid parameter isn't in the landing page URL"
      - "added to the end if cookies are blocked by the browser and the msclkid parameter is in the landing page URL"
      - "UET stores this data in a first-party cookie."
      - "This contains the session ID for a unique session on the site."
      - "This cookie stores clxid, which is used to improve the accuracy of conversion tracking and ad measurement for eligible commerce or product listing referrals."
      - "Advertisers may choose to store the user ID in a first-party cookie named"
      - "if the value is set to 1, no UET events will fire"
      - "UET will also collect the IP address and the Microsoft cookie (with an expiration date of 13 months)."
      - "This is a Microsoft cookie that contains a binary flag."
      - "It's a partition cookie."
      - "If you do not want the UET tag to set any first-party cookies, you can opt-out by including the following parameter in your UET tracking code: storeConvTrackCookies:false"
      - "UET collects the following data and Microsoft Advertising retains it for 390 days."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2offlineconversion
    quotes:
      - "the MSCLKID is only available on the landing page URL"
      - "multiple clicks on the same ad from the same user will result in multiple click IDs"
  - url: https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
    quotes:
      - "Overwrite the stored value when a newer msclkid is captured."
      - "Use a suggested retention period of 90 days."
      - "specify msclkid without hyphens (-)"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_consent
    quotes:
      - "First-party cookies are not read nor written for UET."
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP detects such link decoration and caps the expiry of cookies created in JavaScript on the landing webpage to 24 hours."
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website."
order: 2
---

## msclkid

With auto-tagging on, the landing page address gets `?msclkid=` and a 32-character ID.[^3] Every click has its own, even two clicks by one person on the same ad.[^5]

It is on by default.[^1] Creating a conversion goal also switches it on.[^2] The setting is the checkbox **Add Microsoft Click ID (MSCLKID) to URLs to allow conversion tracking** under [[fact:microsoft-advertising#auto_tagging_path]]. Leave it on: without it, conversions are lost in browsers that do not return Microsoft's own cookie,[^1] and Microsoft says offline conversions cannot be imported.[^2]

The ID is only in the address of the landing page.[^5] UET copies it into a cookie, but if you need it on a server or in a CRM you have to [capture it yourself](doc:microsoft-advertising/setup/server-side#import-offline-conversions). Keep the latest one per person, for the 90 days Microsoft suggests, and send it to the Conversions API without hyphens.[^6]

### Test that it survives

Open your final URL with this added, and look at the address when the page has loaded:[^3]

```
?msclkid=01234567890123456789012345678901
```

If the parameter is gone, a redirect dropped it. Advertise the address the redirect leads to, or make the redirect pass the query string on. It must be a normal parameter in front of any `#`, and the server must not change its case or value.[^3]

### What UET sends

In UET requests the ID has a suffix: `-1` marks one that is new in this session, and `1N` one that came from the address while cookies are blocked. A bare `N` means there is no ID at all.[^4]

## Cookies

All from Microsoft's own list.[^4]

| Cookie | Domain | Holds | Lifetime |
|---|---|---|---|
| `_uetmsclkid` | Yours | The last Microsoft click ID | [[fact:microsoft-advertising#msclkid_cookie_lifetime]] |
| `_uetclxid` | Yours | A second ID, for eligible commerce and product listing referrals | 90 days |
| `_uetvid` | Yours | A visitor ID | Not stated |
| `_uetsid` | Yours | A session ID | Not stated |
| `_uetuid` | Yours, if you set it | Your own anonymous ID for a signed-in user. UET reads it | You decide |
| `_uetmsdns` | Yours, if you set it | `1` stops all UET events | You decide |
| `MUID` | Microsoft's | An ID for the browser | 13 months |
| `MR` | Microsoft's | A yes/no flag | Not stated |
| `MSPTC` | Not stated | A visitor ID, in a partitioned cookie | Not stated |

UET writes none of its first-party cookies when the tag has `storeConvTrackCookies: false`,[^4] or while [consent](doc:microsoft-advertising/setup/consent) is denied.[^7]

Ninety days is the upper bound. Safari deletes cookies made by JavaScript after seven days without interaction with the site. Where it detects cross-site tracking through a click ID in the address, it limits those made on the landing page to 24 hours.[^8] We found no statement on whether it treats `msclkid` that way.

## When the sale is on another domain

A cookie on the landing page's domain cannot be read on a second one, so a tag there does not know the click. We found no cross-domain setting in Microsoft's UET help. Passing `msclkid` along in links to the second domain should work, since UET reads it from the address of whatever page it is on,[^3] but we have not tested it.

Microsoft keeps UET data, page addresses and these IDs included, for [[fact:microsoft-advertising#uet_data_retention]].[^4]
