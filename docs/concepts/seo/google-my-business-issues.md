---
title: "Google Business Profile problems"
group: "Local"
order: 2
summary: "What to do when a Google Business Profile is suspended, duplicated or not showing, and which edits set off trouble."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/my-business/reference/verifications/rest/v1/locations/getVoiceOfMerchantState
    quotes:
      - "The location is under review for quality purposes."
      - "This location duplicates another location that is in good standing."
      - "The location fails to comply with our guidelines and requires additional steps for reinstatement."
      - "Start or continue the verification process."
      - "The business location is suspended."
  - url: https://whitespark.ca/guides/ultimate-guide-to-recovering-from-gbp-suspension/
    quotes:
      - "once you start submitting evidence to Google via the appeals process, they give you a 60-minute time window"
      - "A business licence that displays the same name and address as the suspended listing"
      - "You’ll only have one chance to resubmit"
      - "You might hear back in a few days, or it might take as much as six weeks"
      - "trying to make too many changes at once can automatically trigger a suspension"
      - "Look at the “Decision” column for your hint."
      - "Update your other digital assets before making changes to the core contact fields of your GBP."
  - url: https://whitespark.ca/local-search-ranking-factors/
    quotes:
      - "1 Address is a PO Box, UPS Mail Store, Virtual Office, or Other False Address"
      - "2 Association of GBP with a Suspended Google User Account"
      - "3 Reports of Violations on your GBP"
      - "4 Association of GBP with Other Suspended Listings"
      - "Keyword Stuffing in GBP Business Name"
      - "3 Presence of Other Profiles in the Same Category at the Same Address (The Filter)"
  - url: https://developers.google.com/my-business/reference/businessinformation/rest/v1/accounts.locations
    quotes:
      - "phone numbers, website URLs, service/product information, location/address"
      - "PO boxes or mailboxes located at remote locations are not acceptable"
      - "Don't include marketing taglines, store codes, special characters"
      - "Offers service only in the surrounding area (not at the business address)."
  - url: https://www.vendasta.com/markdown/blog/merge-google-business-listings.md
    quotes:
      - "reviews from both profiles are combined in a merge while replies to reviews may be lost"
      - "a profile Google treats as a duplicate won't show on Google Search or Maps"
      - "Don't create a new profile for a move; update the address"
      - "can take up to 30 days"
      - "Google's current page says 3 days"
  - url: https://whitespark.ca/guides/can-your-business-be-on-google-a-guide-to-gbp-eligibility-by-business-type/
    quotes:
      - "Google then wants your address to be hidden on your listing"
      - "Do not attempt to use virtual offices or P.O. boxes as they are forbidden by Google’s guidelines."
  - url: https://developers.google.com/my-business/content/qanda/change-log
    quotes:
      - "The My Business Q&A API was discontinued on November 3, 2025."
  - url: https://www.brightlocal.com/research/google-local-algorithm/
    quotes:
      - "Google Business Profile (GBP) (formerly Google My Business)"
---

First find out which problem you have. Google's API for the service separates four reasons why a profile does not control its listing, and each has its own way out:[^1]

| State | What it means | What to do |
|---|---|---|
| Needs verification | You have not proved that you run the business | Start or finish verification |
| Under review | Google is checking quality | Wait |
| Duplicate | Another profile in good standing covers this place | Use that one, or request access to it |
| Breaks the guidelines | Suspended or disabled | Fix the cause, then appeal |

Google Business Profile is the current name of Google My Business.[^8] This page leans on Google's developer documentation and on guides from two companies that sell local marketing services, Whitespark and Vendasta. Where they report what Google's help pages say, the text says so.

## Recover a suspended profile

Do not create a new profile to get round it. That adds a duplicate to the problem. Whitespark's guide sets out this order:[^2]

1. **Find the cause.** Open Google's appeals tool with an account that owns or manages the profile. Its "Decision" column gives a hint at the rule involved.
2. **Fix it** before you appeal.
3. **Collect proof first.** Have a business license and utility bills that show exactly the name and address on the profile. Once you begin to submit evidence you have 60 minutes.
4. **Submit, then leave the profile alone.** An answer can take a few days or as long as six weeks.
5. **If refused, ask for the additional review.** You get only one, so add evidence the first appeal lacked.

## What gets profiles suspended

The specialists in Whitespark's 2026 survey rate a false address as the biggest risk: a PO box, a mail store or a virtual office. Next come a link to a suspended Google account, reports of violations, and a link to other suspended listings.[^3] Remove former staff and old agencies from the profile's users for that reason.

Three rules are easy to break without meaning to:

- **The name** must be the real one, without taglines, services, phone numbers or place names added.[^4]
- **The address** must be real. PO boxes and distant mailboxes are not accepted.[^4]
- **A business that only visits customers**, such as a plumber working from home, should hide its address and set a service area.[^6]

## Edit without setting off a check

Changing many fields at once can trigger a suspension. So can one change that disagrees with everything else online, such as a new phone number that your website does not show yet. Update the website and main directories first, then the profile, one sensitive field at a time.[^2]

An edit that seems stuck may just be in review. Google says most take up to 10 minutes but some take up to 30 days, according to Vendasta's reading of the help pages.[^5]

## Merge or remove a duplicate

Vendasta's guide, which cites Google's help pages, says a location gets one profile and that one Google treats as a duplicate does not show in Search or Maps. It describes the choices:[^5]

- **Same business, same address:** claim both, then ask Business Profile support to merge them and name the one to keep. Reviews are combined, but your replies may be lost, so copy them first.
- **Someone else owns the other one:** request access. The current owner has 3 days to respond.
- **You moved:** change the address on the existing profile. Do not open a second one.

## Verified, but missing from the map

Search for the exact business name. If the profile appears, it is live and the issue is ranking, which [local search](doc:concepts/seo/local-seo-gmb-optimization) covers. One cause is easy to miss: another profile in the same category at the same address. Survey respondents rank that filter third among negative factors,[^3] and it affects shared offices and practices where each practitioner has a profile.

## Tools that stopped working

Software that posted or answered customer questions through Google's Q&A API lost that ability on November 3, 2025.[^7]
