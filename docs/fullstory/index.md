---
title: Fullstory
summary: Fullstory captures clicks, page changes and form interactions on a site or app without tagging, for replay and product analytics; it is sold by session volume, with a capped free plan.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/360032975773
    quotes:
      - "defines a handful of JavaScript API functions and begins downloading the fs.js script"
      - "The fs_uid cookie is a first-party cookie that is used to group sessions together for anonymous users."
      - "flushed to Fullstory's servers every 5 seconds"
      - "faithfully reconstructing all of the captured events"
      - "can capture any element outside of WebGL and plugins like Flash (we offer limited support for Canvas)"
  - url: https://help.fullstory.com/hc/en-us/articles/360020623514
    quotes:
      - "find your account's snippet navigating to Settings > Data Capture and Privacy > Fullstory Setup"
      - "There's no need to instrument any elements in your application or site"
  - url: https://raw.githubusercontent.com/fullstorydev/fullstory-browser-sdk/main/README.md
    quotes:
      - "Your orgId encodes the data center your org lives in"
      - "so an org outside the default (na1) data center does not need to configure anything beyond orgId"
  - url: https://help.fullstory.com/hc/en-us/articles/360044349073
    quotes:
      - "Excluded and masked content never leaves the user's device, whichever approach you use."
  - url: https://help.fullstory.com/hc/en-us/articles/360020623854
    quotes:
      - "we recommend capturing 100% of user sessions across every area of your website"
      - "Block data by domain, geography, IP address, or user agent."
      - "Fullstory Support will not be able to assist with any issues you may encounter with said logic"
  - url: https://help.fullstory.com/hc/en-us/articles/360020624654
    quotes:
      - "data capture within Fullstory will be paused until your next cycle"
      - "Each Fullstory plan includes a set number of sessions and server events"
  - url: https://help.fullstory.com/hc/en-us/articles/7466863344023
    quotes:
      - "Session Overages is disabled by default."
  - url: https://help.fullstory.com/hc/en-us/articles/360020623354
    quotes:
      - "30,000 sessions per month"
      - "A business email domain is required to join Fullstory."
      - "such as Dashboards, Configurable form privacy, Go-Live, Streams, client-side ragehooks, Fullstory for Mobile Apps, and StoryAI"
      - "Paid plans: Customers maintain full data ownership"
  - url: https://www.fullstory.com/legal/FullstoryFree-terms
    quotes:
      - "All non-Personal Data Processed by Fullstory through Your use of the Free Services is and will be owned solely and exclusively by Fullstory"
      - "reporting and performance analysis, and model training"
  - url: https://www.fullstory.com/plans/
    quotes:
      - "Request pricing & demo"
      - "Capture mobile user behavior to build better app experiences."
      - "Customize your plan to meet your specific business goals."
  - url: https://help.fullstory.com/hc/en-us/articles/360020623274
    quotes:
      - "You can always search for users who clicked or tapped any CSS selector or text on your site or mobile app to get insights right away."
  - url: https://help.fullstory.com/hc/en-us/articles/360020828173
    quotes:
      - "Advanced includes everything in Business, plus advanced product analytics like journeys and conversions."
      - "syncs clean, structured, AI-ready behavioral data directly to your warehouse"
---

Fullstory records sessions on websites and in mobile apps and lets you search them by what people clicked, without having set up an event first.[^11] On top of replay it sells product analytics, such as journeys and conversions, and a separate product that syncs the data to your warehouse.[^12]

## How it works

1. You copy the account's snippet from [[fact:fullstory#snippet_path]].[^2] It carries your **org ID**. The end of the ID names the data center, for example `o-ABC123-eu1` for the EU; the default is `na1`.[^3]
2. The snippet downloads `fs.js`, which sets the first-party `fs_uid` cookie, listens for browser events and sends them to Fullstory every five seconds.[^1]
3. [Masking rules](doc:fullstory/setup/masking) run in the browser, so masked and excluded content never leaves the device.[^4]
4. Replay is rebuilt from the captured events.[^1] It is not a video.

You can add your own [events](doc:fullstory/setup/track-events), [user IDs](doc:fullstory/setup/user-id) and [server-side events](doc:fullstory/setup/server-side).

## Capture everything, then pay for it

Fullstory recommends capturing 100% of sessions and offers only broad ways to capture less, such as blocking domains, places, IP addresses or user agents. You may write your own sampling code, but Support will not help with it.[^5]

Each plan includes a set number of sessions, and when they run out **capture pauses** until the next cycle.[^6] The alternative is to turn on paid overages, which are off by default.[^7] See [Limits](doc:fullstory/reference/limits).

## When to use something else

- **High traffic, small budget.** Paid prices are by quote.[^10] The free plan stops at [[fact:fullstory#free_sessions]] and needs a business email address.[^8]
- **Data rights matter and you want the free plan.** The free terms make Fullstory the sole owner of all non-personal data it processes through your account, and let it anonymize personal data for uses that include model training.[^9] On paid plans the customer keeps ownership.[^8]
- **You need mobile apps for free.** App capture is not in the free plan,[^8] and is an add-on to the paid ones.[^10]
- **Your product draws in WebGL or canvas.** WebGL is not captured, and canvas support is limited.[^1]

Start with [installing the snippet](doc:fullstory/setup/install), and settle your [privacy mode](doc:fullstory/setup/masking) before going live.
