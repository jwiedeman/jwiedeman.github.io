---
title: "VPPA (video)"
group: "Privacy: United States"
order: 17
terms: ["VPPA"]
summary: "Why a tracking pixel on a page with video can cost $2,500 per person, what the Supreme Court decided in December 2026, and what valid consent looks like."
status: proven
checked: 2026-12-22
recheck: 2027-03-31
sources:
  - url: https://www.law.cornell.edu/uscode/text/18/2710
    quotes:
      - "A video tape service provider who knowingly discloses, to any person, personally identifiable information concerning any consumer of such provider shall be liable"
      - "rental, sale, or delivery of prerecorded video cassette tapes or similar audio visual materials"
      - "information which identifies a person as having requested or obtained specific video materials or services"
      - "actual damages but not less than liquidated damages in an amount of $2,500"
      - "within 2 years from the date of the act complained of or the date of discovery"
      - "is in a form distinct and separate from any form setting forth other legal or financial obligations of the consumer"
      - "is given in advance for a set period of time, not to exceed 2 years or until consent is withdrawn by the consumer, whichever is sooner"
      - "for the consumer to withdraw on a case-by-case basis or to withdraw from ongoing disclosures, at the consumer's election"
      - "only debt collection activities, order fulfillment, request processing, and the transfer of ownership"
      - "no later than one year from the date the information is no longer necessary for the purpose for which it was collected"
      - "reasonable attorneys' fees and other litigation costs reasonably incurred"
      - "punitive damages"
  - url: https://www.supremecourt.gov/opinions/26pdf/25-459_new_o7jp.pdf
    quotes:
      - "Argued October 14, 2026-Decided December 9, 2026"
      - "the statute does not require that the good or service be a video good or service"
      - "if a user has logged into Facebook and then opens a video on 247Sports using the same browser, the Meta pixel enables Facebook to identify the user and what he is watching"
      - "Resolving the parties' dispute in this Court does not answer all the questions in this case."
      - "Paramount pressed other defenses before the district court that have yet to be addressed"
      - "offering short video clips over the internet is not \"similar\""
      - "delivered the opinion for a unanimous Court"
  - url: https://scotusblog.com/2026/12/supreme-court-allows-suit-over-data-sharing-based-on-decades-old-video-privacy-law-to-proceed/
    quotes:
      - "by restricting the data it discloses or by securing consent before sharing a consumer's personally identifiable information"
  - url: https://www.mofo.com/resources/insights/250910-recent-developments-in-vppa-litigation
    quotes:
      - "the \"reasonable foreseeability\" standard (adopted by the First Circuit) and the \"ordinary person\" standard (adopted by the Third and Ninth Circuits)"
      - "the Second Circuit became the third circuit and most recent circuit court to adopt the \"ordinary person\" standard"
      - "Solomon effectively shut the door for Pixel-based VPPA claims."
      - "district courts in the Ninth Circuit have recognized that VPPA claims based on pixel-tracking technology still may survive a motion to dismiss"
---

The Video Privacy Protection Act (18 U.S.C. § 2710) was written in 1988 for video rental shops. Today it is used against websites that show video and run an advertising pixel on the same page. A site that knowingly tells anyone else which specific videos an identifiable customer watched can owe that person at least $2,500, plus attorneys' fees and possibly punitive damages. People can sue for two years after the act or its discovery.[^1]

## How a pixel gets a site sued

The usual claim has four parts:[^1]

1. **The site is a "video tape service provider."** That means a business engaged in renting, selling or delivering video tapes "or similar audio visual materials".
2. **The visitor is a "consumer"**: a renter, purchaser or subscriber of the provider's goods or services.
3. **The site disclosed personally identifiable information**, meaning information that identifies the person as having requested or obtained specific video.
4. **It did so knowingly**, without valid consent.

The Meta Pixel is the common example. If a visitor is logged in to Facebook in the same browser, the pixel can let Facebook identify both the person and the video, as the complaint against Paramount's 247Sports site describes.[^2]

## What the Supreme Court settled in 2026

In *Salazar v. Paramount Global*, decided unanimously on December 9, 2026, the Court held that a person who subscribes to anything the provider offers is a "consumer". It does not have to be video.[^2] Michael Salazar had only signed up for an email newsletter. A site with video plus accounts, a shop or a newsletter should now assume that everyone who signed up or bought something may count as a consumer.

The Court left other defenses open.[^2] Two matter most:

- **Is the site a video provider at all?** Paramount argues that short web clips are not "similar" to video tapes. The lower courts have yet to address that.[^2]
- **Does pixel data identify a person?** Appeals courts differ, as the law firm Morrison Foerster summarized in September 2025. The First Circuit asks whether it was reasonably foreseeable that the data would reveal what someone watched. The Second, Third and Ninth ask whether an ordinary person could tell. The Second Circuit has said its version "effectively shut the door" on pixel claims, while district courts in the Ninth have let some proceed.[^4]

The outcome therefore depends partly on where the suit is filed, which a website cannot control.

## Ways to comply

The Court itself named two: restrict the data disclosed, or get consent first.[^3]

**Restrict the data.** This is the safer option. Keep advertising pixels off pages with video, or stop them sending the video's title, ID or a URL that names it. Check the tags that load automatically with [embedded players and other third-party scripts](doc:concepts/consent-and-privacy/third-party-scripts), not only the ones you added.

**Get consent.** The statute's test is stricter than most cookie banners. Consent must be:[^1]

- informed and written, which can be done online
- in a form separate from any other legal or financial terms, so a clause in the terms of service does not work
- given at the time, or in advance for no more than two years
- easy to withdraw, either case by case or for all future disclosures, with that choice offered clearly

The exception for the "ordinary course of business" is narrow. It covers only debt collection, order fulfillment, request processing and transfer of ownership.[^1] Advertising is not on the list.

Viewing records that identify people must also be destroyed as soon as practicable, and within one year of no longer being needed for the purpose they were collected for (§ 2710(e)).[^1] Set the [retention period](doc:concepts/consent-and-privacy/data-retention) in video analytics to match.
