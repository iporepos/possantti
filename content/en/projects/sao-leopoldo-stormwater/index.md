---
author: "Iporã Possantti"
title: "A stormwater fee for São Leopoldo"
date: 2023-03-31
featured_image: "https://photos.possantti.net/P003/saoleo.jpg"
gallery_src: "https://photos.possantti.net/P003/saoleo.jpg"
gallery_title: "A stormwater fee for São Leopoldo"
gallery_caption: "Charging each urban lot for the runoff it produces, to fund the city's drainage plan."
gallery_show: false
math: false
project_motivation: "How can each urban lot's role in a city's drainage be estimated?"
project_title: "Plano Diretor de Drenagem Urbana de São Leopoldo: análise de sustentabilidade financeira (PDDrU-ASF)"
project_client: "Prefeitura Municipal de São Leopoldo | SEMAE"
project_intermediate: "IPH/UFRGS"
project_role: "Financial Sustainability Analysis Manager"
project_abstract: "Financial sustainability analysis of São Leopoldo's urban drainage master plan (PDDrU), whose 71 actions run from 2023 to 2036. We designed a stormwater fee charged on the city's 51,631 urban lots: an equal basic share, a flood protection share, and a progressive share that grows with lot area and with a Hydrological Externality Index built from building footprints, topographic saturation, and vegetation cover, weighted by hydrological modelling. Low-income lots are exempt from the variable shares. Cash-flow simulations of four fee scenarios showed how many actions each one can fund over the plan's horizon."
project_domain: "Urban Drainage"
project_category: "University Extension"
project_tools: ["Python", "QGIS", "plans", "Sentinel-2", "Microsoft Building Footprints"]
project_team: ["Guilherme Fernandes Marques (coordinator, IPH/UFRGS)", "Joel Avruch Goldenfum (deputy coordinator, IPH/UFRGS)", "Juliana Andrade Campos (IPH/UFRGS)", "Fernando Todeschini (IPH/UFRGS)", "Júlia Daiello (IPH/UFRGS)", "Itzayana González Avila (IPH/UFRGS)", "Ana Paula Dalcin (IPH/UFRGS)"]
categories: ["projects"]
tags: ["stormwater", "urban drainage", "drainage fee", "financing", "hydrological externality", "PLANS"]
---

{{< project_header >}}

{{< img alt="Aerial view of São Leopoldo: the brown Rio dos Sinos with forested banks and a bridge, and the dense city beyond." src="https://photos.possantti.net/P003/saoleo.jpg" width=100 caption="São Leopoldo and the Rio dos Sinos. The city depends on an efficient drainage system, and on steady funding for the dikes that protect it from floods." credit="Sindicato dos Servidores Públicos Municipais de São Leopoldo">}}

---

## Context

Brazil's 2007 sanitation law made urban stormwater one of the four pillars of basic sanitation, yet most cities still fund drainage from the general budget, where it competes with every other priority. São Leopoldo, crossed by the Rio dos Sinos and protected by a system of dikes, had just received its urban drainage master plan (PDDrU), prepared by IPH/UFRGS: 71 actions for operating, maintaining, recovering, and expanding the drainage and flood protection systems between 2023 and 2036. Expansion alone was estimated at around R$700 million, while the city spent about R$8.2 million on drainage operation and maintenance in 2020.

An addendum to the project asked how the plan could be financed. The research team framed the problem as the financial sustainability of the drainage service, with the fee as one instrument within it. The goal was to map the range of options that keep the service solvent, so that the municipality, managers, and residents could negotiate over it with the numbers in view. I managed this financial sustainability analysis, from the fee design to the cash-flow simulations.

{{< img src="https://photos.possantti.net/P003/IMG-20230331-WA0038.jpg" width=100 caption="IPH/UFRGS team with SEMAE and municipal staff at the delivery meeting of the financial sustainability analysis, São Leopoldo, March 2023, with the plan's actions ordered on a timeline on screen. I am fourth from the right." credit="GESPLA/UFRGS">}}

---

## Approach

### What each lot pays

The fee combines three shares, following the federal decree that lets a drainage fee vary with the income of residents and the characteristics of each lot. A basic share is split equally among all 51,631 lots in the municipal register. A flood protection share funds the dike system and is also split equally, except for low-income lots. A progressive share is proportional to the lot's area multiplied by its Hydrological Externality Index, again with low-income lots exempt. The exemption came from 2010 census income by tract: lots in tracts below one minimum wage pay only the basic share, which covered 630 lots.

### The Hydrological Externality Index

The Hydrological Externality Index scores each lot from 0 to 1 by how much runoff it pushes onto the public drainage system. It combines three indicators, each tied to a runoff mechanism:

