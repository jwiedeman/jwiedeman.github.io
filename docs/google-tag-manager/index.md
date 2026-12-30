---
title: "Google Tag Manager"
summary: "What Google Tag Manager does, how its parts fit together, what changed in 2026, and when a site is better off without it."
status: proven
checked: 2026-12-23
recheck: 2027-02-01
sources:
  - url: https://support.google.com/tagmanager/answer/6102821
    quotes:
      - "Google Tag Manager is a tag management system that allows you to set up and manage tags on your site without changing your website's code."
      - "A collection of tags, triggers, variables, and related configurations installed on a given website or mobile app is called a container."
  - url: https://support.google.com/tagmanager/answer/6103657
    quotes:
      - "A tag is code that send data to a system such as Google Analytics."
      - "When an event is detected that matches the trigger definition, any tags that reference that trigger will fire."
      - "A variable is a named placeholder for a value that will change, such as a product name, a price value, or a date."
      - "Tag manager implements a data layer to temporarily hold values in the client so that they can be used by tags, triggers, and variables."
  - url: https://marketingplatform.google.com/about/tag-manager/compare/
    quotes:
      - "Workspaces for concurrent tagging projects 3 Unlimited"
      - "Approval workflows N/A"
      - "Zones for large-scale implementations and to controlled access to tagging N/A"
      - "Services, support and SLAs provided by Google and global partner network"
  - url: https://support.google.com/tagmanager/answer/7059647
    quotes:
      - "Every time you make changes to a container, you're making those changes in a workspace."
      - "A workspace in Tag Manager is a place to work on a set of changes that will become a version."
  - url: https://support.google.com/tagmanager/answer/6107163
    quotes:
      - "A version is a snapshot of a container configuration at a particular time."
      - "Every time a container is published, a version of that container is recorded."
  - url: https://support.google.com/tagmanager/answer/17070049
    quotes:
      - "If your container ID begins with GTM- (for example, GTM-ABCDEFG), it indicates that your container allows all tag types."
      - "Custom HTML and JavaScript tags you've configured"
      - "If your container ID starts with product-specific prefixes like G- or AW-, your container is limited to Google tags."
  - url: https://support.google.com/tagmanager/answer/14847097
    quotes:
      - '<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-AB12CDE3"></script>'
      - "The previous version of the code snippet had two parts and looked differently."
      - "you do not need to retag your website and your Google Tag Manager container will continue to work as is"
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "With these upgrades, each Google tag becomes a Tag Manager container."
      - "If you have an unsupported installation, you'll receive the upgrade in January 2027"
      - "This release introduces a new capability to Google Tag Manager containers to send data directly to Google measurement products."
      - "Previously, Google Tag Manager loaded extra javascript (gtag.js) to send data to a Google destination"
  - url: https://support.google.com/tagmanager/answer/17079602
    quotes:
      - "Advanced: A collapsible tab that contains the following tagging features: Triggers Variables Templates Folders"
  - url: https://support.google.com/tagmanager/answer/7582054
    quotes:
      - "If you only need the default metrics, such as page views, clicks and scrolls, you can set up the Google tag once and you're all set."
  - url: https://support.google.com/tagmanager/answer/6107011
    quotes:
      - "Publish: The user has full rights to create versions, workspaces, make edits, and publish."
  - url: https://web.dev/articles/tag-best-practices
    quotes:
      - "CPU time on the main thread can be spent evaluating and executing JavaScript contained within the tag manager and the tags."
  - url: https://support.google.com/tagmanager/answer/9323295
    quotes:
      - "Google Tag Manager may collect some aggregated data about tag firing"
      - "Other than data in standard HTTP request logs, all of which is deleted within 14 days of being received, and diagnostics data noted above, Google Tag Manager does not collect, retain, or share any information about visitors"
  - url: https://marketingplatform.google.com/about/tag-manager/
    quotes:
      - "Manage all your tags without editing code - for free."
  - url: https://developers.google.com/tag-platform/gtagjs
    quotes:
      - "If you are installing a Google tag for the first time, we recommend using Google Tag Manager."
---

Google Tag Manager (GTM) puts one script on your site and loads a **container** through it. After that you add, change and remove other scripts from a web interface at tagmanager.google.com, without changing the site's code.[^1] It is free.[^14] A paid edition, [Tag Manager 360](doc:google-tag-manager/admin/tag-manager-360), adds approvals, zones, unlimited workspaces and a service agreement.[^3]

GTM is not a reporting tool. It runs the tags that send data to one, such as [Google Analytics](doc:google-analytics).[^2]

## The parts

The first four rows are the working parts.[^2] The others are how GTM stores and releases your work.

