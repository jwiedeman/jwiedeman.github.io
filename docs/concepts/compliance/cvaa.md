---
title: "CVAA"
group: "Accessibility"
order: 6
terms: ["CVAA"]
summary: "The US law behind captions on TV shows posted online and accessible messaging and video calls: who it covers, what it asks and what is about to change."
status: proven
checked: 2026-12-22
recheck: 2027-01-12
sources:
  - url: https://www.fcc.gov/consumers/guides/captioning-internet-video-programming
    quotes:
      - "The Internet closed captioning rules only apply if the video programming was shown on TV in the U.S. with captions."
      - "At this time, the video clips rules do not apply to third party websites or apps."
      - "are not required to be captioned, unless they were shown on TV with captions"
      - "Movies shown on the Internet are not required to be captioned unless they have been previously shown on TV with captions."
  - url: https://www.law.cornell.edu/cfr/text/47/79.4
    quotes:
      - "All nonexempt full-length video programming delivered using Internet protocol must be provided with closed captions if the programming is published or exhibited on television in the United States with captions"
      - "Such programming must be captioned within 15 days after the date it is shown on television with captions on or after March 30, 2016."
      - "Closed captions must be provided for video clips of live programming within 12 hours"
      - "Closed captions must be provided for video clips of near-live programming within eight hours"
      - "with at least the same quality as the television captions provided for the same programming"
      - "A video programming distributor or provider that provides applications, plug-ins, or devices in order to deliver video programming must comply with the requirements of § 79.103(c) and (d)."
      - "where the video clip contains a single excerpt of a captioned television program"
      - "Make contact information available to end users for the receipt and handling of written closed captioning complaints"
      - "shall not apply to video clips added to the video programming distributor's or provider's library before"
  - url: https://www.law.cornell.edu/uscode/text/47/617
    quotes:
      - "a provider of advanced communications services shall ensure that such services offered by such provider in or affecting interstate commerce are accessible to and usable by individuals with disabilities, unless the requirements of this subsection are not achievable"
      - "means with reasonable effort or expense, as determined by the Commission"
      - "not mandate technical standards"
      - "customized equipment or services that are not offered directly to the public"
  - url: https://www.law.cornell.edu/cfr/text/47/14.10
    quotes:
      - "provides real-time or near real-time non-voice messages in text form between individuals over communications networks"
      - "Interoperable video conferencing service, as that term is defined in paragraph (m) of this section"
      - "Non-interconnected VoIP service, as that term is defined in paragraph (q) of this section"
  - url: https://www.dwt.com/blogs/broadband-advisor/2026/11/fcc-proposes-accessibility-rule-changes-cvaa-nprm
    quotes:
      - "Platforms that offer two-way, person-to-person communication through direct messages, video chats, or similar features must make that communication accessible."
  - url: https://www.law.cornell.edu/cfr/text/47/14.21
    quotes:
      - "beginning January 12, 2027, provide at least one mode with captions that accurately and synchronously display the spoken communications in a video conference"
      - "Enable the use of sign language interpretation provided by third parties"
      - "can alter the size, font, and on-screen location of captions"
  - url: https://www.fcc.gov/acs
    quotes:
      - "submit recordkeeping compliance certifications and contact information to the FCC annually by April 1"
      - "Public Law 111-260 signed by President Barack Obama on October 8, 2010."
  - url: https://www.law.cornell.edu/cfr/text/47/14.31
    quotes:
      - "for a two year period from the date a product ceases to be manufactured or a service ceases to be offered"
  - url: https://www.law.cornell.edu/cfr/text/47/1.80
    quotes:
      - "not more than $144,329 for each violation or each day of a continuing violation, except that the amount assessed for any continuing violation shall not exceed a total of $1,443,275"
  - url: https://www.law.cornell.edu/uscode/text/47/618
    quotes:
      - "within 180 days after the date on which such complaint was filed with the Commission, issue an order concluding the investigation"
  - url: https://www.law.cornell.edu/uscode/text/47/613
    quotes:
      - "Nothing in this section shall be construed to authorize any private right of action"
  - url: https://www.govinfo.gov/content/pkg/FR-2026-12-11/html/2026-25281.htm
    quotes:
      - "Comments are due January 11, 2027, and reply comments are due on or before February 9, 2027."
---

The Twenty-First Century Communications and Video Accessibility Act of 2010[^7] matters to a website in two cases: you put video online that was shown on US television, or you run messaging, voice or video calls between people. Most business websites do neither. Their video captions are a matter for the [ADA](doc:concepts/compliance/ada) and [WCAG](doc:concepts/compliance/wcag-accessibility) instead.

## Video that was on television

The captioning rule follows the broadcast. If a program was shown on US television with captions, it needs captions online. Video that was never on television, including a film or a customer's own clip, is outside the rule.[^1]

The details are in 47 CFR 79.4:[^2]

| Content | Captions due |
|---|---|
| A full program posted after it aired with captions | When you post it |
| A full program already in your library when it airs with captions | Within 15 days of airing |
| Clip of a prerecorded program | When you post it |
| Clip of a live program | Within 12 hours after the broadcast ends |
| Clip of a near-live program | Within 8 hours after the broadcast ends |

The program's owner must supply captions at least as good as the ones on television, and the site that shows it must keep that quality and publish contact details for caption complaints. If you deliver video through your own app or plug-in, it must also meet the caption display rules in 47 CFR 79.103(c) and (d).[^2] The clip rule reaches the broadcaster's own site and apps, not clips on third-party sites.[^1] Clips that were in your library before the program aired with captions are also exempt.[^2]

For how to add captions, see [video captions](doc:concepts/accessibility/video-captions).

## Messaging, voice and video calls

The law calls these "advanced communications services". They include internet calling, video conferencing and text messages between individuals in real time or close to it.[^4] Direct messages and video chat inside a social platform count, according to the law firm Davis Wright Tremaine.[^5]

Providers must make the service accessible unless that is not "achievable", meaning possible with reasonable effort or expense. The law bars the FCC from imposing technical standards, so there is no WCAG level to meet here. Customized services that are not offered directly to the public are exempt.[^3]

From January 12, 2027, video conferencing services must also:[^6]

- show accurate captions in step with the speech
- let users connect sign language interpreters from third parties
- let users change the size, font and position of captions

Covered companies keep records of their accessibility work until two years after a product ends,[^8] and certify those records to the FCC by April 1 each year.[^7]

## Enforcement

Complaints go to the FCC, which has 180 days to finish investigating an informal complaint about a communications service.[^10] The fine for these services and equipment is up to $144,329 for each violation or day, capped at $1,443,275 for a continuing one.[^9] Viewers cannot sue over missing captions under the captioning section.[^11]

## Changes under way

In December 2026 the FCC published a proposal to update the communications rules (47 CFR Parts 6, 7 and 14). Comments close on January 11, 2027.[^12] It does not touch the captioning rule, which is in Part 79.
