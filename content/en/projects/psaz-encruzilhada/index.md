---
author: "Iporã Possantti"
title: "Inventory of emergency reservoirs for Encruzilhada do Sul"
date: 2025-02-21
featured_image: "https://photos.possantti.net/A010/acude_ubirajara.jpg"
gallery_src: "https://photos.possantti.net/A010/acude_ubirajara.jpg"
gallery_title: "Inventory of emergency reservoirs for Encruzilhada do Sul"
gallery_caption: "Mapping and ranking 214 private reservoirs as a backup water source for a city in drought."
gallery_show: false
math: false
project_motivation: "When drought dries up a city's water source, which reservoirs can supply it first?"
project_title: "Avanços para o desenvolvimento de um programa de pagamento por serviços de armazenamento de água (PSAZ)"
project_client: "CORSAN"
project_intermediate: "IPH/UFRGS"
project_role: "Geospatial Analyst (PhD fellow)"
project_abstract: "Inventory and ranking of private farm reservoirs (açudes) around CORSAN's water intake in Encruzilhada do Sul, as the proof of concept for a proposed programme in which Rio Grande do Sul's water utility would pay reservoir owners to keep water available during droughts. I mapped 214 reservoirs within about 10 km of the intake, delineated their drainage areas, and scored each one on storage capacity, potential yield, distance to the intake, and siltation and contamination risk. A Priority Index ranks them for field visits, and a one-page register per reservoir carries each one through the programme's phases."
project_domain: "Water Resources Management"
project_category: "Applied Research"
project_tools: ["Python", "QGIS", "SAGA", "PCRaster", "GDAL", "LaTeX"]
project_team: ["Guilherme Fernandes Marques (coordinator, IPH/UFRGS)", "Fernando Jorge Corrêa Magalhães Filho (IPH/UFRGS)"]
categories: ["projects"]
tags: ["water security", "drought", "payment for ecosystem services", "reservoirs", "multicriteria", "USLE"]
related: ["projects/pes-venancio-aires"]
---

{{< project_header >}}

{{< img alt="A reservoir in the foreground, with grassy banks, shrubland and a small shed, and the town on the hill behind." src="https://photos.possantti.net/A010/acude_ubirajara.jpg" width=100 caption="The main reservoir supplying Encruzilhada do Sul, with the town in the background." credit="Ubirajara Buddin Cruz">}}

---

## Context

In some towns served by CORSAN, the state water utility of Rio Grande do Sul, severe droughts have left the supply source too low to meet demand. Local operators have improvised by asking farmers for access to the water in their private reservoirs (*açudes*), laying emergency pipelines to bring it to the treatment plant. Encruzilhada do Sul, on a water divide where the intake drains a catchment of only 10 km², relies on two such properties.

These arrangements work, but they are informal and negotiated case by case, with no legal cover for maintenance, monitoring, or payment. The project, run by IPH/UFRGS for CORSAN, set out to turn them into a programme: a business model with an economic, legal, and operational basis for paying reservoir owners for the storage service they provide.

{{< img src="https://images.possantti.net/story/A010/psaz_kibarato.jpg" width=100 caption="One of the existing emergency arrangements in Encruzilhada do Sul: the Kibarato I and II reservoirs, the emergency pipeline to CORSAN's intake in the Arroio Rondinha basin, and the land use and protection areas around them." credit="IPH/UFRGS">}}

{{< img src="https://photos.possantti.net/A010/IMG-20220816-WA0002.jpg" width=100 caption="GESPLA (IPH/UFRGS) and CORSAN teams in the field in August 2022, at the Kibarato II reservoir, one of the private reservoirs already connected to the town's supply by an emergency pipeline (in blue). I am second from the left." credit="GESPLA/UFRGS">}}

---

## Approach

### What the storage is worth

The programme pays owners through two tariffs. A monthly availability fee covers what the owner bears whether or not the water is used: operation and maintenance around the reservoir, and the opportunity cost of the land kept around it. A usage fee, paid only on the volume CORSAN actually draws, covers the opportunity cost of the water to the owner, who could otherwise irrigate with it, and the annualised cost of building the reservoir.

