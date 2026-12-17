---
title: Prismic
summary: A headless CMS for marketing sites. Developers build page sections called slices, and editors assemble pages from them.
status: imported
---

Prismic stores content and serves it by API. The site itself is a separate project in Next.js, Nuxt or SvelteKit, the three frameworks Prismic supports, hosted wherever you like.

Its main idea is the **slice**: a page section, such as a hero or a price table, that a developer builds once and editors reuse on any page. It suits marketing teams that publish many landing pages and have a developer to build the sections. It is the wrong tool without one, and for content that is mostly data rather than pages.

Things to know before choosing it:

- Content lives on Prismic's servers. You can read it all through the API, but your slices and queries are written for Prismic.
- Separate environments for testing model changes are a paid add-on on the Platinum and Enterprise plans.
- Editors preview drafts on your real site, so [scripts need a check](doc:prismic/setup/add-scripts) to keep them out of your data.

## Data Layer from Prismic Documents

Build data layer pushes from the Prismic document response. The client returns structured metadata for every document:

```tsx
// components/PrismicAnalytics.tsx
'use client';
import { useEffect } from 'react';
import { PrismicDocument } from '@prismicio/client';

interface Props {
  document: PrismicDocument;
}

export function PrismicAnalytics({ document }: Props) {
  useEffect(() => {
    if (!document) return;
    if (window.document.cookie.includes('io.prismic.preview=')) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'prismic_page_view',
      content_type: document.type,
      content_id: document.id,
      content_uid: document.uid,
      content_tags: document.tags.join(','),
      content_lang: document.lang,
      first_published: document.first_publication_date,
      last_published: document.last_publication_date,
      alternate_languages: document.alternate_languages
        ?.map(alt => alt.lang).join(',') || ''
    });
  }, [document.id]);

  return null;
}
```

Use it in page components:

```tsx
// app/[uid]/page.tsx
import { createClient } from '@/prismicio';
import { PrismicAnalytics } from '@/components/PrismicAnalytics';

export default async function Page({ params }: { params: { uid: string } }) {
  const client = createClient();
  const page = await client.getByUID('page', params.uid);

  return (
    <>
      <PrismicAnalytics document={page} />
      {/* page content */}
    </>
  );
}
```

---

## Slice-Level Component Tracking

Prismic's Slice system lets you track engagement at the component level. Each Slice renders as a distinct section, and you can attach intersection observers for visibility tracking:

```tsx
// slices/CallToAction/index.tsx
'use client';
import { useRef, useEffect } from 'react';
import { SliceComponentProps } from '@prismicio/react';
import { Content } from '@prismicio/client';

type Props = SliceComponentProps<Content.CallToActionSlice>;

export default function CallToAction({ slice }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.dataLayer?.push({
            event: 'slice_view',
            slice_type: slice.slice_type,
            slice_label: slice.slice_label || 'default',
            slice_variation: slice.variation
          });
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} data-slice-type={slice.slice_type}>
      {/* slice content */}
    </section>
  );
}
```

This fires a `slice_view` event when a CTA Slice becomes 50% visible, giving you engagement data at the content block level.

---

## Preview sessions

Full-website previews set the cookie `io.prismic.preview`. Inside a component that takes a prop named `document`, write `window.document.cookie`. Plain `document.cookie` reads the Prismic document, finds nothing, and the check never works.

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| Duplicate page views on navigation | Both route change listener and page component fire events | Skip first render in route listener with a ref flag |
| Document data undefined in analytics | Async fetch not resolved before component mounts | Push data layer in `useEffect` with document dependency |
| Preview traffic in production analytics | Preview cookie not filtered | Check for `io.prismic.preview` cookie before pushing events |
| Slice tracking fires for every re-render | IntersectionObserver not disconnected | Call `observer.disconnect()` after first intersection |
| Wrong language tracked | Using `document.lang` returns Prismic locale code (`en-us`) | Map Prismic locale codes to your analytics language values |
| Tags array causes GTM errors | GTM expects string, not array | Join tags with `.join(',')` before pushing to data layer |
| Stale data after content update | ISR/SSG serving cached page with old metadata | Set appropriate `revalidate` interval or use on-demand ISR |
| Missing alternate language data | Document has no translations configured | Check `alternate_languages.length > 0` before accessing |
