---
title: GDPR, consent and privacy
summary: Plausible sets no cookies and stores no IP addresses, and says it complies with the GDPR and needs no cookie banner. EU guidance is less clear-cut, and what you put in URLs and properties is your responsibility.
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/data-policy
    quotes:
      - "We derive browser, operating system and device type from the User-Agent and approximate location from the IP address."
      - "We do not store raw User-Agent strings or IP addresses."
      - "For page URLs, we store the hostname and path. Query parameters are discarded except for supported campaign and referral parameters."
      - "The salt is rotated and deleted every 24 hours."
      - "GDPR, CCPA and PECR compliant web analytics"
      - "Our script stores nothing on the visitor’s device."
      - "Our script only reads it, never writes it, and doesn’t send it to us."
      - "All visitor data is securely processed and stored in the EU on infrastructure owned by European companies."
  - url: https://plausible.io/docs/consent-management-platforms
    quotes:
      - "there's nothing for your visitors to consent to, and Plausible can run outside your cookie banner"
      - "Many CMPs scan your site and automatically block third-party scripts until a visitor accepts."
      - "If your own visit shows up in the realtime view, Plausible isn't blocked"
      - "add the data-cookieconsent=\"ignore\" attribute to the Plausible script tag"
      - "Add the data-uc-allowed attribute to the Plausible script tag"
      - "categorise it as Strictly Necessary or remove its source URL from auto-blocking"
      - "Under Additional Consent Checks, choose No additional consent required"
      - "Leave these attributes off the Plausible snippet so it loads for every visitor"
  - url: https://www.edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf
    quotes:
      - "JavaScript code, where the accessing entity instructs the browser of the user to send asynchronous requests with the targeted information"
      - "Such access clearly falls within the scope of Article 5(3) ePD"
      - "the applicability of this article does not systematically mean that consent needs to be collected"
  - url: https://plausible.io/docs/custom-props/introduction
    quotes:
      - "you must ensure that no personally identifiable information (PII) is sent to Plausible with custom properties"
      - "pseudonymous cookie IDs, advertising IDs or other pseudonymous end user identifiers"
  - url: https://plausible.io/docs/custom-locations
    quotes:
      - "you could write a transformRequest that uses a regular expression to remove numerical identifiers from the URLs that Plausible receives"
  - url: https://plausible.io/docs/custom-event-goals
    quotes:
      - "There's no additional processing on our side for this value and the value of href is stored in full."
  - url: https://plausible.io/docs/excluding
    quotes:
      - "They aren't stored and don't count towards your plan's monthly pageview usage."
      - "it has to be the full IP address as IP ranges are not supported"
      - "You can block up to 30 different IP addresses per website"
      - "If you block only your IPv4 address but your browser sends a request over IPv6, that visit will still be recorded."
      - "Once added to the allow list, we will start blocking traffic from all the other hostnames within a few minutes."
  - url: https://plausible.io/docs/excluding-localstorage
    quotes:
      - "localStorage.plausible_ignore=true"
      - "delete localStorage.plausible_ignore"
      - "It applies per browser and per domain."
      - "We have created a ready-made opt-out page you can use freely on your site."
  - url: https://plausible.io/docs/wordpress-integration
    quotes:
      - "By default the plugin doesn't track logged-in users"
  - url: https://plausible.io/docs/compliance
    quotes:
      - "Our DPA is part of our terms and applies automatically, so no signature is needed."
order: 3
---

Plausible Analytics sets no cookies, stores no IP addresses and describes itself as compliant with the GDPR, CCPA and PECR.[^1] By its own account it can therefore run without consent,[^2] but that is the vendor's reading, not a regulator's ruling. [Does it need consent?](#does-it-need-consent) gives the other side.

## What Plausible collects

Plausible reads the IP address and user agent of each request, uses them to build a daily visitor hash and to work out location, browser, operating system and device type, and does not store either. It keeps the page's hostname and path, the referrer and campaign tags, scroll depth and engagement time, plus any events, properties and revenue you send. Other query parameters are discarded. The hash's salt, a random value mixed into it, is deleted every 24 hours.[^1] [How it counts people](doc:plausible#how-it-counts-people) shows the formula.

## Does it need consent?

Plausible's position is that there is nothing to consent to, so it can run outside a cookie banner.[^2] It stores nothing on the visitor's device, and the one stored value it looks for there, an opt-out flag, is not sent.[^1]

The European Data Protection Board reads the law more widely. Its guidelines on Article 5(3) of the ePrivacy Directive say that JavaScript telling a browser to send information back is itself "access" to the device, cookies or not. They add that being covered does not always mean consent is needed, because an exemption may apply.[^3] Whether one does depends on your country, so check with your own regulator's rules or a lawyer. [What the directive covers](doc:concepts/compliance/eprivacy-directive#it-covers-more-than-cookies) has the detail.

## Keep personal data out

The things that break the "no personal data" claim are on your side:

- **URL paths** with emails, names or tokens in them, such as `/users/jane@example.com`. The path is stored as sent.[^1] Rewrite it before it leaves the browser with [`transformRequest`](doc:plausible/setup/install#options).[^5]
- **Custom properties.** Plausible forbids names, emails, and even pseudonymous user or advertising IDs.[^4]
- **Tagged links.** A link tracked with a CSS class sends its full `href` as a property, query string included.[^6]
- **UTM tags** that contain an email address or customer number, since campaign tags are kept.

You [cannot delete one value later](doc:plausible/admin/data-retention#what-you-cannot-delete), so check before you launch.

## Don't let your banner block it

Many consent tools block every third-party script until the visitor accepts, including cookieless ones. To check, open the site in a private window, leave the banner alone and look for your visit in the realtime view. If it is missing and you have decided Plausible may run without consent, exempt only its script:[^2]

| Consent tool | How |
|---|---|
| Cookiebot (auto-blocking) | Add `data-cookieconsent="ignore"` to the Plausible script tag, and to the inline script only if the visit still does not show |
| Usercentrics | Add `data-uc-allowed`, mark the service Essential, or whitelist `plausible.io` |
| OneTrust | Categorize the script as Strictly Necessary, or take its URL out of auto-blocking |
| Cookie Information | Leave its `data-consent-src` and `data-category-consent` attributes off the snippet |
| Google Tag Manager | In the Plausible tag, **Advanced Settings → Consent Settings → No additional consent required** |

If you keep Plausible behind the banner, you lose every visitor who does not accept, which removes most of the reason to use it.

## Exclude your own visits

**Site settings → Shields** drops hits before they are stored or billed.[^7]

- **IP addresses, countries and pages** are block lists. IP addresses go in one at a time, up to 30, with no ranges. Add your IPv6 address as well as the IPv4 one, or visits over IPv6 still count.
- **Hostnames** is the opposite, an allow list: the first name you add blocks every hostname you did not.

To exclude one browser instead, run `localStorage.plausible_ignore=true` in its console on your site. `delete localStorage.plausible_ignore` undoes it. The flag works per browser and per domain.[^8] The WordPress plugin skips logged-in users by default.[^9]

Visitors can set the same flag themselves: Plausible offers a ready-made opt-out page to host on your site and link from your privacy policy.[^8]

## Data protection paperwork

The data processing agreement is part of the terms and applies without a signature.[^10] Visitor data is processed and stored in the EU on infrastructure owned by European companies.[^1]
