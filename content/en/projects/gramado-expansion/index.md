---
author: "Iporã Possantti"
title: "Environmental planning for Gramado's new urban hub"
date: 2024-04-30
featured_image: "https://photos.possantti.net/covers/gramado-1-1600.jpg"
gallery_src: "https://photos.possantti.net/covers/gramado-1-1600.jpg"
gallery_title: "Environmental planning for Gramado's new urban hub"
gallery_caption: "Drawing a buffer zone from watersheds, and pricing what conventional expansion would cost in nature."
gallery_show: false
project_motivation: "How can urban expansion be reconciled with the conservation of a natural park?"
project_title: "Nova Centralidade (PUR) de Gramado: análise das restrições e aptidões ambientais e urbanas" 
project_client: "Prefeitura Municipal de Gramado"
project_intermediate: "NTU/UFRGS | Fundação Luiz Englert"
project_role: "Environmental Analyst"
project_abstract: "Environmental assessment for Gramado's planned northern urban expansion, the Nova Centralidade (PUR), a 916 ha plateau next to the Parque dos Pinheiros. Two pieces of work stood out. First, a buffer zone for the park drawn from drainage basins rather than a fixed distance, revised with the municipal technical team into a 1,795 ha zone that links the park's lake to the Rio Caí valley. Second, a comparison between today's land use and a conventional scenario of maximum legal occupation, which loses about 244 ha of Equivalent Biodiversity Area and 317 mm/yr of infiltration and so sets the baseline any no-net-loss design would have to offset."
project_domain: "Environmental Planning"
project_category: "Consulting"
project_tools: ["QGIS", "Python", "plans", "InVEST", "MapBiomas", "OpenStreetMap", "Google Earth Engine"]
project_team: ["Benamy Turkienicz (NTU coordinator, UFRGS)", "Vitória Spohr (NTU, UFRGS)", "Victória Klein (NTU, UFRGS)", "Miguel del Río (NTU, UFRGS)"]
categories: ["projects"]
tags: ["urban planning", "expansion", "buffer zone", "ecosystem services", "no net loss", "hydrology", "wetlands"] 
related: ["projects/canela-master-plan"]
---

{{< project_header >}}

{{< img alt="Aerial view of a reservoir with a small dam and a wooden pier, surrounded by dense forest on the plateau." src="https://photos.possantti.net/covers/gramado-1-1600.jpg" width=100 caption="Gramado's plateau landscape, Serra Gaúcha." credit="">}}

---

## Context

Gramado, a major tourism hub in the Serra Gaúcha, was planning to expand northward: the traditional urban zone was close to saturation, and the municipality saw the northern plateau, the Nova Centralidade (PUR), as the next frontier for resorts and tourism infrastructure. The area covers 916 ha of mostly rural and forested land, with only 0.3% under urban use.

The PUR sits right on the edge of the Parque dos Pinheiros, a 116 ha conservation unit whose lake carries scenic and recreational value and already shows signs of degradation from the city upstream. Two questions shaped the work: how far should the park's protection reach, and what would the expansion cost in ecosystem services if it followed the conventional route? I was brought in through the NTU at UFRGS, in the same contract framework as the Canela master plan, and delivered four technical reports between April and June 2024.

{{< img src="https://images.possantti.net/story/P056/gramado_3d_terrain.png" width=100 caption="3D view of the terrain built from 1:1,000 contour lines, with the Parque dos Pinheiros lake in the centre. The PUR's plateaus form the water divide around the lake's catchment." credit="Iporã Possantti">}}

---

## A buffer zone drawn from watersheds

The buffer zone had to protect the lake as well as the park, so I drew it from the lake's catchment and not only from a distance to the park boundary. The usual buffer is a ring, and the first proposal kept one: 300 m, scaled to the surrounding urban lots, to shield the park's species from neighbouring activity. A ring, however, misses where the lake's pollution comes from, since diffuse runoff and sewage from anywhere in its catchment end up in the water. I therefore merged the ring with the **lake's drainage basin**, delineated by hand from 1:1,000 contour lines.

{{< img src="https://images.possantti.net/story/P056/gramado_za_v1.jpg" width=100 caption="First proposal: (a) the PUR and the Parque dos Pinheiros; (b) a plain 300 m ring around the park; (c) the ring merged with the lake's drainage basin. The catchment made the zone about four times larger, reaching into the city centre." credit="Iporã Possantti">}}

Adding the catchment made the zone about four times larger, 779 ha excluding the park itself, and pulled consolidated neighbourhoods of the city into it, because the lake's water quality is decided as much in the streets upstream as on its shore. Within the PUR, the overlap was 101 ha, mostly forest draining straight into the lake.

In a workshop with the municipal technical team in April 2024, we agreed this was still not enough. The catchment protected the lake but not the forest corridor running downstream from the park to the Rio Caí valley, the main ecological link with the region's larger forest remnants. The revised zone follows the whole Arroio Celulose basin down to its confluence with the Arroio Caracol, then the Caracol's incremental basin down to the Rio Caí, within the municipal limit. It was also split into three subzones with different rules: rural land, consolidated urban areas (focused on sewage and drainage, to recover the lake), and unconsolidated urban areas such as the PUR (which also need to keep wildlife moving along the park edge).

{{< img src="https://images.possantti.net/story/P056/gramado_za_v2.jpg" width=100 caption="Revised buffer zone (1,795 ha): (a) overlap with the PUR (250 ha); (b) the drainage basins that define it, from the lake to the Rio Caí; (c) the internal split into rural, consolidated urban, and unconsolidated urban subzones." credit="Iporã Possantti">}}

