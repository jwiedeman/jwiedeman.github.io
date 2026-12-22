---
title: "Voice search"
group: "Content"
order: 13
summary: "There is almost nothing separate to optimize for voice. What Google documents, what cannot be measured, and the one markup that exists."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.seroundtable.com/google-video-on-voice-search-in-the-google-search-console-27995.html
    quotes:
      - "it's actually just a normal web search that I enter with the voice keyboard"
      - "These queries are already logged in Search Console in the same way"
      - "It's slightly different when you use Google Assistant to ask a question that's answered through a snippet of text from the page."
      - "currently isn't logged in Search Console"
      - "Aug 5, 2019 - 8:16 am"
  - url: https://developers.google.com/webmaster-tools/v1/searchanalytics/query
    quotes:
      - "\"webMultimodal\": Search results from Google Lens, Circle to Search on Android, and image uploads in Google Search."
      - "\"web\": [Default] Filter results to the combined (\"All\") tab in Google Search."
  - url: https://developers.google.com/search/docs/appearance/featured-snippets
    quotes:
      - "You can't. Google systems determine whether a page would make a good featured snippet for a user's search request, and if so, elevates it."
  - url: https://developers.google.com/search/docs/appearance/structured-data/speakable
    quotes:
      - "This feature is in beta and subject to change."
      - "The speakable property works for users in the U.S. that have Google Home devices set to English, and publishers that publish content in English."
      - "The Google Assistant uses speakable structured data to answer topical news queries on smart speaker devices."
      - "we recommend around 20-30 seconds of content per section of speakable structured data"
  - url: https://www.9to5google.com/2026/09/28/google-assistant-gemini-android/
    quotes:
      - "Gemini is now the \"voice assistant experience on Android\""
      - "There are no changes to Assistant just yet on \"Google Nest and Google Home smart speakers, displays"
  - url: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
    quotes:
      - "You don't need to write in a specific way just for generative AI search."
      - "a page must be indexed and eligible to be shown in Google Search with a snippet"
      - "a site must be included in Search generative AI features in Search Console"
  - url: https://9to5google.com/2025/10/28/gemini-for-home-voice-assistant-preview/
    quotes:
      - "Google is beginning to roll out the Gemini for Home voice assistant in the US"
      - "Make sure you're enrolled in the Early Access program."
  - url: https://www.seroundtable.com/google-search-console-multimodal-search-type-filter-42156.html
    quotes:
      - "Today, we are excited to introduce Search Console reporting for web multimodal search"
      - "Sep 24, 2026 - 7:09 am"
---

Voice search is mostly ordinary search with a microphone for a keyboard. We found no separate voice ranking in Google's documentation, no voice data type in Search Console and, outside news, no voice markup. A project sold as "voice search optimization" is usually normal SEO work under another name.

## Speaking a query and asking a device

Google's John Mueller drew the useful distinction in a 2019 video transcribed by Search Engine Roundtable. Speaking into the search box is a normal web search, logged like any typed one. Asking Google Assistant a question that it answers aloud from a snippet of your page was not logged in Search Console at all.[^1]

The devices have changed since. Gemini replaced Google Assistant on Android phones during September 2026, according to 9to5Google, which reported no change to Assistant on smart speakers and displays at that point.[^5] Owners of Nest speakers and displays in the US have been able to opt in to Gemini since October 2025.[^7] We found no Google documentation on how a website gets chosen for a spoken Gemini answer.

## You cannot measure it

The Search Console API offers types for web, image, video, news, Google News, Discover, and searches made with a camera or an uploaded image. None is for voice.[^2] Reporting on image-based searches arrived in September 2026,[^8] so Google does add types, but it has not added this one. Filtering for queries that begin with "how" or "what" finds questions, which people type too.

That is a reason to distrust the statistics in circulation, such as the share of searches made by voice or the average length of a spoken query. Site owners cannot check them, and Google's reports do not supply them.

## Speakable markup is for news only

`speakable` marks the parts of an article that suit reading aloud. It is narrow: it is in beta, serves topical news questions on smart speakers, and works for English-language publishers and US users with Google Home devices set to English. Google suggests 20 to 30 seconds of speech per section.[^4]

A shop, clinic or software company gains nothing from it. If you publish US news in English, try it on a few articles. You may have no way to see the outcome: the only statement we found is the 2019 one, that answers read out by Assistant were not logged in Search Console.[^1]

## What is still worth doing

- **Answer the question near the top.** An answer read aloud has to stand alone in a sentence or two. You cannot mark a page as a featured snippet, though; Google's systems decide.[^3]
- **Keep local details right.** "Which pharmacy is open near me" is a natural thing to say aloud, and a wrong phone number or closing time costs you the visit. See [local search](doc:concepts/seo/local-seo-gmb-optimization).
- **Do not write in an artificial "conversational" style.** For its AI answers, Google says no special way of writing is needed. The page has to be indexed and eligible to appear with a snippet, and the site must be included in generative AI features in Search Console.[^6]
