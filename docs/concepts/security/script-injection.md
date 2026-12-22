---
title: "Script injection"
group: "Attacks and exposure"
order: 2
summary: "How malicious code reaches a site through a vendor, a tag manager or a break-in, and what limits the damage."
status: proven
checked: 2026-12-22
sources:
  - url: https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html
    quotes:
      - "thus granting the third-party the exact same privileges that were granted to the user"
      - "The single greatest risk is a compromise of the third party JavaScript server"
  - url: https://sansec.io/research/brevo-supply-chain-attack
    quotes:
      - "On 14 September, Brevo served malware to visitors of its own site and more than 100 thousand customer sites."
      - "Then there are two JavaScript assets that merchants embed on their own sites (a tracker and a chat widget)"
      - "Brevo served the malware between 16:05:18 and 20:12:53 UTC on 14 September."
      - "The malware does not activate for crawlers, developers and automated scanners."
      - "a malicious Wordpress plugin, installed when site admins visited their own site"
      - "urging the person to prove that they're human"
      - "They got an extra line that loaded the actual malware"
  - url: https://therecord.media/web-skimmers-hit-300-sites-hidden-inside-google-tag-manager-containers/
    quotes:
      - "December 6th, 2021"
      - "this campaign hit 316 online stores"
      - "the hackers created their own GTM container, hacked into e-commerce stores, and secretly loaded the code"
      - "would have had a hard time detecting the malicious GTM container from their own GTM tags"
  - url: https://blog.sucuri.net/2025/02/google-tag-manager-skimmer-steals-credit-card-info-from-magento-site.html
    quotes:
      - "there was an encoded JavaScript payload that acted as a credit card skimmer"
  - url: https://hunton.com/privacy-and-information-security-law/ico-fines-british-airways-20-million-for-security-breach
    quotes:
      - "announced its fine of £20,000,000"
      - "The attacker was able to redirect customer payment card data from the BA website to a fraudulent site controlled by the attacker"
      - "for a 15-day period"
  - url: https://developers.google.com/tag-platform/tag-manager/restrict
    quotes:
      - "These keys will override any and all configuration in the container."
      - "These values should be pushed to the data layer before any tags fire"
      - "tag installations should upgrade to custom templates and implement template policies"
      - "Custom HTML Tag html customScripts"
      - "only execute if they are in the allowlist"
      - "Sandboxed JavaScript used as part of custom templates is implicitly blocked on any page that blocklists any class of tag or variable."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
    quotes:
      - "the trust placed in a script by a nonce or hash is passed on to scripts that the original script loads"
      - "For a cross-origin script loaded without CORS, a report is still generated, but hash is an empty string."
      - "Because a script's hash changes whenever its contents change, this lets you detect when the scripts used by your site change."
  - url: https://gdpr-info.eu/art-33-gdpr/
    quotes:
      - "not later than 72 hours after having become aware of it"
---

Every third-party script on your page runs with the same rights as your own code.[^1] An attacker who can change one of those scripts, or add one, does not need a flaw in your site. OWASP calls the compromise of a vendor's server the single greatest risk of marketing tags.[^1]

Holes in your own templates are covered under [cross-site scripting](doc:concepts/security/xss-prevention). This page covers the other ways in.

## Three ways in

**The vendor is compromised.** On 14 September 2026 the marketing platform Brevo served malware to more than 100,000 customer sites for about four hours, according to the security firm Sansec. The carriers were its tracker and its chat widget, two files that customers had embedded as instructed. Visitors saw a fake "prove you are human" prompt. If a WordPress administrator visited the site while signed in, the script installed a plugin.[^2] Those customers had done nothing wrong, and a site that removed the tag afterwards could still have the plugin.

**The site is compromised and the tag manager hides it.** In 2021, researchers found 316 online stores where attackers had added a Google Tag Manager container of their own to steal card data. It was hard to tell from the store's real one.[^3] Sucuri, a security firm, described a card skimmer inside a Tag Manager tag again in 2025.[^4]

**An account is taken over.** Whoever can publish in your tag manager can run code on every page, without touching the server. The effect is the same as in the first two cases, and the route is a stolen password.

The cost can be large. British Airways was fined £20 million after attackers sent customers' card data from its website to a site of their own for 15 days.[^5]

## Reduce what an attacker can reach

1. **Keep tags off sensitive pages.** Login, account and payment pages rarely need more than a page view. [PCI DSS](doc:concepts/compliance/pci-dss) sets rules for scripts on payment pages.
2. **Remove tags nobody uses.** Each one is a vendor you trust with the whole page. Remove the script from the site, not only the subscription.
3. **Limit who can publish.** Require two-factor login, give most people edit rights without publishing, and remove agencies when the contract ends. See [GTM roles](doc:google-tag-manager/admin/roles).
4. **Block tag types you do not need.** In GTM, a `gtm.blocklist` in the page's data layer overrides the container and has to be set before any tag fires.[^6] Blocking `customScripts` stops Custom HTML tags,[^6] the usual carrier of injected code. It also stops custom templates, unless you add `sandboxedScripts` to `gtm.allowlist`. Once that list exists, everything missing from it is stopped too, so list all you need.[^6] Google recommends custom templates with policies as the better method.[^6] [Restrict tags](doc:google-tag-manager/admin/restrict-tags) has the details.
5. **Do not browse your own site while signed in as administrator.** Use a separate browser profile for the back end.

## What a Content Security Policy would have caught

A [policy](doc:concepts/security/csp-violations) that lists allowed hosts blocks a trusted script that suddenly loads a second file from an unknown address. With `'strict-dynamic'` it does not, because trust passes from the first script to whatever it loads.[^7] That is the trade you make for easy tag management. A strict list on the checkout and a looser policy elsewhere is a workable middle.

[Subresource Integrity](doc:concepts/security/subresource-integrity) stops a changed file, but only for files that are not supposed to change.

## Notice it sooner

A single scan can miss an attack. The Brevo malware stayed inactive for crawlers and scanners.[^2] Reports from real visitors' browsers are more reliable: CSP can report the address and hash of each external script, so you see when one changes. For most vendor tags you get only the address, because the hash stays empty for scripts from another origin that are loaded without CORS.[^7]

Compare the GTM container IDs in your page source with the ones you own, and look at the version history of the container for changes that nobody can explain.

## If it happens

Remove the script or pause the container first, and find the cause later. Then check whether the site itself was changed: administrator accounts, plugins, templates. Keep a copy of the script and your server logs. If personal data was exposed, legal deadlines may already be running, such as the 72 hours for notifying the regulator under the [GDPR](doc:concepts/compliance/gdpr).[^8]
