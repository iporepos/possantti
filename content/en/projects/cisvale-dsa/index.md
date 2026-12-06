---
author: "Iporã Possantti"
title: "Socio-environmental diagnostic of the Rio Pardo valley"
date: 2025-05-01
featured_image: "https://photos.possantti.net/covers/santa-cruz-1.jpg"
gallery_src: "https://photos.possantti.net/covers/santa-cruz-1.jpg"
gallery_title: "Socio-environmental diagnostic of the Rio Pardo valley"
gallery_caption: "Placing every household of 17 municipalities on flood and landslide maps."
gallery_show: false
project_motivation: "Which homes in 17 municipalities lie in the path of floods and landslides?"
project_title: "Diagnóstico Socioambiental dos municípios do CISVALE: clima, topografia, uso do solo e riscos hidrogeológicos" 
project_client: "CISVALE"
project_intermediate: "UNISC"
project_role: "Remote Consultant (Hazard Analysis)"
project_abstract: "Geospatial analyses for the Diagnóstico Socioambiental (DSA) of the 17 municipalities in the Vale do Rio Pardo consortium (CISVALE), carried out for UNISC. Alongside climate, topography, and land use, the core work mapped flood susceptibility from HAND at three drainage scales and landslide susceptibility with SHALSTAB, extended downstream to cover debris flows, both calibrated against the May 2024 disaster. Crossing these maps with IBGE's address register (CNEFE) placed every occupied household in a vulnerability class, municipality by municipality."
project_domain: "Hydrology"
project_category: "Consulting"
project_tools: ["Python", "QGIS", "SAGA", "PCRaster", "LaTeX"]
project_team: ["UNISC (lead institution: geological, social analysis, field work)"]
categories: ["projects"]
tags: ["floods", "landslides", "debris flow", "hazard", "vulnerability", "CNEFE", "HAND", "SHALSTAB"] 
---

{{< project_header >}}

{{< img alt="Apartment buildings and houses at the foot of a densely forested hill in the Vale do Rio Pardo." src="https://photos.possantti.net/covers/santa-cruz-1.jpg" width=100 caption="The Vale do Rio Pardo landscape, Rio Grande do Sul." credit="">}}

---

## Context

CISVALE, the intermunicipal consortium of the Vale do Rio Pardo, approved a socio-environmental diagnostic (Diagnóstico Socioambiental, DSA) for its 17 member municipalities in September 2023 and contracted the Universidade de Santa Cruz do Sul (UNISC) to carry it out. UNISC assembled a multidisciplinary team covering geology, social analysis, and fieldwork, and hired me as a remote consultant for the geospatial analyses: climate, topography, land use, and flood and landslide hazard.

The May 2024 floods hit the valley while the work was underway and briefly suspended it. They also produced the data the hazard models needed: a mapped flood extent and an inventory of landslide scars, which I used to calibrate both models without field campaigns.

---

## Approach

All 17 municipalities had to be analysed the same way, from data that already existed. The analyses ran on the Copernicus GLO-30 elevation model (30 m), the state's 1:25,000 hydrography, MapBiomas land use from 1985 to 2022, and WorldClim climate normals, each summarised at two scales: the whole municipality and its urban perimeter.

### Flood susceptibility from multi-scale HAND

Flood susceptibility combined three HAND maps, one per drainage scale. HAND (Height Above the Nearest Drainage) measures how high a point sits above the stream it drains to, which makes it a good proxy for flood exposure. It ignores how much water that stream carries, though: a house 2 m above a creek draining 1 km² faces a far smaller flood than a house 2 m above a river draining 100 km². I therefore computed HAND for drainage networks starting at 1 km² (micro), 10 km² (meso), and 100 km² (macro), normalised each map, summed them, and classed the result from low to very high. The weights between scales were tuned against the flood extent mapped in May 2024 (Possantti et al., 2024).

