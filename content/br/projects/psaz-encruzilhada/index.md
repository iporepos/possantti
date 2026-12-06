---
author: "Iporã Possantti"
title: "Inventário de açudes emergenciais para Encruzilhada do Sul"
date: 2025-02-21
featured_image: "https://photos.possantti.net/A010/acude_ubirajara.jpg"
gallery_src: "https://photos.possantti.net/A010/acude_ubirajara.jpg"
gallery_title: "Inventário de açudes emergenciais para Encruzilhada do Sul"
gallery_caption: "Mapeando e ranqueando 214 açudes particulares como reserva de água para uma cidade em estiagem."
gallery_show: false
math: false
project_motivation: "Quando a estiagem seca o manancial, quais açudes podem abastecer a cidade primeiro?"
project_title: "Avanços para o desenvolvimento de um programa de pagamento por serviços de armazenamento de água (PSAZ)"
project_client: "CORSAN"
project_intermediate: "IPH/UFRGS"
project_role: "Analista Geoespacial (bolsista de doutorado)"
project_abstract: "Inventário e ranqueamento de açudes particulares no entorno da captação da CORSAN em Encruzilhada do Sul, como prova de conceito de um programa proposto em que a companhia de saneamento do Rio Grande do Sul remuneraria os proprietários por manter água disponível durante estiagens. Mapeei 214 açudes num raio de cerca de 10 km da captação, delimitei as suas áreas de drenagem e avaliei cada um por capacidade de armazenamento, produção potencial de vazão, distância à captação e risco de assoreamento e contaminação. Um Índice de Prioridade ordena os açudes para as visitas de campo, e um cadastro de uma página por açude acompanha cada um pelas fases do programa."
project_domain: "Gestão de Recursos Hídricos"
project_category: "Pesquisa Aplicada"
project_tools: ["Python", "QGIS", "SAGA", "PCRaster", "GDAL", "LaTeX"]
project_team: ["Guilherme Fernandes Marques (coordenador, IPH/UFRGS)", "Fernando Jorge Corrêa Magalhães Filho (IPH/UFRGS)"]
categories: ["projects"]
tags: ["water security", "drought", "payment for ecosystem services", "reservoirs", "multicriteria", "USLE"]
---

{{< project_header >}}

{{< img alt="Um açude em primeiro plano, com margens de campo, mata baixa e uma pequena casinha, e a cidade no alto do morro ao fundo." src="https://photos.possantti.net/A010/acude_ubirajara.jpg" width=100 caption="O principal reservatório de abastecimento de Encruzilhada do Sul, com a cidade ao fundo." credit="Ubirajara Buddin Cruz">}}

---

## Contexto

Em alguns municípios atendidos pela CORSAN, a companhia de saneamento do Rio Grande do Sul, estiagens severas deixaram o manancial baixo demais para atender a demanda. Os operadores locais improvisaram pedindo aos produtores rurais acesso à água dos seus açudes, com adutoras emergenciais levando a água até a estação de tratamento. Encruzilhada do Sul, num divisor de águas onde a captação drena uma bacia de apenas 10 km², depende de duas propriedades assim.

Esses arranjos funcionam, mas são informais e negociados caso a caso, sem cobertura jurídica para manutenção, monitoramento ou pagamento. O projeto, conduzido pelo IPH/UFRGS para a CORSAN, buscou transformá-los num programa: um modelo de negócio com base econômica, jurídica e operacional para remunerar os proprietários pelo serviço de armazenamento que prestam.

{{< img src="https://images.possantti.net/story/A010/psaz_kibarato.jpg" width=100 caption="Um dos arranjos emergenciais existentes em Encruzilhada do Sul: os açudes Kibarato I e II, a adutora emergencial até a captação da CORSAN na bacia do Arroio Rondinha, e o uso do solo e as áreas de proteção no entorno." credit="IPH/UFRGS">}}

{{< img src="https://photos.possantti.net/A010/IMG-20220816-WA0002.jpg" width=100 caption="Equipes do GESPLA (IPH/UFRGS) e da CORSAN em campo em agosto de 2022, no açude Kibarato II, um dos açudes particulares já ligados ao abastecimento da cidade por uma adutora emergencial (em azul). Sou o segundo da esquerda para a direita." credit="GESPLA/UFRGS">}}

---

## Abordagem

### Quanto vale o armazenamento

O programa remunera os proprietários por meio de duas tarifas. Uma tarifa mensal por disponibilidade cobre o que o proprietário arca independentemente do uso da água: a operação e manutenção do entorno do açude e o custo de oportunidade da terra mantida ao seu redor. Uma tarifa por uso, paga apenas sobre o volume que a CORSAN efetivamente retira, cobre o custo de oportunidade da água para o proprietário, que poderia usá-la para irrigar, e o custo anualizado de construção do açude.

