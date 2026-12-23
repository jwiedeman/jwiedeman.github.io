---
title: "LGPD (Brazil)"
group: "Privacy: rest of the world"
order: 1
terms: ["LGPD"]
summary: "When Brazil's data protection law covers a website, which cookies need consent, and the deadlines and fines that differ from the GDPR."
status: proven
checked: 2026-12-22
sources:
  - url: https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html
    quotes:
      - "independentemente do meio, do país de sua sede ou do país onde estejam localizados os dados"
      - "a oferta ou o fornecimento de bens ou serviços ou o tratamento de dados de indivíduos localizados no território nacional"
      - "os dados pessoais objeto do tratamento tenham sido coletados no território nacional"
      - "quando necessário para atender aos interesses legítimos do controlador ou de terceiro"
      - "para a proteção do crédito"
      - "Cabe ao controlador o ônus da prova de que o consentimento foi obtido"
      - "as autorizações genéricas para o tratamento de dados pessoais serão nulas"
      - "por procedimento gratuito e facilitado"
      - "fornecida no prazo de até 15 (quinze) dias"
      - "O controlador deverá indicar encarregado pelo tratamento de dados pessoais."
      - "preferencialmente no sítio eletrônico do controlador"
      - "dado por pelo menos um dos pais ou pelo responsável legal"
      - "para países ou organismos internacionais que proporcionem grau de proteção de dados pessoais adequado"
      - "cláusulas-padrão contratuais"
      - "multa simples, de até 2% (dois por cento) do faturamento da pessoa jurídica de direito privado, grupo ou conglomerado no Brasil"
      - "50.000.000,00 (cinquenta milhões de reais) por infração"
      - "proibição parcial ou total do exercício de atividades relacionadas a tratamento de dados"
      - "dano patrimonial, moral, individual ou coletivo"
      - "Fica criada a Agência Nacional de Proteção de Dados (ANPD), autarquia de natureza especial"
      - "e com redação dada pela Medida Provisória nº 1.317, de 17/9/2025, convertida na Lei nº 15.352, de 25/2/2026"
  - url: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf/@@display-file/file
    quotes:
      - "A utilização de cookies para fins de medição de audiência (cookies analíticos ou de medição) pode ser amparada na hipótese legal do legítimo interesse em determinados contextos"
      - "com base em dados agregados e sem a combinação com outros mecanismos de rastreamento ou sem a formação de perfis de usuários"
      - "o consentimento pode ser considerado uma hipótese legal mais apropriada para o uso de cookies de publicidade"
      - "não é recomendável a utilização de banners de cookies com opções de autorização pré-selecionadas"
      - "Dificultar a visualização ou compreensão dos botões de rejeitar cookies ou de configurar cookies, e conferir maior destaque apenas ao botão de aceite"
  - url: https://sintse.tse.jus.br/documentos/2024/Abr/26/diario-oficial-da-uniao-secao-1/autoridade-nacional-de-protecao-de-dados-resolucao-no-15-de-24-de-abril-de-2024-aprova-o-regulamento
    quotes:
      - "A comunicação de incidente de segurança à ANPD deverá ser realizada pelo controlador no prazo de três dias úteis"
      - "A comunicação de incidente de segurança ao titular deverá ser realizada pelo controlador no prazo de três dias úteis"
      - "são contados em dobro para os agentes de pequeno porte"
      - "incidente de segurança que possa acarretar risco ou dano relevante aos titulares"
  - url: https://www.normasbrasil.com.br/norma/resolucao-2-2022_426801.html
    quotes:
      - "obrigados a indicar o encarregado pelo tratamento de dados pessoais exigido no art. 41 da LGPD"
      - "realizem tratamento de alto risco para os titulares"
      - "aufiram receita bruta superior ao limite estabelecido"
      - "deve disponibilizar um canal de comunica"
  - url: https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/international-affairs
    quotes:
      - "To date, the European Union has been considered an adequate international body by ANPD's Board of Directors through the publication of Resolution No. 32/2026."
      - "Adequacy decisions issued by other countries are not valid for Brazil."
      - "To date, there have been no decisions by ANPD's Board of Directors on specific contractual clauses, equivalent standard clauses or binding corporate rules."
      - "Resolution CD/ANPD No. 19/2024 is the International Data Transfer Regulation"
  - url: https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-divulga-enunciado-sobre-o-tratamento-de-dados-pessoais-de-criancas-e-adolescentes
    quotes:
      - "o tratamento de dados pessoais de crianças e adolescentes pode ser realizado com base nas hipóteses legais previstas na LGPD"
      - "o melhor interesse da criança e do adolescente deve prevalecer"
---

The Lei Geral de Proteção de Dados (Law 13.709/2018) resembles the [GDPR](doc:concepts/compliance/gdpr), but its deadlines, fines and transfer list are its own. The regulator is the ANPD, whose current form comes from a 2025 provisional measure made permanent by Law 15.352 of February 2026.[^1] This page uses the consolidated Portuguese text published by the Chamber of Deputies; the paraphrases are ours.

## When a foreign site is covered

It does not matter where the company or the servers are. The law applies if you offer goods or services to people in Brazil, process data about people located there, or collected the data there (Article 3).[^1] The second test is wider than it looks: an analytics tag recording visitors in Brazil processes data about people in Brazil, even if you sell them nothing.

## Which cookies need consent

Article 7 lists ten legal bases. Consent is one, legitimate interests another, and one has no counterpart in the GDPR's list: protecting credit.[^1] The ANPD's cookie guide takes these positions:[^2]

| Cookies | ANPD's view |
|---|---|
| Audience measurement | Legitimate interests can work in some contexts, above all for aggregate statistics without profiles or links to other tracking |
| Advertising | Consent is generally the better basis |

So a plain analytics setup has more room here than under the French regulator's [reading of EU rules](doc:concepts/compliance/gdpr#pick-a-legal-basis-for-each-purpose), while a remarketing pixel does not. For the banner, the guide advises against pre-selected options and against giving prominence only to the accept button.[^2]

Where you rely on consent, you carry the burden of proof, blanket authorizations are void, and withdrawal must be free and easy (Article 8). For children's data, Article 14 asks for the specific consent of a parent or guardian.[^1] The ANPD reads it less strictly: since 2023 it has accepted the other legal bases too, provided the child's best interest prevails.[^6]

## Deadlines and duties

| Duty | Rule |
|---|---|
| Access request | A full answer within 15 days (Article 19)[^1] |
| Security incident | Tell the ANPD and the people affected within three business days, if it could cause them significant risk or harm. Small operators usually get twice as long[^3] |
| Data protection officer | Every controller names an *encarregado* and publishes the contact details, preferably on its website (Article 41)[^1] |

Small operators need not appoint an officer, but must then offer another contact channel. The relief is lost above a revenue limit or if the processing is high risk.[^4]

## Transfers out of Brazil

Article 33 allows transfers to places with adequate protection or under safeguards such as standard contractual clauses.[^1] The clauses are the ANPD's own, set by Resolution 19/2024. So far the ANPD has recognized only the European Union as adequate, and it has not approved any foreign clauses as equivalent. Other countries' adequacy decisions do not count in Brazil.[^5] A vendor contract that contains only the EU's clauses does not settle a transfer from Brazil to the United States.

## Fines

A fine can reach 2% of the group's revenue in Brazil, capped at R$50 million per violation. The ANPD can also ban the processing, partly or fully (Article 52). People can claim compensation for material and moral damage, individually or together (Article 42).[^1] For a foreign site with little Brazilian revenue, an order to stop processing may cost more than the fine.
