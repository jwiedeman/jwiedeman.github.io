---
title: Server-side and offline events
summary: Criteo's server-side route is a pair of Google Tag Manager templates (a web client tag and a server tag, "S2S v2") set up with your Criteo contact; offline sales go in by feed or API.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/criteo/sgtm-criteo-tag-s2sv2
    quotes:
      - "forward the web events directly to Criteo servers when triggered from the Google Tag Manager server-container"
      - "Please note that no formatting is done on the events, it simply forwards the events it receives, while adding some fields."
      - "is supposed to work alongside Criteo Client Tag for S2S v2"
      - "Please get in touch with your Criteo contact to fill the following parameters"
      - "recommended format for this field is com.advertiserName.sgtm"
  - url: https://github.com/criteo/gtm-criteo-client-s2sv2
    quotes:
      - "call Criteo Identification Services, enable PSB APIs and persist the first party id in one cookie: crto_fpid"
  - url: https://help.criteo.com/kb/guide/en/understanding-first-party-data-k2tUNqdhkV.md
    quotes:
      - "Criteo recommends passing HEM via OneTag"
      - "Criteo also supports client and server-side integrations, but these can sometimes result in latency and reduced PSB access."
  - url: https://www.sec.gov/Archives/edgar/data/1576427/000157642726000014/crto-20251231.htm
    quotes:
      - "In October 2025, Google decided to retire all of the related Privacy Sandbox technologies"
  - url: https://help.criteo.com/kb/guide/en/offline-sales-onboarding-flat-file-feed-integration-8g1zFYawMy.md
    quotes:
      - "Emails will be ingested into Criteo’s identity graph as SHA256 of an MD5."
      - "Transactions that include several products should be split into multiple lines, sharing the same event\\_id."
      - "It is recommended that you schedule an import at least once daily"
      - "Criteo can process the flat file as frequently as every hour"
      - "Criteo can also accept one line per transaction, in which case multiple product data should be separated by pipes"
      - "you can provide MD5 encrypted emails, which will be hashed on the fly"
      - "The maximum ingestion delay is 48 hours."
      - "This must match with your online product feed."
      - "The timestamp should be included otherwise time of transaction will be recorded as the time of ingestion."
      - "please use a TSV or CSV feed format"
      - "Files can be uploaded to the Criteo FTP or SFTP, or downloaded from your own FTP or SFTP by Criteo."
  - url: https://help.criteo.com/kb/guide/en/offline-sales-onboarding-api-integration-ssFLphogRs.md
    quotes:
      - "sales can be ingested into Criteo’s identity graph in real-time"
      - "To request access to the offline sales onboarding API endpoint, please get in touch with your Criteo Account Strategist."
      - "uses a POST method with JSON Request body"
  - url: https://github.com/criteo/android-events-sdk
    quotes:
      - "this SDK has been deprecated as of March 2022 and is no longer supported by our teams"
  - url: https://help.criteo.com/kb/guide/en/about-app-retargeting-EzWtuuTxw7.md
    quotes:
      - "An active MMP integration (AppsFlyer, Adjust, Kochava, Branch, or Singular) or be willing to connect directly to Criteo in Server-to-Server (S2S)"
  - url: https://raw.githubusercontent.com/criteo/gtm-criteo-client-s2sv2/main/template.tpl
    quotes:
      - "setCookie(COOKIE_NAME, fpid, {'domain': 'auto', 'max-age': 31536000, 'path': '/'});"
      - "https://dynamic.criteo.com/js/ld/s2sv2.js"
  - url: https://raw.githubusercontent.com/criteo/sgtm-criteo-tag-s2sv2/main/template.tpl
    quotes:
      - "const mappingId = data.applicationId + '.' + getEventData('event_name');"
order: 4
---

Criteo recommends the browser OneTag for passing hashed emails. Its help center says server-side integrations can add latency and reduce access to Google's Privacy Sandbox.[^3] The second reason has expired: Google decided to retire those technologies in October 2025.[^4] Use the server route when you already run a [server container](doc:google-tag-manager/setup/server-side) and want to forward events from it.

## Server-side Google Tag Manager (S2S v2)

Criteo publishes two templates on GitHub. You need both.

| Template | Container | Does |
|---|---|---|
| **Criteo Client Tag for S2S v2** | Web | Calls Criteo's identification service and keeps the first-party ID in a cookie named `crto_fpid`[^2] |
| **Server-side Criteo Tag for S2S v2** | Server | Forwards web events to Criteo's servers and adds a few fields[^1] |

Two things follow from this design. Part of the setup still runs in the browser, so it does not remove Criteo from the page: the web tag loads a Criteo script and sets its cookie for a year.[^9] The template's code has no consent check, so add [consent](doc:criteo/setup/consent) to the tag yourself. And the server tag does not reformat events: whatever your container receives is what Criteo gets.[^1]

You cannot finish the setup alone. Criteo's instructions send you to your Criteo contact for the **partner ID** and an **application ID**, for which they recommend the form `com.advertiserName.sgtm`.[^1] The server tag labels each event with the application ID plus the event name,[^10] so give your contact the exact event names your container sends.

## Offline sales

Store and call-center sales go in by file or by API.

| | Flat file | API |
|---|---|---|
| Format | CSV or TSV over FTP or SFTP[^5] | JSON sent by POST[^6] |
| Speed | Import at least daily, at most hourly; the longest delay is 48 hours[^5] | Real time[^6] |
| Start | Agree the method with your Criteo account strategist | Ask your account strategist for access[^6] |

Three rules for the file cause trouble when missed:[^5]

- Give each product its own line, with the same `event_id` for lines of one order. One line per order also works if the product IDs in `event_item_id` are separated by pipes. Those IDs must match your online product feed.
- Include `event_timestamp`. Without it, Criteo records the sale at the time it reads the file.
- Send emails as SHA-256 **of an MD5** hash, or as MD5, which Criteo then hashes again. The [OneTag](doc:criteo/reference/events#user-identifiers) now prefers plain SHA-256, so do not reuse that hash here.

## Apps

App retargeting needs a mobile measurement partner (AppsFlyer, Adjust, Kochava, Branch or Singular) or a direct server-to-server connection.[^8] Do not start from Criteo's Android Events SDK, which is still on GitHub: Criteo deprecated it in March 2022.[^7]
