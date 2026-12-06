---
author: "Iporã Possantti"
title: "Mapping the 2024 Rio Grande do Sul floods as they happened"
date: 2024-05-31
featured_image: "https://photos.possantti.net/B008/floods_cover.jpg"
gallery_src: "https://photos.possantti.net/B008/floods_cover.jpg"
gallery_title: "Mapping the 2024 floods"
gallery_caption: "Flood extent, affected population and shelters during the April-May 2024 disaster."
gallery_show: false
math: false
project_motivation: "What does a hydrologist do when a flood hits his own city?"
project_title: "Rapid flood mapping, affected population and shelter database during the 2024 Rio Grande do Sul disaster"
project_client: "Volunteer response (no client)"
project_intermediate: "IPH/UFRGS"
project_role: "Coordinator of the flood mapping and database effort"
project_abstract: "Volunteer response by researchers from IPH/UFRGS and partners during the April-May 2024 floods in southern Brazil. We mapped flood scenarios for Porto Alegre before the water arrived, then mapped the observed flood from Sentinel-2 imagery, estimated the affected population with the 2022 Census and the national address registry within ten days, and kept a database of shelters and their needs. The flood map passed 14 million views by the end of 2024, and the open Zenodo database has passed 37,000 downloads."
project_domain: "Hydrology"
project_category: "Emergency Response"
project_tools: ["QGIS", "Google Earth Engine", "Google My Maps", "ArcGIS StoryMaps", "Zenodo"]
categories: ["projects"]
tags: ["floods", "remote sensing", "emergency response", "risk communication", "open data"]
---

{{< project_header >}}

{{< img alt="Aerial view at dusk of a town flooded by a wide brown river, with streetlights reflecting on the water between rooftops." src="https://photos.possantti.net/B008/floods_cover.jpg" width=100 caption="A flooded town in Rio Grande do Sul in early May 2024." credit="Diego Vara/Reuters">}}

---

## Context

**The flood came to my own city, and the forecasts had no map.** In late April 2024, ten days of extreme rainfall sent record floods from the mountain valleys down to the Guaíba, which peaked at 5.37 m in Porto Alegre, above the 1941 record of 4.75 m. I live in Porto Alegre, so I went through it as a resident and as a hydrologist. My colleagues at the Instituto de Pesquisas Hidráulicas (IPH/UFRGS) started forecasting the Guaíba level on 1 May, and the first run already pointed above 5 m. A forecast says how high the water will go, while people needed to know which streets it would reach, so on 2 May Sofia Royer asked me for the risk maps.

{{< img src="https://images.possantti.net/story/B008/floods_overview.jpg" width=100 caption="The April-May 2024 disaster in Rio Grande do Sul: rainfall above 300, 500 and 650 mm in five days, landslides and inundation across the state's landscape units, with the atmospheric blocking that held the rain in place (i)." credit="Possantti et al. (2026), Desenvolvimento e Meio Ambiente, CC BY 4.0">}}

**The map already existed, from a smaller flood six months earlier.** In November 2023 the Guaíba reached 3.46 m, its highest level since 1941, and colleagues asked me to map what the city would face without its flood protection system. Built on José Augusto Müller Neto's method (Müller Neto et al., 2019), it made the news in G1 and Correio do Povo. In 2024 the request came back, and that map became the starting point of a volunteer effort that ran non-stop for at least 12 days, while I gave constant interviews to radio and television.

{{< img src="https://photos.possantti.net/B008/floods_cnn.jpg" width=60 align="center" caption="On CNN Brasil, explaining the forecast of the Guaíba's second peak." credit="Iporã Possantti">}}

---

## Approach

**The first map was built for reach, in QGIS and on Google My Maps.** With the bulletins above the historical record, I mapped hydrostatic scenarios for Porto Alegre up to 7.00 m, the extent the city would face if its protection system failed, and published them on the night of 2 May, two days before the flood hit the city. With no coordinated channel for risk communication, I sent the map with a short warning to nearly all my contacts on WhatsApp. It spread by forwarding, and the next morning my message became the basis of the IPH note urging the city to prepare for evacuation. Later versions added the observed flood, pumping stations, treatment plants and shelters.

{{< img src="https://images.possantti.net/story/B008/floods_poa_map.jpg" width=80 align="center" caption="The flood scenario map for Porto Alegre on Google My Maps, first published on 2 May 2024, here with the 5.00 m scenario and the protection system (Mauá wall and dikes)." credit="Possantti et al. (2026), Desenvolvimento e Meio Ambiente, CC BY 4.0">}}

