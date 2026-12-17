---
title: "Google Tag Manager"
summary: "What Google Tag Manager does, how its parts fit together, what changed in 2026, and when a site is better off without it."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/6102821
  - https://support.google.com/tagmanager/answer/6103657
  - https://support.google.com/tagmanager/answer/7582054
  - https://support.google.com/tagmanager/answer/17079602
  - https://support.google.com/tagmanager/answer/17070049
  - https://support.google.com/tagmanager/answer/4620708
  - https://support.google.com/tagmanager/answer/9323295
  - https://marketingplatform.google.com/about/tag-manager/
---

Google Tag Manager (GTM) puts one script on your site, the **container**. After that you add, change and remove other scripts from a web interface at tagmanager.google.com and publish them without a code release. It is free. A paid edition, [Tag Manager 360](doc:google-tag-manager/admin/tag-manager-360), adds approvals, zones, unlimited workspaces and a service agreement.

GTM does not report anything itself. It loads the tools that do, such as [Google Analytics](doc:google-analytics), and passes them data.

## The parts

| Part | What it is |
|---|---|
| [Tag](doc:google-tag-manager/use/tags) | Something to run: a GA4 event, an ad pixel, a piece of HTML |
| [Trigger](doc:google-tag-manager/use/triggers) | When to run it: a page load, a click, a message from your code |
| [Variable](doc:google-tag-manager/use/variables) | A named value that tags and triggers use: the page URL, an order total |
| [Data layer](doc:google-tag-manager/setup/data-layer) | A JavaScript queue where your site hands GTM events and values |
| [Workspace](doc:google-tag-manager/use/workspaces) | A draft set of changes |
| [Version](doc:google-tag-manager/use/publish) | A saved snapshot. Publishing a version makes it live |
| [Container](doc:google-tag-manager/admin/accounts) | All of the above for one site or app, with an ID like `GTM-XXXXXXX` |

A purchase works like this: the checkout page pushes `{event: 'purchase', ...}` to the data layer, a trigger listening for `purchase` fires, and a GA4 Event tag sends the order, using variables to read the total and the items.

## What changed in 2026

Much older advice, including many tutorials, no longer matches the product.

- **Install code.** New containers get [one head snippet](doc:google-tag-manager/setup/install). The old two-part snippet still works.
- **Google tags are becoming containers.** Google announced on November 17, 2026 that each Google tag (`G-`, `AW-` and similar) becomes a Tag Manager container too; unsupported installations follow in January 2027. The ID on the page decides what may run: `GTM-` allows every tag type, the others allow only Google's. See [what the merge means](doc:google-tag-manager/setup/google-tag#what-the-2026-merge-means).
- **Destination tags.** GTM can now send data to Google products without loading the separate Google tag script. See [Google tag and destination tags](doc:google-tag-manager/setup/google-tag).
- **Navigation.** Triggers, Variables, Templates and Folders sit under a collapsed section in the left menu. If you cannot find them, expand it.

## When not to use it

- **You only run Google Analytics.** The [Google tag](doc:google-analytics/setup/install) or your site builder's own field is one less system to maintain.
- **Your platform already sends the events.** A store with a built-in Google integration will count twice if GTM sends them too.
- **The script must run before the page is drawn.** GTM loads asynchronously, so it is a poor home for anti-flicker code, layout changes or anything the page needs in order to work.
- **Nobody will own it.** Containers collect abandoned tags, and each one costs your visitors load time.
- **You cannot accept the access model.** Anyone with Publish rights can run any JavaScript on every page that has the container, including login and checkout, without a code review. Treat Publish as production access, and see [restrict what can run](doc:google-tag-manager/admin/restrict-tags).

## What it costs you

The interface is free; the weight is not. See [size and performance](doc:google-tag-manager/troubleshoot/performance) for measured numbers. An ad blocker that blocks the container also stops every tag inside it.

Google says GTM keeps standard request logs for up to 14 days and some aggregate data about tag firing, and otherwise collects nothing about your visitors. The tags you put in it have their own collection and consent rules.
