---
title: Timeline
summary: From Microsoft adCenter to Bing Ads in 2012 and Microsoft Advertising in 2019, with the measurement and API changes that affect setups today.
status: proven
checked: 2026-12-22
sources:
  - url: https://en.wikipedia.org/wiki/Microsoft_Advertising
    quotes:
      - "Until the beginning of 2006, all of the ads displayed on the MSN Search engine were supplied by Overture (and later Yahoo!)."
      - "In June 2006, the contract between Yahoo! and Microsoft expired and Microsoft was displaying only ads from adCenter until 2010."
      - "A complete transition of all Yahoo! sponsored ad clients to Microsoft adCenter occurred in October 2010."
      - "On September 10, 2012, adCenter was renamed to Bing Ads, and the Search Alliance was renamed the Yahoo! Bing Network."
      - "Yahoo! will sell its own ads through its new in-house Gemini platform."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_tcf
    quotes:
      - "Microsoft Advertising supports IAB TCF v2.0 as of July 24, 2023."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
    quotes:
      - "As of as of July 2023, _uetvid has been updated with additional parameters as follows: insights_userId, cookieVersion, expiryTime, consent, cookie_creation_time."
  - url: https://learn.microsoft.com/en-us/advertising/guides/release-notes?view=bingads-13
    quotes:
      - "New fields HashedEmailAddress and HashedPhoneNumber in BulkOfflineConversion."
      - "We are pleased to announce that our API documentation has been updated to include the new REST API."
      - "Add value DataDriven in AttributionModelType."
      - "New service operation: GetUetTagAuthKey"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_consentfaq
    quotes:
      - "Starting May 5, we will be enforcing all clients with end-users in the EEA, UK, and Switzerland to send Consent Mode"
      - "the official date to adopt Consent Mode is/was May 5, 2025"
  - url: https://learn.microsoft.com/en-us/advertising/guides/migrate-to-rest?view=bingads-13
    quotes:
      - "The SOAP API is scheduled for full deprecation on January 31, 2027."
  - url: https://ppc.land/microsoft-advertising-mandates-user-consent-signals-by-may-2025/
    quotes:
      - "This requirement, announced on March 31, 2025"
  - url: https://www.searchenginejournal.com/goodbye-bing-ads-hello-microsoft-advertising/305539/
    quotes:
      - "April 29, 2019"
      - "Bing Ads has been officially rebranded as Microsoft Advertising"
  - url: https://ppc.land/microsoft-to-sunset-xandr-dsp-raising-concerns-about-programmatic-transparency/
    quotes:
      - "it will discontinue its demand-side platform (DSP), Microsoft Invest (formerly Xandr, formerly AppNexus), effective February 28, 2026"
      - "May 14, 2025: Microsoft announces plans to sunset Microsoft Invest DSP"
order: 1
recheck: 2027-01-31
---

## Names and partners

Dates up to 2015 come from Wikipedia, which cites the press of the time.[^1]

| Date | Change |
|---|---|
| Before 2006 | Ads on MSN Search are supplied by Overture, later Yahoo |
| Jun 2006 | The Yahoo contract ends. Microsoft shows only ads from its own system, adCenter |
| Oct 2010 | Yahoo's search advertisers finish moving to adCenter, under a joint venture |
| Sep 10, 2012 | adCenter becomes Bing Ads. The joint venture becomes the Yahoo Bing Network |
| Apr 2015 | The Yahoo deal is loosened, and Yahoo starts selling its own ads through Gemini |
| Apr 29, 2019 | Bing Ads becomes Microsoft Advertising, as reported that day by Search Engine Journal.[^8] Wikipedia gives April 30 |
| May 14, 2025 | Microsoft announces that Invest, the separate ad-buying platform it got with Xandr, will close on February 28, 2026, as reported by PPC Land[^9] |

## Measurement and API

| Date | Change |
|---|---|
| Jul 24, 2023 | UET reads consent strings from IAB TCF 2.0[^2] |
| Jul 2023 | The `_uetsid` and `_uetvid` cookies gain extra fields, including consent state[^3] |
| Nov 2023 | Bulk offline conversions accept hashed email and phone, not only a click ID[^4] |
| Nov 2024 | The REST version of the API is documented beside SOAP[^4] |
| Mar 31, 2025 | Microsoft announces that consent signals will be required, as reported by PPC Land[^7] |
| May 5, 2025 | The requirement is enforced for visitors in the EEA, the UK and Switzerland[^5] |
| Dec 2025 | Data-driven attribution can be set through the API[^4] |
| May 2026 | The API can issue the token for the Conversions API[^4] |
| Jan 31, 2027 | The SOAP API is due to end. Scripts and tools that still use it must move to REST[^6] |