| Part | What it is |
|---|---|
| [Tag](doc:google-tag-manager/use/tags) | Something to run: a GA4 event, an ad pixel, a piece of HTML |
| [Trigger](doc:google-tag-manager/use/triggers) | When to run it: a page load, a click, a message from your code |
| [Variable](doc:google-tag-manager/use/variables) | A named value that tags and triggers use: the page URL, an order total |
| [Data layer](doc:google-tag-manager/setup/data-layer) | Where your site puts events and values for GTM to read |
| [Workspace](doc:google-tag-manager/use/workspaces) | A draft set of changes[^4] |
| [Version](doc:google-tag-manager/use/publish) | A saved snapshot. Every publish records one[^5] |
| [Container](doc:google-tag-manager/admin/accounts) | All the tags, triggers and variables for one site or app,[^1] with an ID like `GTM-XXXXXXX`[^6] |

A purchase can work like this: the checkout page pushes `{event: 'purchase', ...}` to the data layer, a trigger listening for `purchase` fires, and a GA4 Event tag sends the order, using variables to read the total and the items.

## What changed in 2026

Older tutorials may not match the product you see.

- **Install code.** New containers get [one head snippet](doc:google-tag-manager/setup/install). The old two-part snippet still works.[^7]
- **Google tags are becoming containers.** Google's release note of November 17, 2026 says each Google tag (`G-`, `AW-` and similar) becomes a Tag Manager container. Unsupported installations follow in January 2027.[^8] The ID on the page decides what may run: `GTM-` allows every tag type, the others only Google's.[^6] See [what the merge means](doc:google-tag-manager/setup/google-tag#what-the-2026-merge-means).
- **Destination tags.** Since October 2026 GTM can send data to Google products without loading the separate `gtag.js` script.[^8] See [Google tag and destination tags](doc:google-tag-manager/setup/google-tag).
- **Navigation.** Triggers, Variables, Templates and Folders now sit under a collapsible section called **Advanced**.[^9] If you cannot find them, expand it.

## When not to use it

- **You only need basic Google Analytics.** For page views, clicks and scrolls, Google's help says the Google tag alone is enough,[^10] although its developer guide recommends GTM for first installations.[^15] [Install the Google tag](doc:google-analytics/setup/install), or use your site builder's own field, and you have one less system to maintain.
- **Your platform already sends the events.** If a store has a built-in Google integration and GTM sends the same orders, they arrive twice.
- **The script must run before the page is drawn.** The snippet loads GTM with `async`,[^7] so the page does not wait for it. That makes it a poor home for anti-flicker code, layout changes or anything the page needs in order to work.
- **Nobody will own it.** Abandoned tags keep running, and each one takes [processing time on your visitors' devices](doc:google-tag-manager/troubleshoot/performance).[^12]
- **You cannot accept the access model.** A `GTM-` container can run custom HTML and JavaScript,[^6] and anyone with the Publish permission can put it live.[^11] That applies to every page that has the container, including login and checkout, and skips your code review. Treat Publish as production access, and see [restrict what can run](doc:google-tag-manager/admin/restrict-tags).

## What it costs you

The interface is free, but GTM and the scripts you add take processing time on every page that loads them.[^12] See [measured container sizes](doc:google-tag-manager/troubleshoot/performance#measured) and [how to measure the effect of one tag](doc:google-tag-manager/troubleshoot/performance#compare-the-same-page-four-ways). If a blocker prevents the container from loading, the tags inside it cannot run.

Google says GTM keeps standard request logs for up to 14 days and may collect aggregate data about tag firing, and that otherwise it collects nothing about your visitors.[^13] The tags you put in it have their own collection and consent rules.

## Find the next step

| What you have | Where to start |
|---|---|
| A new website | [Decide what to send](doc:google-tag-manager/setup/plan), then [check the installation](doc:google-tag-manager/setup/install#check-that-it-loads) |
| A form that should generate leads | [Push the event when the form succeeds](doc:google-tag-manager/setup/track-events#from-the-data-layer) and [trace it in Preview](doc:google-tag-manager/use/preview#trace-one-missing-lead) |
| A store with duplicate orders | [Count pushes, tag runs and outgoing events](doc:google-tag-manager/troubleshoot/common-problems#numbers-are-too-high) |
| A container file from another site | [Review import conflicts and destination IDs](doc:google-tag-manager/use/import-export#import) |
| A version that works in staging only | [Compare environments](doc:google-tag-manager/use/environments#check-the-destination-after-a-site-copy) and [check the published version](doc:google-tag-manager/use/publish) |
| A team taking over an existing account | [Review container permissions](doc:google-tag-manager/admin/roles#container-level) and [hand over unfinished changes](doc:google-tag-manager/admin/remove-users#hand-over-unfinished-work) |