For the two existing arrangements, the usage fee came to R$1.21 and R$1.26 per m³. The cheapest alternative in an emergency, water trucks, costs CORSAN between R$37 and R$46 per m³, about thirty times more.

### From listing to monitoring

The programme runs in phases, so that each reservoir enters only after passing the previous checks: listing and classification of candidate reservoirs; an eliminatory stage that checks water rights, environmental licensing, and the land use around the reservoir; pre-accreditation and accreditation, where the operating terms and the contract are agreed; and implementation and monitoring, where every withdrawal is recorded and water quality is tested against drinking-water standards, including trophic state and cyanobacteria counts.

### Which reservoirs come first

The classification step decides where CORSAN should look first, and this was my part of the work. Around the Arroio Rondinha basin, I mapped 214 reservoirs within about 10 km of the intake from the state's 1:25,000 cartographic base, and delineated the drainage area of each one from the Copernicus 30 m elevation model.

{{< img src="https://images.possantti.net/story/A010/psaz_reservoirs.jpg" width=100 caption="The 214 reservoirs (açudes) and their drainage areas around CORSAN's intake in Encruzilhada do Sul. The town sits on a water divide, so streams radiate in every direction from it." credit="Iporã Possantti">}}

Each reservoir was then scored on six indicators. Storage capacity and potential yield came from its surface area and drainage area. Transport efficiency came from its distance to the intake and to the intake's catchment, since every extra kilometre of pipeline costs energy and losses. Siltation risk came from soil loss estimated with the Universal Soil Loss Equation and accumulated down the drainage network. Contamination risk came from the organic load (BOD) of farmland and households upstream, using MapBiomas land cover and 2022 census addresses, normalised by drainage area.

The Priority Index is the average rank of a reservoir across the six indicators, from 1 (first in line) to 214 (last). The best reservoir averaged 49 and the worst 172, and the best sit inside the intake's catchment or just east and north of it. The three reservoirs already used in emergencies ranked as high or very high priority, which supports the method.

{{< img src="https://images.possantti.net/story/A010/psaz_priority.jpg" width=100 caption="Priority Index of the 214 reservoirs: (a) spatial distribution, from high (green) to low (red) priority; (b) statistical distribution; (c) the six indicator ranks for the 10 best (i) and 10 worst (ii) reservoirs." credit="Iporã Possantti">}}

The multicriteria view shows the trade-offs behind each choice. Not all of the top 10 produce much flow, but their storage, proximity, and low risk put them ahead. The bottom 10 lose mainly on small storage, distance, and water quality risk.

---

## Outcomes

The ranking became an operational register: one page per reservoir, with its map, its indicators, its rank, and fields for each phase of the programme, from water rights and licences to withdrawal events and water quality campaigns. It is designed so that CORSAN's local staff can work down the list and record each reservoir's progress on the same sheet.

{{< img src="https://images.possantti.net/story/A010/psaz_register.jpg" width=70 align="center" caption="A page from the register of ranked reservoirs: map and protection buffers, the indicators behind the rank (here the top-ranked reservoir, 1st of 214), and fields to track the reservoir through each phase of the programme." credit="Iporã Possantti">}}

The tariff values are a basis for negotiation, and the final model was still to be refined in later stages of the project. The rankings rely on 30 m data and regional parameters, so they set the order of field visits and do not replace the inspections and water quality tests of the eliminatory and accreditation phases.

**Report:**

- <a href="https://zenodo.org/records/14908217/files/report_large_A010_psaz.pdf?download=1" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti, Marques & Corrêa Magalhães Filho (2022)](https://doi.org/10.5281/zenodo.14908217): *Advances towards a programme of payment for water storage services (PSAZ).* Technical report (in Portuguese), version 0.2, IPH/UFRGS for CORSAN. Zenodo.

{{< project_footer >}}
