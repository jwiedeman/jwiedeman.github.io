---
title: "Size and performance"
summary: "What GTM costs a page, measured, and how to make a container smaller and faster."
status: proven
checked: 2026-12-23
sources:
  - url: https://web.dev/articles/tag-best-practices
    quotes:
      - "CPU time on the main thread can be spent evaluating and executing JavaScript contained within the tag manager and the tags."
      - "limits container size to 300 KB and warns about container size after it's reached 70% of the size limit"
      - "the median site container is around 50 KB"
      - "the Google Tag Manager library is around 33 KB compressed"
      - "Thus, comparing Web Vitals measurements collected in preview mode to those collected in production is not recommended."
      - "We recommend labeling tags with an owner in the tag manager."
      - "is a snapshot of a container's content at a particular point in time"
      - "ensure that a tag only fires on pages where it's actually used"
      - "To avoid impacting page load, fire non-essential tags after"
      - "are the most performant, followed by custom templates, and lastly, custom HTML tags"
      - "this practice increases container size and prevents the script from being cached"
      - "having several click events or timer triggers can dramatically increase the workload of the tag manager"
      - "it duplicates the core tag code itself"
      - "Paused tags impact container size, however, the total payload is smaller than"
      - "removes vendor code from the client, and with it, offloads processing from the"
      - "most tools attribute the performance impact of a Custom HTML tag to the tag manager that injected it"
  - url: https://www.analyticsmania.com/post/google-tag-manager-impact-on-page-speed-and-how-to-improve/
    quotes:
      - "the GTM script won't block the rendering of your page's content"
      - "when I added 8 tracking tags to the container, page speed slowed down by ~3 seconds on Fast 3G"
      - "I had only 1976 constant variables (the container then reached a 200kb size limit), and the page loading time increased just by 0.1-0.3 seconds"
  - url: https://releasebot.io/updates/google/tag-manager
    quotes:
      - "Previously, Google Tag Manager loaded extra javascript (gtag.js) to send data to a Google destination"
  - url: https://www.zionandzion.com/google-tag-manager-container-size-limit/
    quotes:
      - "Brian indicated that the maximum size for a container is 200KB"
      - "Failed to create a container version. The container draft exceeds the maximum size allowed"
  - url: https://www.analyticsmania.com/post/google-tag-manager-limits/
    quotes:
      - "The maximum size of a Google Tag Manager container is 200kb."
      - "When your container exceeds the 70% size limit, you will start seeing an additional column in the Versions section"
  - url: https://developer.chrome.com/docs/devtools/request-conditions
    quotes:
      - "right-click a request and select Block request"
  - url: https://www.simoahava.com/analytics/element-visibility-trigger-google-tag-manager/
    quotes:
      - "tracking a single element with the Element ID selection method performs better than a bunch of elements defined with CSS selectors"
order: 4
---

GTM loads without blocking the page,[^2] but its code and everything it starts run on the same thread as your site.[^1] You pay twice: for the container, and for whatever the tags in it load.

The second part is usually the larger. In tests from the early 2020s, Analytics Mania filled a container to its limit with 1,976 constant variables and the page loaded 0.1 to 0.3 seconds later. Eight ordinary tracking tags cost about 3 seconds on a throttled Fast 3G connection.[^2]

## Measured

On December 23, 2026 we downloaded the `gtm.js` file of two public web containers belonging to other sites, with `curl` on a Windows PC. KB here means 1,000 bytes.

| Container | Uncompressed | Compressed | Configuration at the start of the file |
|---|---|---|---|
| `GTM-5CVQBG` | 353 KB | 119 KB (Brotli) | 27 KB |
| `GTM-W8MVQXG` | 546 KB | 183 KB (gzip) | 74 KB |

"Configuration" is everything before the library code starts, uncompressed: the tags, triggers and variables, and the template code they use. The rest is GTM's own library: 326 KB in the first file and 472 KB in the second, or 114 KB and 164 KB when we compressed that part alone with gzip. Google's web.dev guide, last updated in 2022, puts the library at about 33 KB compressed.[^1] Do not plan with that number.

This covers only two containers and only the container file. It says nothing about run time. Yours will differ, so measure it: open the Network tab, filter for `gtm.js` and read the Size column.

A Google tag inside the container loads another script, `gtag.js`. [Destination tags](doc:google-tag-manager/setup/google-tag) avoid that download.[^3]

## The size limit

Sources disagree on the number. Google's web.dev guide says 300 KB.[^1] Analytics Mania found 200 KB,[^5] the figure Zion & Zion says it got from Google's head of Tag Manager.[^4] Plan for 200 KB. For comparison, web.dev puts the median container at about 50 KB.[^1]

GTM warns at 70%:[^1] a size column appears on the **Versions** page, and only then.[^5] Over the limit, GTM refuses to create a version, so you cannot publish even a small fix.[^4]

## Find what is slow

1. Record the page in the browser's **Performance** panel and look for long tasks from `googletagmanager.com` and vendors. Most tools blame GTM for what a Custom HTML tag does.[^1]
2. Block `gtm.js` in the Network tab (right-click the request → **Block request**),[^6] reload, and compare. This estimates the combined effect of the container and the work it starts. Re-enable the request before testing individual tags.
3. Pause suspects in a workspace and compare again in preview. Compare preview with preview, because preview itself is slower than the live container.[^1]

### Compare the same page four ways

Keep the page, browser, consent choice, cache state and test action consistent. Repeat each run and compare the middle result. The numbers below are invented to show the arithmetic. They are not test results.

| Run | Time until the checkout button responds |
|---|---:|
| Live | 2.4 seconds |
| Live with the container blocked | 1.8 seconds |
| Preview with all tags enabled | 3.0 seconds |
| Preview with the survey tag paused | 2.6 seconds |

Here, blocking the container saves 0.6 seconds, and pausing the survey saves 0.4 seconds in Preview. Comparing the last row with the live page would make the paused version look slower because the two runs used different modes.[^1]

Check that the button still works and the expected purchase fires in the final configuration. If disabling a script also removes the checkout step, you measured a different journey.

## Make it faster

1. **Delete tags** nobody uses. Label every tag with its owner,[^1] and ask that person first: a tag for a seasonal campaign or a rare payment method can look unused. Pausing lets you test the removal, but a paused tag still takes up some space.[^1] Old versions keep a copy of what you delete.[^1]
2. **Fire on fewer pages.**[^1] A checkout survey does not need All Pages.
3. **Fire later.** Chat and surveys can wait until the page has loaded or for the first interaction.[^1] Delaying analytics means losing visitors who leave first.
4. **Move to destination tags.**
5. **Replace Custom HTML** with templates, and host static scripts as files. web.dev ranks pixels as lightest, then templates, then Custom HTML. A script pasted into a tag makes the container larger and cannot be cached on its own.[^1]
6. **Merge near-identical tags** with a Lookup Table, and long Lookup Tables with a RegEx Table.
7. **Limit listeners.** Several click or timer triggers add a lot of work.[^1] For Element Visibility, one element chosen by ID costs less than many matched by a CSS selector.[^7]
8. **Use one container** per page. A second one brings its own copy of the library.[^1]
9. **[Server-side tagging](doc:google-tag-manager/setup/server-side)**, if it lets you remove browser scripts.[^1]

What vendors load after their tag starts does not count towards the container's size. Steps 1 and 2 under "Find what is slow" reveal it.
