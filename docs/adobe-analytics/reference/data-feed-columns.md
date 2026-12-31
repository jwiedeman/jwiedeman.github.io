---
title: Data feed columns
summary: Adobe Analytics data feed column reference, grouped by use, with data types, which columns have a post_ version, and the codes for page_event, hit_source, exclude_hit and ref_type.
status: proven
checked: 2026-12-30
recheck: 2027-03-31
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-reference.md
    quotes:
      - "Post columns contain values after server-side logic, processing rules, and VISTA rules"
      - "Used with `hitid_low` to identify a hit"
      - "Used with `visid_low` to uniquely identify a visitor"
      - "The time of the hit in readable format, based on the report suite's time zone"
      - "The timestamp of the hit Adobe data collection servers received the hit"
      - "Timestamp-enabled report suites only"
      - "Starts at 1, and increments each time a new visit starts per visitor"
      - "Increases by 1 for each hit that the visitor generates. Resets each visit"
      - "Comma-separated list of numeric IDs that represent events triggered on the hit"
      - "A flag that determines if the purchase event for this hit is ignored because it is a duplicate"
      - "The custom name (if specified) of the link"
      - "it does not fall back to `page_url`"
      - "Stripped for link tracking image requests"
      - "columns replace the original delimiter with `--**--`"
      - "Hit sources 1 and 2 are billed"
      - "10: Audience Manager server-side forwarding used"
      - "Exclusion based on IP address"
      - "Adobe Advertising hit that did not match up to an Analytics hit"
      - "10: Conversational AI tools"
      - "Not of use. The numeric ID for the report suite ID. Use `username` instead"
      - "128-bit number consisting of two concatenated 64-bit numbers padded to 19 digits"
      - "column is `**post_keywords**`, not `**post_visit_keywords**`"
      - "a data feed can send additional characters due to the addition of characters escaping values in a string"
      - "Mutually exclusive to `ipv6`"
      - "The lookup for this ID can be found in the Marketing Channel Manager"
      - "Client hints collected through the HTTP request header"
      - "The user agent string sent in the HTTP header of the image request"
      - "are unused, retired, or otherwise do not contain value in reporting"
      - "`product_merchandising`"
      - "`3`: Legacy cookie value (`s_vi`) <br>`4`: Fallback cookie value (`s_fid`) <br>`5`: Identity Service"
      - "The exchange rate when the transaction occurred"
      - "A flag that determines if the hit is a secondary hit"
      - "A flag indicating that the image request was truncated"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-page-event.md
    quotes:
      - "It is the default value for most hits"
      - "| `10` | `100` | Custom links"
      - "| `11` | `101` | Download links"
      - "| `12` | `102` | Exit links"
      - "| `31` | `76` | Media start |"
      - "| `40` | `80` | Survey |"
      - "| `50` | `50` | Streaming media start |"
      - "| `60` | `60` | Primetime media start |"
      - "| `70` | `70` | Includes Target activity data |"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-contents.md
    quotes:
      - "Lookup files are used to match a number from a data feed column and match it to an actual value"
      - "A single row containing the column headers for `hit_data.tsv`"
      - "Maps each event ID (the `event_list` feed column) to its respective event name"
      - "a row of data is approximately 500B (compressed) or 2KB (uncompressed)"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/dynamic-lookups.md
    quotes:
      - "If any of these columns are included in the data feed, then the `mobile_attributes.tsv` dynamic lookup is not included"
      - "contact Customer Care with the data feed ID and request to enable dynamic lookups"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/df-faq.md
    quotes:
      - "then the column can be considered a post column"
      - "Columns without the `post_` prefix contain data exactly as it was sent to data collection"
      - "Adobe recommends against automatically opening `hit_data.tsv` files in Microsoft Excel"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/dma-data.md
    quotes:
      - "Beginning March 31, 2027, the following data feed columns are populated only for organizations that have a direct licensing agreement with Nielsen"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-calculate.md
    quotes:
      - "Analysis Workspace only includes data where `exclude_hit = 0`"
order: 6
---

An Adobe Analytics data feed has one row per hit and several hundred possible columns. Most loads need about thirty of them: the hit and visitor IDs, the times, the page, the link type, `post_event_list`, `post_product_list`, and the props and eVars you use. The tables below group the useful ones; the names, meanings and types come from Adobe's reference.[^1]

"Yes" under `post_` means the column also comes as `post_<name>`, holding the value after processing rules, VISTA rules and other server-side logic.[^1] The plain column is what the site sent. A column with no `post_` version can be treated as already processed.[^5] For loading, filtering and counting, see [data feeds](doc:adobe-analytics/use/data-feeds).

