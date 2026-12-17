---
title: HubSpot CMS
summary: HubSpot's hosted website builder, sold as Content Hub, where pages, blogs, forms and the CRM share one account.
status: imported
---

HubSpot CMS is the website side of HubSpot. It was sold as CMS Hub and is now part of Content Hub. HubSpot hosts the site, serves it from its own CDN, and renders pages from templates written in HubL, its own template language.

Its main advantage is that pages, forms, calls to action and contact records live in the same account. Its main cost is lock-in: HubL templates and modules do not run anywhere else.

HubSpot prerenders pages when it can and serves the stored copy. Some HubL functions and page features prevent that. Append `?hsDebugOnly=true` to a page URL to see whether it can be prerendered and what stops it. Anything that differs per visitor is better done in the browser than in HubL.

HubSpot's own tracking runs on its hosted pages and feeds the CRM. It is separate from any other analytics tool, so the two will never report the same totals.

To add scripts, see [add scripts and tags](doc:hubspot-cms/setup/add-scripts). For form submissions in a tag manager, see [Google Tag Manager on HubSpot](doc:hubspot-cms/with/google-tag-manager).

## Data Layer with HubL Templates

HubL gives you access to page metadata, content properties, and CRM contact data. Build a data layer in your coded template or a global module:

```hubl
{# base.html or a global module #}
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'page_type': '{{ content.template_path }}',
    'page_title': '{{ page_meta.html_title|escapejson }}',
    'content_id': '{{ content.id }}',
    'content_group': '{{ content_group.name|escapejson }}',
    'language': '{{ content.language.languageTag }}',
    'domain': '{{ request.domain }}',
    'is_landing_page': {{ content.is_landing_page|lower }},
    'publish_date': '{{ content.publish_date|datetimeformat("%Y-%m-%d") }}'
  });
</script>
```

### Blog Post Data Layer

Blog posts expose additional metadata:

```hubl
{# blog-post.html template #}
{% if content.blog_post_author %}
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'event': 'blog_view',
    'blog_title': '{{ content.name|escapejson }}',
    'blog_author': '{{ content.blog_post_author.display_name|escapejson }}',
    'blog_topic': '{{ content.topic_list|join(", ")|escapejson }}',
    'blog_publish_date': '{{ content.publish_date|datetimeformat("%Y-%m-%d") }}',
    'word_count': {{ content.post_body|striptags|wordcount }}
  });
</script>
{% endif %}
```

## CTA Click Tracking

HubSpot CTAs are tracked natively, but if you need CTA click data in GA4:

```javascript
// GTM Custom HTML tag - Track HubSpot CTA clicks
document.addEventListener('click', function(event) {
  var ctaLink = event.target.closest('.hs-cta-wrapper a, .cta_button');
  if (ctaLink) {
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      'event': 'cta_click',
      'cta_id': ctaLink.closest('.hs-cta-wrapper')?.id || 'unknown',
      'cta_text': ctaLink.textContent.trim(),
      'cta_url': ctaLink.href
    });
  }
});
```

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| HubL variables render as empty | Template variable does not exist for the content type | Check content type (blog vs page) and use `{% if %}` guards before accessing variables |
| Blog post word count returns 0 | Using `content.post_body` instead of rendered body | Ensure the wordcount filter is applied to `content.post_body\|striptags` |
| Scripts lost after template change | Code was in template-level injection, not site-wide | Use site-wide header/footer injection for persistent scripts |
| Meeting booking not tracked in GA4 | Meeting embed uses iframe, events do not bubble to parent | Listen for HubSpot meeting callback via `window.addEventListener('message')` |
