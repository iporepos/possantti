---
author: "Iporã Possantti"
title: "Uma taxa de drenagem para São Leopoldo"
date: 2023-03-31
featured_image: "https://photos.possantti.net/P003/saoleo.jpg"
gallery_src: "https://photos.possantti.net/P003/saoleo.jpg"
gallery_title: "Uma taxa de drenagem para São Leopoldo"
gallery_caption: "Cobrando de cada lote urbano pelo escoamento que ele produz, para financiar o plano de drenagem da cidade."
gallery_show: false
math: false
project_motivation: "Como estimar o papel de cada lote urbano na drenagem de uma cidade?"
project_title: "Plano Diretor de Drenagem Urbana de São Leopoldo: análise de sustentabilidade financeira (PDDrU-ASF)"
project_client: "Prefeitura Municipal de São Leopoldo | SEMAE"
project_intermediate: "IPH/UFRGS"
project_role: "Gerente da Análise de Sustentabilidade Financeira"
project_abstract: "Análise de sustentabilidade financeira do Plano Diretor de Drenagem Urbana (PDDrU) de São Leopoldo, cujas 71 ações vão de 2023 a 2036. Desenhamos uma taxa de drenagem cobrada sobre os 51.631 lotes urbanos da cidade: uma parcela básica igual para todos, uma parcela de proteção contra cheias e uma parcela progressiva que cresce com a área do lote e com um Índice de Externalidade Hidrológica construído a partir das edificações, da saturação topográfica e da cobertura vegetal, ponderado por modelagem hidrológica. Lotes de baixa renda são isentos das parcelas variáveis. Simulações de fluxo de caixa de quatro cenários de taxa mostraram quantas ações cada um consegue financiar no horizonte do plano."
project_domain: "Drenagem Urbana"
project_category: "Extensão Universitária"
project_tools: ["Python", "QGIS", "plans", "Sentinel-2", "Microsoft Building Footprints"]
project_team: ["Guilherme Fernandes Marques (coordenador, IPH/UFRGS)", "Joel Avruch Goldenfum (coordenador substituto, IPH/UFRGS)", "Juliana Andrade Campos (IPH/UFRGS)", "Fernando Todeschini (IPH/UFRGS)", "Júlia Daiello (IPH/UFRGS)", "Itzayana González Avila (IPH/UFRGS)", "Ana Paula Dalcin (IPH/UFRGS)"]
categories: ["projects"]
tags: ["stormwater", "urban drainage", "drainage tax", "financing", "hydrological externality", "PLANS"]
---

{{< project_header >}}

{{< img alt="Vista aérea de São Leopoldo: o Rio dos Sinos, barrento, com margens arborizadas e uma ponte, e a cidade adensada ao fundo." src="https://photos.possantti.net/P003/saoleo.jpg" width=100 caption="São Leopoldo e o Rio dos Sinos. A cidade depende de um sistema de drenagem eficiente e de recursos estáveis para manter os diques que a protegem das cheias." credit="Sindicato dos Servidores Públicos Municipais de São Leopoldo">}}

---

## Contexto

A lei de saneamento de 2007 tornou o manejo de águas pluviais urbanas um dos quatro pilares do saneamento básico, mas a maioria das cidades ainda financia a drenagem com o orçamento geral, onde ela disputa espaço com todas as outras prioridades. São Leopoldo, atravessada pelo Rio dos Sinos e protegida por um sistema de diques, acabava de receber o seu Plano Diretor de Drenagem Urbana (PDDrU), elaborado pelo IPH/UFRGS: 71 ações de operação, manutenção, recuperação e expansão dos sistemas de drenagem e de proteção contra cheias entre 2023 e 2036. Só a expansão foi estimada em cerca de R$700 milhões, enquanto a cidade gastou cerca de R$8,2 milhões com operação e manutenção da drenagem em 2020.

