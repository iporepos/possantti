---
author: "Iporã Possantti"
title: "Payment for ecosystem services in the headwaters of Venâncio Aires"
date: 2024-04-22
featured_image: "https://photos.possantti.net/A006/pes-cover-1600.jpg"
gallery_src: "https://photos.possantti.net/A006/pes-cover-1600.jpg"
gallery_title: "Payment for ecosystem services in the headwaters of Venâncio Aires"
gallery_caption: "Mapping where each farm sits in the water supply of a city, for a voluntary payment programme."
gallery_show: false
math: false
project_motivation: "What role does each farm play in a city's water supply?"
project_title: "1º Programa de PSA da CORSAN no Rio Grande do Sul: projeto piloto na bacia do Arroio Castelhano"
project_client: "CORSAN"
project_intermediate: "UNISC"
project_role: "Hydrological Modelling Consultant"
project_abstract: "Mapping and hydrological modelling for CORSAN's first payment for ecosystem services (PES) programme in Rio Grande do Sul, a voluntary pilot with UNISC in the Arroio Grande, a small headwater of the stream that supplies Venâncio Aires. I built the hydro-environmental diagnosis of the basin and of every rural property in it, sampling saturation, recharge, soil loss, and habitat quality farm by farm, and produced the farm-scale layouts of protection areas that each participating farmer reviewed before signing a contract."
project_domain: "Hydrology"
project_category: "Consulting"
project_tools: ["Python", "QGIS", "plans", "InVEST", "TOPMODEL"]
project_team: ["Marcelo Kronbauer (UNISC)", "Bruna Schuster", "Cássio Arend (UNISC)", "Samara Schreiber (UNISC)", "Bruno Deprá (UNISC)", "Liliani Cafruni (CORSAN)", "Márcia Correa (CORSAN)", "Leandro Avila (CORSAN)", "Elton Beuter (CORSAN)"]
tags: ["water security", "ecosystem services", "payment for ecosystem services", "hydrological modelling", "nature-based solutions"]
---

{{< project_header >}}

{{< img alt="Crops in the foreground, scattered houses and patches of forest on steep slopes, and hills fading into the distance." src="https://photos.possantti.net/A006/pes-cover-1600.jpg" width=100 caption="Farms on the steep slopes of the Arroio Grande catchment, upstream of Venâncio Aires." credit="Iporã Possantti">}}

---

## Context

Venâncio Aires, a city of about 69,000 people between the Rio Pardo and the Rio Taquari, draws its water from the Arroio Castelhano. Upstream, the landscape is the sharp edge of the Serra: steep slopes cut by small creeks, farmed in small properties, many of them growing tobacco. The hydrological processes on those farms directly affect the city's water intake.

CORSAN, the water utility holding the city's concession, set out to hedge those **water quality and quantity risks** with its first **payment for ecosystem services (PES)** programme in Rio Grande do Sul. The pilot ran in the Arroio Grande, a 13.8 km² tributary of the Castelhano, in partnership with the Universidade de Santa Cruz do Sul (UNISC). Marcelo Kronbauer and Bruna Schuster led the work with the farmers, building trust in the community and bringing some 50 farms into the first stage of the programme.


---

## Approach

My part was the technical backbone: mapping and hydrological analysis to understand each farm's place in the basin. The hydro-environmental diagnosis covered the whole basin and then every rural property in the environmental rural registry (CAR), combining land cover change since 1985, habitat quality with InVEST, soil loss with the USLE-M, and annual recharge with the PLANS model, the hydrological results coming from my doctoral research in the same basin (Possantti et al., 2023).

The main hydrological indicator chosen was the soil's saturation potential. Where that propensity is low, as on slopes and plateaus, the potential for infiltration and soil recharge is higher. So a low saturation potential means a high priority. The 2023 study mapped these areas with a TOPMODEL-based approach that carries **epistemic uncertainty** through the analysis, so the maps show where saturation is likely with more confidence, from topographic measures such as the height above the nearest drainage and the topographic wetness index.

