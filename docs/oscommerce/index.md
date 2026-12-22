---
title: "osCommerce"
summary: "A self-hosted PHP shop that dates from 2000. Version 4 is a different product from version 2.3, which does not run on PHP 8."
status: proven
checked: 2026-12-22
sources:
  - url: https://ecommercenews.eu/?p=28394
    quotes:
      - "was one of the first shopping carts founded in 2000 in Germany"
      - "Last year, osCommerce was acquired by the United Kingdom-based Holbi Group"
      - "The new version is based on the Holbi Group’s own software True Loaded, the co-CEO says, which in turn is a fork of an earlier osCommerce."
      - "By Ecommerce News - July 25, 2022"
      - "This month it finally went live."
      - "multiple sales channels, a visual editor"
      - "‘everything is different’"
  - url: https://en.wikipedia.org/wiki/OsCommerce
    quotes:
      - "Often referred to as osCommerce 2.3 (BS), it later evolved into a fork called Phoenix Cart"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/includes/version.php
    quotes:
      - "define('PROJECT_VERSION_MINOR', '14');"
  - url: https://github.com/osCommerce/osCommerce-V4/commits/main
    quotes:
      - "Commits on Oct 30, 2024"
      - "Commits on Jun 26, 2024"
      - "Security fix - Stripe Checkout Plugin - Unauthorized Order Cancellation"
      - "Commits on May 21, 2024"
      - "Security fix - Unauthenticated Arbitrary File Upload"
  - url: https://github.com/osCommerce/oscommerce2/tags.atom
    quotes:
      - "<updated>2017-08-18T05:44:20Z</updated>"
      - "<title>v2.3.4.1</title>"
      - "<updated>2016-11-21T06:11:40Z</updated>"
      - "<title>osCommerce Online Merchant v2.4.2</title>"
  - url: https://github.com/CE-PhoenixCart/PhoenixCart/commits/master
    quotes:
      - "Commits on Sep 13, 2026"
  - url: https://www.oscommerce.com/
    quotes:
      - "osCommerce uses PHP 8.3 (but of course we still support older versions, starting from php 7.4)"
      - "Get FREE and paid supported apps"
      - "Shopping cart for businesses"
      - "1,114 live sites"
      - "47,496 live sites"
  - url: https://github.com/CE-PhoenixCart/PhoenixCart/blob/master/README.md
    quotes:
      - "PHP | 7.3 | 8.3"
      - "a hosting account that supports PHP (programming language) and has at least one SQL database"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/functions/compatibility.php
    quotes:
      - "while (list($key, $value) = each($ar)) {"
      - "if (!get_magic_quotes_gpc()) {"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/application_top.php
    quotes:
      - "require(DIR_WS_FUNCTIONS . 'compatibility.php');"
  - url: https://www.php.net/manual/en/migration80.incompatible.php
    quotes:
      - "each() has been removed."
      - "get_magic_quotes_gpc()"
  - url: https://www.php.net/eol.php
    quotes:
      - "7.4 28 Nov 2022"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/sql/trueloaded.sql
    quotes:
      - "BOX_HEADING_INSTALL','admin/main','App Shop'"
      - "BOX_HEADING_FRONENDS','admin/main','Sales channels'"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/LICENSE.TXT
    quotes:
      - "is not a complete fully tested Ecommerce solution, and as such may only be used for testing purposes and at your own risk"
---

osCommerce is shop software in PHP that you host yourself. It began in Germany in 2000. The Holbi Group in the United Kingdom bought it in 2021 and released version 4 in July 2022. That version is based on Holbi's own product, True Loaded, itself a fork of an earlier osCommerce. The company says that otherwise "everything is different".[^1] Three products now go by the name or descend from it:

| | osCommerce 4 | osCommerce 2.3 | CE Phoenix Cart |
|---|---|---|---|
| What it is | The current product | The original | A fork of 2.3[^2] |
| Last public code | 4.14,[^3] October 2024[^4] | 2.3.4.1, August 2017[^5] | September 2026[^6] |
| PHP | 7.4 to 8.3, says the vendor[^7] | Not 8 or later | 7.3 to 8.3[^8] |

A 2.4 line also exists. Its last release, 2.4.2, came out in November 2016, before the last 2.3,[^5] and this book does not cover it.

Find out [which one you have](doc:oscommerce/setup/add-scripts) before you follow any guide. Most of what is on the web is about version 2, and its instructions and add-ons do not carry over to version 4.

## Version 2 has reached a dead end

The final 2.3 release calls `each()` and `get_magic_quotes_gpc()` in a file that every page loads,[^9][^10] and PHP 8 removed both functions.[^11] An unpatched shop therefore needs PHP 7.4 or older, and security support for 7.4 ended on 28 November 2022.[^12]

Do not start a shop on version 2. If you run one, treat the move as a migration to a new platform, whether you go to osCommerce 4, to Phoenix or elsewhere. Phoenix keeps the familiar file layout. Version 4 does not.

## Before you choose version 4

It does a lot for free: several shop fronts and a visual editor.[^1] In the admin the shop fronts are called **Sales channels**, and an **App Shop**[^13] has free and paid extensions.[^7] Weigh that against three things.

- **The license.** The license file in the public code opens with terms that call version 4 "not a complete fully tested Ecommerce solution", to be used only for testing and at your own risk.[^14] The website offers it as a "shopping cart for businesses".[^7] Ask the vendor which applies.
- **The size of the community.** The vendor's own counter shows 1,114 live version 4 shops, against 47,496 for the older versions, as of December 2026.[^7] Fewer shops means fewer people who have met your problem.
- **Quiet public code.** The public repository had no commits between October 2024 and the day we checked.[^4] Its last changes include two security fixes. The one of May 2024 stops anyone from uploading files without signing in, and the one of June 2024 stops unauthorized order cancellations through the Stripe plugin.[^4] Older installations need both.

Everything in this book about version 4 was read in that public code, version 4.14. Copies installed from the vendor's site may be newer.
