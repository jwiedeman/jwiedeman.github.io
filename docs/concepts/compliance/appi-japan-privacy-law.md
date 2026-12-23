---
title: "APPI (Japan)"
group: "Privacy: rest of the world"
order: 4
terms: ["APPI"]
summary: "What Japan's privacy law asks of a website: no banner by default, but consent before personal data goes to a third party or abroad, and a separate rule for tags."
status: proven
checked: 2026-12-22
recheck: 2027-01-17
sources:
  - url: https://laws.e-gov.go.jp/api/1/lawdata/415AC0000000057
    quotes:
      - "国内にある者に対する物品又は役務の提供に関連して"
      - "外国において取り扱う場合についても、適用する。"
      - "個人情報、仮名加工情報及び匿名加工情報のいずれにも該当しないものをいう。"
      - "他の情報と容易に照合することができ、それにより特定の個人を識別することができることとなるものを含む。"
      - "速やかに、その利用目的を、本人に通知し、又は公表しなければならない。"
      - "あらかじめ本人の同意を得ないで、要配慮個人情報を取得してはならない。"
      - "あらかじめ本人の同意を得ないで、個人データを第三者に提供してはならない。"
      - "あらかじめ外国にある第三者への提供を認める旨の本人の同意を得なければならない。"
      - "我が国と同等の水準にあると認められる個人情報の保護に関する制度を有している外国"
      - "基準に適合する体制を整備している者を除く。"
      - "本人が識別される個人データとして取得することを認める旨の当該本人の同意が得られていること。"
      - "当該違反行為をした者は、一年以下の拘禁刑又は百万円以下の罰金に処する。"
      - "第百七十八条及び第百七十九条</Sentence>"
      - "不正な利益を図る目的で提供し、又は盗用したときは、一年以下の拘禁刑又は五十万円以下の罰金に処する。"
      - "<Sentence Num=\"1\" WritingMode=\"vertical\">一億円以下の罰金刑"
      - "本人の人種、信条、社会的身分、病歴、犯罪の経歴"
  - url: https://www.aoshearman.com/en/insights/ao-shearman-on-data/amendments-to-the-act-on-the-protection-of-personal-information-promulgated
    quotes:
      - "consent is not generally required for the collection and use of personal information"
      - "The APPI does not have a “legitimate interests” basis"
      - "On July 17, 2026, Japan promulgated Act No. 56 of 2026"
      - "criminal penalties applied only where a company continued to breach after receiving a PPC order"
      - "The surcharge amount corresponds to the money or other consideration received"
      - "breach of the third-party provision restrictions under Article 27(1)"
      - "legal representative of an individual under 16 (Article 40-2)"
      - "commence on January 17, 2027"
      - "no later than July 17, 2028"
  - url: https://www.iapp.org/news/a/japan-to-enact-external-data-transmission-rule-of-amended-telecommunications-business-act
    quotes:
      - "website browsing history collected through cookies and other online identifiers"
      - "it does not require covered businesses to obtain the user consent"
      - "Services offering various types of information, including news, weather forecasts, videos, maps, transfer guides and job searches."
      - "or sells its own products on its retail website"
      - "therefore not subject to the rule"
      - "online shopping malls"
      - "The purpose for which the user information is to be transmitted."
  - url: https://www.nishimura.com/sites/default/files/newsletters/file/data_protection_230512_en.pdf
    quotes:
      - "will become effective on June 16, 2023"
      - "online search services"
  - url: https://laws.e-gov.go.jp/api/1/lawdata/359AC0000000086
    quotes:
      - "当該利用者に関する情報の内容、当該情報の送信先となる電気通信設備その他の総務省令で定める事項を当該利用者に通知し、又は当該利用者が容易に知り得る状態に置かなければならない。"
      - "当該利用者の電気通信設備に送信した識別符号"
      - "送信されることについて当該利用者が同意している情報"
  - url: https://laws.e-gov.go.jp/api/1/lawdata/428M60020000003
    quotes:
      - "不正の目的をもって行われたおそれがある"
      - "個人データに係る本人の数が千人を超える漏えい等が発生し"
      - "当該事態を知った日から三十日以内"
      - "である場合にあっては、六十日以内）に"
      - "要配慮個人情報が含まれる個人データ"
      - "不正に利用されることにより財産的被害が生じるおそれがある個人データの漏えい等"
      - "に定める事態を知った後、速やかに"