{{< img src="https://images.possantti.net/story/A006/pes_topography.jpg" width=100 caption="Topographic analysis of the Arroio Grande basin: (i) elevation model, (ii) height above the nearest drainage (HAND), and (iii) topographic wetness index (TWI), the basis for mapping the soil's saturation potential." credit="Iporã Possantti">}}

Each indicator was then sampled within every property boundary, which placed each farm along a common scale. The programme is voluntary, so this ranking never decided who could join: top-ranked farms could not be made to sign up. What it did was show where each participating farm sits in the hydrological landscape, and which of its areas matter most for the water downstream.

{{< img src="https://images.possantti.net/story/A006/pes_farm_ranking.jpg" width=100 caption="From basin maps to properties: annual soil loss from the USLE-M (c) and annual recharge from the PLANS model (d), each mapped across the basin (i) and averaged within every rural property (ii), from high (red) to low (green)." credit="Iporã Possantti">}}

For the farms that joined, the same data fed the individual property projects (PIPs), produced automatically from the GIS database. Each farm got a full inventory sheet, with every indicator of the diagnosis mapped over the property and a summary of its scores, PSA area, and payment, plus a simpler layout of land use and the protection areas around springs, creeks, and ponds. The farmers reviewed and approved their layout before signing a contract.

{{< img src="https://images.possantti.net/story/A006/pes_inventory_sheet.jpg" width=100 caption="Inventory sheet of one participating farm, with the farmer's name and registry code removed: (a) NDVI, (b) elevation, (c) topographic wetness index, (d) land use and (e) its history since 1985, (f) habitat quality from InVEST, and (g) annual recharge from PLANS, next to a summary of the farm's indicators, PSA area, and payment." credit="Iporã Possantti">}}

{{< img src="https://images.possantti.net/story/A006/pes_pip_example.jpg" width=70 align="center" caption="The farmer's version of the same property, with the name removed: land use, springs, creeks, and the protection buffers proposed for the programme, ready to review and sign." credit="Iporã Possantti">}}

---

## Outcomes

The first year closed in October 2024 with **46.8 ha under contract** and around R$11,300 in contracted payments, alongside an inventory of the participating farms and their layouts. Behind those numbers is a workflow that turns a basin-scale diagnosis into a map a farmer can read and sign. My work ended in May 2025, and the programme moved on to its next stages with UNISC and CORSAN.

{{< img src="https://photos.possantti.net/A006/pes-lecture.jpg" width=80 align="center" caption="Presenting the Arroio Grande pilot at the 1st Rio Grande do Sul Seminar on Payment for Environmental Services, at UNISC. I am second from the right." credit="Iporã Possantti">}}

The maps work at the scale of planning and negotiation, and field visits checked each property before its layout went to the farmer.

{{< img src="https://photos.possantti.net/A006/pes-field.jpg" width=60 align="center" caption="Field survey on the slopes of the Arroio Grande catchment: assessing a drainage line suitable for a riparian buffer, with Marcelo Kronbauer (left) and me (right)." credit="Iporã Possantti">}}

{{< img src="https://photos.possantti.net/A006/pes-locals.jpg" width=60 align="center" caption="A local farmer and me (in the background) during the field survey. He helped bring the project closer to the community, since he also speaks the local German dialect." credit="Iporã Possantti">}}

**Method references:**

- <a href="https://drive.google.com/file/d/1O8boxJ0-JGZn2xhDasqjsjtuho7n7K4j/view?usp=drive_link" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti et al. (2023)](https://doi.org/10.1016/j.jhydrol.2022.129003): *A comprehensive strategy for modeling watershed restoration priority areas under epistemic uncertainty: A case study in the Atlantic Forest, Brazil.* Journal of Hydrology.
- <a href="https://drive.google.com/file/d/1mOMKy2iNRsA9kEwFIsI_iP2f8pw-uWXW/view?usp=sharing" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti & Marques (2023)](https://doi.org/10.21168/rega.v20e20): *On four fundamental principles to guide the use of hydrological models in mapping priority areas for watershed revitalization programmes* (in Portuguese). Revista de Gestão de Água da América Latina.

{{< project_footer >}}
