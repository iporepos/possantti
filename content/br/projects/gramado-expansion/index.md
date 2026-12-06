---
author: "Iporã Possantti"
title: "Planejamento ambiental da nova centralidade urbana de Gramado"
date: 2024-04-30
featured_image: "https://photos.possantti.net/covers/gramado-1-1600.jpg"
gallery_src: "https://photos.possantti.net/covers/gramado-1-1600.jpg"
gallery_title: "Planejamento ambiental da nova centralidade urbana de Gramado"
gallery_caption: "Desenhando uma zona de amortecimento a partir das bacias, e medindo o quanto a expansão convencional custaria em natureza."
gallery_show: false
project_motivation: "Como conciliar uma expansão urbana com a conservação de um parque natural?"
project_title: "Nova Centralidade (PUR) de Gramado: análise das restrições e aptidões ambientais e urbanas" 
project_client: "Prefeitura Municipal de Gramado"
project_intermediate: "NTU/UFRGS | Fundação Luiz Englert"
project_role: "Analista Ambiental"
project_abstract: "Avaliação ambiental para a expansão urbana planejada de Gramado ao norte, a Nova Centralidade (PUR), um planalto de 916 ha vizinho ao Parque dos Pinheiros. Duas frentes de trabalho se destacaram. Primeiro, uma zona de amortecimento para o parque desenhada a partir de bacias de drenagem, e não de uma distância fixa, revisada junto à equipe técnica da Prefeitura numa zona de 1.795 ha que conecta o lago do parque ao vale do Rio Caí. Segundo, uma comparação entre o uso do solo atual e um cenário convencional de ocupação máxima legal, que perde cerca de 244 ha de Área Equivalente de Biodiversidade e 317 mm/ano de infiltração e, assim, define a linha de base que qualquer desenho de perda líquida zero teria de compensar."
project_domain: "Planejamento Ambiental"
project_category: "Consultoria"
project_tools: ["QGIS", "Python", "plans", "InVEST", "MapBiomas", "OpenStreetMap", "Google Earth Engine"]
project_team: ["Benamy Turkienicz (coordenador NTU, UFRGS)", "Vitória Spohr (NTU, UFRGS)", "Victória Klein (NTU, UFRGS)", "Miguel del Río (NTU, UFRGS)"]
categories: ["projects"]
tags: ["urban planning", "expansion", "buffer zone", "ecosystem services", "no net loss", "hydrology", "wetlands"] 
---

{{< project_header >}}

{{< img alt="Vista aérea de um reservatório com uma pequena barragem e um píer de madeira, cercado por mata densa no planalto." src="https://photos.possantti.net/covers/gramado-1-1600.jpg" width=100 caption="A paisagem de planalto de Gramado, Serra Gaúcha." credit="">}}

---

## Contexto

Gramado, um importante polo turístico na Serra Gaúcha, planejava expandir-se para o norte: a zona urbana tradicional estava próxima da saturação, e o município via o planalto norte, a Nova Centralidade (PUR), como a próxima fronteira para resorts e infraestrutura turística. A área soma 916 ha de terras majoritariamente rurais e florestadas, com apenas 0,3% em uso urbano.

O PUR fica junto ao Parque dos Pinheiros, uma unidade de conservação de 116 ha cujo lago tem valor cênico e recreativo e já mostra sinais de degradação vindos da cidade a montante. Duas perguntas guiaram o trabalho: até onde deve ir a proteção do parque, e quanto a expansão custaria em serviços ecossistêmicos se seguisse o caminho convencional? Fui contratado através do NTU na UFRGS, no mesmo arranjo contratual do plano diretor de Canela, e entreguei quatro relatórios técnicos entre abril e junho de 2024.

{{< img src="https://images.possantti.net/story/P056/gramado_3d_terrain.png" width=100 caption="Vista 3D do terreno gerado a partir de curvas de nível em escala 1:1.000, com o lago do Parque dos Pinheiros ao centro. Os platôs do PUR formam o divisor de águas em torno da bacia do lago." credit="Iporã Possantti">}}

---

## Uma zona de amortecimento desenhada pelas bacias