{{< img src="https://photos.possantti.net/B008/floods_gasometro.jpg" width=80 align="center" caption="Water entering downtown Porto Alegre next to the Usina do Gasômetro, in May 2024." credit="Iporã Possantti">}}

**From projection to observation, and from observation to people.** From 6 May we processed the first clear Sentinel-2 scenes in Google Earth Engine, mapping water with the NDWI and mud with the Bare Soil Index, with manual refinement in urban areas. Crossing the flood extent with the 2022 Census and the national address registry (CNEFE), released early because of the flood, gave the first estimates of affected people and households per municipality, published as infographics on 9 and 10 May. I led this work with colleagues, and another team later refined the extent with higher-resolution imagery. Everything went into the Maps Repository, launched on the UFRGS homepage on 10 May.

{{< img src="https://images.possantti.net/story/B008/floods_impact.jpg" width=100 caption="First impact estimates: (a) inundation and mud mapped from Sentinel-2 on 6 May (i), crossed with the address points of Canoas and Porto Alegre (ii); (b) the infographic estimating 242 thousand households directly affected in the Porto Alegre metropolitan region." credit="Possantti et al. (2026), Desenvolvimento e Meio Ambiente, CC BY 4.0">}}

**Then the problem moved from water to shelters.** Hundreds of improvised shelters opened with no unified record of where they were or what they needed. A working group of about 30 volunteer researchers, from UFRGS, WRI Brasil and the Mãos laboratory among others, compiled the scattered sources, geolocated each shelter and gave it a code based on its coordinates to resolve duplicates. Each record listed capacity, services, the need for volunteers and the items lacking, so donations could follow real needs. The map went through ten updates until 27 May. I coordinated most of this effort and built part of it myself.

{{< img src="https://images.possantti.net/story/B008/floods_shelters.jpg" width=100 caption="The shelter map on Google My Maps: (a) the map, (b) a shelter record with its missing items and need for volunteers, and (c) the mapped points growing from 210 on 8 May to 919 on 24 May." credit="Possantti et al. (2026), Desenvolvimento e Meio Ambiente, CC BY 4.0">}}

---

## Outcomes

**The flood map became the public's reference during the crisis.** More than a million people opened it in the first days, and it passed 14 million views by the end of 2024. It also had effects on the ground: a shelter set up on 2 May at Pepsi On Stage, in an area at high flood risk, was relocated after the map spread and the press took up the case.

**The shelter database reached the platforms people already used.** Of 1,110 records, 920 were validated and published, feeding Vivo, Waze and the Ajuda/RS and SOS/RS initiatives, and the map drew millions of views. The Porto Alegre city government did not integrate it into its own system.

**Everything ended up in one open database and two papers.** The Zenodo database for the Guaíba basin passed 37,000 downloads by December 2026, and IPEA used its flood map to estimate the assistance needed by the Ministry of Social Development. The work made me known in my field, across the state and at high levels of government: in the first days I was explaining the map to a Casa Civil official who reported to the Presidency. We documented it in two papers, one on the hydrology of the event, where I worked on the writing and visualisations, and a report on the volunteer response, which I coordinated.

**Resources:**

- <a href="https://drive.google.com/file/d/147gRbWoIAPJMq3lpSRmK9lmylo99QWVs/view?usp=drive_link" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti et al. (2026)](https://doi.org/10.5380/dma.v67i.99041): *A report on the experience of risk communication by volunteer researchers during the 2024 climate disaster in Rio Grande do Sul, Brazil.* Desenvolvimento e Meio Ambiente.
- <a href="https://drive.google.com/file/d/15kQJWOf6oDOi27Odh19lIj9Cv6Fjnt0A/view?usp=sharing" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Collischonn et al. (2025)](https://doi.org/10.1590/2318-0331.302520240119): *The exceptional hydrological disaster of April-May 2024 in southern Brazil.* Revista Brasileira de Recursos Hídricos.
- [Possantti et al. (2024)](https://doi.org/10.5281/zenodo.11164049): *Banco de dados das cheias na Região Hidrográfica do Lago Guaíba em Maio de 2024* (in Portuguese). Zenodo.
- [Maps Repository](https://storymaps.arcgis.com/stories/a81d69f4bccf42989609e3fe64d8ef48): the UFRGS portal gathering the maps and analyses produced during the crisis (in Portuguese).
- [I think some water's coming down](/blog/some-water-is-coming-down/): my blog post on those weeks, one year later.
- [Nexo Jornal (2024)](https://www.nexojornal.com.br/profissoes/2024/06/05/ipora-possantti-hidrologo-linha-de-frente-rio-grande-do-sul): *'Reconstrução deve se dar a partir da adaptação climática'*, interview (in Portuguese).

{{< project_footer >}}
