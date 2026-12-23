---
title: Subdomains, other domains and iframes
summary: The same snippet joins subdomains into one session automatically; separate domains stay separate, but identified users can be joined into one clip if you identify them before capture starts.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/360020622894
    quotes:
      - "into one single session as long as the same Fullstory data capture snippet is present on each domain"
      - "the subdomain of the public suffix will be used to group sessions together"
      - "identify must be called before data capture starts"
      - "Call identify with the same unique user ID on both domains."
      - "Your search must contain criteria that match events that occur on both domains."
      - "you cannot tie sessions together across multiple Fullstory accounts"
      - "By default, you cannot capture anonymous user data across unrelated domains."
  - url: https://help.fullstory.com/hc/en-us/articles/360020622874
    quotes:
      - "by default be stored in a cookie associated with the second-level domain"
      - "the session will still split at the domain boundary"
  - url: https://help.fullstory.com/hc/en-us/articles/360020622514
    quotes:
      - "or an iframe from subdomain.example.com that appears on example.com"
      - "Failure to configure your CSP headers while using this setting can bypass iframe security protections"
      - "The _fs_is_outer_script flag tells Fullstory that the iframe is the root of the captured data, and should be its own session."
      - "you'll also have to add allow-same-origin to the sandbox property"
      - "you will not be able to capture the contents of that iframe"
      - "is empty when fs.js is executed on the main page, Fullstory will not insert itself into that frame"
      - "The only Fullstory JavaScript API method that is supported within iframes is the FS.event API."
      - "the data capture script within the iframes will automatically defer to the outer page"
  - url: https://raw.githubusercontent.com/fullstorydev/fullstory-browser-sdk/main/README.md
    quotes:
      - "the recordCrossDomainIFrames parameter is the same as the window['_fs_run_in_iframe'] referenced in the KB article"
      - "Use this when your app is embedded in an IFrame on a site not running Fullstory"
      - "if you want to limit the cookies to a specific subdomain, you can set the domain value explicitly"
order: 7
---

## Subdomains

Put the same account's snippet on `example.com` and `shop.example.com`, and one visit becomes one session. On shared hosts such as `github.io`, each customer's subdomain is treated as its own site.[^1]

To keep a subdomain apart, set `cookieDomain` to it.[^4] A visitor who crosses the boundary then starts a new session. Identifying them on both sides puts the sessions under one user but does not join them.[^2]

## Separate domains

`example.com` and `example.org` give separate sessions. You can watch them back to back as one **clip** if all of this is true:[^1]

1. Both sites carry the snippet from the same Fullstory account.
2. Capture is [delayed](doc:fullstory/setup/consent#wait-for-consent) on both.
3. Both call `FS('setIdentity')` with the same uid, and only then `FS('start')`.
4. Your search asks for events that happened on both domains.

If you identify after capture has started, the joining may fail. Anonymous visitors cannot be joined across domains by default; Fullstory asks you to contact it about options.[^1]

## Iframes

| Situation | What to do |
|---|---|
| Same domain as the page | Nothing. The outer page captures it |
| Your page, on another domain or subdomain | Install Fullstory in both, and set `recordCrossDomainIFrames: true` in the iframe |
| Your iframe on a site that does not use Fullstory, or uses another account | Set `recordOnlyThisIFrame: true` in the iframe. It becomes its own session |
| Someone else's iframe, such as a chat widget | Cannot be captured |

Those are the npm option names.[^4] In the pasted snippet they are `window['_fs_run_in_iframe'] = true` and `window['_fs_is_outer_script'] = true`.[^3]

Four things go wrong here:[^3]

- A same-domain iframe that is still empty when `fs.js` runs on the page is not captured.
- A subdomain counts as another domain, although it shares a session everywhere else.
- Capturing a cross-domain iframe weakens the browser's iframe protection unless the iframe sends a `frame-ancestors` CSP. Set that header first.
- An iframe with a `sandbox` attribute is captured only if it includes `allow-same-origin`.

Do not identify users from inside an iframe. Fullstory supports only its event call there.[^3] Make the call in the parent page.