A zona de amortecimento precisava proteger o lago além do parque, por isso a desenhei a partir da bacia do lago, e não só de uma distância ao limite do parque. O amortecimento usual é um anel, e a primeira proposta manteve um: 300 m, compatível com a escala dos lotes urbanos do entorno, para proteger as espécies do parque das atividades vizinhas. O anel, porém, ignora de onde vem a poluição do lago, já que o escoamento difuso e o esgoto de qualquer ponto da bacia chegam à água. Por isso, somei ao anel a **bacia de drenagem do lago**, delimitada manualmente a partir das curvas de nível em escala 1:1.000.

{{< img src="https://images.possantti.net/story/P056/gramado_za_v1.jpg" width=100 caption="Primeira proposta: (a) o PUR e o Parque dos Pinheiros; (b) um anel simples de 300 m em torno do parque; (c) o anel somado à bacia de drenagem do lago. A bacia tornou a zona cerca de quatro vezes maior, alcançando o centro da cidade." credit="Iporã Possantti">}}

Incluir a bacia tornou a zona cerca de quatro vezes maior, 779 ha sem contar o próprio parque, e trouxe para dentro dela bairros consolidados da cidade, porque a qualidade da água do lago se decide tanto nas ruas a montante quanto na sua margem. Dentro do PUR, a sobreposição foi de 101 ha, em sua maioria floresta drenando diretamente para o lago.

Numa oficina com a equipe técnica da Prefeitura em abril de 2024, concluímos que isso ainda não bastava. A bacia protegia o lago, mas não o corredor florestal que segue do parque a jusante até o vale do Rio Caí, a principal ligação ecológica com os remanescentes florestais maiores da região. A zona revisada segue toda a bacia do Arroio Celulose até a confluência com o Arroio Caracol, e depois a bacia incremental do Caracol até o Rio Caí, dentro do limite municipal. Ela também foi dividida em três subzonas com diretrizes distintas: área rural, área urbana consolidada (com foco em esgoto e drenagem, para recuperar o lago) e área urbana não consolidada, como o PUR (que também precisa manter o fluxo de fauna junto ao limite do parque).

{{< img src="https://images.possantti.net/story/P056/gramado_za_v2.jpg" width=100 caption="Zona de amortecimento revisada (1.795 ha): (a) sobreposição com o PUR (250 ha); (b) as bacias de drenagem que a definem, do lago ao Rio Caí; (c) a divisão interna em subzonas rural, urbana consolidada e urbana não consolidada." credit="Iporã Possantti">}}

A zona final soma 1.795 ha e se sobrepõe a 250 ha do PUR. Por seguir unidades hidrológicas, e não administrativas, as restrições se aplicam de forma coerente tanto nas zonas urbanas antigas quanto nas novas.

---

## O preço do cenário convencional

A segunda frente colocou números no que a expansão poderia custar em serviços ecossistêmicos. Seguindo a lógica de perda líquida zero da economia ecológica, comparei dois cenários de uso do solo no PUR:

- **Referência:** uso do solo observado em 2022, um mosaico de mata nativa com araucária, silvicultura e campo.
- **Cenário convencional:** urbanização de toda a área legalmente disponível. As Áreas de Preservação Permanente de cursos d'água e áreas úmidas, e a mata nativa mapeada em alta resolução, foram mantidas, mas até metade dos fragmentos de mata em estágio médio fora dessas áreas poderia ser suprimida legalmente. É o pior caso que a lei permite e, por isso, define a linha de base que qualquer desenho sustentável teria de compensar.

Avaliei dois serviços ecossistêmicos. Para a biodiversidade, usei a **Área Equivalente de Biodiversidade (EBA)**, métrica derivada dos mapas de qualidade de habitat do InVEST que desenvolvi em coautoria (Fontoura et al., 2024), em que um hectare de qualidade média vale meio hectare de qualidade máxima. Para a regulação hídrica, usei a **infiltração anual** simulada com o modelo PLANS: com a chuva local de 1.682 mm/ano, as áreas urbanas existentes infiltram cerca de 230 mm/ano, contra cerca de 940 mm/ano sob floresta.

{{< img src="https://images.possantti.net/story/P056/gramado_scenarios.jpg" width=100 caption="Serviços ecossistêmicos nos cenários de referência (i) e convencional (ii): (a) uso do solo; (b) Área Equivalente de Biodiversidade; (c) infiltração anual. A linha iii mapeia a diferença: o vermelho marca onde o cenário convencional perde valor em relação ao atual." credit="Iporã Possantti">}}