## Hit, visitor and visit

All from the same reference:[^1]

| Column | `post_` | Holds | Type |
|---|---|---|---|
| `hitid_high`, `hitid_low` | | Together, the hit's ID | bigint unsigned |
| `visid_high`, `visid_low` | Yes | Together, the visitor's ID | bigint unsigned |
| `visid_type` | Yes | How the visitor was identified: 0 custom ID or unknown, 1 IP and user agent, 2 mobile subscriber header, 3 `s_vi`, 4 `s_fid`, 5 Identity Service | tinyint unsigned |
| `mcvisid` | | The ECID, as two 64-bit numbers each padded to 19 digits | varchar(255) |
| `cust_visid` | Yes | The custom ID from `s.visitorID` | varchar(255) |
| `visit_num` | | The visitor's visit number, from 1 | int unsigned |
| `visit_page_num` | | The hit's number within the visit | int unsigned |
| `visit_start_time_gmt` | | Unix time of the visit's first hit | int |
| `new_visit` | | Flag for the first hit of a visit | tinyint unsigned |
| `username` | | The report suite ID. `userid` is an internal number you do not need | char(40) |

Load the ID columns as unsigned 64-bit integers or as text. A signed or floating-point type can overflow or round them, and two visitors may then look like one.

## Time

| Column | `post_` | Holds[^1] | Type |
|---|---|---|---|
| `date_time` | | Hit time, readable, in the report suite's time zone | datetime |
| `hit_time_gmt` | | Unix time when Adobe received the hit | int |
| `cust_hit_time_gmt` | Yes | Unix time sent with the hit; timestamp-enabled suites only | int |
| `last_hit_time_gmt` | | Unix time of the visitor's previous hit | int |
| `t_time_info` | Yes | The visitor's local time, with months numbered from 0 | varchar(100) |

## Page and link

