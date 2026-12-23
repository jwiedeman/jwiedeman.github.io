---
title: Wix
summary: Hosted website builder with its own store, bookings and forms, where outside code is allowed but tightly restricted.
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/overview/platform-overview/types-of-wix-sites
    quotes:
      - "The classic Wix Editor is a drag-and-drop site builder."
      - "with more advanced responsive design tools and team collaboration features than the Wix Editor"
      - "Harmony sites don't support site code, unlike Studio Two sites."
      - "Studio Two is rolling out and is not yet available to all users."
      - "Custom UI is built with React"
      - "Wix Studio sites work just like Wix Editor sites, with the same site code model"
      - "Backend code runs on Wix's managed Node.js environment with no infrastructure to set up. Frontend code works through Wix's APIs rather than the DOM."
      - "Wix Headless is the approach for using Wix's business solutions and services with your own frontend"
  - url: https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
    quotes:
      - "Dashboard custom code is available on Studio Two, Wix Studio, Wix Editor, and Wix Harmony sites."
      - "Custom code can't interact with Wix page elements, data collections, backend methods, or business solutions like Stores, Bookings, or Pricing Plans."
  - url: https://www.hostinger.com/tutorials/how-to-migrate-wix-website/
    quotes:
      - "Wix doesn’t provide a full-site export that WordPress can import directly."
      - "Not exportable; rebuild from scratch"
      - "RSS feed carries the 20 most recent posts as excerpts only"
      - "Physical products are exported as a CSV; digital products are excluded"
      - "site members must re-register on the new platform"
  - url: https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/about-mpa-architecture
    quotes:
      - "MPA architecture is gradually replacing Single-Page Application (SPA) architecture across Wix sites."
  - url: https://www.sec.gov/Archives/edgar/data/1576789/000117891319001094/zk1922873.htm
    quotes:
      - "Wix was founded in late 2006"
      - "In April 2008, we launched our Wix Editor, which enabled the creation of a digital presence in Flash format"
      - "a month after we released our advanced HTML5 Editor"
  - url: https://dev.wix.com/docs/develop-websites/articles/coding-with-velo/frontend-code/urls/about-the-url-structure-of-premium-and-free-sites
    quotes:
      - "user.wixstudio.io/zoo for Wix Studio sites and user.wixsite.com/zoo for Wix Editor sites"
      - "Premium sites use a custom domain, while free Wix sites include the editor followed by the site name."
  - url: https://dev.wix.com/docs/api-reference/account-level/studio-workspace/skills/hand-over-a-site-to-a-client
    quotes:
      - "a custom domain needs a Premium plan"
---

Wix is a hosted builder. You design pages in a visual editor and Wix runs the servers, so there is nothing to patch. In return, the site code you write in Wix Editor or Wix Studio works through Wix's APIs and not on the page's own markup.[^1]

It suits a small business that wants a site, a store or bookings without a developer. Choose something else if you need to own the markup or expect to move the site to another host.

## Which editor a site uses

The editor decides what a developer can do later, so find out first.

| Editor | What it is[^1] | Site code[^1] |
|---|---|---|
| Wix Editor | The classic drag-and-drop editor | Yes |
| Wix Studio | Professional editor with better responsive and team tools | Yes, the same model as Wix Editor |
| Studio Two | AI-powered editor, still being rolled out | Yes, but a different model built on React |
| Harmony | AI-powered editor | No |

All four have the dashboard page for [custom code](doc:wix/setup/add-scripts).[^2] Wix Headless is a separate route: your own frontend on Wix's store, bookings and other services.[^1]

A free site lives at an address such as `user.wixsite.com/zoo`, or `user.wixstudio.io/zoo` if it was made in Wix Studio.[^6] A domain of your own needs a Premium plan.[^7]

## What to know before you measure anything

- Custom code cannot read Wix's store, booking or pricing plan data.[^2] Those events come from Wix's [own event system](doc:wix/reference/events).
- Some Wix sites load a new document for each page and some do not. Wix is moving sites from the second kind to the first.[^4] Which kind you have decides [how often a tag runs](doc:wix/setup/add-scripts#load-once-or-on-every-page).

## Leaving Wix is a rebuild

We found no page on Wix's developer site that offers a full-site export. According to Hostinger, a competing host, pages and design cannot be exported, the blog feed carries only the 20 latest posts as excerpts, and the product export leaves out digital products. Site members have to register again on the new platform.[^3] Weigh that before you build something large.

## Origins

Wix was founded in late 2006. Its editor launched in April 2008 and made sites in Flash. An HTML5 editor followed in March 2012.[^5]
