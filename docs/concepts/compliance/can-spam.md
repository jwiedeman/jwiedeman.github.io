---
title: "CAN-SPAM"
group: "Email, calls and content"
order: 1
terms: ["CAN-SPAM"]
summary: "What US law requires in a marketing email, when a receipt or account notice counts as marketing, and who can sue."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business
    quotes:
      - "The law makes no exception for business-to-business email."
      - "Each separate email in violation of the CAN-SPAM Act is subject to penalties of up to $53,088"
      - "While you don't need to get members' consent to send them marketing emails, subscribers and members don't lose their ability to opt out"
      - "a post office box you've registered with the U.S. Postal Service"
      - "Both the company whose product is promoted in the message and the company that actually sends the message may be held legally responsible."
      - "it may not contain false or misleading routing information, but is otherwise exempt from most provisions of the CAN-SPAM Act"
      - "Make sure your spam filter doesn't block these opt-out requests."
      - "you may transfer the addresses to a company you've hired to help you comply with the CAN-SPAM Act"
  - url: https://www.law.cornell.edu/uscode/text/15/7704
    quotes:
      - "would be likely to mislead a recipient, acting reasonably under the circumstances, about a material fact regarding the contents or subject matter of the message"
      - "remains capable of receiving such messages or communications for no less than 30 days after the transmission of the original message"
      - "more than 10 business days after the receipt of such request"
      - "to sell, lease, exchange, or otherwise transfer or release the electronic mail address of the recipient"
      - "clear and conspicuous identification that the message is an advertisement or solicitation"
      - "does not apply to the transmission of a commercial electronic mail message if the recipient has given prior affirmative consent to receipt of the message"
      - "a valid physical postal address of the sender"
      - "if the list or menu includes an option under which the recipient may choose not to receive any commercial electronic mail messages from the sender"
      - "header information that is materially false or materially misleading"
  - url: https://www.law.cornell.edu/cfr/text/16/316.5
    quotes:
      - "provide any information other than the recipient's electronic mail address and opt-out preferences"
      - "sending a reply electronic mail message or visiting a single Internet Web page"
  - url: https://www.law.cornell.edu/cfr/text/16/316.3
    quotes:
      - "A recipient reasonably interpreting the subject line of the electronic mail message would likely conclude that the message contains the commercial advertisement or promotion"
      - "does not appear, in whole or in substantial part, at the beginning of the body of the message"
  - url: https://www.law.cornell.edu/uscode/text/15/7702
    quotes:
      - "to facilitate, complete, or confirm a commercial transaction that the recipient has previously agreed to enter into with the sender"
      - "to provide warranty information, product recall information, or safety or security information"
      - "directly related to an employment relationship or related benefit plan"
  - url: https://www.ftc.gov/system/files/ftc_gov/pdf/ftc-agency-financial-report-2026.pdf
    quotes:
      - "This adjustment was canceled for FY 2026 per OMB Memo M-26-11"
      - "Thus, the table below is the same as last year."
  - url: https://www.law.cornell.edu/uscode/text/15/7706
    quotes:
      - "this chapter shall be enforced by the Commission as if the violation of this chapter were an unfair or deceptive act or practice"
      - "may bring a civil action on behalf of the residents of the State"
      - "by up to $250"
      - "to an amount equal to not more than three times the amount otherwise available"
      - "the court determines that the defendant committed the violation willfully and knowingly"
      - "the actual monetary loss suffered by such residents"
      - "may not exceed $2,000,000"
      - "A provider of Internet access service adversely affected by a violation"
  - url: https://www.ftc.gov/news-events/news/press-releases/2024/08/ftc-takes-action-against-security-camera-firm-verkada-over-charges-it-failed-secure-videos-other
    quotes:
      - "August 30, 2024"
      - "failing to include the option to unsubscribe or opt-out, honor opt-out requests, and provide a physical postal address in the emails"
      - "Firm to pay $2.95 million for violating CAN-SPAM Act"
  - url: https://www.law.cornell.edu/uscode/text/15/7707
    quotes:
      - "except to the extent that any such statute, regulation, or rule prohibits falsity or deception in any portion of a commercial electronic mail message"
  - url: https://www.courts.wa.gov/opinions/pdf/1025921.pdf
    quotes:
      - "We conclude that the statute prohibits the use of any false or misleading information in the subject line of a commercial e-mail."
      - "false or misleading information regarding the duration of Old Navy's promotions"
  - url: https://app.leg.wa.gov/rcw/default.aspx?cite=19.190.020
    quotes:
      - "based on the person's actual knowledge or knowledge fairly implied on the basis of objective circumstances, contains false or misleading information in the subject line"
      - "This act applies to all causes of action commenced on or after June 11, 2026"
  - url: https://app.leg.wa.gov/rcw/default.aspx?cite=19.190.040
    quotes:
      - "are $100, or actual damages, whichever is greater"
  - url: https://www.insideprivacy.com/advertising-marketing/district-courts-appear-skeptical-of-can%E2%80%91spam-preemption-and-constitutional-challenges-to-cema/
    quotes:
      - "on March 23, 2026"
      - "Recent district court decisions, however, have largely rejected this argument as applied to CEMA claims challenging false or misleading subject lines."
