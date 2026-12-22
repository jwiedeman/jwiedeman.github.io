---
title: "AI-written content"
group: "Content"
order: 10
summary: "Google does not ban AI-written text, but it does act against pages mass-produced without value. What the policy says, and why detector scores prove little."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
    quotes:
      - "to generate many pages without adding value for users may violate Google's spam policy on scaled content abuse"
      - "Generative AI can be particularly useful when researching a topic, and to add structure to original content."
      - "It is critical to manually factcheck and review all AI-generated content for accuracy and trustworthiness before publishing."
      - "AI-generated images must contain metadata using the IPTC DigitalSourceType"
      - "must be specified separately and labeled as AI-generated"
      - "consider adding information on how your content was created"
  - url: https://developers.google.com/search/docs/essentials/spam-policies
    quotes:
      - "many pages are generated for the primary purpose of manipulating search rankings and not helping users"
      - "no matter how it's created"
  - url: https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf
    quotes:
      - "the use of Generative AI tools alone does not determine the level of effort or"
      - "you should still use the Lowest rating when you strongly suspect scaled content abuse"
  - url: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
    quotes:
      - "Fabricating creator profiles (such as by using AI-generated headshots, made-up names, or false credentials"
      - "Rater data is not used directly in our ranking algorithms."
      - "AI or automation disclosures are useful for content where someone might think"
      - "Consider adding these when it would be reasonably expected."
  - url: https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/
    quotes:
      - "As of July 20, 2023, the AI classifier is no longer available due to its low rate of accuracy."
      - "correctly identifies 26% of AI-written text (true positives)"
      - "In our evaluations on a “challenge set” of English texts"
      - "incorrectly labeling human-written text as AI-written 9% of the time (false positives)"
  - url: https://arxiv.org/abs/2304.02819
    quotes:
      - "these detectors consistently misclassify non-native English writing samples as AI-generated"
      - "effectively bypass GPT detectors"
  - url: https://ahrefs.com/blog/ai-content-study/
    quotes:
      - "Every position in the top 10 contains a meaningful share of heavily AI-generated pages: between 8.4% (position 1) and 11.7% (position 10) of pages have ≥80% AI content."
      - "Low and moderate AI-content pages received 2–3x the organic impressions of high or very-high AI-content pages"
      - "AI content detection is not perfect, and the way we detect AI content will be different from how Google does (if it does)"
      - "it would be wrong to assume that there is any kind of automatic suppression happening"
---

Google has no rule against AI-written content. Its guidance calls generative AI useful for research and for structuring original content, and warns that using it to make many pages without adding value may break the spam policy on scaled content abuse.[^1]

## What the spam policy covers

Scaled content abuse means generating many pages mainly to manipulate rankings and not to help users, "no matter how it's created".[^2] The test is purpose and value. A thousand pages written by hand to catch search variations fall under it; one carefully edited page drafted with AI does not look like it.

Google's rater guidelines take the same line. Using AI tools does not by itself decide a page's rating, and raters who strongly suspect scaled abuse are told to give the Lowest rating even when they cannot tell how the pages were made.[^3] Those ratings do not feed directly into ranking.[^4]

## What a detector score is worth

A detector estimates how machine-like the text looks. It cannot establish who wrote it.

- OpenAI withdrew its own classifier in July 2023 for low accuracy. In OpenAI's tests on English texts it caught 26% of AI text and wrongly flagged 9% of human text.[^5]
- A 2023 study of several widely used detectors found that they consistently mistook the work of non-native English writers for AI, and that simple prompting got AI text past them.[^6]

Both results are from 2023, and newer detectors may do better. Even so, do not reject a freelancer's work or rewrite a page on a score alone. Nothing we found in Google's documentation says that Search uses such a score.

## What the ranking data shows

Ahrefs, which sells a detector, ran it on pages from 100,000 result pages in June 2026. Pages scored at 80% AI or more made up 8.4% of first positions and 11.7% of tenth positions. In a separate sample, pages with less AI text got two to three times the impressions. Ahrefs says that this does not show automatic suppression, and that its detector will differ from anything Google uses.[^7] It is a correlation: sites that lean on AI may also be newer or weaker.

## Before you publish AI-assisted text

1. Check every fact by hand. Google calls this critical, because models predict words and do not retrieve facts.[^1]
2. Add something the model could not have: your own test, data, prices or photographs. Without that, ask whether the page is needed.
3. Name a real author. Google treats invented author profiles, AI headshots and false credentials as deception.[^4]
4. Say how AI was used where a reader would wonder. Google recommends considering it[^1] where a disclosure would reasonably be expected.[^4] Neither page makes it a general requirement.
5. For products listed in Google Merchant Center, AI-generated images must carry the IPTC `DigitalSourceType` value `TrainedAlgorithmicMedia`, and AI-written titles and descriptions must be submitted separately and labeled as AI-generated.[^1]

If you already have a large set of low-value generated pages, treat it as a [thin content](doc:concepts/seo/thin-content) problem. Rewording the text to lower a detector score leaves the pages as empty as they were.
