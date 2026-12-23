---
title: "Structured data"
group: "Structured data"
order: 1
terms: ["structured data"]
summary: "What schema.org markup does in Google Search, which rich results are left after the 2023 to 2026 removals, how to add and check it, and what speakable markup does for voice search."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
    quotes:
      - "Structured data is a standardized format for providing information about a page and classifying the page content"
      - "all 3 formats are equally fine for Google"
      - "Google can read JSON-LD data when it is dynamically injected into the page's contents"
      - "on the Google Search Central documentation as definitive for Google Search behavior, rather than the schema.org documentation"
      - "it is more important to supply fewer but complete and accurate recommended properties"
      - "which might break after deployment due to templating or serving issues"
  - url: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
    quotes:
      - "it doesn't affect how the page ranks in Google web search"
      - "Google does not guarantee that your structured data will show up in search results"
      - "Don't mark up content that is not visible to readers of the page"
      - "Items that are missing required properties are not eligible for rich results"
      - "Don't block your structured data pages to Googlebot using robots.txt, noindex, or any other access control methods"
      - "These quality guidelines are not easily testable using an automated tool."
  - url: https://developers.google.com/search/docs/appearance/structured-data/search-gallery
    quotes:
      - "Structured data markup that Google Search supports"
      - "Discussion forum"
      - "Vacation rental"
      - "Employer aggregate rating"
  - url: https://developers.google.com/search/blog/2023/08/howto-faq-changes
    quotes:
      - "As of September 13, Google Search no longer shows How-to rich results on desktop"
      - "Structured data that's not being used does not cause problems for Search, but also has no visible effects in Google Search."
  - url: https://developers.google.com/search/blog/2025/06/simplifying-search-results
    quotes:
      - "This update won't affect how pages are ranked."
      - "Course Info, Claim Review, Estimated Salary, Learning Video, Special Announcement, and Vehicle Listing"
      - "Starting on September 9, these types will be removed from Search Console rich result reporting, the Rich Result Test"
  - url: https://developers.google.com/search/updates
    quotes:
      - "This feature will no longer appear in Google Search starting May 7, 2026."
      - "The practice problem structured data type is no longer shown in Google Search results."
      - "is only used by Dataset Search"
      - "there's still a feature using the markup in Google Search"
  - url: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
    quotes:
      - "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add."
  - url: https://developers.google.com/search/docs/appearance/structured-data/generate-structured-data-with-javascript
    quotes:
      - "increases the risk of having a mismatch between page content and the structured data inserted using GTM"
      - "dynamically-generated markup can make Shopping crawls less frequent and less reliable"
      - "there are JavaScript limitations when using the code input"
  - url: https://developers.google.com/search/docs/appearance/structured-data/organization
    quotes:
      - "Make sure the image looks how you intend it to look on a purely white background"
  - url: https://developers.google.com/search/docs/appearance/structured-data/speakable
    quotes:
      - "This feature is in beta and subject to change."
      - "The speakable property works for users in the U.S. that have Google Home devices set to English, and publishers that publish content in English."
      - "The Google Assistant uses speakable structured data to answer topical news queries on smart speaker devices."
      - "we recommend around 20-30 seconds of content per section of speakable structured data"
  - url: https://www.seroundtable.com/google-video-on-voice-search-in-the-google-search-console-27995.html
    quotes:
      - "it's actually just a normal web search that I enter with the voice keyboard"
      - "These queries are already logged in Search Console in the same way"
      - "currently isn't logged in Search Console"
      - "Aug 5, 2019 - 8:16 am"
---

Structured data is a standard way to label what a page contains, such as a recipe's cooking time or a product's price.[^1] In Google Search it can make a page eligible for a rich result, which is a listing with extras like stars, prices or a video thumbnail. Eligible is the limit of the promise: Google does not guarantee that valid markup will show.[^2]

Two things it does not do. Google describes the penalty for bad markup as losing rich results, with no effect on how the page ranks.[^2] And its guide to AI features says structured data is not required for them and that no special schema.org markup exists for the purpose.[^7]

## Which rich results are left

