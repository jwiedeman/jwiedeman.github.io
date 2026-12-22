---
title: "Entities"
group: "Content"
order: 9
summary: "What Google documents about entities and the Knowledge Graph, what it does not say about salience scores, and how to make your organization unambiguous."
status: proven
checked: 2026-12-22
sources:
  - url: https://blog.google/products/search/introducing-knowledge-graph-things-not/
    quotes:
      - "understands real-world entities and their relationships to one another: things, not strings"
      - "Now Google understands the difference, and can narrow your search results just to the one you mean"
      - "isn’t just rooted in public sources such as Freebase, Wikipedia and the CIA World Factbook"
  - url: https://developers.google.com/search/docs/ranking/ranking-systems-guide
    quotes:
      - "understand representations of concepts in queries and pages and match them to one another"
      - "is an AI system that helps us understand how words are related to concepts."
      - "even if it doesn't contain all the exact words used in a search"
  - url: https://docs.cloud.google.com/natural-language/docs/reference/rest/v1/Entity
    quotes:
      - "provides information about the importance or centrality of that entity to the entire document text"
      - "The salience score associated with the entity in the [0, 1.0] range."
      - "the metadata is a Wikipedia URL (wikipedia_url) and Knowledge Graph MID (mid), if they are available"
  - url: https://developers.google.com/search/docs/appearance/structured-data/organization
    quotes:
      - "disambiguate your organization in search results"
      - "Some properties are used behind the scenes to disambiguate your organization from other organizations"
      - "The URL of a page on another website with additional information about your organization"
      - "We recommend placing this information on your home page, or a single page that describes your organization"
      - "There are no required properties"
  - url: https://developers.google.com/knowledge-graph
    quotes:
      - "The Knowledge Graph Search API lets you find entities in the Google Knowledge Graph."
      - "This API is not suitable for use as a production-critical service."
      - "we are migrating this API to Cloud Enterprise Knowledge Graph"
      - "If you are new to this API, use the new Google Cloud Enterprise Knowledge Graph product instead."
  - url: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
    quotes:
      - "Structured data isn't required for generative AI search, and there's no special schema.org markup you need to add."
  - url: https://docs.cloud.google.com/natural-language/docs/reference/rest/v2/Entity
    quotes:
      - "\"metadata\": { string: string, ... }, \"mentions\": [ { object (EntityMention) } ], \"sentiment\": { object (Sentiment) }"
---

An entity is a thing with an identity of its own: a person, a company, a place, a film. Google's Knowledge Graph stores entities and how they relate, which is how a search for "taj mahal" can separate the monument from the musician.[^1] For a site owner, the practical part is small: make it clear which organization, person or product a page is about.

## What Google documents, and what it does not

Google's guide to its ranking systems describes AI systems that relate words to concepts and match concepts in a query with concepts on a page.[^2] So a page can rank without containing every word of the search.[^2]

We found no Google document that says a page is ranked by how many entities it mentions, by its overlap with competitors' entities, or by a salience score. A target such as "cover 70% of the entities your competitors use" has no basis in the documentation we read, and chasing one leads back to [keyword stuffing](doc:concepts/seo/keyword-density) with nouns.

## What the Natural Language API tells you

Google Cloud sells a text analysis service, the Natural Language API, that many SEO articles treat as a window into Search. For each entity it finds, version 1 returns a salience score from 0 to 1, meaning how central the entity is to that text, and where available a Wikipedia address and a Knowledge Graph ID.[^3] Version 2 has no salience field, so a tool that shows the score is using an earlier version.[^7] The documentation we read presents this as a product for analyzing text and says nothing about Search.

It can still serve as a reading test. If your page about a product comes back with something else as the most central entity, the opening may be unclear. Treat that as a hint to reread the text, not as a number to raise.

## Make your organization unambiguous

This is the part Google does document. `Organization` [structured data](doc:concepts/seo/structured-data) can help it tell your organization from others and choose the logo it shows. Put it on the home page or on one page that describes the organization. No property is required; `sameAs` holds addresses of pages elsewhere with more information about you, such as a social or review profile.[^4]

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Example Corporation",
  "url": "https://www.example.com",
  "logo": "https://www.example.com/images/logo.png",
  "sameAs": [
    "https://www.linkedin.com/company/example",
    "https://www.wikidata.org/wiki/Q00000"
  ]
}
</script>
```

The names and addresses are placeholders. Link only to profiles that are really yours. The markup states who you are. The documentation promises no knowledge panel in return, and Google says that no special markup is needed for its AI features.[^6]

## Check whether Google knows you

The Knowledge Graph Search API looks up entities by name. Google warns against relying on it in production and is moving it to Cloud Enterprise Knowledge Graph, which it tells new users to choose instead. The request below is for a one-time check with the older API.[^5] Replace `API_KEY` with your own key:

```
https://kgsearch.googleapis.com/v1/entities:search?query=Example+Corporation&key=API_KEY&limit=5
```

An empty result means that the API returned no match for that name. It does not mean that your pages rank worse. We did not run this request for this page; it follows the sample in Google's documentation.
