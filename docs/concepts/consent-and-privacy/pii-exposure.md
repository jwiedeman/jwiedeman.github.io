---
title: "Personal data in analytics"
group: "Personal data"
order: 1
terms: ["PII"]
summary: "How email addresses and names slip into analytics through page addresses, forms and the data layer, and how to stop them at the source."
status: proven
checked: 2026-12-22
sources:
  - url: https://marketingplatform.google.com/about/analytics/terms/us/
    quotes:
      - "You will not and will not assist or permit any third party to pass information, hashed or otherwise, to Google that Google could use or recognize as personally identifiable information"
      - "except where permitted by, and subject to, the policies or terms of Google Analytics features made available to You"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/config
    quotes:
      - "Specifies the full URL of the page. Defaults to the user's document.location value."
      - "Defaults to the user's document.referrer value."
      - "In Google Tag Manager, set page_location in your destination tag's Configuration settings."
      - "gtag('set', 'page_location', 'https://example.com/page1');"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form
    quotes:
      - "get (default): The GET; form data appended to the action URL with a ? separator."
      - "post: The POST method; form data sent as the request body."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy
    quotes:
      - "Send the origin, path, and query string when performing a same-origin request. For cross-origin requests send the origin (only)"
      - "This is the default policy if no policy is specified"
  - url: https://www.ftc.gov/policy/advocacy-research/tech-at-ftc/2024/07/no-hashing-still-doesnt-make-your-data-anonymous
    quotes:
      - "Companies should not act or claim as if hashing personal information renders it anonymized."
      - "the same input data will always create the same hash"
      - "Because these sets are small, they are trivially reversible through guess and check"
      - "the outcome was the same: Facebook allegedly learned who was seeking counselling for mental health"
  - url: https://www.ftc.gov/news-events/news/press-releases/2023/07/ftc-gives-final-approval-order-banning-betterhelp-sharing-sensitive-health-data-advertising
    quotes:
      - "requiring online counseling service BetterHelp to pay $7.8 million"
---

Check the page address first. The tag sends it with every page view,[^2] so an email address in it goes too, although nobody meant to send it.

"Personal data" is wider in law than people expect: under the GDPR, [cookie IDs and IP addresses count](doc:concepts/compliance/gdpr#cookie-ids-and-ip-addresses-are-personal-data). This page is about the narrower problem of names, emails, phone numbers and the like, often called PII, landing in a tool that should not have them.

It breaks more than privacy law. Google's terms forbid sending Analytics anything it could recognize as personally identifiable, hashed or not, except through features that allow it.[^1] Deleting it afterwards is slow and partial, as [deleting data in Google Analytics](doc:google-analytics/admin/delete-data#a-value-collected-by-mistake) shows.

## Where it gets in

| Leak | Example |
|---|---|
| A form without `method="post"` | `/thanks?email=ana%40example.com`. HTML forms put their fields in the address unless told otherwise[^3] |
| Links in your own emails | `/unsubscribe?email=…`, `/reset?user=…` |
| Site search | People type names, emails and order numbers into search boxes |
| Page titles and paths | `/customers/ana-silva`, "Welcome back, Ana" |
| Click tracking | A tag that records link addresses picks up the contents of a `mailto:` or `tel:` link |
| Data layer | A plugin that pushes the whole customer record at checkout |

The page address then appears twice. Google Analytics takes it from the browser as `page_location`, and on the next page takes the previous address as `page_referrer`.[^2] Between two pages on the same domain the browser passes on the full address, query and all.[^4] Cleaning one field and not the other leaves half of the leak.

The browser's default referrer policy does protect you from other sites: they get only your domain.[^4] It does not hold back a [script running in your page](doc:concepts/consent-and-privacy/third-party-scripts), which can read the address for itself.

## Fix it at the source

1. Change forms to `method="post"`, which sends the fields in the request body.[^3]
2. In emailed links, use a random token that only your server can match to a person.
3. Take personal fields out of the data layer. If a tag needs one, give it to that tag only.

This cleans the address for every tool at once, and for server logs and shared links. The filters below protect one tool each.

## Clean what the tag sends

If you cannot change the address yet, overwrite both fields before the Google tag's `config` command. Listing the parameters to keep is safer than listing the ones to remove, because the next leak will have a name you did not think of.

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}

  function cleanUrl(address) {
    var url = new URL(address);
    var keep = /^(utm_[a-z_]+|gclid|gbraid|wbraid|dclid|gclsrc|_gl)$/;
    Array.from(url.searchParams.keys()).forEach(function (name) {
      if (!keep.test(name)) url.searchParams.delete(name);
    });
    var path = url.pathname.replace(/[^\/]+(@|%40)[^\/]+/gi, 'removed');
    return url.protocol + '//' + url.host + path + url.search;
  }

  gtag('set', 'page_location', cleanUrl(location.href));
  if (document.referrer) gtag('set', 'page_referrer', cleanUrl(document.referrer));
</script>
```

We ran the function on sample addresses, not against a live Analytics property. Add any parameter your reports depend on, such as a page number. On a single-page app, set the values again at each page change. In Tag Manager, set `page_location` in the Google tag's configuration settings instead.[^2]

Google Analytics also has [its own email redaction](doc:google-analytics/setup/consent#other-privacy-settings). Keep it on as a safety net. It covers one tool, looks for email addresses, and works on a best-effort basis.

## Hashing does not make it anonymous

A hash turns an email into a fixed string, and the same email always gives the same string. That is why ad platforms can match on it, and why it still identifies a person. Hashes of phone numbers and emails can also be reversed by guessing, because there are so few possible values. The US Federal Trade Commission's staff has told companies not to claim that hashing makes data anonymous.[^5]

BetterHelp, an online counseling service, shows what is at stake. The FTC alleged that it had sent Facebook hashed emails, which let Facebook learn who was looking for therapy.[^5] BetterHelp paid $7.8 million.[^6]

So treat hashed matching, such as [enhanced conversions](doc:concepts/tracking/enhanced-conversions), as sending personal data. It may be allowed, but it needs the same legal basis and the same notice.

## Check your own site

1. Fill in every form with an address you will recognize, such as `leak-test@example.com`. Include search, newsletter, password reset and checkout.
2. In the browser's network panel, search all requests for `leak-test`. Search for `leak-test%40` too, since addresses are often encoded.
3. In your analytics tool, search page addresses, page titles and search terms for `@` and `%40`.
4. Open the links in your own marketing and account emails and read the address bar.

Do this again when a form, email template or checkout plugin changes.
