---
title: Cross-domain tracking
summary: List every domain as an alias URL, turn on cross-domain linking so links carry a pk_vid parameter, and put the same tracking code on all domains; it does not work with cookies disabled.
status: proven
checked: 2026-12-22
sources:
  - url: https://matomo.org/faq/how-to/faq_23654/
    quotes:
      - 'can only be accessed on the specific domain name that they were created'
      - 'Go to Administration > Websites > Manage. Edit your website, and specify all your domain names in the Alias URLs field.'
      - 'There must be two or more domains for cross domain to work.'
      - 'then check the option “Enable Cross Domain linking”'
      - '_paq.push(["enableCrossDomainLinking"]);'
      - 'cross domain linking won’t work when cookies are disabled'
      - 'It is important to add the code to all your domains specified as Alias URLs'
      - 'the URL of domain2.com will contain a new parameter &pk_vid='
      - 'Scroll down to the “Domains” section and specify all your domain names'
      - 'This is only done once, so if your webpage or webapp adds links dynamically to the page through JavaScript, they will not have this query parameter'
      - 'Cross-domain tracking only works within one Website in Matomo'
  - url: https://developer.matomo.org/guides/tracking-javascript-guide
    quotes:
      - 'To record users across the main domain name and any of its subdomains, we tell Matomo to share the cookies across all subdomains.'
      - 'Tell Matomo the website domain so that clicks on these domains are not tracked as'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/js/piwik.js
    quotes:
      - 'Whenever a user clicks on a link it will append a URL parameter pk_vid to the clicked URL'
      - '16 char visitorId, a 10 character current timestamp and the last 6 characters are an id based on the userAgent'
      - 'if(isLinkToDifferentDomainButSameMatomoWebsite(sourceElement)) { replaceHrefForCrossDomainLink(sourceElement); }'
      - 'If you change the DOM of your website or web application Matomo will automatically detect links that were added newly.'
      - 'return; // cookies are disabled.'
      - "won't lose for example the original referrer"
  - url: https://developer.matomo.org/api-reference/tracking-javascript
    quotes:
      - 'the link is clicked and the page is loaded within a 180 seconds timeout window'
      - 'setCrossDomainLinkingTimeout( timeout ) - Set the cross domain linking timeout (in seconds).'
      - 'getCrossDomainLinkingUrlParameter() - Get the query parameter to append to links to handle cross domain linking.'
  - url: https://matomo.org/faq/how-to/how-do-i-configure-matomo-without-tracking-consent-for-french-visitors-cnil-exemption/
    quotes:
      - 'Cross-domain tracking features are disabled.'
order: 7
---

The visitor ID lives in a first-party cookie, which one domain cannot read from another.[^1] Without linking, a visitor who goes from `shop.example` to `pay.example` starts a new visit there, and the original referrer is lost.[^3]

Subdomains of one domain do not need this. Share the cookie across them instead with `_paq.push(['setCookieDomain', '*.example.com'])`, and add `_paq.push(['setDomains', '*.example.com'])` so that clicks between them are not counted as outlinks.[^2]

## Set it up

All the domains must belong to one website in Matomo; linking does not work between two websites, or through a Roll-Up.[^1]

1. In [[fact:matomo#websites_path]], edit the website and list every domain under **Alias URLs**. Linking needs at least two.[^1]
2. In [[fact:matomo#tracking_code_path]], open the advanced options and tick **Enable Cross Domain linking**. The generated code gains two lines:[^1]

   ```js
   _paq.push(['setDomains', ['*.example.com', '*.example-pay.com']]);
   _paq.push(['enableCrossDomainLinking']);
   ```

3. Put that same code on every domain in the list.[^1]
4. Test: click a link from one domain to the other. The landing URL should carry `pk_vid=...`,[^1] which holds the visitor ID, the time and a short browser ID.[^3]

With Tag Manager, tick the cross-domain option in the Matomo Configuration variable and list the domains in its **Domains** section.[^1]

## Where it breaks

- **Anything that is not a clicked link.** The current tracker adds `pk_vid` to a link at the moment it is clicked, and with link tracking on it also covers links added later by script.[^3] Matomo's FAQ still says only links present at load are changed.[^1] Forms, `window.location` redirects and buttons that navigate by script are not links, so they get nothing. Read the value with `getCrossDomainLinkingUrlParameter` and add it yourself.[^4]
- **Slow arrivals.** The next page must load within 180 seconds of the click. `setCrossDomainLinkingTimeout` changes that.[^4]
- **Cookies disabled** or not yet consented to. With no visitor cookie the tracker leaves the link alone.[^3]
- **Redirects that drop query strings.** If a redirect on the receiving domain strips `pk_vid`, the link has no effect.
- **[CNIL compliance mode](doc:matomo/setup/consent#consent-free-tracking-in-france)** turns cross-domain tracking off.[^5]