| Column | `post_` | Holds[^1] | Type |
|---|---|---|---|
| `pagename` | Yes | The Page dimension; the URL if no page name was sent | varchar(100) |
| `pagename_no_url` | Only | The page name without that fallback | varchar(100) |
| `page_url` | Yes | The hit's URL. `post_page_url` is emptied on link hits and is shorter | text; varchar(255) |
| `page_event` | Yes | [The type of hit](#page_event-codes) | tinyint unsigned |
| `page_event_var1` | Yes | URL of the clicked link | text |
| `page_event_var2` | Yes | Name of the clicked link | varchar(100) |
| `channel` | Yes | Site section | varchar(100) |
| `page_type` | Yes | Pages not found | char(20) |

## Events, products and custom variables

| Column | `post_` | Holds[^1] | Type |
|---|---|---|---|
| `event_list` | Yes | Event numbers, comma-separated; decode with `event.tsv` | text |
| `duplicate_events` | | Events that were counted as duplicates | varchar(255) |
| `product_list` | Yes | The [products string](doc:adobe-analytics/setup/ecommerce#the-products-string) | text |
| `purchaseid` | Yes | The order ID | char(20) |
| `duplicate_purchase` | | 1 if the order was ignored as a duplicate | tinyint unsigned |
| `transactionid` | Yes | ID that later uploads are matched to | text |
| `currency` | Yes | Currency code of the transaction | char(8) |
| `curr_rate` | | Exchange rate used | decimal(24,12) |
| `evar1`–`evar250` | Yes | eVars | varchar(255) |
| `prop1`–`prop75` | Yes | Props | varchar(100) |
| `mvvar1`–`mvvar3` | Yes | List variables. The `post_` version separates values with `--**--` | text |
| `campaign` | Yes | Tracking code | varchar(255) |

The merchandising column you may find in old scripts, `product_merchandising`, is on Adobe's list of unused columns.[^1]

## Where the visitor came from

| Column | `post_` | Holds[^1] | Type |
|---|---|---|---|
| `referrer` | Yes | Referring URL of the hit | varchar(255); `post_` varchar(244) |
| `ref_domain` | | Referring domain | varchar(100) |
| `ref_type` | | [Type of referrer](#ref_type-codes) | tinyint unsigned |
| `visit_referrer`, `visit_ref_type` | | The same for the first hit of the visit | varchar(255); tinyint unsigned |
| `first_hit_referrer`, `first_hit_ref_type` | | The same for the visitor's first hit ever | varchar(255); tinyint unsigned |
| `search_engine` | Yes | Search engine number | smallint unsigned |
| `visit_keywords` | As `post_keywords` | Search keyword | varchar(244) |
| `va_closer_id`, `va_finder_id` | | Last-touch and first-touch marketing channel numbers. No lookup file: the list is in the Marketing Channel Manager | tinyint unsigned |
| `va_closer_detail`, `va_finder_detail` | | The channel detail for each | varchar(255) |

## Device, network and place

| Column | `post_` | Holds[^1] | Type |
|---|---|---|---|
| `user_agent` | | The raw user agent string | text |
| `ch_hdr`, `ch_js` | | Client hints, from the request header and from JavaScript | text |
| `browser`, `os`, `mobile_id` | | Numbers that need a lookup file | int unsigned; `mobile_id` is int |
| `ip`, `ipv6` | | The address. Only one of the two is filled | char(20); varchar(40) |
| `domain` | | The visitor's network domain | varchar(100) |
| `geo_country`, `geo_region`, `geo_city`, `geo_zip` | | Location from the IP address | char and varchar |
| `geo_dma` | | US market area. From March 31, 2027, filled only for companies with their own Nielsen license[^6] | int unsigned |

## Quality flags

| Column | `post_` | Holds[^1] |
|---|---|---|
| `exclude_hit` | | [Why the hit is left out of reports](#exclude_hit-codes); Workspace counts only 0[^7] |
| `customer_perspective` | Yes | Whether it is a mobile background hit |
| `hit_source` | | [How the hit arrived](#hit_source-codes) |
| `secondary_hit` | | Flag for a copy made by multi-suite tagging or a VISTA rule |
| `truncated_hit` | | `Y` if the request was cut short |

## page_event codes

The sent value and the processed value differ for links, older media tracking and surveys:[^2]

| `page_event` | `post_page_event` | Hit |
|---|---|---|
| 0 | 0 | Page view |
| 10 | 100 | Custom link |
| 11 | 101 | Download link |
| 12 | 102 | Exit link |
| 31, 32, 33 | 76, 77, 78 | Older media tracking |
| 40 | 80 | Survey |
| 50 to 56 | the same | Streaming media |
| 60 to 66 | the same | Primetime media |
| 70 | 70 | Includes Target activity data |

## hit_source codes

Only 1 and 2 are billed.[^1]

| Value | Source |
|---|---|
| 1 | Normal hit without a timestamp |
| 2 | Normal hit with a timestamp |
| 3 | Live data source upload with timestamps |
| 5 | Generic data source upload |
| 7 | Transaction ID data source upload |
| 10 | Audience Manager server-side forwarding used |

4 is not used, and 6, 8 and 9 belong to retired features.

## exclude_hit codes

The values still in use:[^1]

| Value | Reason |
|---|---|
| 4 | Excluded by IP address |
| 5 | Vital information missing, such as page, link type or events |
| 6 | JavaScript did not process the hit correctly |
| 7 | Account-specific exclusion, such as a VISTA rule |
| 10 | Invalid currency code |
| 11 | Timestamp missing where required, or sent where not allowed |
| 14 | Target hit with no matching Analytics hit |
| 16 | Adobe Advertising hit with no matching Analytics hit |

A sudden rise in 11 usually means that an app or server began sending timestamps to a suite that does not accept them.

## ref_type codes

| Value | Referrer[^1] | Value | Referrer |
|---|---|---|---|
| 1 | Inside your site | 6 | Typed or bookmarked |
| 2 | Other websites | 7 | Email |
| 3 | Search engines | 8 | No JavaScript |
| 4 | Hard drive | 9 | Social networks |
| 5 | USENET | 10 | Conversational AI tools |

## Lookup files

`hit_data.tsv` has no header row. The names arrive in `column_headers.tsv`, with the other lookup files: `event.tsv`, `browser.tsv`, `operating_systems.tsv`, `country.tsv`, `languages.tsv`, `referrer_type.tsv`, `search_engines.tsv` and more.[^3]

Three more, for carrier, mobile device details and operating system type, are sent only if Customer Care turns on **dynamic lookups**. The device file, `mobile_attributes.tsv`, is left out of any feed that includes `user_agent`, `ch_hdr` or `ch_js`,[^4] so you cannot have the raw user agent and that file in one feed. Set up two feeds if you need both.

## Before you create the table

- **Leave room in text columns.** Escaped characters can make a value longer than the listed type.[^1]
- **Do not open the file in Excel by double-clicking it.** Excel rounds long comma-separated event lists; Adobe says to import with every field as text.[^5]
- **Estimate storage first.** A row averages about 2 KB, or 500 bytes compressed.[^3] Ten million hits a month is roughly 20 GB, or 5 GB compressed.
- **Choose only the columns you use.** Adobe's [full reference](https://experienceleague.adobe.com/en/docs/analytics/export/analytics-data-feed/data-feed-contents/datafeeds-reference) also lists the app, streaming media and retired columns left out here.