| Indicador | Referência | Convencional | Variação |
|---|---|---|---|
| Mata nativa (ha) | 517,1 | 302,9 | −214,2 |
| Área Equivalente de Biodiversidade (ha) | 583,3 | 339,0 | −244,3 |
| Infiltração média anual (mm/ano) | 781,8 | 465,0 | −316,8 |

Os dois serviços perdem valor em lugares diferentes, e é nos talhões de silvicultura que eles divergem. As perdas de biodiversidade se concentram onde mata e campo são suprimidos e onde as novas bordas urbanas expõem os fragmentos remanescentes; trocar silvicultura por edificações custa relativamente pouco. As perdas de infiltração recaem sobretudo sobre a silvicultura, cuja serrapilheira permite infiltrar quase tanto quanto a mata nativa.

Esse trade-off aponta uma saída ganha-ganha: converter silvicultura de volta em mata nativa, especialmente dentro da zona de amortecimento, compensaria a perda de biodiversidade e manteria a infiltração do planalto. O déficit hidrológico restante pode ser tratado com controle do escoamento no lote e medidas compensatórias ao longo da rede de drenagem urbana.

---

## Resultados

Os quatro relatórios técnicos também abordaram o mapeamento em alta resolução de cursos d'água, áreas úmidas e vegetação nativa; indicadores de serviços ecossistêmicos (NDVI, qualidade de habitat, balanço hídrico, perda de solo e nutrientes, visibilidade da paisagem); a mudança de uso do solo desde 1985; e uma proposta final de três corredores verdes, com doze gargalos de fauna classificados por criticidade. Todas as camadas foram entregues num GeoPackage com projeto QGIS estilizado, prontas para a equipe do NTU incorporar aos produtos oficiais de planejamento. Os mapas servem ao planejamento estratégico e tático e não substituem levantamentos de campo nem laudos de cobertura vegetal no licenciamento ambiental.

**Relatórios:**

- <a href="https://documents.possantti.net/P056/P056_grm24_report1_v1_assinado.pdf" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti (2024a)](https://documents.possantti.net/P056/P056_grm24_report1_v1_assinado.pdf): *Nova Centralidade (PUR) de Gramado: resultados e documentação técnica, Parte I.* Relatório técnico P056/2024, NTU/UFRGS, abril de 2024.
- <a href="https://documents.possantti.net/P056/P056_grm24_report2_v2_assinado.pdf" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti (2024b)](https://documents.possantti.net/P056/P056_grm24_report2_v2_assinado.pdf): *Nova Centralidade (PUR) de Gramado: resultados e documentação técnica, Parte II.* Relatório técnico P056/2024, NTU/UFRGS, abril de 2024.
- <a href="https://documents.possantti.net/P056/P056_grm24_report3_v2_assinado.pdf" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti (2024c)](https://documents.possantti.net/P056/P056_grm24_report3_v2_assinado.pdf): *Nova Centralidade (PUR) de Gramado: resultados e documentação técnica, Parte III.* Relatório técnico P056/2024, NTU/UFRGS, junho de 2024.
- <a href="https://documents.possantti.net/P056/P056_grm24_report4_v1_assinado.pdf" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti (2024d)](https://documents.possantti.net/P056/P056_grm24_report4_v1_assinado.pdf): *Nova Centralidade (PUR) de Gramado: resultados e documentação técnica, Parte IV.* Relatório técnico P056/2024, NTU/UFRGS, junho de 2024.

**Referências do método:**

- <a href="https://drive.google.com/file/d/1zwx7YF7BPofUuVvaU3Vou8PZ6Sz5yu6F/view?usp=sharing" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Fontoura, de Freitas, Silva & Possantti (2024)](https://doi.org/10.1016/j.jenvman.2024.120540): *Equivalent biodiversity area: A novel metric for No Net Loss success in Brazil's changing biomes.* Journal of Environmental Management.
- <a href="https://drive.google.com/file/d/1O8boxJ0-JGZn2xhDasqjsjtuho7n7K4j/view?usp=drive_link" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti et al. (2023)](https://doi.org/10.1016/j.jhydrol.2022.129003): *A comprehensive strategy for modeling watershed restoration priority areas under epistemic uncertainty: A case study in the Atlantic Forest, Brazil.* Journal of Hydrology.

{{< project_footer >}}
