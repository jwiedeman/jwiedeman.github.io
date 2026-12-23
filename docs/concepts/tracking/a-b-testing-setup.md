---
title: "A/B tests"
group: "Collection methods"
order: 5
terms: ["A/B test", "A/B testing"]
summary: "What an A/B test needs from your tracking: a sample size fixed in advance, one exposure event, stable assignment and a check that the groups are the right size."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.evanmiller.org/how-not-to-run-an-ab-test.html
    quotes:
      - "Repeated significance testing always increases the rate of false positives"
      - "Try 26.1% - more than five times what you probably thought the significance level was."
      - "you call off the experiment after 150 observations"
      - "Decide on a sample size in advance and wait until the experiment is over"
      - "This formula is a good rule of thumb"
      - "is the minimum effect you wish to detect"
      - "Sequential experiment design lets you set up checkpoints in advance"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/integration
    quotes:
      - "Register event-scoped custom dimensions for those parameters in your Google Analytics property"
      - "Triggered when a user is bucketed into a variant"
      - "build custom reports in Explorations"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website"
  - url: https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/
    quotes:
      - "about 6% of A/B tests have an SRM"
      - "it is not sufficient to glance only at the ratio of users in A vs. B"
      - "We need to use a statistical test such as a chi-square statistic"
      - "p-value < 0.0005"
      - "redirecting users in one variant"
      - "enough to confuse a bot detection algorithm which then filtered them out of the analysis"
      - "September 14, 2020"
      - "missing users are rarely just some users"
      - "Faster load times can impact the rate at which telemetry is logged and collected"
  - url: https://developers.google.com/search/docs/crawling-indexing/website-testing
    quotes:
      - "use a 302 (temporary) redirect, not a 301 (permanent) redirect"
      - "on all of your alternate URLs to indicate that the original URL is the preferred version"
      - "Googlebot generally doesn't support cookies"
      - "If we discover a site running an experiment for an unnecessarily long time, we may interpret this as an attempt to deceive search engines"
---

An A/B test splits visitors at random between versions and compares one result. Most bad tests fail in one of three places: someone stops early, the assignment does not stick, or the tracking loses more people from one group than the other.

## Fix the sample size before you start

Checking for significance again and again, and stopping when you see it, raises the rate of false wins. In one worked example, testing after every visitor up to 150, a change that did nothing looked significant 26.1% of the time instead of 5%. The cure is to decide the sample size first and wait for it, or to use a sequential method with its checkpoints planned in advance.[^1]

A rule of thumb for each version is `16 × p × (1 − p) ÷ d²`, where `p` is your current conversion rate and `d` is the smallest change you want to detect, in absolute terms.[^1] For a 5% conversion rate, that gives:

| Smallest lift to detect | Visitors per version |
|---|---|
| 5% to 6% | 7,600 |
| 5% to 5.5% | 30,400 |
| 5% to 5.25% | 121,600 |

Halving the effect takes four times the traffic. If your page cannot reach the number in a few weeks, test a bolder change or do not test.

## Record who saw what

Send one event at the moment a visitor is put in a version, with the test and version names as parameters:

```javascript
gtag('event', 'experiment_impression', {
  experiment_id: 'checkout_button',
  variant_id: 'b'
});
```

In GA4, register both parameters as event-scoped [custom dimensions](doc:google-analytics/setup/custom-dimensions), then compare the versions in an exploration.[^2] Send the event for the control group too. Fire it where the difference is visible, not on every page, or people who never saw the change will dilute the result.

## Keep each person in one version

A returning visitor must get the same version. If the assignment is kept in a cookie written by JavaScript, or in local storage, Safari deletes it after 7 days without interaction with the site.[^3] That visitor is drawn again and may count in both groups. For tests that run longer than a week, assign on the server, or by account ID for people who are logged in.

A script that swaps content after the page has painted shows the original first. The flash can change behavior by itself, and only in the changed version. Assigning on the server avoids that too.

## Check the split before you read the result

If you asked for 50/50 and the counts differ by more than chance, the result cannot be trusted. This is a sample ratio mismatch, and Microsoft, in an article from 2020, put it at about 6% of its own tests. The people who go missing are rarely typical. A version that loads faster, for example, can simply be logged more often.[^4]

Looking at the ratio is not enough, because what counts as odd depends on the sample size. Run a chi-square test on the visitor counts; Microsoft raises the alarm at a p-value below 0.0005.[^4] When it fails, find the cause and run the test again. A redirect on one side only is a known cause, and so is a [bot filter](doc:concepts/tracking/bot-traffic) that removes real people from one version.[^4] Check too that the exposure event fires at the same moment in both.

## Keep search engines out of trouble

If versions have their own URLs, redirect with a 302, not a 301, and point `rel="canonical"` on each version at the original. Googlebot generally does not keep cookies, so it sees whatever a visitor without them gets. End the test when it is done: Google may treat one that runs needlessly long as an attempt to deceive.[^5]
