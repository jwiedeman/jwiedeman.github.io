---
title: Domain verification and Aggregated Event Measurement
summary: Verify your domain in the business portfolio with a DNS record, an HTML file or a meta tag; since 2023 this is no longer needed for conversion events, but it still lets you control who can edit links to your site in ads.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.facebook.com/docs/sharing/domain-verification/
    quotes:
      - "Domain Verification provides a way for you to claim ownership of your domain"
      - "You want to control who can edit link descriptions on ads pointing to your domain"
      - "verified link owners will now have the ability to overwrite link metadata when creating link page posts"
  - url: https://developers.facebook.com/docs/sharing/domain-verification/verifying-your-domain/
    quotes:
      - "If you are verifying a domain on behalf of a client (e.g. as an agency) please make sure that the domain is verified in the domain"
      - "They can always share access to the domain with your Business Manager later."
      - "Click on the **Add** button, and enter your domain"
      - "field (if it is required by your domain host)"
      - "Typically, this change takes only minutes to occur, however there are cases where it may take up to 72 hours to complete."
      - "Leave the TXT entry in your DNS record as it may be checked periodically for verification purposes."
      - "Upload the file to the root directory of your website."
      - "Add a meta tag to the &lt;head&gt; section of your domain home page"
      - "You only need to use one verification method!"
  - url: https://support.chatarchitect.com/books/meta-business-portfolio-setup/page/share-your-domain-with-a-partner
    quotes:
      - "Select the Brand Safety tab from the left navigation menu. Then select Domains."
      - "Enter your partner's business portfolio ID."
      - "Select whether you'd like to give your partner Partial access or Full control of your domain."
      - "Sharing your domain doesn't give your partner ownership of managing the domain. You can remove your partner's access at any time."
      - "You can only share a verified domain."
  - url: https://www.adviso.ca/en/blog/evolution-aggregated-measurement-meta
    quotes:
      - "Meta has introduced new requirements for Aggregated Event Management, specifically domain verification"
      - "the configuration and prioritization of eight events for a domain"
      - "On May 15, Meta announced changes involving web conversions"
      - "While domain verification isn't obligatory anymore, it's still recommended."
      - "you no longer need to prioritize conversion events on your domain name"
      - "The Aggregated Event Measurement section has been removed"
  - url: https://developers.facebook.com/docs/meta-pixel/advanced/
    quotes:
      - "Aggregated Event Measurement is a protocol that allows for measurement of web and app events from people using iOS 14.5 or later devices. Statistical modeling may be used"
      - "where advertisers may rely on URL shorteners or geo-based redirects"
      - "Use the same Meta Pixel (i.e., same Pixel ID and Pixel event name pair) across the relevant domains"
      - "Ensure that the AEM events you want to get conversions from are prioritized across these domains"
  - url: https://developers.facebook.com/documentation/sharing/domain-verification/ad-link-editing
    quotes:
      - "By default, the person creating the ad can edit the descriptive content associated with the link"
      - "You can find the controls under the"
      - "Only the owner of the verified domain can set up these lists"
order: 9
---

## What verification does now

Domain verification claims a domain for your business portfolio. It lets you change link previews in your own page posts, and control who edits link descriptions on ads that point to your site.[^1] By default anyone who makes such an ad can; once verified, you can allow or deny Pages under **Domain Access**. Only the portfolio that verified the domain can do this.[^6] Only a verified domain can be shared with an agency's portfolio.[^3]

From 2021 to 2023 it was also required for conversion tracking. Meta's response to Apple's iOS 14 changes made advertisers verify their domain and rank eight events for it. On May 15, 2023 Meta announced that neither step is needed any more, and the Aggregated Event Measurement section went from its tools. Verification was still recommended. This is the account of Adviso, a Canadian agency;[^4] we could not read Meta's own notice. Guides that tell you to rank eight events are out of date.

## Verify a domain

Verify in the portfolio of the business that owns the site, not an agency's; you can share it later.[^2]

1. Open [[fact:meta-ads#domains_path]][^3] and click **Add**. Enter your domain.
2. Choose one method:[^2]

| Method | Do this |
|---|---|
| DNS | Add the TXT record Meta shows at your DNS host, with host `@` if asked. Usually minutes, at most about 72 hours |
| HTML file | Upload Meta's file to the root of the site |
| Meta tag | Add Meta's tag inside `<head>` of the home page |

3. Click **Verify**.

Leave the record, file or tag in place, because Meta may check it again.[^2] DNS is the most robust choice: site rebuilds and theme changes cannot remove it.

## Share it with a partner

In [[fact:meta-ads#domains_path]], select the verified domain, click **Assign partner**, and enter the partner's business portfolio ID. Choose partial access or full control. The partner does not become the owner, and you can remove the access at any time.[^3]

## Aggregated Event Measurement today

Aggregated Event Measurement is still the protocol Meta uses to measure events from people on iOS 14.5 or later. It may use statistical modeling,[^5] so expect results for these visitors to differ from your own records.

If your ads use link shorteners or country redirects, or you sell on several domains, send conversions from all of them to the same dataset under the same event name.[^5] Meta's page on this still says to prioritize events too,[^5] a step whose screen is gone.