The final zone covers 1,795 ha and overlaps 250 ha of the PUR. Because it follows hydrological units rather than administrative ones, the restrictions apply consistently across old and new urban zones.

---

## Pricing the conventional scenario

The second focus put numbers on what the expansion could cost in ecosystem services. Following the no-net-loss logic of ecological economics, I compared two land use scenarios across the PUR:

- **Baseline:** land use observed in 2022, a mosaic of native Araucaria forest, silviculture, and grassland.
- **Conventional scenario:** urbanisation of all legally available land. Permanent protection areas along streams and wetlands, plus the native forest mapped at high resolution, were kept, but up to half of the medium-stage forest fragments outside those areas could legally be cleared. This is the worst case the law allows, so it sets the baseline that any sustainable design would have to offset.

I measured two ecosystem services. For biodiversity, I used the **Equivalent Biodiversity Area (EBA)**, a metric derived from InVEST habitat quality maps that I co-developed (Fontoura et al., 2024), where one hectare at medium quality counts as half a hectare at full quality. For water regulation, I used **annual infiltration** simulated with the PLANS model: under the local rainfall of 1,682 mm/yr, existing urban areas infiltrate about 230 mm/yr, against about 940 mm/yr under forest.

{{< img src="https://images.possantti.net/story/P056/gramado_scenarios.jpg" width=100 caption="Ecosystem services under the baseline (i) and conventional (ii) scenarios: (a) land use; (b) Equivalent Biodiversity Area; (c) annual infiltration. Row iii maps the difference: red marks where the conventional scenario loses value relative to today." credit="Iporã Possantti">}}

| Indicator | Baseline | Conventional | Change |
|---|---|---|---|
| Native forest (ha) | 517.1 | 302.9 | −214.2 |
| Equivalent Biodiversity Area (ha) | 583.3 | 339.0 | −244.3 |
| Mean annual infiltration (mm/yr) | 781.8 | 465.0 | −316.8 |

The two services lose value in different places, and the silviculture plantations are where they diverge. Biodiversity losses concentrate where forest and grassland are cleared and where new urban edges expose the remaining fragments; replacing silviculture with buildings costs relatively little. Infiltration losses fall mostly on the silviculture, whose litter layer lets water infiltrate almost as well as native forest.

This trade-off points to a win-win: converting silviculture back to native forest, especially inside the buffer zone, would offset the biodiversity loss and keep the plateau's infiltration. The remaining hydrological deficit can be handled with lot-level runoff control and compensatory measures along the urban drainage network.

---

## Outcomes

The four technical reports also covered high-resolution mapping of streams, wetlands, and native vegetation; ecosystem service indicators (NDVI, habitat quality, water balance, soil and nutrient loss, landscape visibility); land use change since 1985; and a final proposal of three green corridors, with twelve wildlife bottlenecks ranked by criticality. All layers were delivered in a GeoPackage with a styled QGIS project, ready for the NTU team to fold into the official planning products. The maps serve strategic and tactical planning and do not replace field surveys or vegetation reports in environmental licensing.

**Reports:**

- <a href="https://documents.possantti.net/P056/P056_grm24_report1_v1_assinado.pdf" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti (2024a)](https://documents.possantti.net/P056/P056_grm24_report1_v1_assinado.pdf): *Gramado's Nova Centralidade (PUR): results and technical documentation, Part I.* Technical report P056/2024 (in Portuguese), NTU/UFRGS, April 2024.
- <a href="https://documents.possantti.net/P056/P056_grm24_report2_v2_assinado.pdf" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti (2024b)](https://documents.possantti.net/P056/P056_grm24_report2_v2_assinado.pdf): *Gramado's Nova Centralidade (PUR): results and technical documentation, Part II.* Technical report P056/2024 (in Portuguese), NTU/UFRGS, April 2024.
- <a href="https://documents.possantti.net/P056/P056_grm24_report3_v2_assinado.pdf" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti (2024c)](https://documents.possantti.net/P056/P056_grm24_report3_v2_assinado.pdf): *Gramado's Nova Centralidade (PUR): results and technical documentation, Part III.* Technical report P056/2024 (in Portuguese), NTU/UFRGS, June 2024.
- <a href="https://documents.possantti.net/P056/P056_grm24_report4_v1_assinado.pdf" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti (2024d)](https://documents.possantti.net/P056/P056_grm24_report4_v1_assinado.pdf): *Gramado's Nova Centralidade (PUR): results and technical documentation, Part IV.* Technical report P056/2024 (in Portuguese), NTU/UFRGS, June 2024.

**Method reference:**

- <a href="https://drive.google.com/file/d/1zwx7YF7BPofUuVvaU3Vou8PZ6Sz5yu6F/view?usp=sharing" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Fontoura, de Freitas, Silva & Possantti (2024)](https://doi.org/10.1016/j.jenvman.2024.120540): *Equivalent biodiversity area: A novel metric for No Net Loss success in Brazil's changing biomes.* Journal of Environmental Management.
- <a href="https://drive.google.com/file/d/1O8boxJ0-JGZn2xhDasqjsjtuho7n7K4j/view?usp=drive_link" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti et al. (2023)](https://doi.org/10.1016/j.jhydrol.2022.129003): *A comprehensive strategy for modeling watershed restoration priority areas under epistemic uncertainty: A case study in the Atlantic Forest, Brazil.* Journal of Hydrology.

{{< project_footer >}}
