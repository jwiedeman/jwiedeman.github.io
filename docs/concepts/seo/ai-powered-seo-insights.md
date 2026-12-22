---
title: "Using AI tools"
group: "Content"
order: 11
summary: "Which AI features Google builds into Search Console, what chatbots and third-party SEO tools cannot know, and where they save time."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/blog/2025/10/search-console-query-groups
    quotes:
      - "Query groups solve this problem by grouping similar queries."
      - "are computed using AI; they may evolve and change over time"
      - "Query groups are available only to properties that have a large volume of queries"
  - url: https://developers.google.com/search/blog/2025/11/search-console-branded-filter
    quotes:
      - "It is determined by an internal, AI-assisted system."
      - "This is only available for top level properties"
      - "This is only available for sites with a sufficient volume of queries and impressions"
      - "some queries may occasionally be misidentified"
  - url: https://developers.google.com/search/blog/2025/12/ai-powered-configuration
    quotes:
      - "this feature lets you describe the analysis you want to see in natural language"
      - "We are rolling out AI-powered configuration to a limited set of websites"
      - "it supports only the Performance report for Search results"
      - "It is not available for Discover or News reports."
      - "AI can sometimes misinterpret requests."
      - "It cannot perform actions like sorting the table and exporting data."
  - url: https://developers.google.com/search/docs/fundamentals/third-party-seo
    quotes:
      - "Third-party tools don't have access to our internal ranking data."
      - "Google doesn't evaluate third-party services, so be wary of such claims"
      - "doesn't guarantee ranking success"
  - url: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
    quotes:
      - "You don't need to write in a specific way just for generative AI search."
      - "There's no requirement to break your content into tiny pieces for AI to better understand it."
      - "as Google Search itself doesn't use them"
      - "primarily to manipulate rankings or generative AI responses in Google Search violates Google's scaled content abuse spam policy"
  - url: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
    quotes:
      - "generative models don't retrieve facts, but predict a likely sequence of words based on their training data"
  - url: https://developers.google.com/search/blog/2022/10/performance-data-deep-dive
    quotes:
      - "The maximum you can export through the Search Console user interface is 1,000 rows of data."
      - "are not included in Search Console data to protect the privacy of the user making the query"
---

AI tools are good at sorting search data you already have and poor at telling you why Google ranked something. No outside tool has Google's internal ranking data, and Google does not evaluate third-party SEO services, so be wary of one that claims its approval.[^4]

## AI features inside Search Console

These work on Google's own data, so start with them.

| Feature | What it does | Limits |
|---|---|---|
| Query groups, in the Insights report | Gathers spellings and variations of one question into a group with total clicks | Only for properties with a large volume of queries. Groups can change over time, so do not use them as a fixed baseline[^1] |
| Branded queries filter, in the Performance report | Splits queries that mention or refer to your brand from the rest | Top-level properties with enough queries and impressions only, and some queries are misidentified[^2] |
| AI-powered configuration, in the Performance report | Turns a plain-language request into filters, comparisons and metrics | Announced in December 2025 as an experiment for a limited set of sites. Search results only, not Discover or News. It cannot sort or export. Check the filters it picks[^3] |

[Brand and non-brand traffic](doc:concepts/seo/brand-vs-nonbrand-traffic) covers how to use the split.

## Jobs that suit a chatbot

Give the model your own export and ask for work you can check:

- Grouping queries by the need behind them, when query groups are not available to you.
- Writing a regular expression, a spreadsheet formula or a Search Console API script.
- Listing questions a draft leaves open, or claims in it that lack a source.

Know what the export leaves out. The Search Console interface exports at most 1,000 rows, and rare queries are withheld for privacy.[^7] A model will not mention this, and will describe the sample as if it were all your traffic.

## Answers to distrust

A language model predicts likely words from its training data and does not look facts up,[^6] unless the product adds a search step. Search volumes, difficulty scores, competitor rankings and "Google says" quotations from a chatbot need a source you can open. The same goes for any explanation of why a ranking changed.

## Tools that promise visibility in AI answers

Google's own guide says you do not need to write in a special way for its AI features, break content into chunks, or publish an `llms.txt` file, which Google Search does not use. Making pages for every variation of a question, mainly to influence rankings or AI answers, breaks its spam policy.[^5] That guide speaks for Google Search only. Other AI services may work differently.

Publishing what a model writes is a separate question, covered in [AI-written content](doc:concepts/seo/ai-content-detection).