Para os dois arranjos existentes, a tarifa por uso ficou em R$1,21 e R$1,26 por m³. A alternativa mais barata numa emergência, o caminhão-pipa, custa à CORSAN entre R$37 e R$46 por m³, cerca de trinta vezes mais.

### Da listagem ao monitoramento

O programa funciona em fases, de modo que cada açude só entra depois de passar pelas verificações anteriores: listagem e classificação dos açudes candidatos; uma etapa eliminatória que verifica outorga, licenciamento ambiental e o uso do solo no entorno do açude; pré-credenciamento e credenciamento, em que os termos de operação e o contrato são acordados; e implementação e monitoramento, em que cada retirada é registrada e a qualidade da água é testada frente aos padrões de abastecimento, incluindo o estado trófico e a contagem de cianobactérias.

### Quais açudes vêm primeiro

A etapa de classificação define onde a CORSAN deve procurar primeiro, e essa foi a minha parte do trabalho. No entorno da bacia do Arroio Rondinha, mapeei 214 açudes num raio de cerca de 10 km da captação a partir da base cartográfica estadual em escala 1:25.000, e delimitei a área de drenagem de cada um a partir do modelo de elevação Copernicus de 30 m.

{{< img src="https://images.possantti.net/story/A010/psaz_reservoirs.jpg" width=100 caption="Os 214 açudes e as suas áreas de drenagem no entorno da captação da CORSAN em Encruzilhada do Sul. A cidade fica num divisor de águas, de onde os arroios se irradiam em todas as direções." credit="Iporã Possantti">}}

Cada açude foi então avaliado por seis indicadores. A capacidade de armazenamento e a produção potencial de vazão vieram da área do espelho d'água e da área de drenagem. A eficiência de transporte veio da distância até a captação e até a bacia de captação, já que cada quilômetro a mais de adutora custa energia e perdas. O risco de assoreamento veio da perda de solo estimada pela Equação Universal de Perda de Solo e acumulada ao longo da rede de drenagem. O risco de contaminação veio da carga orgânica (DBO) das lavouras e dos domicílios a montante, a partir da cobertura do solo do MapBiomas e dos endereços do Censo de 2022, normalizada pela área de drenagem.

O Índice de Prioridade é a posição média do açude nos seis indicadores, de 1 (primeiro da fila) a 214 (último). O melhor açude teve média 49 e o pior 172, e os melhores ficam dentro da bacia de captação ou logo a leste e ao norte dela. Os três açudes já usados em emergências foram classificados com prioridade alta ou muito alta, o que corrobora o método.

{{< img src="https://images.possantti.net/story/A010/psaz_priority.jpg" width=100 caption="Índice de Prioridade dos 214 açudes: (a) distribuição espacial, da prioridade alta (verde) à baixa (vermelho); (b) distribuição estatística; (c) as posições nos seis indicadores para os 10 melhores (i) e os 10 piores (ii) açudes." credit="Iporã Possantti">}}

A análise multicritério mostra as perdas e ganhos por trás de cada escolha. Nem todos os 10 melhores produzem muita vazão, mas o armazenamento, a proximidade e o baixo risco os colocam à frente. Os 10 piores perdem principalmente pelo pequeno armazenamento, pela distância e pelo risco à qualidade da água.

---

## Resultados

O ranqueamento virou um cadastro operacional: uma página por açude, com o seu mapa, os seus indicadores, a sua posição e campos para cada fase do programa, da outorga e licenças aos eventos de retirada e às campanhas de qualidade da água. Ele foi pensado para que as equipes locais da CORSAN percorram a lista e registrem o andamento de cada açude na mesma ficha.

{{< img src="https://images.possantti.net/story/A010/psaz_register.jpg" width=70 align="center" caption="Uma página do cadastro de açudes ranqueados: mapa e faixas de proteção, os indicadores por trás da posição (aqui o açude mais bem ranqueado, 1º de 214) e campos para acompanhar o açude em cada fase do programa." credit="Iporã Possantti">}}

Os valores das tarifas são uma base para negociação, e o modelo final ainda seria refinado nas etapas seguintes do projeto. Os ranqueamentos usam dados de 30 m e parâmetros regionais, por isso definem a ordem das visitas de campo e não substituem as vistorias e os testes de qualidade da água das fases eliminatória e de credenciamento.

**Relatório:**

- <a href="https://zenodo.org/records/14908217/files/report_large_A010_psaz.pdf?download=1" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti, Marques & Corrêa Magalhães Filho (2022)](https://doi.org/10.5281/zenodo.14908217): *Avanços para o desenvolvimento de um programa de pagamento por serviços de armazenamento de água (PSAZ).* Relatório técnico, versão 0.2, IPH/UFRGS para a CORSAN. Zenodo.

{{< project_footer >}}
