---
author: "Iporã Possantti"
title: "Pagamento por serviços ambientais nas cabeceiras de Venâncio Aires"
date: 2024-04-22
featured_image: "https://photos.possantti.net/A006/pes-cover-1600.jpg"
gallery_src: "https://photos.possantti.net/A006/pes-cover-1600.jpg"
gallery_title: "Pagamento por serviços ambientais nas cabeceiras de Venâncio Aires"
gallery_caption: "Mapeando onde cada propriedade se encaixa no abastecimento de uma cidade, para um programa voluntário de pagamento."
gallery_show: false
math: false
project_motivation: "Qual o papel de cada propriedade rural na água que abastece uma cidade?"
project_title: "1º Programa de PSA da CORSAN no Rio Grande do Sul: projeto piloto na bacia do Arroio Castelhano"
project_client: "CORSAN"
project_intermediate: "UNISC"
project_role: "Consultor em Modelagem Hidrológica"
project_abstract: "Mapeamento e modelagem hidrológica para o primeiro programa de pagamento por serviços ambientais (PSA) da CORSAN no Rio Grande do Sul, um piloto voluntário com a UNISC no Arroio Grande, uma pequena cabeceira do arroio que abastece Venâncio Aires. Construí o diagnóstico hidroambiental da bacia e de cada imóvel rural, amostrando saturação, recarga, perda de solo e qualidade de habitat propriedade por propriedade, e produzi os croquis das áreas de proteção em escala de propriedade que cada produtor participante revisou antes de assinar o contrato."
project_domain: "Hidrologia"
project_category: "Consultoria"
project_tools: ["Python", "QGIS", "plans", "InVEST", "TOPMODEL"]
project_team: ["Marcelo Kronbauer (UNISC)", "Bruna Schuster", "Cássio Arend (UNISC)", "Samara Schreiber (UNISC)", "Bruno Deprá (UNISC)", "Liliani Cafruni (CORSAN)", "Márcia Correa (CORSAN)", "Leandro Avila (CORSAN)", "Elton Beuter (CORSAN)"]
tags: ["segurança hídrica", "serviços ecossistêmicos", "pagamento por serviços ambientais", "modelagem hidrológica", "soluções baseadas na natureza"]
---

{{< project_header >}}

{{< img alt="Lavouras em primeiro plano, casas esparsas e manchas de mata em encostas íngremes, com morros sumindo na distância." src="https://photos.possantti.net/A006/pes-cover-1600.jpg" width=100 caption="Propriedades rurais nas encostas íngremes da bacia do Arroio Grande, a montante de Venâncio Aires." credit="Iporã Possantti">}}

---

## Contexto

Venâncio Aires, uma cidade de cerca de 69 mil habitantes entre o Rio Pardo e Rio Taquari, capta a sua água no Arroio Castelhano. A montante, a paisagem é a borda íngreme da Serra: encostas fortes cortadas por pequenos arroios, ocupadas por pequenas propriedades, muitas delas plantando tabaco. Os processos hidrológicos que ocorrem nessas propriedades afetam diretamente a captação de água da cidade.

A CORSAN, a companhia de saneamento concessionária da cidade, buscou se proteger desses **riscos à qualidade e à quantidade da água** com o seu primeiro **programa de pagamento por serviços ambientais (PSA)** no Rio Grande do Sul. O piloto foi feito no Arroio Grande, um afluente de 13,8 km² do Castelhano, em parceria com a Universidade de Santa Cruz do Sul (UNISC). Marcelo Kronbauer e Bruna Schuster lideraram o trabalho com os produtores, construindo confiança na comunidade e trazendo cerca de 50 propriedades para a primeira etapa do programa.


---

## Abordagem

A minha parte foi a base técnica: mapeamento e análise hidrológica para entender o lugar de cada propriedade na bacia. O diagnóstico hidroambiental cobriu a bacia inteira e depois cada imóvel rural do Cadastro Ambiental Rural (CAR), combinando a mudança da cobertura do solo desde 1985, a qualidade de habitat com o InVEST, a perda de solo com a USLE-M e a recarga anual com o modelo PLANS, com os resultados hidrológicos vindos da minha pesquisa de doutorado na mesma bacia (Possantti et al., 2023).

O principal indicador hidrológico elencado foi o potencial de saturação do solo. Onde essa propensão é baixa, como encostas e platôs, é maior o potencial de infiltração e recarga do solo. Por isso, baixo potencial de saturação significa alta prioridade. O estudo de 2023 mapeou essas áreas com uma abordagem baseada no TOPMODEL que carrega a **incerteza epistêmica** ao longo da análise, de modo que os mapas mostram onde a saturação é provável com mais confiança, a partir de medidas topográficas como a altura sobre a drenagem mais próxima e o índice topográfico de umidade.

