---
title: "Third-party scripts and speed"
group: "Running"
order: 4
summary: "How to measure what each tag, widget and embed costs, and the ways to load them that cost less."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/optimizing-content-efficiency-loading-third-party-javascript
    quotes:
      - "if their servers respond slowly, even if the embed is using async or defer."
      - "select Block Request URL"
      - "SPOF slowly times out, which can make it useful for testing how"
      - "Always use async or defer for third-party scripts, unless the script is"
      - "Self-hosted scripts won't get automatic updates for API"
      - "still blocks the onload event"
      - "JavaScript is often used to check if any of your users"
  - url: https://developer.chrome.com/docs/performance/insights/third-parties
    quotes:
      - "This insight always passes, but will still show for informational purposes if any third-party requests are detected."
  - url: https://web.dev/articles/tag-best-practices
    quotes:
      - "most tools attribute the performance impact of a Custom HTML tag to the tag"
      - "Pausing or removing a tag removes the code from the container; blocking does"
      - "can't fire until"
      - "removes vendor code from the client, and with it, offloads processing from the"
      - "some users block tag managers"
      - "We recommend labeling tags with an owner in the tag manager."
      - "Comparing Web Vitals measurements collected in preview mode to those collected in production is not recommended"
  - url: https://web.dev/articles/controlling-third-party-scripts
    quotes:
      - "deciding that if the tags were missed the responsible party would get in touch. However, no one ever did."
  - url: https://developer.chrome.com/docs/lighthouse/performance/third-party-facades
    quotes:
      - "A facade is a static element that looks similar to the embedded"
      - "There are trade-offs when lazy loading third-parties with facades, as"
  - url: https://developer.chrome.com/blog/lighthouse-13-0
    quotes:
      - "some developers expressed concern using non-affiliated third-party facades"
---

Every outside script spends your visitors' bandwidth and processor time on something you do not control. Each one is small, and they add up. The most effective fix is to remove those nobody uses, so start by finding out what each one costs and who asked for it.

## Measure one script at a time

1. Record a normal page load in the DevTools Performance panel, with the CPU and network slowed down.
2. In the Network panel, right-click the script's request and select "Block Request URL".[^1]
3. Load the page again and compare. Repeat each version several times, because single runs vary.

This shows what the page gains without the script, including everything the script would have loaded in turn. Lighthouse's "3rd parties" insight gives a quick overview by company, but it always passes,[^2] so a green mark means nothing here.

Two traps with tag managers: tools usually blame a custom HTML tag's cost on the tag manager and not on the tag, and preview mode is slower than the live container, so do not measure there.[^3]

## Remove and keep out

The Telegraph's web team removed old tags whose owner could not be found, on the theory that someone would complain. Nobody did.[^4] Write an owner's name next to each tag when you add it.[^3]

In a tag manager, pause or delete what you do not use. A tag stopped only by a blocking trigger still ships its code to every visitor.[^3]

## Load what is left with less harm

| Kind of script | How to load it |
|---|---|
| Analytics, pixels | `async`, or later through the tag manager. Every second of delay loses the visitors who leave sooner |
| Chat, reviews, social feeds | After the page has loaded, or when the visitor scrolls near |
| Video, maps | [`loading="lazy"`](doc:concepts/web-performance/lazy-loading) on the iframe, or a facade |
| A/B tests that change visible content | Decide on the server if possible. In the browser, someone has to wait or see a flicker |
| Consent banner | Early, since other tags wait for it |

Use `async` or `defer` for all of them unless the page cannot be drawn without the script.[^1] A blocking script from another company makes your page depend on its server: if it hangs, your page stays blank until the request times out. You can rehearse that in WebPageTest's SPOF tab.[^1]

`async` only frees the download. The script still runs on the [main thread](doc:concepts/web-performance/main-thread-work), and that part you cannot fix from outside.

**Facades.** A facade is a still picture of the widget that loads the real one on click.[^5] Ready-made ones exist for video players and chat widgets. The price is lost features, such as an unread message badge,[^5] and an extra piece of code to maintain. Lighthouse 13 stopped recommending facades, partly because some developers did not want facades made by people unconnected to the vendor.[^6]

**Hosting the file yourself.** This saves a connection and lets you set the [cache lifetime](doc:concepts/web-performance/caching), but the vendor's fixes no longer reach you automatically.[^1] It suits fixed library versions. It is a bad idea for tags the vendor changes often.

**Server-side tagging.** This moves vendor code off the visitor's device,[^3] and moves the work and the bill to you. See [server-side tracking](doc:concepts/tracking/server-side-tracking).

## Keep essentials out of the tag manager

Some visitors block tag managers,[^3] and nothing in the container can start until it has loaded. Put menus, prices and forms in the site's own code.

Whether a script may load at all before consent is a legal question, covered in [third-party scripts and privacy](doc:concepts/consent-and-privacy/third-party-scripts).
