---
title: Duda
summary: "Hosted website builder for agencies and software companies that build and manage many client sites, now with a separate AI app builder called Vibe."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.duda.co/about
    quotes:
      - "Duda is the leading web design platform for companies that offer web design services to small businesses."
  - url: https://www.duda.co/plans
    quotes:
      - "Duda's plans are designed for agencies, SaaS companies, and professionals who build and manage websites for their clients."
      - "Our pricing separates access to the platform from individual site subscriptions"
      - "Basic and Team include one site subscription, while Agency and White Label include four."
      - "All websites built on Duda are hosted by Duda"
      - "Code access Code export"
      - "we recommend rebuilding it in Duda using our Import Content feature"
      - "Start a 14-day free trial with access to the features included in our White Label plan."
  - url: https://www.duda.co/vibe
    quotes:
      - "Duda Vibe and Editor 2.0 are separate products, and projects can't move between them."
      - "Duda Vibe is in beta, so features and limits may change as we build."
      - "Duda Vibe builds full-stack projects."
      - "During the beta, clients can view Vibe projects but can't edit them."
      - "Custom Widgets are front-end elements you drag and drop into sites built in Editor 2.0."
  - url: https://developer.duda.co/reference/sites-object
    quotes:
      - '"SIMPLE", "ADVANCED", "ADVANCED-2.0", "VIBE"'
  - url: https://developer.duda.co/docs/widget-introduction
    quotes:
      - "Custom Widgets are built using HTML, CSS and JavaScript"
  - url: https://developer.duda.co/docs/simple-editor
    quotes:
      - "The Simple Editor builds one-page websites with up to ten sections."
      - "You need to be on a Custom plan to purchase the Simple Editor."
  - url: https://www.duda.co/product-updates/engage-convert-sell-now-in-duda-vibe
    quotes:
      - "With Duda's native eCommerce solution now available in Vibe"
      - "December 15, 2026"
  - url: https://developer.duda.co/docs/site-wide-code
    quotes:
      - "the updated code won't be available on the runtime site (the public site) until the user republishes the site."
  - url: https://developer.duda.co/reference/client-permissions-object
    quotes:
      - "Can republish a live site to make any editor changes live online."
      - "sites built with the Classic editor"
  - url: https://developer.duda.co/docs/access-permissions
    quotes:
      - "are granted access on a site-by-site basis"
  - url: https://eseospace.com/blog/wix-vs-duda/
    quotes:
      - "Agency and above: zip of HTML, CSS, JavaScript and files"
      - "contact forms and other dynamic features stop working, and the store, blog and membership data aren't in the HTML export"
---

Duda is a hosted builder sold mainly to people who make sites for others: freelancers, agencies, hosting companies and software vendors.[^1][^2] You can run a single site on it, but the pricing and tools assume many. You pay for the platform and then for each published site beyond the ones included: one on Basic and Team, four on Agency and White Label.[^2]

## Four editors under one name

Which editor made a site decides where its settings are and what code it accepts, so find out first. Duda's API names four types:[^4]

| Type in the API | What it is |
|---|---|
| `ADVANCED` | The older drag-and-drop editor. Duda calls it Classic elsewhere in its reference;[^9] that the two names match is our reading |
| `ADVANCED-2.0` | Editor 2.0, the current drag-and-drop editor |
| `SIMPLE` | One-page sites of up to ten sections, sold only on the Custom plan[^6] |
| `VIBE` | Sites and web apps built by describing them to an assistant |

Vibe is a different product, not a mode. It builds full-stack projects with data storage and logins, a project cannot move between it and Editor 2.0, and Duda still called it a beta when this was checked. During the beta clients can look at a project but not edit it.[^3] It gained Duda's own store in December 2026.[^7]

## How sites and people fit together

- **Publishing.** Edits and injected code stay in the editor until someone publishes or republishes the site.[^8][^9] Check this first when a change does not show.
- **People.** Colleagues are team members and see every site by default. Customers are clients and get access one site at a time.[^10] [How access works](doc:duda/admin/access-overview) covers the difference.
- **Code.** In the drag-and-drop editors you can add [scripts and tags](doc:duda/setup/add-scripts) and build widgets from HTML, CSS and JavaScript.[^5] Those widgets run in the visitor's browser only.[^3]

## Who should choose something else

If you need one site and have a small budget, a single-site builder is simpler: Duda charges for a platform you would not use. If you need custom logic on the server, look at Vibe or a developer platform, not the drag-and-drop editors.

Think about leaving before you start. From the Agency plan up you can download a site as HTML, CSS and JavaScript. According to an outside comparison, contact forms stop working in that copy, and the store, blog and membership data are not in it.[^11] For moving one or two sites *in*, Duda itself recommends rebuilding, with a tool that pulls over text and images.[^2] Expect the same work on the way out.

A free trial lasts 14 days and has the White Label features, so check that a feature you like is in the plan you intend to buy.[^2]
