---
title: Common problems
summary: "Why a Wix site behaves differently in preview and live, shows old content, runs code twice, or has a button that stopped working after it was copied."
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
    quotes:
      - "Custom code doesn't take effect in the editor and only runs on the published site."
      - "To add custom code, the site must be published and have a connected domain."
      - "Changes made through custom code aren't visible in the site editor."
      - "The Wix rendering engine manages the page layout and may re-render elements in ways that conflict with direct DOM manipulation"
  - url: https://dev.wix.com/docs/develop-websites/articles/workspace-tools/testing-monitoring/testing-troubleshooting/about-testing-your-code-in-preview-mode
    quotes:
      - "When previewing your site, you are assigned the Admin role."
      - "Users of your live site might have different permissions and therefore have more restricted access."
      - "Backend events and several other APIs don't necessarily work when previewing your site."
  - url: https://dev.wix.com/docs/develop-websites/articles/best-practices/caching/about-page-caching
    quotes:
      - "By default, page caches are cleared or invalidated after 1 week."
      - "page caches are automatically invalidated whenever you publish your site or when application data changes"
      - "All pages on your site are cached automatically, except for those accessed by logged-in members."
      - "you can invalidate the cache using the wix-site-backend API"
      - "Wix allows you to manage and disable caching for your site pages"
  - url: https://dev.wix.com/docs/develop-websites/articles/coding-with-velo/frontend-code/page-rendering/about-page-rendering
    quotes:
      - "any code in your onReady() function may often execute twice"
      - "if your code inserts an item into a collection, that insertion occurs twice"
      - "Rendering never occurs in the server when previewing your site."
  - url: https://dev.wix.com/docs/velo/api-reference/wix-window-frontend/rendering/env
    quotes:
      - "The env property returns \"backend\" when rendering on the server and \"browser\" when rendering on the client."
      - "to prevent code that causes side effects from running twice"
  - url: https://dev.wix.com/docs/develop-websites/articles/coding-with-velo/overview/working-with-collaborators
    quotes:
      - "the new element will not work as expected since the event wiring and code is not copied"
      - "If you or they move an element from one page to another, the element will not work as expected"
      - "a hidden page on a published site can still be accessed by modifying the URL"
  - url: https://dev.wix.com/docs/overview/site-features-tools/secrets-manager
    quotes:
      - "The duplicate site starts with an empty Secrets Manager"
  - url: https://dev.wix.com/docs/develop-websites-sdk/maintain-your-site/scale-your-site/about-code-on-free-sites
    quotes:
      - "Backend requests per minute 60"
      - "Backend request timeout 14 seconds"
      - "Some coding and data quotas aren't enforced on all sites yet."
order: 1
---

Tracking has [its own page](doc:wix/troubleshoot/events-not-firing), and so do [slow pages](doc:wix/troubleshoot/slow-loading) and [layout shift](doc:wix/troubleshoot/layout-shift). The faults below are the others that come from how Wix works.

## It works in preview and not on the live site, or the reverse

**Fine in preview, broken live.** Preview gives you the Admin role, so every permission check passes. Real visitors have fewer rights.[^2] Look at the permissions of the collection or backend function first, and test the published site in a private window.

**Missing in preview, fine live.** This is normal for custom code, which runs only on the published site.[^1] Backend events and several APIs may not work in preview either.[^2]

**Missing in both.** Custom code needs a published site with a connected domain.[^1]

## Visitors see old content

Wix caches every page for visitors who are not logged in, for up to a week by default. Publishing clears the cache, and so does a change in Wix's own data, such as the store catalog. Data your code fetches from somewhere else does not.[^3]

Check by opening the page both logged out and logged in as a member. If only the logged-out view is old, it is the cache. Shorten or turn off caching for that page in the editor, or clear it from code with the `wix-site-backend` API when the data changes.[^3] Leave the other pages cached, because this is much of what makes them fast.

## Code runs twice

On the first page of a visit Wix often runs `$w.onReady()` on the server and again in the browser. Code that saves something then saves it twice.[^4] Preview never renders on the server,[^4] so the fault shows only on the live site. Run such code in the browser only:[^5]

```javascript
import wixWindowFrontend from 'wix-window-frontend';

$w.onReady(() => {
  if (wixWindowFrontend.rendering.env === 'browser') {
    // save, count or send here
  }
});
```

## A button stopped working after it was copied or moved

Copying an element does not copy its code. Moving one to another page leaves its code behind on the old page.[^6] Add the event handler again on the new element.

## A duplicated site cannot reach an outside service

Stored secrets are not duplicated with the site. The copy starts with an empty Secrets Manager.[^7] Add each secret under the same name.

## A hidden page is still public

Hiding a page takes it out of the menu. Anyone who has or guesses the address can still open it on the published site.[^6] Do not put drafts or prices there.

## A change to the page's HTML disappears

If custom code edits the page directly, Wix may draw the element again and undo it.[^1] Collaborators do not see the effect of custom code in the editor either,[^1] so note what you added and why. If the element can be changed with site code, do that instead.

## Backend calls fail on a free site

A free site allows 60 backend requests a minute and stops each one after 14 seconds. Wix does not yet enforce its quotas on every site,[^8] so the same code can fail on one free site and work on another.