Schema.org has far more types than Google uses. Treat Google's own documentation as the authority on what Google does with them.[^1] Its gallery of supported features includes these:[^3]

| Kind of page | Supported features |
|---|---|
| Any site | [Breadcrumb](doc:concepts/seo/breadcrumbs), Organization, Profile page, [Video](doc:concepts/seo/youtube-seo-video-markup), Image metadata |
| Shop or review site | [Product](doc:concepts/seo/product-schema-validation), [Review snippet](doc:concepts/seo/review-snippet-validation), Software app |
| Publisher | Article, Subscription and paywalled content, [Speakable](#speakable-and-voice-search) |
| Local, travel, events | [Local business](doc:concepts/seo/business-nap-consistency#mark-up-the-details-on-your-own-site), [Event](doc:concepts/seo/event-schema-check), Vacation rental |
| Recipes, film | Recipe, Movie, Carousel |
| Jobs and learning | Job posting, Employer aggregate rating, Course list, Education Q&A, Math solver |
| Community | Q&A, Discussion forum |

Older guides, plugins and audit tools still recommend types that no longer produce anything in Google Search:

| Removed | When |
|---|---|
| How-to | September 2023[^4] |
| Course info, claim review, estimated salary, learning video, special announcement, vehicle listing | Announced June 2025, removed from Search Console reports and the Rich Results Test that September[^5] |
| Practice problem | Phase-out announced November 2025, since completed[^6] |
| [FAQ](doc:concepts/seo/faq-schema-check) | May 7, 2026[^6] |

Two other types appear on lists of removals but still do something. Dataset markup is used by Dataset Search but not by Google Search, and Book actions still feeds one feature.[^6]

Leftover markup for a removed type does no harm, but it has no visible effect in Google Search either.[^4] Remove it when you next touch the template.

## Add it as JSON-LD

Google accepts JSON-LD, Microdata and RDFa equally.[^1] JSON-LD is the easiest to maintain, because it sits in one block apart from the visible HTML:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Example Tools",
  "url": "https://www.example.com",
  "logo": "https://www.example.com/images/logo.png"
}
</script>
```

Fill every property Google lists as required, or the item is not eligible.[^2] For the recommended ones, a few complete and accurate values are better than many poor ones.[^1]

Google can read JSON-LD that JavaScript adds to the page,[^1] so a tag manager works. It has two costs. Values typed into a tag drift away from the page, so read them from the page with variables. For products, Google warns that generated markup can make Shopping crawls less frequent and less reliable.[^8] Put prices and stock in the server's HTML.

Google asks that the `logo` look right on a purely white background.[^9] If your header is dark, point the markup at a dark version of the logo, because a white one vanishes.

## Speakable and voice search

`speakable` marks the parts of an article that suit reading aloud. It is in beta, answers topical news questions on smart speakers, and works for English-language publishers and US users with Google Home devices set to English. Google suggests 20 to 30 seconds of speech per section.[^10] A shop, clinic or software company gains nothing from it. We found no other voice markup in Google's documentation, so "voice search optimization" is otherwise ordinary SEO.

You may not be able to measure the result. In a 2019 video transcribed by Search Engine Roundtable, Google's John Mueller said that a query spoken into the search box is a normal web search and is logged like a typed one, while answers read aloud by Google Assistant were not logged in Search Console.[^11]

## Why valid markup shows nothing

A pass in the Rich Results Test covers syntax and required properties. Google says its quality rules cannot easily be tested by a tool.[^2] Work through the causes in this order:

1. The type was retired, or Google never supported it. Compare it with the tables above.
2. Googlebot cannot reach the page because of `robots.txt`, `noindex` or a login.[^2]
3. The markup describes something visitors cannot see on the page.[^2]
4. The page breaks a rule of its type, such as a business [marking up reviews of itself](doc:concepts/seo/review-snippet-validation#stars-for-your-own-business-will-not-show).
5. Google chose not to show it. No fix exists for this one.

Test the live URL and not pasted code, since the code box has limits with JavaScript.[^8] Then watch the rich result reports in Search Console after each release, because a template or serving fault can break markup that used to work.[^1]
