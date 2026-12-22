---
title: "FAQ markup"
group: "Structured data"
order: 5
summary: "Google stopped showing FAQ rich results on May 7, 2026. What to do with the FAQPage markup you have, and with reports that used it."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/updates
    quotes:
      - "This feature will no longer appear in Google Search starting May 7, 2026."
      - "Removed documentation for the FAQ rich result feature."
  - url: https://developers.google.com/search/blog/2023/08/howto-faq-changes
    quotes:
      - "rich results will only be shown for well-known, authoritative government and health websites"
      - "Structured data that's not being used does not cause problems for Search, but also has no visible effects in Google Search."
  - url: https://www.searchenginejournal.com/google-drops-faq-rich-results-from-search/574429/
    quotes:
      - "We will be dropping the FAQ search appearance, rich result report, and support in the Rich results test in June 2026."
      - "support for the FAQ rich result in the Search Console API will be removed in August 2026"
  - url: https://developers.google.com/search/docs/appearance/structured-data/qapage
    quotes:
      - "An FAQ page written by the site itself with no way for users to submit alternative answers"
      - "Users must be able to submit answers to the question."
  - url: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
    quotes:
      - "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add."
  - url: https://schema.org/FAQPage
    quotes:
      - "presenting one or more \"Frequently asked questions\""
  - url: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
    quotes:
      - "it can result in a manual action"
---

FAQ markup no longer does anything visible in Google Search. The expandable questions under a listing stopped appearing for every site on May 7, 2026, and Google removed its documentation for the feature that June.[^1] Most sites had lost them in August 2023, when Google limited the feature to well-known government and health sites.[^2]

Do not add `FAQPage` markup to win space in Google results. A tool, theme or plugin that still promises this is out of date.

## What to do with markup you already have

Leave it or remove it; neither changes your Google results. Google's position when it cut the feature back was that unused structured data causes no problems and has no visible effect.[^2] Take it out when it costs you work, for example when it is a second copy of the text that editors must keep in step.

`FAQPage` is still a schema.org type,[^6] and other services may read it. Ask for evidence before you pay for that. For Google's own AI features, Google says structured data is not required and there is no special markup to add.[^5]

Keep the questions and answers themselves if visitors use them. Only the search feature ended.

## Do not switch to Q&A markup

`QAPage` still has a rich result, but it is for pages where users can submit answers to a question. Google names an FAQ written by the site itself as an invalid use.[^4] Changing the type to get the space back breaks the rules, and [structured data](doc:concepts/seo/structured-data) that misdescribes a page can bring a manual action.[^7]

## Fix reports that relied on it

Google's notice, as quoted by Search Engine Journal, set the end of reporting in two steps:[^3]

| When | What was to go |
|---|---|
| June 2026 | The FAQ filter and rich result report in Search Console, and support in the Rich Results Test |
| August 2026 | FAQ rich results in the Search Console API |

A script that still asks the API for this search appearance should drop it. When you compare click-through rates across May 2026, treat pages that had the rich result as a separate group: their listing got shorter, so a fall need not mean that the page got worse.
