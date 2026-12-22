---
title: "Readability"
group: "Content"
order: 4
summary: "Readability scores are not a known Google ranking factor. What they measure, what the evidence says, and when plain language is an accessibility matter."
status: proven
checked: 2026-12-22
sources:
  - url: https://seroundtable.com/google-reading-levels-algorithm-search-25157.html
    quotes:
      - "we don't have kind of these basic algorithms that just count words and try to figure out what the reading level is"
      - "it's probably not something that you need to focus on"
      - "if nobody's searching for those long words then nobody's going to find your content"
  - url: https://ahrefs.com/blog/flesch-reading-ease
    quotes:
      - "our study of 15,000 keywords, which found virtually zero correlation between rankings and FRE scores"
      - "The longer your words and sentences are on average, the lower your FRE score."
  - url: https://www.practicalecommerce.com/readability-for-seo-myths-and-reality
    quotes:
      - "Studies by Portent and Ahrefs did not find correlations between readability and organic positions."
      - "adds to the confusion with its readability analysis, which appears in the backend alongside every article, implying a rankings impact"
  - url: https://en.wikipedia.org/wiki/Flesch%E2%80%93Kincaid_readability_tests
    quotes:
      - "206.835−1.015(total wordstotal sentences)−84.6(total syllablestotal words)"
      - "higher scores indicate material that is easier to read"
  - url: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
    quotes:
      - "Does the content have any spelling or stylistic issues?"
      - "such as clear writing, well-produced video, or functional page tools"
  - url: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
    quotes:
      - "make sure the content is well written and easy to follow"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html
    quotes:
      - "Reading Level (Level AAA)"
      - "When text requires reading ability more advanced than the lower secondary education level after removal of proper names and titles, supplemental content"
      - "more than nine years of school"
      - "a readability result should be calculated for each language that constitutes at least 5% of the content"
      - "should be judged on the language that yields the worst readability results"
---

No readability score is known to affect Google rankings. In 2018 Google's John Mueller said that, as far as he knew, Google had no basic algorithms that count words to work out a reading level, and that it was probably not something to focus on for SEO.[^1] We found nothing newer from Google that contradicts him.

Studies agree. Ahrefs compared 15,000 keywords and found virtually no correlation between rankings and Flesch scores.[^2] A trade article reports the same result from a study by Portent.[^3]

## What the score measures

The common Flesch Reading Ease formula uses two averages, words per sentence and syllables per word:[^4]

`206.835 − 1.015 × (words ÷ sentences) − 84.6 × (syllables ÷ words)`

Higher is easier. The formula knows nothing about meaning. Shuffle the sentences and the score stays the same. Replace an exact technical term with a vague short word and it goes up. SEO plugins add to the confusion: Yoast shows its readability analysis beside every article in WordPress, which suggests an effect on rankings.[^3]

## Why clear writing still matters

Google does tell site owners to write content that is easy to follow,[^6] and its self-check questions ask about spelling and style.[^5] That is advice about readers, with no formula or grade attached.

Where difficult text can cost you searches is vocabulary. In the same answer Mueller described medical sites that use only professional terms: if nobody searches for those words, nobody finds the page.[^1] Use the term your readers would type, and introduce the technical one beside it.

## Reading level as an accessibility rule

The web accessibility guidelines, WCAG 2.2, do cover reading level, in success criterion 3.1.5. If a text needs more than lower secondary education, about nine years of school, the site should offer a simpler version or supporting content. Names and titles do not count.[^7] The criterion is Level AAA. It is a rule about access, not search; [accessibility and search](doc:concepts/seo/accessibility-audit-wcag) covers where the two meet.

## How to use a score

Use it to find outliers. Run it over a set of similar pages and read the worst few aloud. Fix what you hear: sentences with two ideas, nouns piled up, undefined terms. Then ignore the number. Setting a target grade for every page pushes writers to chop up sentences that were fine.

On a multilingual page, score each language separately. WCAG does the same, for every language that makes up at least 5% of the content in full sentences or paragraphs, and judges the page by the worst result.[^7]
