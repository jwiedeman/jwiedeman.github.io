---
title: "Checking a domain's past"
group: "Site health"
order: 8
summary: Check web archive snapshots to uncover past penalties, content changes, and SEO risks before acquiring a domain or diagnosing ranking drops.
status: imported
---

The Wayback Machine at web.archive.org stores over 866 billion web pages captured since 1996. For SEO, this archive is an essential diagnostic tool. It reveals what a domain hosted historically, when content changed, and whether past activity explains current ranking problems.

## When to Check Web Archive History

- **Before acquiring an expired or aged domain**: Verify the domain was not previously used for spam, link schemes, or unrelated content
- **After an unexplained ranking drop**: Determine if a previous site migration, content removal, or redesign correlates with the drop
- **During competitor analysis**: Understand how a competitor's content strategy evolved over time
- **When inheriting a client site**: Establish a baseline of what the site looked like before your engagement

## Using the Wayback Machine Effectively

### Basic URL Lookup

Navigate to `web.archive.org/web/*/example.com` to see a calendar of all captures. The density of captures indicates how actively the site was crawled:

- **Frequent captures** (daily/weekly): Indicates an active, popular site
- **Sparse captures** (monthly/yearly): May indicate a low-traffic or parked domain
- **Gaps in captures**: Could mean the site was offline, blocked crawlers, or was not deemed important enough to archive

### Checking for Content Pivots

A domain that changed topics carries historical baggage:

| Previous Content | Risk Level | Impact |
|-----------------|-----------|--------|
| Same niche, similar quality | Low | Historical authority likely transfers |
| Same niche, lower quality | Medium | May carry thin-content signals |
| Different niche entirely | High | Backlinks are topically irrelevant |
| Spam, pharma, gambling | Critical | Likely carries penalties or toxic links |
| Parked/for-sale page | Low | No history, essentially a fresh start |

### Checking robots.txt History

The Wayback Machine also captures robots.txt files. Check historical versions to see if critical pages were ever blocked:

```
web.archive.org/web/*/example.com/robots.txt
```

A previous owner may have blocked Googlebot entirely, or blocked important sections that later became the site's primary content.

## Wayback Machine CDX API

For automated analysis across many domains or date ranges, use the CDX API:

```bash
# Get all captures for a domain in 2023
curl "https://web.archive.org/cdx/search/cdx?url=example.com&from=20230101&to=20231231&output=json&fl=timestamp,statuscode,mimetype" | python3 -m json.tool

# Count captures per year
curl -s "https://web.archive.org/cdx/search/cdx?url=example.com/*&output=json&fl=timestamp" | \
  python3 -c "
import json, sys, collections
data = json.load(sys.stdin)
years = collections.Counter(row[0][:4] for row in data[1:])
for year, count in sorted(years.items()):
    print(f'{year}: {count} captures')
"
```

### Batch Domain Screening

When evaluating multiple expired domains, automate the history check:

```python
import requests

def check_domain_history(domain):
    """Check if a domain has Wayback Machine history and identify risk signals."""
    url = f"https://web.archive.org/cdx/search/cdx?url={domain}&output=json&fl=timestamp,statuscode,original&limit=5"
    resp = requests.get(url, timeout=10)
    data = resp.json()

    if len(data) <= 1:
        return {"domain": domain, "status": "no_history", "risk": "unknown"}

    first_capture = data[1][0][:8]  # YYYYMMDD
    last_capture = data[-1][0][:8]

    return {
        "domain": domain,
        "first_seen": first_capture,
        "last_seen": last_capture,
        "captures": len(data) - 1,
        "status": "has_history"
    }
```

## Identifying Historical Penalties

### Signs of Past Google Penalties

When reviewing archive snapshots, look for:

1. **Sudden content removal**: Pages going from full content to a parking page or "coming soon" template mid-year often indicates the owner gave up after a penalty
2. **Cloaking evidence**: If the archived version looks dramatically different from what you would expect for the site's backlink profile, the previous owner may have been cloaking
3. **Link scheme pages**: Footer or sidebar sections stuffed with outbound links to unrelated sites indicate link selling
4. **Thin content at scale**: Hundreds of pages with minimal, auto-generated, or scraped content signals a previous algorithmic penalty

### Cross-Reference with Backlink Data

Combine archive analysis with Ahrefs or Majestic historical data:

- If a domain lost 80% of its referring domains in a single month, check what the site looked like in the Wayback Machine during that period
- If anchor text distribution is heavily exact-match keywords, the site likely ran a link scheme
- If the domain has backlinks from a niche that does not match its current content, check archive history to understand why

## Practical Applications

- **Content recovery**: Find deleted pages that had backlinks pointing to them, then recreate or redirect appropriately
- **Migration audits**: Compare pre-migration and post-migration snapshots to identify structural changes that may have caused ranking losses
- **Competitive intelligence**: Track how competitors evolved their content, navigation, and conversion funnels over time

The Wayback Machine is free, publicly available, and provides objective historical evidence that no other tool can replicate. Make it a standard part of every domain acquisition review and ranking drop investigation.
