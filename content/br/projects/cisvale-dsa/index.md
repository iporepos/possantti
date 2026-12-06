---
author: "Iporã Possantti"
title: "Diagnóstico socioambiental do Vale do Rio Pardo"
date: 2025-05-01
featured_image: "https://photos.possantti.net/covers/santa-cruz-1.jpg"
gallery_src: "https://photos.possantti.net/covers/santa-cruz-1.jpg"
gallery_title: "Diagnóstico socioambiental do Vale do Rio Pardo"
gallery_caption: "Posicionando cada domicílio de 17 municípios nos mapas de inundação e deslizamento."
gallery_show: false
project_motivation: "Quais casas de 17 municípios estão no caminho das cheias e dos deslizamentos?"
project_title: "Diagnóstico Socioambiental dos municípios do CISVALE: clima, topografia, uso do solo e riscos hidrogeológicos" 
project_client: "CISVALE"
project_intermediate: "UNISC"
project_role: "Consultor Remoto (Análise de Perigos)"
project_abstract: "Análises geoespaciais para o Diagnóstico Socioambiental (DSA) dos 17 municípios do consórcio do Vale do Rio Pardo (CISVALE), realizadas para a UNISC. Além de clima, topografia e uso do solo, o núcleo do trabalho mapeou a suscetibilidade a inundações a partir do HAND em três escalas de drenagem e a suscetibilidade a deslizamentos com o SHALSTAB, estendida para jusante de forma a cobrir fluxos de detritos, ambas calibradas com o desastre de maio de 2024. O cruzamento desses mapas com o cadastro de endereços do IBGE (CNEFE) colocou cada domicílio ocupado numa classe de vulnerabilidade, município por município."
project_domain: "Hidrologia"
project_category: "Consultoria"
project_tools: ["Python", "QGIS", "SAGA", "PCRaster", "LaTeX"]
project_team: ["UNISC (instituição líder: análise geológica, social, trabalho de campo)"]
categories: ["projects"]
tags: ["floods", "landslides", "debris flow", "hazard", "vulnerability", "CNEFE", "HAND", "SHALSTAB"] 
---

{{< project_header >}}

{{< img alt="Prédios e casas na base de um morro coberto de mata densa, no Vale do Rio Pardo." src="https://photos.possantti.net/covers/santa-cruz-1.jpg" width=100 caption="A paisagem do Vale do Rio Pardo, Rio Grande do Sul." credit="">}}

---

## Contexto

O CISVALE, consórcio intermunicipal do Vale do Rio Pardo, aprovou em setembro de 2023 um Diagnóstico Socioambiental (DSA) para os seus 17 municípios e contratou a Universidade de Santa Cruz do Sul (UNISC) para executá-lo. A UNISC montou uma equipe multidisciplinar de geologia, análise social e trabalho de campo, e me contratou como consultor remoto para as análises geoespaciais: clima, topografia, uso do solo e perigos de inundação e deslizamento.

As enchentes de maio de 2024 atingiram o vale com o trabalho em andamento e chegaram a suspendê-lo por um período. Elas também produziram os dados de que os modelos de perigo precisavam: uma mancha de inundação mapeada e um inventário de cicatrizes de deslizamento, que usei para calibrar os dois modelos sem campanhas de campo.

---

## Abordagem

Os 17 municípios tinham de ser analisados da mesma forma, a partir de dados já existentes. As análises usaram o modelo de elevação Copernicus GLO-30 (30 m), a hidrografia estadual em escala 1:25.000, o uso do solo do MapBiomas de 1985 a 2022 e as normais climáticas do WorldClim, cada uma resumida em duas escalas: o município inteiro e o seu perímetro urbano.

### Suscetibilidade a inundações a partir do HAND em multiescalas

A suscetibilidade a inundações combinou três mapas de HAND, um por escala de drenagem. O HAND (altura sobre a drenagem mais próxima) mede a altura de um ponto acima do curso d'água para onde ele drena, o que o torna um bom indicador de exposição à inundação. Ele ignora, porém, quanta água esse curso d'água carrega: uma casa 2 m acima de um arroio que drena 1 km² enfrenta uma cheia muito menor do que uma casa 2 m acima de um rio que drena 100 km². Por isso calculei o HAND para redes de drenagem a partir de 1 km² (micro), 10 km² (meso) e 100 km² (macro), normalizei cada mapa, somei-os e classifiquei o resultado de baixa a muito alta. Os pesos entre as escalas foram ajustados com a mancha de inundação mapeada em maio de 2024 (Possantti et al., 2024).

