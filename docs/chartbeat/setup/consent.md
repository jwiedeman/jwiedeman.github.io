---
title: Consent and privacy
summary: Set noCookies to true for visitors who have not consented, hold back the headline-testing script for them, and point EU traffic at Chartbeat's EU proxy with pingServer.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/alternative-integrations-web
    quotes:
      - "we recommend that teams implement conditional logic to prevent Chartbeat cookies only for users that have not yet provided consent"
      - "Cookies are required for Headline and Image Testing, Conversion attribution methods, as well as our Unique Visitors and Visitor Frequency metrics."
      - "no longer set the noCookies variable in your Chartbeat snippet"
      - "your code should continue setting the noCookies = true variable in your Chartbeat snippet for all of these users' subsequent views"
      - "ensure that our headline testing script, chartbeat_mab.js, does not get loaded in the <head> for pageviews where the user has not yet provided consent to cookies"
      - "or inexplicit consent by clicking into an additional page of your site"
      - "Chartbeat does not set third-party cookies."
      - "prior to chartbeat.js loading to prevent our JavaScript from using first-party cookies"
  - url: https://static.chartbeat.com/js/chartbeat.js
    quotes:
      - 'if(!a&&b&&b.noCookies)return i;'
      - '!this.a.noCookies&&this.k.isSupported()?b.n=this.ec:b.nc=1'
  - url: https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_202005_consent_en.pdf
    quotes:
      - "actions such as scrolling or swiping through a webpage or similar user activity will not under any circumstances satisfy the requirement of a clear and affirmative action"
  - url: https://chartbeat.com/data-protection/
    quotes:
      - "certain other online identifiers which constitute “Personal Data”"
      - "use this masked IP address to identify the city and country in which a visitor is based"
      - "We then delete masked IP addresses from our systems within two hours of receipt."
      - "each IP’s final octet is converted to 000 before being processed by Chartbeat’s systems and is never written to disk"
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/configuration-variables
    quotes:
      - "For clients in the EU, add this additional config value to your Chartbeat snippet in order to point traffic to our proxy layer that de-identifies IP addresses within the EU."
      - "'pong.chartbeat.net'"
  - url: https://chartbeat.com/privacy
    quotes:
      - "please see the Privacy Notice posted on the website you visited"
      - "The customer whose digital property you access is the controller of any personal data that we process"
      - "The Services are hosted and operated in the United States (U.S.)"
      - "comply with the EU-U.S. Data Privacy Framework"
  - url: https://chartbeat.com/terms/
    quotes:
      - "Customer agrees that it is responsible for such placement and for complying with any applicable laws associated therewith."
  - url: https://chartbeat.com/data-security-policy/
    quotes:
      - "prohibit sending personally identifiable information (PII) to Chartbeat"
order: 4
---

To run Chartbeat without cookies until a visitor consents, set `noCookies = true` in the snippet before `chartbeat.js` loads.[^1]

You are the data controller and Chartbeat the processor,[^6] and its terms make you responsible for the cookies its script places.[^7] Its privacy policy sends readers back to your own notice to learn what a Chartbeat cookie collects on your site,[^6] so that notice has to say it.

## Run without cookies until the visitor agrees

Chartbeat recommends cookieless tracking only for visitors who have not consented, not for the whole site:[^1]

1. While a visitor has not accepted, set this before `chartbeat.js` loads:

   ```js
   _sf_async_config.noCookies = true;
   ```

2. Once they accept, stop setting it.
3. If they refuse, keep setting it on every page until they change their mind.

Also keep the headline-testing script, `chartbeat_mab.js`, off the page until there is consent.[^1]

`noCookies` covers more than its name says. Chartbeat's script also stores its values in the browser's local storage, and the setting turns that off too. To test it, look at a ping in the network panel: cookieless pings carry `nc=1`.[^2]

Without cookies you lose unique visitors, visitor frequency (new, returning, loyal), headline and image tests, and conversion attribution for those people.[^1] Their pings are still sent,[^2] so pageviews and engaged time still count. If many visitors refuse, unique visitors fall while pageviews hold steady.

## Where Chartbeat's advice falls short in the EU

Its guide treats a click through to a second page as "inexplicit consent".[^1] The European Data Protection Board says scrolling, swiping "or similar user activity" can never be the clear affirmative action that consent requires.[^3] Wait for the button.

`noCookies` stops storage. It does not stop the request, which still carries the visitor's IP address. Whether that needs consent or another legal basis in your country is a question for your lawyer.

## IP addresses and location of data

Chartbeat accepts that IP addresses are personal data. It says it replaces the last octet with `000` before processing, uses the result to find the city and country, never writes the full address to disk, and deletes the masked one within two hours.[^4]

The service runs in the United States, and Chartbeat states that it complies with the EU-U.S. Data Privacy Framework.[^6] For EU sites, send pings through its proxy, which removes the identifying part of the address inside the EU:[^5]

```js
_sf_async_config.pingServer = 'pong.chartbeat.net';
```

Do not put names, email addresses or account numbers in paths, titles or other fields you send. The terms forbid sending personally identifiable information.[^8]

## Opt-out

Chartbeat's public opt-out page does not reliably cover your site. See [the opt-out cookie](doc:chartbeat/reference/cookies#the-opt-out-cookie).