{{< img src="https://images.possantti.net/story/A013/cisvale_hand_scs.jpg" width=100 caption="Santa Cruz do Sul: (a) elevation, slope, and hydrography; (b) HAND at the micro (1 km²), meso (10 km²), and macro (100 km²) drainage scales. Small streams shape the hills at the micro scale, while at the macro scale only the Rio Pardinho and Rio Taquari-Mirim valleys remain." credit="Iporã Possantti">}}

### Landslides and the debris that travels

Landslide susceptibility had to cover the houses below the slopes as well as those on them. I ran SHALSTAB, a model that balances the forces driving and resisting shallow slope failure. No local soil data existed, so the soil parameters came from studies in Alto Feliz, in the neighbouring Caí basin (Michel, 2015; Melo, 2018), chosen on the safe side. SHALSTAB flags only where a slope may fail, so I extended it into a debris-flow map: the susceptibility was propagated downstream along the drainage lines and cut off at 1 km² of drainage area, a limit set from the longest landslide scars of May 2024.

### From susceptibility to households

Susceptibility becomes a planning problem where people live, so the last step crossed both maps with CNEFE, IBGE's register of addresses. Each occupied household took the susceptibility class of its location, which the DSA defines as its vulnerability class, and households were counted per class in every municipality and urban perimeter.

In Santa Cruz do Sul, the consortium's main city, the two hazards point to different neighbourhoods. Flood vulnerability clusters along the Rio Pardinho in the northwest of the urban perimeter, inside the area flooded in May 2024. Landslide vulnerability concentrates along the Cinturão Verde, the escarpment east of the centre, where most exposed homes stand at the foot of the slope, in the path of debris flows, and not on the slope itself.

{{< img src="https://images.possantti.net/story/A013/cisvale_vfloods_scs.jpg" width=100 caption="Flood susceptibility and household vulnerability in Santa Cruz do Sul, with the May 2024 flood extent. The charts count households per class in the municipality (i) and in the urban perimeter (ii)." credit="Iporã Possantti">}}

{{< img src="https://images.possantti.net/story/A013/cisvale_vlandslides_scs.jpg" width=100 caption="Debris-flow susceptibility and household vulnerability in Santa Cruz do Sul. The very high class lines the foot of the Cinturão Verde escarpment, east of the centre." credit="Iporã Possantti">}}

The results report runs to 390 pages, one chapter per municipality with the same figures in the same order. Python produced the maps, charts, and household counts, and LaTeX assembled them into the chapters, which kept the 17 municipalities directly comparable.

---

## Outcomes

UNISC folded my layers and municipal chapters into the official DSA documents, alongside its own geological, social, and fieldwork results. Public hearings began in April 2026, municipality by municipality, as part of a broader CISVALE effort that also includes the revision of the sanitation plans, the Agenda Ambiental 2030, and a regional Comitê Pró-Clima for climate adaptation.

The maps are screening tools, built at 30 m resolution with borrowed soil parameters. They show where field surveys and detailed risk mapping should start and do not replace them.

**Reports:**

- Possantti (2025a): *Climate, topography, land use, and hydrogeological hazard analyses, Part 1: methods.* Technical report (in Portuguese), UNISC, January 2025.
- Possantti (2025b): *Climate, topography, land use, and hydrogeological hazard analyses, Part 2: results.* Technical report (in Portuguese), UNISC, March 2025.

**Method references:**

- [Possantti et al. (2024)](https://doi.org/10.5281/zenodo.11164049): *Banco de dados das cheias na Região Hidrográfica do Lago Guaíba em Maio de 2024.* Zenodo.
- [Nobre et al. (2016)](https://doi.org/10.1002/hyp.10581): *HAND contour: a new proxy predictor of inundation extent.* Hydrological Processes.
- [Montgomery & Dietrich (1994)](https://doi.org/10.1029/93WR02979): *A physically based model for the topographic control on shallow landsliding.* Water Resources Research.

{{< project_footer >}}