---

CAN-SPAM is an opt-out law. You may send marketing email in the United States without asking first, but every message must be honest about who sent it and must let the person stop it. There is no exception for business-to-business email.[^1] Canada is the reverse and [needs consent first](doc:concepts/compliance/casl-anti-spam).

## What each marketing email needs

These come from 15 U.S.C. § 7704(a):[^2]

- **A true sender.** The From line, domain and routing information must not mislead.
- **A true subject line.** It must not mislead a reasonable reader about anything material in the message.
- **A label.** The message must be clearly identifiable as an advertisement, unless the person already agreed to receive it.
- **A postal address.** The FTC accepts a registered post office box.[^1]
- **A clear way to opt out** that keeps working for at least 30 days after the send.

## The opt-out

Stop within 10 business days of the request, and do not sell or pass on the address afterward, except to a company that helps you comply. A preference center is fine if one of its choices stops all marketing.[^1][^2]

You may ask for an email address and the person's preferences, and nothing else. Opting out must take no more than a reply or a visit to a single web page (16 CFR § 316.5).[^3] An unsubscribe link that leads to a login screen fails that test. If replies are your opt-out method, make sure the spam filter does not catch them.[^1]

Hiring an agency or an email platform does not move the duty. The company being promoted and the company that sends can both be held responsible.[^1] Copy opt-outs between every tool that sends for you.

## Receipts, notices and mixed messages

Transactional or relationship messages include order confirmations, warranty, recall and security notices, and messages about a job or its benefits.[^5] They need truthful routing information but are exempt from most of the other rules.[^1]

Adding a promotion can change that. A mixed message counts as marketing if the subject line reads like an advertisement, or if the transactional part is not mainly at the start of the body (16 CFR § 316.3).[^4] Put the order details first, keep the subject line about the order, and put any offer at the end. If in doubt, include the unsubscribe link.

## Penalties and who can sue

The FTC can seek up to $53,088 for each email.[^1] That is the 2025 figure. The 2026 inflation adjustment was canceled because a government shutdown left a gap in the price data, so the amount did not change.[^6]

The Act also lets two others sue (§ 7706). State attorneys general can claim their residents' actual losses or up to $250 per message, whichever is greater. The per-message amount is capped at $2 million for most violations, and a court can triple it if the violation was willful. Internet access providers harmed by the mail can sue too.[^7] Ordinary recipients are not on that list.

In August 2024 the FTC announced that the security camera company Verkada would pay $2.95 million. The complaint said that its marketing emails lacked an unsubscribe option and a postal address, and that it did not honor opt-outs.[^8]

## State law on subject lines

CAN-SPAM overrides state laws on commercial email, except where they prohibit falsity or deception.[^9] Washington State uses that gap, and there recipients can claim damages themselves.

In 2025 its Supreme Court held that the state's email law bars any false or misleading information in a subject line. The case, against Old Navy, was about how long promotions would last.[^10] "Last day" is a risk if the sale is extended tomorrow. The legislature then narrowed the law. For cases filed since June 11, 2026, the sender must have known, or reasonably should have known, that the line was misleading,[^11] and damages are $100 per message or actual loss, whichever is greater.[^12] Federal trial courts have mostly rejected the argument that CAN-SPAM blocks these claims, according to a March 2026 review by the law firm Covington.[^13]