Um termo aditivo ao projeto perguntou como o plano poderia ser financiado. A equipe de pesquisa formulou o problema como a sustentabilidade financeira do serviço de drenagem, com a taxa como um instrumento dentro dela. O objetivo era mapear o leque de opções que mantêm o serviço solvente, para que prefeitura, gestores e moradores pudessem negociar sobre ele com os números à vista. Gerenciei essa análise de sustentabilidade financeira, do desenho da taxa às simulações de fluxo de caixa.

{{< img src="https://photos.possantti.net/P003/IMG-20230331-WA0038.jpg" width=100 caption="Equipe do IPH/UFRGS com o SEMAE e técnicos da prefeitura na reunião de entrega da análise de sustentabilidade financeira, São Leopoldo, março de 2023, com as ações do plano ordenadas na linha do tempo na tela. Sou o quarto a partir da direita." credit="GESPLA/UFRGS">}}

---

## Abordagem

### O que cada lote paga

A taxa combina três parcelas, seguindo o decreto federal que permite que a taxa de drenagem varie com a renda dos moradores e as características de cada lote. Uma parcela básica é dividida igualmente entre os 51.631 lotes do cadastro municipal. Uma parcela de proteção contra cheias financia o sistema de diques e também é dividida igualmente, exceto para os lotes de baixa renda. Uma parcela progressiva é proporcional à área do lote multiplicada pelo seu Índice de Externalidade Hidrológica, novamente com isenção para os lotes de baixa renda. A isenção veio da renda do Censo de 2010 por setor censitário: lotes em setores abaixo de um salário mínimo pagam apenas a parcela básica, o que abrangeu 630 lotes.

### O Índice de Externalidade Hidrológica

O Índice de Externalidade Hidrológica atribui a cada lote uma nota de 0 a 1 conforme o quanto de escoamento ele lança no sistema público de drenagem. Ele combina três indicadores, cada um ligado a um mecanismo de escoamento:

- **Área construída**, a partir do Microsoft Building Footprints, para o escoamento da chuva que não consegue infiltrar (escoamento Hortoniano).
- **Saturação topográfica**, a partir do HAND e do Índice Topográfico de Saturação, para o escoamento de solos já saturados (escoamento Dunneano).
- **Ausência de vegetação**, a partir do NDVI do Sentinel-2 em 10 m, para a chuva que as copas interceptariam.

{{< img src="https://images.possantti.net/story/P003/saoleo_lots_indicators.jpg" width=100 caption="Dos mapas da cidade aos lotes individuais: área construída (a), saturação topográfica (c) e vegetação pelo NDVI (e), cada indicador amostrado e normalizado dentro de cada lote do cadastro municipal (b, d, f)." credit="Iporã Possantti">}}

Os pesos entre os indicadores foram definidos por modelagem hidrológica. Simulei o balanço hídrico do município com o modelo PLANS (Possantti et al., 2023) e calculei a média de cada processo na área urbana: o escoamento Hortoniano chegou a 961 mm/ano, a evaporação no dossel a 296 mm/ano e o escoamento Dunneano a 106 mm/ano. As suas proporções definiram os pesos em 70% para a área construída, 22% para a vegetação e 8% para a saturação. Lotes com muitas edificações, pouca vegetação e em terrenos baixos recebem as notas mais altas.

{{< img src="https://images.possantti.net/story/P003/saoleo_weights.jpg" width=100 caption="Ponderação do Índice de Externalidade Hidrológica com o modelo PLANS: (a) cobertura urbana em São Leopoldo; (b) fluxo médio anual de cada processo na área urbana; (c–e) mapas do escoamento Hortoniano, do escoamento Dunneano e da evaporação no dossel. Os três fluxos definem os pesos em 70%, 8% e 22%." credit="Iporã Possantti">}}

### Quatro cenários de taxa