- **Built area**, from Microsoft Building Footprints, for runoff from rain that cannot infiltrate (Hortonian runoff).
- **Topographic saturation**, from HAND and the Topographic Wetness Index, for runoff from soils that are already saturated (Dunnean runoff).
- **Lack of vegetation**, from Sentinel-2 NDVI at 10 m, for the rain that canopies would otherwise intercept.

{{< img src="https://images.possantti.net/story/P003/saoleo_lots_indicators.jpg" width=100 caption="From city-wide maps to individual lots: built area (a), topographic saturation (c), and vegetation from NDVI (e), each sampled and normalised within every lot of the municipal register (b, d, f)." credit="Iporã Possantti">}}

The weights between the indicators were set by hydrological modelling. I simulated the water balance of the municipality with the PLANS model (Possantti et al., 2023) and averaged each process over the urban area: Hortonian runoff reached 961 mm/yr, canopy evaporation 296 mm/yr, and Dunnean runoff 106 mm/yr. Their shares set the weights at 70% for built area, 22% for vegetation, and 8% for saturation. Lots with many buildings, little vegetation, and low-lying ground score highest.

{{< img src="https://images.possantti.net/story/P003/saoleo_weights.jpg" width=100 caption="Weighting the Hydrological Externality Index with the PLANS model: (a) urban cover in São Leopoldo; (b) mean annual flux of each process over the urban area; (c–e) maps of Hortonian runoff, Dunnean runoff, and canopy evaporation. The three fluxes set the weights at 70%, 8%, and 22%." credit="Iporã Possantti">}}

### Four fee scenarios

The simulations scaled the progressive share with a unit rate *p*, tested at R$0.50, R$1, R$5, and R$10 per m². These raise R$12.6, 19.7, 77, and 148.6 million per year. Because every scenario uses the same index, the spatial pattern of who pays more stays the same; only its magnitude changes.

{{< img src="https://images.possantti.net/story/P003/saoleo_fee_scenarios.jpg" width=100 caption="Annual fee per lot in the four scenarios (a–d), with the total raised in the first year, the distribution of lot payments (i), and the map of payments across the city (ii)." credit="IPH/UFRGS">}}

Each scenario's revenue was then run against the plan's schedule of costs, adding actions one by one in the plan's order of priority. Each set of actions was classed as fully sustainable (cash never runs out), conditionally sustainable (cash runs short in some years but ends positive by 2036), or unsustainable.

---

## Outcomes

The lowest rates fund only the first handful of actions: 7 fully sustainable actions in scenario B. Scenario C funds 13 actions with no gaps and 69 of the 71 if the municipality can bridge some lean years, and scenario D funds the whole plan. The range between scenarios B and C, roughly R$20 to 77 million per year or R$382 to 1,491 per lot per year on average, was the most promising space for negotiation.

{{< img src="https://images.possantti.net/story/P003/saoleo_plan_sustainability.jpg" width=100 caption="Which of the plan's 71 actions each scenario can fund between 2023 and 2036: fully sustainable (green), conditionally sustainable, with funding gaps (yellow), and unsustainable (red)." credit="IPH/UFRGS">}}

The results were presented to the municipality in March 2023 in three reports: a diagnosis of the plan's actions and costs, the method, and the simulations. The simulations are realistic examples. The total to raise, the basic share, the social exemption threshold, and the schedule of actions are political choices, and the framework is built to recompute the outcome as those choices change in negotiation.

The approach was then consolidated into an integrated hydro-finance method and published in the Journal of Cleaner Production (Marques et al., 2024), which couples the Hydrological Externality Index and the composite fee with long-term financial planning of stormwater and flood control actions.

**Publication:**

- <a href="https://drive.google.com/file/d/1MDY0RsITlZ82QgEQvh6Ljo0eKinta6US/view?usp=sharing" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Marques, Possantti, Dalcin, Daiello, González, Todeschini & Goldenfum (2024)](https://doi.org/10.1016/j.jclepro.2024.143364): *An integrated hydro-finance approach towards sustainable urban stormwater and flood control management.* Journal of Cleaner Production.

**Reports:**

- IPH/UFRGS (2023a): *Results report 01: diagnosis of the plan.* Technical report (in Portuguese), SEMAE São Leopoldo, February 2023.
- IPH/UFRGS (2023b): *Results report 02: funding sources and a proposed tariff model.* Technical report (in Portuguese), SEMAE São Leopoldo, February 2023.
- IPH/UFRGS (2023c): *Results report 03: applying the method in simulations.* Technical report (in Portuguese), SEMAE São Leopoldo, February 2023.

**Method reference:**

- <a href="https://drive.google.com/file/d/1O8boxJ0-JGZn2xhDasqjsjtuho7n7K4j/view?usp=drive_link" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti et al. (2023)](https://doi.org/10.1016/j.jhydrol.2022.129003): *A comprehensive strategy for modeling watershed restoration priority areas under epistemic uncertainty: A case study in the Atlantic Forest, Brazil.* Journal of Hydrology.

{{< project_footer >}}
