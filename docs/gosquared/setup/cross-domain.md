---
title: Subdomains and multiple sites
summary: GoSquared sets a separate cookie per subdomain unless you set cookieDomain; separate websites belong in separate projects, and GoSquared documents no way to carry a visitor between domains.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.gosquared.com/support/articles/1111439-using-gosquared-on-subdomains
    quotes:
      - "By default, GoSquared will set a new tracking cookie on each subdomain that a visitor visits"
      - "you'll need to add this extra line to every subdomain you want to track and also your main root domain"
      - "The . is important!"
      - "we would recommend using one tracking code on all your subdomains to create a global traffic dashboard, and then add a second tracking code to each subdomain"
      - "and select the cookieDomain option"
  - url: https://www.gosquared.com/support/articles/1604615-tracking-multiple-sites
    quotes:
      - "Select the project picker at the top of the sidebar"
      - "Click the + to the right of the search field"
  - url: https://www.gosquared.com/support/articles/2966596-the-information-gosquared-collects
    quotes:
      - "it cannot be used to track a visitor across several different websites"
  - url: https://www.gosquared.com/support/articles/1849186-installing-the-identify-snippet-for-your-contacts-section
    quotes:
      - "This will merge together their activity across devices"
  - url: https://www.gosquared.com/docs/javascript-tracking-code/multiple-tracking-codes/
    quotes:
      - "everything from here onwards is tracked in all three projects"
      - "can be restricted to an individual project by prefixing the corresponding trackerName"
      - "_gs('webAppTracker.event', 'Some Event Name');"
  - url: https://www.gosquared.com/support/articles/532634735-profiles-projects-pageviews
    quotes:
      - "will all contribute towards your account's limit"
order: 4
---

## Subdomains

By default each subdomain gets its own cookie, even with the same code. A visitor moving from `www.example.com` to `app.example.com` then looks like a new visitor and can end up with two Contacts profiles. To share one cookie, add this after the snippet on **every** subdomain and on the root domain, with the leading dot:[^1]

```js
_gs('set', 'cookieDomain', '.example.com');
```

If GoSquared is installed through Segment, set the `cookieDomain` option in the GoSquared destination instead.[^1]

To see subdomains apart as well as together, GoSquared recommends two projects on each: one shared by all subdomains, and one for that subdomain alone.[^1] It costs double. Usage from all projects counts toward the account's limit,[^6] so every page view is counted twice.

## Separate domains

Give each website its own project: open the project picker at the top of the sidebar, click **+**, and enter the address.[^2]

A visitor who goes from `example.com` to `example-shop.com` is two visitors. The cookies are first-party and cannot follow anyone between websites,[^3] and we found no documented way to pass the ID in a link. The possible exception is people who log in on both sites, if both use the same project. GoSquared says [identifying](doc:gosquared/setup/identify-users) someone merges their activity across devices,[^4] and the same email on two domains should work the same way, but it does not say so and we have not tested it.

## Two projects on one page

Load both tokens and give each a name:

```js
_gs('GSN-111111-A', 'siteTracker');
_gs('GSN-222222-B', 'appTracker');
_gs('set', 'cookieDomain', '.example.com');         // both projects
_gs('appTracker.event', 'Upgraded Plan');           // only the second
```

Calls without a name go to every project on the page. Prefix a call with the name to send it to one.[^5]

Samples follow GoSquared's documentation; we have not run them.
