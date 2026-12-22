---
title: "Split testing"
group: "Measuring"
order: 10
summary: "Test a change to titles, content or templates on organic traffic by splitting pages, not visitors: what you need, how to read the result and when not to bother."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.searchpilot.com/resources/blog/what-is-seo-split-testing
    quotes:
      - "at least hundreds of pages on the same template and at least 30,000 organic sessions per month"
      - "the changes in traffic need to be much higher to be able to reach statistical significance"
      - "usually about 100 days of data"
      - "Generally, positive or negative SEO experiments take 2-4 weeks to reach statistical significance"
      - "there will only be one version of each page"
      - "they affect the target pages that gain or lose internal links"
      - "Google may not see the changes because they are being made using JavaScript"
  - url: https://www.searchpilot.com/resources/blog/how-searchpilot-analyses-test-data
    quotes:
      - "it is less effective to compare control and variant performance directly"
      - "we build a forecast of the expected performance of the variant pages if they had been left alone"
      - "these external and / or random effects are equally distributed across control and variant groups"
      - "average traffic levels, variability of traffic, and seasonality"
      - "we used the open source Causal Impact package"
      - "it enabled us to double the sensitivity of our analysis"
      - "this data is not reliable enough to generate statistical confidence correctly on most SEO tests"
  - url: https://google.github.io/CausalImpact/CausalImpact.html
    quotes:
      - "control time series that were themselves not affected by the intervention"
      - "the package constructs a Bayesian structural time-series model"
  - url: https://developers.google.com/search/docs/crawling-indexing/website-testing
    quotes:
      - "Don't show one set of URLs to Googlebot, and a different set to humans."
      - "Googlebot generally doesn't support cookies"
      - "often have little or no impact on that page's search result snippet or ranking"
      - "If we discover a site running an experiment for an unnecessarily long time, we may interpret this as an attempt to deceive search engines"
  - url: https://developers.google.com/search/docs/appearance/title-link
    quotes:
      - "which may take a few days to a few weeks"
---

An ordinary [A/B test](doc:concepts/tracking/a-b-testing-setup) splits visitors. That cannot measure search, because Google sees one version of a page and ranks that. An SEO test splits **pages**: half of a group of similar pages get the change, the rest stay as they are, and you compare organic traffic.

Google documents how to test without harming your search presence, but not how to measure a test like this. The method and figures below come from SearchPilot, which sells SEO testing software, so read its minimums with that in mind.

## Check that you have enough pages

SearchPilot works with groups of at least hundreds of pages on one template and 30,000 organic sessions a month to those pages. Some of its customers test with a couple of thousand sessions a month, but then only a large change can be detected.[^1] Your home page and other one-offs cannot be tested this way at all.

Below that size, make the change if you have good reason to, note the date, and do not call the result a test.

## Run the test

1. **Choose one template and one change.** Two changes at once cannot be told apart.
2. **Collect history.** SearchPilot usually uses about 100 days of organic traffic for the two groups.[^1]
3. **Split the pages.** Do it at random, then check that the two groups have similar traffic, variability and seasons.[^2] If one group holds your three biggest pages, draw again under a new test name.
4. **Change the variant pages on the server.** Changes made by JavaScript, for example through a tag manager, may not be seen by Google.[^1]
5. **Wait.** Titles alone take a few days to a few weeks to be picked up.[^5] SearchPilot says most tests that show an effect need two to four weeks.[^1]
6. **Roll out or undo.** Leave no half-changed template behind.

Assign pages by a hash of their ID, so the same page always lands in the same group:

```python
import hashlib

def group(page_id: str, test: str) -> str:
    digest = hashlib.sha256(f"{test}:{page_id}".encode()).hexdigest()
    return "variant" if int(digest, 16) % 2 else "control"
```

## Compare with a forecast, not with the other group

Pages differ far more than visitors do, and there are fewer of them, so comparing the two totals directly works poorly. The usual method forecasts what the variant pages would have done without the change, from their history and from how the control pages behaved in the meantime. The gap between forecast and reality is the effect.[^2] An algorithm update or a holiday hits both groups, so it is largely canceled out.[^2]

Google's free R package CausalImpact does this kind of forecast.[^3] SearchPilot started with it and later replaced it with a model of its own that it calls twice as sensitive.[^2] CausalImpact assumes that the control pages were not affected by the change.[^3] That fails in two common cases:

- **Internal links.** Adding links changes the pages they point to as well. Measure those as a separate group.[^1]
- **Competing pages.** If a variant page takes traffic from a control page on the same topic, the gain is counted twice. See [keyword cannibalization](doc:concepts/seo/keyword-cannibalization).

Judge the test on organic sessions from your analytics. SearchPilot finds rankings and click-through data from Search Console too unreliable to prove most tests, but useful for explaining a result.[^2]

## Stay within Google's rules

In a page split, each address has only one version,[^1] and visitors and Googlebot see the same thing. That avoids cloaking, which means showing Google something different from what people get.[^4] No canonical tags or redirects are needed.

Tests that split visitors are another matter. Googlebot generally ignores cookies and sees whatever a visitor without them would see. Small changes, such as a button's color or label, often have little or no effect on search.[^4] The [A/B tests](doc:concepts/tracking/a-b-testing-setup#keep-search-engines-out-of-trouble) page covers redirects and canonical tags for those.

End either kind once you have an answer. Google may treat an experiment that runs needlessly long as an attempt to deceive.[^4]

## Most results are "no difference"

An inconclusive test does not show that the change is useless, only that any effect was too small for your traffic to reveal. Decide beforehand what you will do in that case. And check that extra visits lead to [conversions](doc:concepts/seo/conversion-tracking): a title that promises too much can win the test and lose the sale.
