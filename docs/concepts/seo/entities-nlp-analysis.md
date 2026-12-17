---
title: "Entities"
group: "Content"
order: 9
summary: Use NLP entity analysis to align your content with Google's Knowledge Graph.
status: imported
---

Google has shifted from keyword matching to entity understanding. The Knowledge Graph contains over 500 billion facts about 5 billion entities. When your content clearly establishes entity relationships, Google can better match it to search intent -- even when the exact keywords differ.

## What Entities Mean for SEO

An entity is a uniquely identifiable thing or concept. "Apple" the company, "apple" the fruit, and "Apple Records" the label are three distinct entities. Google disambiguates them using surrounding context and entity relationships.

### How Google Uses Entities

- **Query understanding** -- Google maps search queries to entities, not just keywords. "Tim Cook CEO" triggers the Apple Inc. entity, not fruit-related results.
- **Content classification** -- Pages are scored on how clearly they establish entity types, attributes, and relationships.
- **Knowledge panels** -- Entity-rich content feeds Knowledge Graph panels that appear in SERPs.
- **Topic authority** -- Sites that consistently cover related entities within a topic build topical authority.

## Extracting Entities from Your Content

### Google Natural Language API

The most relevant tool for SEO because it mirrors how Google processes content:

```python
from google.cloud import language_v1

def analyze_entities(text):
    client = language_v1.LanguageServiceClient()
    document = language_v1.Document(
        content=text,
        type_=language_v1.Document.Type.PLAIN_TEXT
    )
    response = client.analyze_entities(document=document)

    for entity in response.entities:
        print(f"Entity: {entity.name}")
        print(f"  Type: {language_v1.Entity.Type(entity.type_).name}")
        print(f"  Salience: {entity.salience:.4f}")
        print(f"  Wikipedia: {entity.metadata.get('wikipedia_url', 'N/A')}")
        print()

# Example output:
# Entity: Google
#   Type: ORGANIZATION
#   Salience: 0.3241
#   Wikipedia: https://en.wikipedia.org/wiki/Google
```

### Key Metrics to Extract

| Metric | What It Means | SEO Implication |
|--------|--------------|-----------------|
| Salience | How central an entity is to the text (0-1) | Your primary topic entity should have salience > 0.2 |
| Entity type | Person, Organization, Location, Event, etc. | Helps Google categorize your content |
| Sentiment | Positive, negative, neutral toward the entity | Affects how content is matched to sentiment-bearing queries |
| Wikipedia URL | Linked Knowledge Graph entry | Entities with Wikipedia links are well-established in the Knowledge Graph |

## Optimizing Content for Entity SEO

### Step 1: Identify Your Target Entities

For any piece of content, define:

1. **Primary entity** -- The main subject (salience target: 0.25-0.40)
2. **Supporting entities** -- Related concepts that provide context (3-5 per page)
3. **Attribute entities** -- Properties of the primary entity (features, specifications, locations)

### Step 2: Analyze Competitor Entity Coverage

Run the top 3 ranking pages for your target keyword through the NLP API. Compare their entity profiles to yours:

```python
def compare_entity_coverage(your_entities, competitor_entities):
    your_set = set(e['name'].lower() for e in your_entities)
    comp_set = set(e['name'].lower() for e in competitor_entities)

    missing = comp_set - your_set  # Entities competitors mention that you don't
    unique = your_set - comp_set   # Your unique entity coverage

    return {
        'missing_entities': missing,
        'unique_entities': unique,
        'overlap_pct': len(your_set & comp_set) / len(comp_set) * 100
    }
# Target: 70%+ entity overlap with top-ranking competitors
```

### Step 3: Strengthen Entity Signals in Content

- **Mention the primary entity in the first 100 words** -- Establishes topic immediately
- **Use the entity's full canonical name at least once** -- "Alphabet Inc." not just "Google"
- **Reference related entities** -- If writing about Python programming, mention Guido van Rossum, CPython, PEP standards
- **Link to authoritative sources** -- Outbound links to Wikipedia, official sites, and trusted references reinforce entity associations
- **Use schema markup** -- Structured data explicitly declares entity types and relationships

### Step 4: Implement Schema for Entity Clarity

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "about": {
    "@type": "Thing",
    "name": "Natural Language Processing",
    "sameAs": "https://en.wikipedia.org/wiki/Natural_language_processing"
  },
  "mentions": [
    {
      "@type": "Organization",
      "name": "Google",
      "sameAs": "https://en.wikipedia.org/wiki/Google"
    }
  ]
}
</script>
```

## Tools for Entity Analysis

- **Google NLP API** -- $1 per 1,000 text records. Most authoritative for SEO since it mirrors Google's processing.
- **InLinks** -- SEO-specific entity optimization tool. Builds internal link graphs based on entity relationships.
- **Surfer SEO NLP terms** -- Shows NLP terms from top-ranking pages. Target 80%+ coverage.
- **TextRazor** -- Free tier available. Extracts entities, topics, and relationships.
- **spaCy (open source)** -- Python NLP library for custom entity extraction pipelines.

## Measuring Entity Optimization Impact

Track these signals after implementing entity-focused content changes:

- **Knowledge Graph appearances** -- Monitor branded and entity-related queries for Knowledge Panel changes
- **Featured snippet wins** -- Entity-clear content wins more featured snippets
- **Semantic query rankings** -- Track rankings for long-tail variations and question-based queries
- **Topic coverage scores** -- Use tools like MarketMuse or Clearscope to track topical authority over time

Entity-based SEO is not a replacement for traditional keyword targeting. It is an additional layer that helps your content rank for the growing number of queries where Google relies on entity understanding rather than exact-match keywords.