---

The Act on the Protection of Personal Information (APPI, Act No. 57 of 2003) reaches companies abroad that handle personal information about people in Japan in connection with offering them goods or services (Article 171).[^1] The regulator is the Personal Information Protection Commission (PPC). This page uses the current Japanese text published by the government's e-Gov service, and the paraphrases are ours.

## Collection needs a stated purpose, not consent

Consent is not generally required to collect and use personal information.[^2] You must publish the purpose of use, or tell the person promptly (Article 21). Consent is needed before you collect sensitive information, such as medical history (Article 20).[^1]

The strict part is passing data on. Personal data may not go to a third party without prior consent, apart from listed exceptions (Article 27).[^1] There is no "legitimate interests" basis like the one in the [GDPR](doc:concepts/compliance/gdpr) to fall back on.[^2] A vendor basis that works in Europe therefore has to be checked again for Japan.

## Cookie data sits in its own category

Information about a person that does not identify them is "personal-related information" (Article 2(7)).[^1] Browsing history collected through cookies is the usual example.[^3] If you can easily match it with other information you hold and so identify someone, it is ordinary personal information.[^1]

Article 31 covers the handover. If you expect the recipient to turn cookie data into personal data, for example by matching it to its own accounts, you must first confirm that the person agreed to that.[^1] An advertising pixel feeding a platform where the visitor is logged in is the case to look at.

## The rule that covers tags is in another law

Since 16 June 2023 the Telecommunications Business Act has had an "external transmission" rule.[^4] It asks for notice rather than consent.[^3] Before a page makes the visitor's device send information to someone else, a covered service must tell the visitor what is sent and to whom, or make that easy to find (Article 27-12).[^5] The purpose has to be stated too.[^3] Data the visitor agreed to send is exempt, and so is an ID that the service set itself and that comes back only to the service, such as a first-party cookie.[^5]

Who is covered depends on the service. Search services are in.[^4] Per an article the IAPP published shortly before the rule began, so are news and other information sites, social media and online malls. A company that only presents itself or sells its own products on its own site is out.[^3] A retailer that adds a magazine or a marketplace should check again.

## Sending data abroad

A transfer to a third party outside Japan needs consent to that transfer, unless the country is on the PPC's list of equivalent countries or the recipient has a system that meets the PPC's standard (Article 28).[^1]

## Breaches

A leak must be reported to the PPC if it involves sensitive data, a risk of financial loss, a suspected malicious act, or more than 1,000 people. The first report is due promptly. The full one follows within 30 days, or 60 if a malicious act is suspected (Enforcement Rules, Articles 7 and 8).[^6]

## Penalties, and what changes next

Today the PPC cannot fine a company directly. For most breaches, punishment follows only if a company ignores its order.[^2] Ignoring an order carries up to one year in prison or a ¥1 million fine for the person responsible, and up to ¥100 million for the company. Selling or stealing a customer database for gain is a crime in itself (Articles 178, 179 and 184).[^1]

An amending act promulgated on 17 July 2026 changes this, according to the law firm A&O Shearman:[^2]

- The PPC will be able to order a surcharge matched to the money gained from certain violations, including unlawful provision to third parties.
- Where consent or notice is needed for someone under 16, it must in principle go through their legal representative.
- Tougher criminal penalties start on 17 January 2027. The rest, including the surcharge, starts on a date still to be set, no later than 17 July 2028.
