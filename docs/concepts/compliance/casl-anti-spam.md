---
title: "CASL (Canada)"
group: "Email, calls and content"
order: 2
terms: ["CASL"]
summary: "Canada's anti-spam law needs consent before a commercial email or text. What counts as consent, when it expires, and what the message must contain."
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/E-1.6.xml
    quotes:
      - "<Text>a telephone account; or</Text>"
      - "<Text>an instant messaging account;</Text>"
      - "It is prohibited to send or cause or permit to be sent to an electronic address a commercial electronic message unless"
      - "the person to whom the message is sent has consented to receiving it, whether the consent is express or implied; and"
      - "has as its purpose, or one of its purposes, to encourage participation in a commercial activity"
      - "An electronic message that contains a request for consent to send a message described in subsection (2) is also considered to be a commercial electronic message."
      - "only if a computer system located in Canada is used to send or access the electronic message."
      - "within the two-year period immediately before the day on which the message was sent, by the person to whom the message is sent from any of those other persons;"
      - "an inquiry or application, within the six-month period immediately before the day on which the message was sent"
      - "the period is considered to begin on the day that the subscription, account, loan or other relationship terminates"
      - "the publication is not accompanied by a statement that the person does not wish to receive unsolicited commercial electronic messages at the electronic address and the message is relevant to the person's business, role, functions or duties"
      - "facilitates, completes or confirms a commercial transaction that the person to whom the message is sent previously agreed to enter into"
      - "does not apply to a commercial electronic message that solely"
      - "is valid for a minimum of 60 days after the message has been sent."
      - "without delay, and in any event no later than 10 business days after the indication has been sent"
      - "has the onus of proving it."
      - "The maximum penalty for a violation is $1,000,000 in the case of an individual, and $10,000,000 in the case of any other person."
      - "is liable for the violation if they directed, authorized, assented to, acquiesced in or participated in the commission of the violation"
      - "A person must not be found to be liable for a violation if they establish that they exercised due diligence to prevent the commission of the violation."
      - "sections 47 to 51, 55, 68, subsection 89(2) and section 90 repealed before coming into force"
      - "[Repealed before coming into force, 2008, c. 20, s. 3]"
      - "lims:inforce-start-date='2026-01-01' lims:lastAmendedDate='2026-01-01' lims:fid='177404'"
      - "in the course of a commercial activity, install or cause to be installed a computer program on any other person's computer system"
      - "the person's conduct is such that it is reasonable to believe that they consent to the program's installation."
      - "<Text>a cookie,</Text>"
  - url: https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-2012-36.xml
    quotes:
      - "may be obtained orally or in writing and must be sought separately for each act"
      - "a statement indicating that the person whose consent is sought can withdraw their consent."
      - "the mailing address, and either a telephone number providing access to an agent or a voice messaging system, an email address or a web address of the person sending the message"
      - "must be able to be readily performed."
      - "that information may be posted on a page on the World Wide Web that is readily accessible"
  - url: https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/regulations/SOR-2013-221.xml
    quotes:
      - "if the organizations have a relationship and the message concerns the activities of the organization to which the message is sent;"
      - "that is sent in response to a request, inquiry or complaint or is otherwise solicited by the person to whom the message is sent;"
      - "reasonably believes the message will be accessed in a foreign state that is listed in the schedule and the message conforms to the law of the foreign state"
  - url: https://barrysookman.com/2012/10/16/crtc-issues-casl-canadas-anti-spam-law-guidelines-background-and-commentary/
    quotes:
      - "Consent under CASL cannot be obtained by using pre-checked boxes, even if the user must expressly consent to the information in the checked boxes."
      - "express consent cannot be obtained through opt-out consent mechanisms"
  - url: https://smtpedia.com/pizza-hut-canada-casl-undertaking-500000/
    quotes:
      - "Payment: CA$500,000 to the Receiver General for Canada"
      - "Alleged issues: no consent, missing unsubscribe mechanism, unsubscribe requests not processed"
      - "Undertaking dated: 1 October 2026"
      - "CASL undertakings published by the CRTC usually carry five or low six-figure payments."
---

Canada's anti-spam law, CASL, forbids sending a commercial email, text or instant message unless the person has consented and the message identifies you and can be unsubscribed from (section 6). Encouraging a purchase needs to be only one of the message's purposes. An email that merely asks for permission to send marketing is itself a commercial message, so you cannot email a cold list to ask for consent.[^1]

The law applies whenever a computer in Canada is used to send or open the message (section 12),[^1] so a sender abroad is covered when the reader is in Canada. It differs most from the US law, [CAN-SPAM](doc:concepts/compliance/can-spam), in needing consent first.

## Express consent

The Act puts no time limit on express consent; it lasts until the person withdraws it.[^1] A request for it must state:

- the purpose of the messages
- your business name, and the name of anyone you are asking for
- a mailing address, plus a phone number, email address or web address
- that consent can be withdrawn[^2]

It can be oral or written, and must be asked for separately from other consents.[^2] Leave the box unticked. The regulator, the CRTC, does not accept pre-checked boxes, according to its 2012 guidance as reproduced by the Canadian lawyer Barry Sookman.[^4]

You carry the burden of proving consent (section 13).[^1] Store the date, the page, the wording shown and the address for every signup.

## Implied consent and when it runs out

Consent is implied only in the cases the Act lists (section 10(9) to (14)). The main ones are:[^1]

| Situation | How long it lasts |
|---|---|
| The person bought something from you | Two years after the purchase |
| Subscription, account or loan | Two years after it ends |
| Inquiry or application | Six months |
| They published a business address with no "no spam" note, and the message concerns their work | The Act sets no period |

These clocks run per person, so the mailing tool needs the date of the last purchase or inquiry and a rule that removes people when it passes. Asking for express consent while the implied kind is still valid avoids the problem.

## What every message must contain

Include the sender's business name, the name of any business it is sent for, a mailing address, and a phone number, email address or web address. If there is no room, as in a text message, link to a page that has it all.[^2] The contact details and the unsubscribe link must work for at least 60 days. An unsubscribe request must take effect without delay, and within 10 business days at most, at no cost to the person.[^1]

## Messages with lighter rules

Receipts, requested quotes, warranty and safety notices, and factual notices about an ongoing subscription do not need consent, provided that is all they contain (section 6(6)). That exception covers consent only.[^1] Unlike in the US, a receipt still needs your identity and an unsubscribe link.

Some messages are outside section 6 altogether. They include replies to an inquiry, messages between organizations that have a relationship about the recipient's activities, and messages you reasonably expect to be opened in a listed foreign country whose own law they obey.[^3]

## Apps and other software

Section 8 separately requires express consent before you install a program on someone's computer in the course of business. Cookies, HTML and JavaScript count as consented to when the person's conduct makes that a reasonable belief.[^1] This does not settle cookie consent under privacy law; see [PIPEDA](doc:concepts/compliance/pipeda).

## Penalties

The maximum is $1 million per violation for an individual and $10 million for a business (section 20). Officers and directors who authorized or accepted a violation can be liable themselves. Showing due diligence is a complete defense.[^1]

Agreed payments are usually far smaller, in the five or low six figures. The email news site SMTPedia reports that Pizza Hut's Canadian operator agreed on October 1, 2026 to pay $500,000 over alleged messages without consent, missing unsubscribe links and unsubscribe requests that were not processed.[^5]

Individuals cannot sue under the Act. A private right of action was written into it but never came into force, and the sections were repealed at the start of 2026.[^1] Older guides still describe it as postponed.
