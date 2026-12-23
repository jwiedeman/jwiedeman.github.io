---
title: Clicky
summary: "Real-time web analytics from Roxr Software that shows each visitor and their actions, uses no tracking cookies and anonymizes IPs by default, and costs nothing for one small site or from $9.99 a month."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/pricing
    quotes:
      - "View a real time stream of people on your website - no refreshing required!"
      - "Individual visitors and actions"
      - "All features available with all paid accounts, except heatmaps and uptime monitoring require a Pro Plus or higher account."
      - "You can create as many users as the number of sites your account can track."
      - "1 10 10 30 Up to 1,000 Daily page views (total) 3,000 30,000 30,000 100,000 Up to 20M Monthly price $9.99"
      - "These take up an enormous amount of space, so are only guaranteed for 6 months."
  - url: https://clicky.com/blog/clicky-turns-20
    quotes:
      - "It was November 28, 2006, when Clicky was publicly launched in beta at clicky.roxr.net."
      - "still be fully bootstrapped and independent"
  - url: https://clicky.com/help/faq/common/who
    quotes:
      - "Clicky is a product of Roxr Software, Ltd, a Portland, OR, based company founded in 2006."
  - url: https://clicky.com/help/faq/privacy
    quotes:
      - "Anonymized IP addresses No tracking cookies Service-wide opt out system"
      - "Clicky's default setup will not log any \"Personal Data\", as the default setup will apply our visitor privacy feature to all of your website visitors"
      - "tracking unique visitors, and new vs returning visitors, are all much more accurate with cookies"
  - url: https://clicky.com/help/track-adblock-visitors
    quotes:
      - "the tracking code and all tracking beacons will route through generic pathnames on your website's domain name, instead of ours"
  - url: https://clicky.com/help/faq/account/traffic-limits
    quotes:
      - "tracking is automatically disabled for all of your websites until either 1) the month ends, or 2) you upgrade your account"
  - url: https://clicky.com/help/faq/common/storage
    quotes:
      - "Free/basic accounts have access to 30 days of history"
      - "are only guaranteed for 6 months"
  - url: https://clicky.com/help/custom/manual
    quotes:
      - "with which you can specify a URL, title, and type"
      - "Note that goals and internal script logging are Pro-only features."
  - url: https://clicky.com/help/faq/tracking/no-visitors
    quotes:
      - "Any traffic that does not originate from these domains is discarded, unless you disable this setting in your site preferences"
      - "If your site sets this header to \"same-origin\" or \"no-referrer\", then our domain validation system will fail and discard the traffic."
  - url: https://clicky.com/help/faq/tips/different/bots
    quotes:
      - "Clicky aggressively filters out bots from being logged, much more so than other services."
  - url: https://clicky.com/help/faq/features/visitors/uniques
    quotes:
      - "Clicky calculates uniques on a daily basis only."
  - url: https://clicky.com/help/faq/tips/different/your-traffic
    quotes:
      - "Clicky uses cookies to automatically ignore your own visits to your own website when you login to Clicky"
  - url: https://clicky.com/help/agents/mcp
    quotes:
      - "It is read-only, and it deliberately uses a simple static token instead of OAuth"
  - url: https://clicky.com/help/faq/features/time-on-site
    quotes:
      - "a paid account is required for this to work"
---

Clicky logs every visit as a session you can open, with the visitor's individual actions, and its **Spy** view streams people moving through the site as it happens. The free plan has the visitor log and the standard reports; Spy, goals, custom data and most of the rest need a paid plan, and heatmaps and uptime monitoring need Pro Plus.[^1]

It launched in public beta on November 28, 2006.[^2] The maker is Roxr Software, a company from Portland, Oregon,[^3] which says it is still self-funded and independent.[^2]

## How it treats privacy

By default Clicky applies its **visitor privacy** setting to everyone: IP addresses are anonymized, no tracking cookies are set, and a service-wide opt-out is honored. The cost is accuracy, because unique and returning visitors are counted better with a cookie.[^4] You can narrow the setting, turn it off, or let single visitors opt in; see [Consent and privacy](doc:clicky/setup/consent).

## Who it suits

- Site owners who want to watch and open individual visits, not only read totals.
- Small sites: the free plan covers [[fact:clicky#free_limits]].[^1]
- People who want cookieless defaults without configuring them.
- Sites hurt by ad blockers. Clicky generates [reverse-proxy code](doc:clicky/setup/install#track-visitors-with-ad-blockers) so that tracking runs from your own domain.[^5]
- People who want an AI assistant to read their reports. Clicky hosts a read-only MCP server.[^13]

## When to use something else

- **Product analytics.** An action in Clicky is a URL with a title and a type.[^8] If you need events with their own properties, use a tool built around them.
- **Very large traffic.** Custom plans stop at 20 million page views a day,[^1] and passing the hard monthly limit switches tracking off for every site until the month ends or you upgrade.[^6]
- **Long history of individual visits.** Paid plans guarantee visitor sessions and heatmaps for only [[fact:clicky#session_history]], and free accounts have [[fact:clicky#free_history]] of anything.[^7]
- **Many users.** You can create only as many sub-users as your plan allows sites.[^1]

## What surprises people

- Traffic from domains not registered for the site is thrown away by default, and a strict `Referrer-Policy` header on your own site makes that check discard everything.[^9]
- Uniques are counted per day only, so a weekly or monthly figure can count one person several times.[^11]
- Your own visits are ignored after you log in to Clicky,[^12] so a test from your usual browser shows nothing.
- Bots are filtered harder than in most tools, by Clicky's own account,[^10] so totals can be lower.
- On the free plan, time on site runs only from the first page view to the last. Paid plans also measure time on the final page.[^14]

Start with [Install](doc:clicky/setup/install).
