---
title: "Voice search"
group: "Content"
order: 13
summary: Adapt SEO strategy for voice search with conversational keywords, featured snippet targeting, and speakable structured data.
status: imported
---

Voice search queries differ fundamentally from typed searches. They are longer (average 29 words vs. 3-4 for text), conversational in tone, and overwhelmingly question-based. As of 2025, approximately 27% of global online searches are voice-initiated, with the majority happening on mobile devices and smart speakers.

## How Voice Search Results Are Selected

Voice assistants pull answers from a limited set of sources:

- **Featured snippets (Position 0)** -- Google Assistant reads the featured snippet for approximately 40% of voice queries
- **Knowledge Graph** -- Direct answers from Google's entity database
- **Local pack results** -- "Near me" queries trigger Google Maps data
- **Top organic result** -- When no featured snippet exists, the first organic result is used

This means voice search optimization is essentially **featured snippet optimization plus local SEO**.

## Targeting Voice Search Keywords

### Identify Conversational Queries

Voice queries follow natural speech patterns. Transform your keyword research:

| Typed Search | Voice Equivalent |
|-------------|-----------------|
| best pizza NYC | What is the best pizza place near me in New York? |
| running shoes size 10 | Where can I buy size 10 running shoes? |
| weather tomorrow | What will the weather be like tomorrow? |
| python list sort | How do I sort a list in Python? |

### Question Keyword Research

Use these sources to find voice-friendly queries:

- **Google Search Console** -- Filter queries starting with "how," "what," "where," "when," "why," "can," "does"
- **People Also Ask** -- Each PAA expansion reveals additional voice-friendly questions
- **AnswerThePublic** -- Visualizes question-based queries around any seed keyword
- **AlsoAsked.com** -- Maps PAA relationships to find clusters of related questions

```sql
-- Search Console query analysis for voice patterns
SELECT query, clicks, impressions, position
FROM search_analytics
WHERE query REGEXP '^(how|what|where|when|why|who|can|does|is|are) '
  AND impressions > 50
ORDER BY impressions DESC;
```

## Content Optimization for Voice

### Write for Featured Snippets

Voice assistants need concise, direct answers. Structure your content with:

**Paragraph snippets (40-50 words):**
```markdown
## What Is Core Web Vitals?

Core Web Vitals are three Google metrics that measure real user
experience: Largest Contentful Paint (loading speed), Interaction
to Next Paint (responsiveness), and Cumulative Layout Shift
(visual stability). Sites meeting all three thresholds receive
a ranking boost in Google Search.
```

**List snippets (3-8 items):**
```markdown
## How to Improve Page Speed

1. Compress images to WebP format
2. Enable browser caching with 1-year expiry
3. Minify CSS and JavaScript files
4. Defer non-critical JavaScript loading
5. Use a CDN for static assets
```

**Table snippets:**
```markdown
| Metric | Good | Needs Work | Poor |
|--------|------|-----------|------|
| LCP | ≤ 2.5s | 2.5-4s | > 4s |
| INP | ≤ 200ms | 200-500ms | > 500ms |
| CLS | ≤ 0.1 | 0.1-0.25 | > 0.25 |
```

### Speakable Structured Data

Google supports the `Speakable` schema type for marking content sections that are especially suited for text-to-speech:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Core Web Vitals Guide",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": [".answer-summary", ".key-takeaway"]
  }
}
</script>
```

This tells Google which sections of your page make good spoken answers.

## Local Voice Search Optimization

Over 58% of voice searches have local intent ("near me," "open now," "closest"). Optimize for local voice queries:

### Google Business Profile

- Complete every field including business description, categories, and attributes
- Keep hours accurate -- voice queries like "is [business] open right now?" pull from this data
- Respond to all reviews -- engagement signals influence local ranking

### Local Schema Markup

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Example Coffee",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Main St",
    "addressLocality": "Portland",
    "addressRegion": "OR",
    "postalCode": "97201"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      "opens": "06:00",
      "closes": "19:00"
    }
  ],
  "telephone": "+1-503-555-0100"
}
</script>
```

## Technical Requirements

Voice search results load fast. Google's data shows:

- **Average voice result page load time: 4.6 seconds** (52% faster than average web page)
- **HTTPS is near-universal** -- 70.4% of voice search results are HTTPS
- **Domain authority matters** -- Average Ahrefs Domain Rating of voice search results is 76.8

### Performance Checklist

- Page speed under 3 seconds on mobile (LCP target: under 2.5s)
- HTTPS enabled with valid certificate
- Mobile-responsive design (100% of voice searches on mobile devices)
- Compressed images, deferred JavaScript, cached static assets

## Measuring Voice Search Traffic

Voice searches are not explicitly labeled in analytics. Use these proxy indicators:

- **Long-tail query growth** -- Track queries with 5+ words in Search Console
- **Question query impressions** -- Monitor impressions for queries starting with interrogative words
- **Featured snippet appearances** -- Track Position 0 wins using Search Console position data
- **"Near me" query performance** -- Filter Search Console for local intent queries

There is no separate "voice search" report in any analytics tool. The best approach is optimizing for featured snippets and long-tail conversational queries, which benefits both voice and traditional search.
