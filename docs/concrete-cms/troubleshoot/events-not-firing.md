---
title: Events not firing
summary: Three Concrete causes of missing events are old cached pages, a theme without the required elements, and forms that redirect after sending.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Cache/Page/PageCache.php
    quotes:
      - '''Cache-Control'' => ''max-age='' . $lifetime . '',s-maxage='' . $lifetime'
      - 'if ($cookie->has($loginCookie) && $cookie->get($loginCookie)) { return false; }'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/concrete.php
    quotes:
      - '''lifetime'' => 21600,'
      - '''pages'' => false,'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/controllers/single_page/dashboard/system/seo/codes.php
    quotes:
      - 'PageCache::getLibrary()->flush();'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/elements/header_required.php
    quotes:
      - 'echo $config->get(''seo.tracking.code.header'');'
      - 'var CCM_CID = <?= (int) $cID ?>;'
      - 'echo $c->getAttribute(''header_extra_content'');'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/blocks/express_form/controller.php
    quotes:
      - '$url = Url::to($this->request->getCurrentPage(), ''form_success'', $this->bID);'
      - '$r->setTargetUrl($target . ''form_success=1&entry='' . $entry->getPublicIdentifier());'
      - '// Remove the entry and silently fail.'
      - 'if ($e->has()) { $this->set(''error'', $e); $this->view(); return false; }'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Command/Task/Controller/CustomJavascriptReportController.php
    quotes:
      - 'Find Custom JavaScript'
      - 'Scans block and attribute content for custom JavaScript added to pages.'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/themes/dashboard/elements/header.php
    quotes:
      - '''disableTrackingCode'' => true'
order: 2
---

First open the page in a private window and search its source for the tag. If it is there, work through [the general checks](doc:concepts/tracking/events-not-firing). What follows is particular to Concrete.

## The tag is not in the page

**Someone is looking at an old copy.** Saving Tracking Codes clears the page cache on the server.[^3] But if full-page caching is on, each stored page was sent with `max-age` and `s-maxage` set to the cache lifetime,[^1] which is six hours by default.[^2] Browsers and CDNs may keep the old page that long. Purge the CDN and test in a private window. Before a launch, shorten the lifetime under **[[fact:concrete-cms#cache_settings_path]]** a day ahead.

You will not notice this while logged in, because logged-in users skip the page cache.[^1]

**The theme leaves out a required element.** Concrete prints the header code from its `header_required` element.[^4] The same element prints a variable called `CCM_CID`,[^4] so look for that in the page source. If it is missing, the theme does not load the element. Add `<?php View::element('header_required'); ?>` before `</head>`, and `<?php View::element('footer_required'); ?>` before `</body>`.

**You are looking at the dashboard.** Tracking codes are switched off there on purpose.[^7]

## Form events are missing or too many

The Form block does not send in the background. It posts the page, and Concrete redirects after a success. If there are errors it shows the page again.[^5] A listener on the form's submit event therefore counts attempts that failed, and can lose its request as the page unloads.

Count the page that follows a success. Its address depends on the block's settings:[^5]

| Setting | Address after a success |
|---|---|
| Message on the same page | Ends in `/form_success/` and the block's number |
| Redirect to a page | Has `?form_success=1&entry=` and an identifier for the entry |

This script covers both. It belongs in **Footer Tracking Codes**. It was written from the source code and not run on a live site.

```html
<script>
(function () {
  var block = location.pathname.match(/\/form_success\/(\d+)/);
  var redirected = new URLSearchParams(location.search).get('form_success') === '1';
  if (!block && !redirected) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'form_success', form_block: block ? block[1] : null });
})();
</script>
```

A reload sends it again, so remove [duplicate events](doc:concepts/tracking/duplicate-events) if you count money by them.

The numbers will not match the form's stored results exactly. When the spam filter rejects an entry, Concrete deletes it and returns to the page with no message.[^5] No success event fires, which is right, but the visitor may report that the form "did nothing".

The `entry` identifier also ends up in your analytics page addresses. Strip it there, since it makes each success look like a different page.

## Events arrive twice

A script can be in five places: Tracking Codes, the Header Extra Content attribute,[^4] an HTML block, the theme and an add-on. To search the ones editors control, run **Find Custom JavaScript** under **[[fact:concrete-cms#tasks_path]]**. It scans blocks and attributes on all pages.[^6] It does not read theme files, so search those yourself.

If the extra events come from your own staff, [leave editors out](doc:concrete-cms/setup/add-scripts#leave-editors-out).
