# Index terms

Each `*.yaml` file here is a list of industry terms for `/lab/index/`. Add an entry and it appears in the A to Z list.

```yaml
- term: Return on ad spend        # sentence case, spelled out
  short: ROAS                     # optional abbreviation
  aka: [ad ROI]                   # optional other names people search for
  covers: [target ROAS]           # optional related names this entry explains, not synonyms
  field: Advertising              # Advertising | Analytics | Data | Privacy | SEO | Web | Ecommerce | Email | Brand | Mobile | Sales
  def: Revenue credited to ads divided by what the ads cost. A ROAS of 4 means $4 of revenue per $1 spent.
  formula: revenue from ads / ad cost    # optional
  docs: concepts/tracking/attribution    # optional docs page ID, must exist
  see: [Cost per acquisition]            # optional related terms, by exact `term`
```

Definitions are one to three plain sentences. Say what it is, then what it is used for or commonly confused with. No vendor limits, dates or prices here: those go stale and belong in `/docs`, where they carry sources.
