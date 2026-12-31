---
title: "History and timeline"
summary: "PostHog was founded on January 23, 2020 by James Hawkins and Tim Glaser. It dropped paid self-hosting in 2023 and was valued at about $1.4 billion in October 2025."
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/handbook/story
    quotes:
      - "PostHog was founded by James and Tim on January 23, 2020."
      - "We got into Y Combinator's W20 batch"
      - "We launched on Hacker News with our MVP, just four weeks after we started writing code."
      - "we raised a $3.025m seed round"
      - "PostHog moved event storage to our own analytics warehouse. Whilst we launched based on PostgreSQL"
      - "took the opportunity to raise a $9M Series A"
      - "We raised a $15m Series B a little ahead of schedule"
      - "We can now offer EU- or US-based hosting for our customers' data."
      - "we've removed support for paid self-hosted deployment and are doubling down on our open source and cloud projects"
      - "started charging for session replay separately"
      - "We cut pricing by up to 80% for our two most popular products"
      - "We hit 100,000 customers either paying or free"
      - "February 2025: PostHog AI, and AI observability is born"
      - "$70m Series D, led by Stripe."
      - "a $75m Series E led by Peak XV at a ~$1.4bn valuation"
      - "Early 2026: PostHog Desktop"
  - url: https://posthog.com/about
    quotes:
      - "James HawkinsCo-CEO"
      - "Tim GlaserCo-CEO"
      - "We have zero intention of selling our business."
  - url: https://posthog.com/docs/self-host
    quotes:
      - "New deployments of PostHog's paid open source product using Kubernetes are no longer supported."
      - "Instances serve the capture v1 endpoints from PostHog commit 1d6f4d0 (October 21, 2026) onward."
  - url: https://posthog.com/docs/data/events-retention
    quotes:
      - "These retention periods apply to organizations that start a paid plan on or after November 5, 2026"
  - url: https://posthog.com/docs/advanced/content-security-policy
    quotes:
      - "app.posthog.com Legacy ingestion endpoint"
      - "us.i.posthog.com US ingestion endpoint for client SDK API calls"
  - url: https://posthog.com/docs/libraries/js/1.x.x
    quotes:
      - "Deprecated - THIS OPTION HAS NO EFFECT, kept here for backwards compatibility reasons."
      - "Deprecated - use property_denylist instead"
  - url: https://posthog.com/blog/nov-24-shai-hulud-attack-post-mortem
    quotes:
      - "At 4:11 AM UTC on November 24th, a number of our SDKs and other packages were compromised"
      - "posthog-js 1.297.3"
      - "New versions were published to npm, which contained a preinstall script"
      - "If you are using the script version of PostHog you were not affected"
      - "By 9:30 AM UTC, we had identified the malicious packages, deleted them"
order: 1
---

PostHog was founded on January 23, 2020[^1] by James Hawkins and Tim Glaser, who still run it as co-CEOs.[^2] The company says it has "zero intention" of selling.[^2] Unless marked otherwise, the dates below are from PostHog's own history.[^1]

| Date | What happened |
|---|---|
| January 23, 2020 | PostHog founded |
| February 2020 | Y Combinator W20; first version launched on Hacker News, four weeks after the first code |
| April 2020 | $3 million seed round |
| October 2020 | Events moved from PostgreSQL to a dedicated analytics store |
| December 2020 | $9 million Series A |
| June 2021 | $15 million Series B |
| December 2022 | EU hosting offered alongside US |
| February 2023 | Support for paid self-hosting ended; session replay priced separately |
| July 2024 | Prices of the two most popular products cut by up to 80% |
| October 2024 | 100,000 customers, paying and free |
| February 2025 | PostHog AI and AI observability |
| June 2025 | $70 million Series D led by Stripe |
| October 2025 | $75 million Series E led by Peak XV, at about $1.4 billion |
| November 24, 2025 | Attackers published infected versions of PostHog's npm packages. Sites using the script snippet were not affected.[^7] See [compromised dependencies](doc:concepts/security/dependency-vulnerabilities) |
| Early 2026 | PostHog Desktop |
| October 21, 2026 | Self-hosted code starts serving the new capture v1 endpoints[^3] |
| November 5, 2026 | New paying organizations get 2 years of event history, not 7[^4] |

## What old guides get wrong

| In an older guide | Today |
|---|---|
| `api_host: 'https://app.posthog.com'` | A legacy address. Use `us.i.posthog.com`[^5] or the EU host |
| `ip: false` in `init` | Has no effect. Use the project's [IP setting](doc:posthog/setup/consent#ip-addresses)[^6] |
| `property_blacklist` | Renamed `property_denylist`[^6] |
| Paid self-hosting on Kubernetes | No longer supported for new deployments.[^3] See [self-hosting](doc:posthog/setup/self-host) |
