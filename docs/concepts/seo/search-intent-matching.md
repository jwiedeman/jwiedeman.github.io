---
title: "Search intent"
group: "Start here"
order: 2
summary: "The categories Google's quality raters use for what a searcher wants, where the marketing version comes from, and how to use either."
status: proven
checked: 2026-12-22
sources:
  - url: https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf
    quotes:
      - "user intent is what people want to achieve"
      - "We divide user intent into four main types: Know, Do, Website, and Visit-in-Person."
      - "The answer is brief and can fit in one or two sentences."
      - "The user wants to complete an action, make a purchase, or find entertainment."
      - "The user is looking for a specific site or web page."
      - "The user wants to find a local business or location to visit in person."
      - "However, many queries have multiple user intents."
      - "people searching for products may have both a Know intent (reading reviews or specifications) and a Do intent (buying the item)"
      - "Sometimes, the user location can change our understanding of the query."
      - "Needs Met rating is about understanding user intent and rating how well a result meets the needs of people"
      - "No single rating can directly impact how a particular webpage, website, or result appears in Google Search"
  - url: https://courses.ischool.berkeley.edu/i141/f05/readings/rose_www04.pdf
    quotes:
      - "Broder came up with a trichotomy of web search \"types\": navigational, informational, and transactional."
      - "Taxonomy of Web Search. SIGIR Forum 36(2), 2002."
      - "a large fraction of the informational queries appeared to be attempts to locate a product or service rather than to learn about it"
  - url: https://developers.google.com/search/docs/appearance/ranking-systems-guide
    quotes:
      - "is an AI system Google uses that allows us to understand how combinations of words express"
      - "It means we can better return relevant content even if it doesn't contain all the exact words used in a search"
      - "For example, if someone is searching about a movie that's just been released, they probably want recent reviews"
  - url: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
    quotes:
      - "create separate content for every possible variation of how people might search"
      - "a high quantity of pages doesn't make a website higher quality or more relevant to users"
  - url: https://www.semrush.com/blog/keyword-intent/
    quotes:
      - "The four types of keyword intent are navigational, informational, commercial, and transactional."
      - "the searcher wants to compare products, services, or brands"
---

Search intent is what a person wants to achieve with a search, as opposed to the words they typed. A page that answers a different need from the one behind the query does not help the searcher, however well it is written: someone who searches for a store's opening hours does not want its history.

## The categories Google uses

Google publishes the handbook for its search quality raters, the people who score sample results. It sorts intent into four types.[^1]

| Type | The person wants to | Example |
|---|---|---|
| Know | Learn about a topic. "Know Simple" is the subset a sentence or two can answer | graves disease |
| Do | Complete an action, buy something or be entertained | pay parking ticket |
| Website | Reach a particular site or page | reddit login |
| Visit-in-person | Find a place nearby | gas stations |

Raters score how well a result meets the need, but no rating directly moves a page.[^1] The handbook shows what Google is aiming for. It does not describe a ranking signal called "intent".

## Where the marketing version comes from

SEO tools such as Semrush label keywords informational, navigational, transactional or commercial.[^5] The first three come from Andrei Broder's 2002 paper "A Taxonomy of Web Search".[^2] "Commercial", for people comparing before they buy,[^5] is not one of his three.

Treat a tool's label as a guess. A 2004 study of AltaVista queries found that many that looked informational were really attempts to locate a product or service.[^2] The label also hides mixtures. Google's handbook says many queries carry several intents, that a product search can be both Know and Do, and that the searcher's location can change the meaning.[^1]

## Read the results, not the label

We found no Google report that shows the intent it has settled on for a query. The practical test is to search for it and see what is ranking:

1. Search from the country you sell in, signed out. Location can change what a query means,[^1] so repeat the search from the area you serve if you are a local business.
2. Note what kind of pages appear: guides, product pages, category pages, tools, maps, videos.
3. If one kind fills the page, make that kind. If the results are mixed, choose the need you can meet best.
4. If your page is the wrong kind, build the right one instead of bending it. A product page with a guide pasted underneath serves neither reader well.

Repeat this for important queries now and then. Google shows fresher pages where it expects people to want them; a search for a newly released film calls for recent reviews.[^3]

## One page per need, not per phrase

Google's language systems connect a page to queries that do not use its exact words.[^3] So "how to clean suede" and "suede cleaning tips" need one page, because the need is the same. Google warns against making separate content for every variation of a search in order to manipulate rankings, and says more pages do not make a site more relevant.[^4] When two of your pages already serve one need, see [keyword cannibalization](doc:concepts/seo/keyword-cannibalization).