{{< img src="https://images.possantti.net/story/A013/cisvale_hand_scs.jpg" width=100 caption="Santa Cruz do Sul: (a) altimetria, declividade e hidrografia; (b) HAND nas escalas de micro (1 km²), meso (10 km²) e macrodrenagem (100 km²). Na microescala, os pequenos arroios moldam os morros; na macroescala, restam apenas os vales do Rio Pardinho e do Rio Taquari-Mirim." credit="Iporã Possantti">}}

### Deslizamentos e os detritos que viajam

A suscetibilidade a deslizamentos precisava cobrir as casas abaixo das encostas, além das que estão sobre elas. Usei o SHALSTAB, um modelo que equilibra as forças que provocam e que resistem à ruptura rasa de encostas. Não havia dados de solo locais, então os parâmetros vieram de estudos em Alto Feliz, na vizinha bacia do Rio Caí (Michel, 2015; Melo, 2018), escolhidos a favor da segurança. O SHALSTAB indica apenas onde a encosta pode romper, por isso o estendi para um mapa de fluxo de detritos: a suscetibilidade foi propagada para jusante ao longo das linhas de drenagem e truncada em 1 km² de área de drenagem, limite definido a partir das maiores cicatrizes de maio de 2024.

### Da suscetibilidade aos domicílios

A suscetibilidade vira um problema de planejamento onde as pessoas moram, por isso a última etapa cruzou os dois mapas com o CNEFE, o cadastro de endereços do IBGE. Cada domicílio ocupado recebeu a classe de suscetibilidade da sua localização, que o DSA define como a sua classe de vulnerabilidade, e os domicílios foram contados por classe em cada município e perímetro urbano.

Em Santa Cruz do Sul, principal cidade do consórcio, os dois perigos apontam para bairros diferentes. A vulnerabilidade a inundações se concentra ao longo do Rio Pardinho, no noroeste do perímetro urbano, dentro da área inundada em maio de 2024. A vulnerabilidade a deslizamentos se concentra ao longo do Cinturão Verde, a escarpa a leste do centro, onde a maior parte das casas expostas fica no sopé da encosta, no caminho dos fluxos de detritos, e não sobre a encosta em si.

{{< img src="https://images.possantti.net/story/A013/cisvale_vfloods_scs.jpg" width=100 caption="Suscetibilidade a inundações e vulnerabilidade dos domicílios em Santa Cruz do Sul, com a mancha de inundação de maio de 2024. Os gráficos contam os domicílios por classe no município (i) e no perímetro urbano (ii)." credit="Iporã Possantti">}}

{{< img src="https://images.possantti.net/story/A013/cisvale_vlandslides_scs.jpg" width=100 caption="Suscetibilidade a fluxo de detritos e vulnerabilidade dos domicílios em Santa Cruz do Sul. A classe muito alta acompanha o sopé da escarpa do Cinturão Verde, a leste do centro." credit="Iporã Possantti">}}

O relatório de resultados tem 390 páginas, com um capítulo por município, as mesmas figuras e a mesma ordem. O Python gerou os mapas, gráficos e contagens de domicílios, e o LaTeX os montou nos capítulos, o que manteve os 17 municípios diretamente comparáveis.

---

## Resultados

A UNISC incorporou as minhas camadas e capítulos municipais aos documentos oficiais do DSA, junto com os seus próprios resultados de geologia, análise social e trabalho de campo. As audiências públicas começaram em abril de 2026, município por município, como parte de um esforço mais amplo do CISVALE que inclui também a revisão dos planos de saneamento, a Agenda Ambiental 2030 e um Comitê Pró-Clima regional para adaptação climática.

Os mapas são ferramentas de triagem, feitos em resolução de 30 m com parâmetros de solo emprestados. Eles mostram onde levantamentos de campo e mapeamentos de risco detalhados devem começar e não os substituem.

**Relatórios:**

- Possantti (2025a): *Análises diversas sobre clima, topografia, uso e cobertura do solo e riscos hidrogeológicos, Parte 1: métodos.* Relatório técnico, UNISC, janeiro de 2025.
- Possantti (2025b): *Análises diversas sobre clima, topografia, uso e cobertura do solo e riscos hidrogeológicos, Parte 2: resultados.* Relatório técnico, UNISC, março de 2025.

**Referências do método:**

- [Possantti et al. (2024)](https://doi.org/10.5281/zenodo.11164049): *Banco de dados das cheias na Região Hidrográfica do Lago Guaíba em Maio de 2024.* Zenodo.
- [Nobre et al. (2016)](https://doi.org/10.1002/hyp.10581): *HAND contour: a new proxy predictor of inundation extent.* Hydrological Processes.
- [Montgomery & Dietrich (1994)](https://doi.org/10.1029/93WR02979): *A physically based model for the topographic control on shallow landsliding.* Water Resources Research.

{{< project_footer >}}