{{< img src="https://images.possantti.net/story/A006/pes_topography.jpg" width=100 caption="Análise topográfica da bacia do Arroio Grande: (i) modelo digital de elevação, (ii) altura sobre a drenagem mais próxima (HAND) e (iii) índice topográfico de umidade (TWI), a base para mapear o potencial de saturação do solo." credit="Iporã Possantti">}}

Cada indicador foi então amostrado dentro dos limites de cada propriedade, o que posicionou cada uma numa escala comum. O programa é voluntário, por isso esse ordenamento nunca decidiu quem poderia participar: as propriedades mais bem posicionadas não podiam ser obrigadas a aderir. O que ele fez foi mostrar onde cada propriedade participante se encaixa na paisagem hidrológica, e quais das suas áreas mais importam para a água a jusante.

{{< img src="https://images.possantti.net/story/A006/pes_farm_ranking.jpg" width=100 caption="Dos mapas da bacia às propriedades: perda anual de solo pela USLE-M (c) e recarga anual pelo modelo PLANS (d), cada uma mapeada na bacia (i) e média dentro de cada imóvel rural (ii), da alta (vermelho) à baixa (verde)." credit="Iporã Possantti">}}

Para as propriedades que aderiram, os mesmos dados alimentaram os Projetos Individuais da Propriedade (PIPs), gerados automaticamente a partir da base de dados em SIG. Cada propriedade recebeu uma ficha completa de inventário, com todos os indicadores do diagnóstico mapeados sobre o imóvel e um resumo das suas notas, da área de PSA e do pagamento, além de um croqui mais simples com o uso do solo e as áreas de proteção no entorno de nascentes, arroios e açudes. Os produtores revisaram e aprovaram o seu croqui antes de assinar o contrato.

{{< img src="https://images.possantti.net/story/A006/pes_inventory_sheet.jpg" width=100 caption="Ficha de inventário de uma propriedade participante, com o nome do produtor e o código do CAR removidos: (a) NDVI, (b) elevação, (c) índice topográfico de umidade, (d) uso do solo e (e) o seu histórico desde 1985, (f) qualidade de habitat pelo InVEST e (g) recarga anual pelo PLANS, ao lado de um resumo dos indicadores, da área de PSA e do pagamento da propriedade." credit="Iporã Possantti">}}

{{< img src="https://images.possantti.net/story/A006/pes_pip_example.jpg" width=70 align="center" caption="A versão do produtor para a mesma propriedade, com o nome removido: uso do solo, nascentes, arroios e as faixas de proteção propostas para o programa, pronta para revisão e assinatura." credit="Iporã Possantti">}}

---

## Resultados

O primeiro ano fechou em outubro de 2024 com **46,8 ha sob contrato** e cerca de R$11.300 em pagamentos contratados, além de um inventário das propriedades participantes e dos seus croquis. Por trás desses números está um fluxo de trabalho que transforma um diagnóstico em escala de bacia num mapa que o produtor consegue ler e assinar. O meu trabalho terminou em maio de 2025, e o programa seguiu para as suas próximas etapas com a UNISC e a CORSAN.

{{< img src="https://photos.possantti.net/A006/pes-lecture.jpg" width=80 align="center" caption="Apresentando o projeto piloto no Arroio Grande no 1º Seminário Gaúcho de Pagamento por Serviços Ambientais, na UNISC. Sou o segundo da direita para a esquerda." credit="Iporã Possantti">}}

Os mapas funcionam na escala do planejamento e da negociação, e as visitas de campo verificaram cada propriedade antes de o seu croqui chegar ao produtor.

{{< img src="https://photos.possantti.net/A006/pes-field.jpg" width=60 align="center" caption="Levantamento de campo nas encostas da bacia do Arroio Grande: avaliação de uma drenagem apta a receber uma faixa de proteção ciliar, com Marcelo Kronbauer (à esquerda) e eu (à direita)." credit="Iporã Possantti">}}

{{< img src="https://photos.possantti.net/A006/pes-locals.jpg" width=60 align="center" caption="Um produtor local e eu (ao fundo) durante o levantamento de campo. Ele ajudou a aproximar o projeto da comunidade, já que também fala o dialeto alemão local." credit="Iporã Possantti">}}

**Referências do método:**

- <a href="https://drive.google.com/file/d/1O8boxJ0-JGZn2xhDasqjsjtuho7n7K4j/view?usp=drive_link" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti et al. (2023)](https://doi.org/10.1016/j.jhydrol.2022.129003): *A comprehensive strategy for modeling watershed restoration priority areas under epistemic uncertainty: A case study in the Atlantic Forest, Brazil.* Journal of Hydrology.
- <a href="https://drive.google.com/file/d/1mOMKy2iNRsA9kEwFIsI_iP2f8pw-uWXW/view?usp=sharing" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti & Marques (2023)](https://doi.org/10.21168/rega.v20e20): *Sobre quatro princípios fundamentais para guiar o uso de modelos hidrológicos no mapeamento de áreas prioritárias em programas de revitalização de bacias hidrográficas.* Revista de Gestão de Água da América Latina.

{{< project_footer >}}