As simulações escalaram a parcela progressiva por uma taxa unitária *p*, testada em R$0,50, R$1, R$5 e R$10 por m². Esses valores arrecadam R$12,6, 19,7, 77 e 148,6 milhões por ano. Como todos os cenários usam o mesmo índice, o padrão espacial de quem paga mais se mantém; muda apenas a sua magnitude.

{{< img src="https://images.possantti.net/story/P003/saoleo_fee_scenarios.jpg" width=100 caption="Taxa anual por lote nos quatro cenários (a–d), com o total arrecadado no primeiro ano, a distribuição dos valores por lote (i) e o mapa dos valores na cidade (ii)." credit="IPH/UFRGS">}}

A arrecadação de cada cenário foi então confrontada com o cronograma de custos do plano, acrescentando as ações uma a uma na ordem de prioridade do plano. Cada conjunto de ações foi classificado como plenamente sustentável (o caixa nunca fica negativo), condicionalmente sustentável (o caixa falta em alguns anos, mas termina positivo em 2036) ou insustentável.

---

## Resultados

As taxas mais baixas financiam apenas as primeiras ações: 7 ações plenamente sustentáveis no cenário B. O cenário C financia 13 ações sem lacunas e 69 das 71 se a prefeitura conseguir atravessar alguns anos de caixa curto, e o cenário D financia o plano inteiro. A faixa entre os cenários B e C, de cerca de R$20 a 77 milhões por ano, ou R$382 a 1.491 por lote por ano em média, foi o espaço mais promissor para a negociação.

{{< img src="https://images.possantti.net/story/P003/saoleo_plan_sustainability.jpg" width=100 caption="Quais das 71 ações do plano cada cenário consegue financiar entre 2023 e 2036: plenamente sustentável (verde), condicionalmente sustentável, com lacunas de financiamento (amarelo), e insustentável (vermelho)." credit="IPH/UFRGS">}}

Os resultados foram apresentados à prefeitura em março de 2023, em três relatórios: um diagnóstico das ações e custos do plano, o método e as simulações. As simulações são exemplos realistas. O total a arrecadar, a parcela básica, o limiar de isenção social e o cronograma das ações são escolhas políticas, e o arcabouço foi feito para recalcular o resultado conforme essas escolhas mudam na negociação.

A abordagem foi depois consolidada num método hidro-financeiro integrado e publicada no Journal of Cleaner Production (Marques et al., 2024), que acopla o Índice de Externalidade Hidrológica e a taxa composta ao planejamento financeiro de longo prazo das ações de drenagem e de proteção contra cheias.

**Publicação:**

- <a href="https://drive.google.com/file/d/1MDY0RsITlZ82QgEQvh6Ljo0eKinta6US/view?usp=sharing" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Marques, Possantti, Dalcin, Daiello, González, Todeschini & Goldenfum (2024)](https://doi.org/10.1016/j.jclepro.2024.143364): *An integrated hydro-finance approach towards sustainable urban stormwater and flood control management.* Journal of Cleaner Production.

**Relatórios:**

- IPH/UFRGS (2023a): *Relatório de Resultados 01: diagnóstico do plano.* Relatório técnico, SEMAE São Leopoldo, fevereiro de 2023.
- IPH/UFRGS (2023b): *Relatório de Resultados 02: prospecção de fontes de recursos e proposta de modelo tarifário.* Relatório técnico, SEMAE São Leopoldo, fevereiro de 2023.
- IPH/UFRGS (2023c): *Relatório de Resultados 03: aplicação metodológica e simulações.* Relatório técnico, SEMAE São Leopoldo, fevereiro de 2023.

**Referência do método:**

- <a href="https://drive.google.com/file/d/1O8boxJ0-JGZn2xhDasqjsjtuho7n7K4j/view?usp=drive_link" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti et al. (2023)](https://doi.org/10.1016/j.jhydrol.2022.129003): *A comprehensive strategy for modeling watershed restoration priority areas under epistemic uncertainty: A case study in the Atlantic Forest, Brazil.* Journal of Hydrology.

{{< project_footer >}}
