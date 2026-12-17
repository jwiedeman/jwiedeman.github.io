---
title: Click IDs and cookies
summary: Auto-tagging adds msclkid to landing page URLs, and UET stores it in the _uetmsclkid cookie for 90 days, alongside visitor and session cookies.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_microsoftclickid
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2offlineconversion
  - https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
order: 2
---

## msclkid

With auto-tagging on, every ad click lands with `?msclkid=` and a 32-character ID unique to that click. It is on by default; turn it off only with good reason under [[fact:microsoft-advertising#auto_tagging_path]] (**Add Microsoft Click ID (MSCLKID) to URLs to allow conversion tracking**). Creating your first offline conversion goal switches it on automatically.

Without it, UET has to rely on Microsoft's own cookie, which browsers that block third-party cookies never return. Those conversions are then lost.

The ID is only on the landing page URL. UET copies it into a cookie; if you need it on a server or in a CRM, [capture it yourself](doc:microsoft-advertising/setup/server-side#offline-conversion-import). Keep the latest one per person and overwrite older ones; Microsoft suggests 90 days. Send it to the Conversions API without hyphens.

In UET requests the value has a suffix: `-1` when it is new in the session, `N` when cookies are blocked and there is no ID, and `1N` when cookies are blocked but the ID is in the URL.

## Cookies

| Cookie | Set on | Holds | Lifetime |
|---|---|---|---|
| `_uetmsclkid` | Your domain | The last Microsoft click ID | [[fact:microsoft-advertising#msclkid_cookie_lifetime]] |
| `_uetvid` | Your domain | A pseudonymous visitor ID | Not stated by Microsoft |
| `_uetsid` | Your domain | The session ID | Not stated by Microsoft |
| `_uetuid` | Your domain, if you set it | Your own anonymized signed-in user ID, read automatically | You decide |
| `_uetmsdns` | Your domain, if you set it | `1` stops UET sending anything | You decide |
| `MUID` | Microsoft domains | A browser ID Microsoft assigns | 13 months, per Microsoft's data note |
| `MR`, `MSPTC` | Microsoft domains | A flag; a partitioned visitor ID | Not stated |

Third-party guides often quote one day for `_uetsid` and about 13 months for `_uetvid`; we could not find those figures in Microsoft's documentation. With `ad_storage` denied, or `storeConvTrackCookies: false` in the tag, none of the first-party cookies is written.

## Redirects and other domains

Redirects must carry `msclkid` through to the final page, or UET never sees it. If the conversion happens on another domain than the landing page, the second domain has no `_uetmsclkid`; the tag there falls back on Microsoft's cookie, and the conversion is often lost. Microsoft does not document a built-in cross-domain linker. Passing the ID yourself in links to the second domain is the workaround, and we have not tested it.

UET data, including page addresses and these IDs, is kept by Microsoft for [[fact:microsoft-advertising#uet_data_retention]].
