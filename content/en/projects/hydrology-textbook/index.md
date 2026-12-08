---
author: "Iporã Possantti"
title: "Scientific hydrological concepts, illustrated"
date: 2026-10-01
featured_image: "https://photos.possantti.net/covers/main-cover-1600.jpg"
gallery_src: "https://images.possantti.net/story/B005/gallery_tuwien_en.jpeg"
gallery_title: "Scientific hydrological concepts, illustrated"
gallery_caption: "Illustrating 500+ figures for a hydrology textbook that unifies processes across scales."
gallery_show: true
gallery_order: 1
project_motivation: "How do you create a single visual language for more than 500 figures in a hydrology textbook?"
project_title: "Scientific illustration for Hydrology – unified principles and practices across scales" 
project_client: "TU Wien | Günter Blöschl"
project_intermediate: "Wiley"
project_role: "Scientific Illustrator"
project_abstract: "Technical illustration work for a comprehensive hydrology textbook authored by Günter Blöschl, Murugesu Sivapalan, and Peter Troch, to be published by Wiley. The book spans 15 chapters and requires more than 500 figures, ranging from 2D schematics to 3D rendered landscapes, all produced with an entirely open-source toolchain: Inkscape, Blender, QGIS, and Python."
project_domain: "Hydrology"
project_category: "Scientific Illustration"
project_status: "on-going"
project_tools: ["Inkscape", "Blender", "Python", "QGIS", "LaTeX", "Cloudflare"]
project_team: ["Günter Blöschl, Murugesu Sivapalan, Peter Troch (authors)", "Pedro Chaffe, Alberto Viglione, Ralf Merz (reviewers)", "Carolina Rezende Fachin (software developer)", "Mariana Froner (illustrator, technical support, early project phase)"]
categories: ["projects"]
tags: ["illustration", "textbook", "hydrology", "3D rendering", "Wiley", "open source"] 
---

{{< project_header >}}

{{< img alt="A turquoise river passing a low bridge between terraced rice fields, with steep forested karst mountains and clouds behind." src="https://photos.possantti.net/covers/main-cover-1600.jpg" width=100 caption="Terraced rice fields in northern Vietnam, a strong candidate photograph for the book cover. The landscape captures every hydrological scale at once: mountains, clouds, river, and the human interface with water." credit="">}}

---

## Context

This is an ongoing illustration project for **"Hydrology – unified principles and practices across scales,"** a textbook to be published by Wiley. 

The authors are among the most influential figures in modern hydrology. **Günter Blöschl** (TU Wien) holds the AGU's Robert E. Horton Medal and has shaped how we understand flood change across Europe through landmark papers in *Nature* and *Science*. **Murugesu Sivapalan** (University of Illinois) co-founded the field of socio-hydrology and led the IAHS Decade on Predictions in Ungauged Basins. Both he and Blöschl received the AGU Horton Medal and the EGU Wegener Medal. **Peter Troch** (University of Arizona) has advanced hillslope hydrology and catchment-scale water balance theory. Together, they have defined modern scaling concepts in hydrology, that is, how processes observed at one scale translate to another.

{{< img src="https://photos.possantti.net/B005/tuwien_1.jpg" width=80 align="center" caption="A working session at TU Wien during the retreat week, fine-tuning the concepts behind the figures: Günter Blöschl (standing) walks through a draft, with Murugesu Sivapalan (left) and me (right)." credit="Iporã Possantti">}}

The book spans 15 chapters and requires more than 500 figures. The authors provide rough drafts (sometimes hand-drawn sketches, sometimes legacy diagrams from older publications), and I work directly with them to interpret and transform these into publication-quality scientific figures. The collaboration is iterative and driven by the concepts behind each figure.

{{< before_after before="https://images.possantti.net/story/B005/final-example-1.jpeg" after="https://images.possantti.net/story/B005/draft-example-1.jpeg" before_label="Final" after_label="Draft" position="33" width="100%" caption="Draft-to-figure: interpreting a rough conceptual 3D sketch into a publication-ready illustration." credit="Iporã Possantti" ruler="before">}}

---

## Approach

The scale of the project demanded a production system beyond my drawing skills, built on an entirely open-source toolchain.

{{< img src="https://images.possantti.net/story/B005/gallery_tuwien_en.jpeg" width=70 caption="My workflow: converting the author's drafts into a publishable scientific illustration using open-source tools" credit="Iporã Possantti" align="center">}}

**2D schematics** (process diagrams, hillslope cross-sections, soil-plant interactions) are drawn in **Inkscape**. **3D schematics** (terrain renders, subsurface layers, catchment-scale landscapes) go through **Blender** and **QGIS**. **Maps** come from **QGIS** and Inkscape. Global maps were a particular challenge, since source data wasn't always consistent, so several were reconstructed from RGB classification to keep a unified palette. **Python** scripts tie the system together, automating repetitive tasks and managing a figure catalog through Markdown metadata files.

All figures follow a unified design system (consistent fonts, spacing, line weights, and a controlled set of color palettes), which makes the 500+ figures look like they belong to the same book.

One of the harder aspects is interpreting the drafts themselves. Some are clear; others require real hydrological knowledge to decode: a rough sketch of a hillslope process might imply three or four interacting mechanisms that need to be visually separated and made legible. I have to understand the hydrology before drawing the figure. Other times there is no draft at all, only a pointer to a figure in an older publication, and I redraw the concept from scratch on current understanding. That is why I spent a retreat week with the authors at TU Wien, in close, deep work on the book: we went through the drafts together and settled the concepts behind the figures before I drew them.

---

## Outcomes

Production is ongoing, delivering sets of editable files (SVG), images (JPEG, PNG), and vector files (PDF), so the publisher can bring them directly into the typesetting of the book.

{{< before_after before="https://images.possantti.net/story/B005/final-example-2.jpeg" after="https://images.possantti.net/story/B005/draft-example-2.jpeg" before_label="Final" after_label="Draft" position="33" width="100%" caption="Translating multi-panel concepts into a clean, readable figure while preserving the scientific content." credit="Iporã Possantti" ruler="before">}}

{{< before_after before="https://images.possantti.net/story/B005/deltas_after.jpeg" after="https://images.possantti.net/story/B005/deltas_before.jpeg" before_label="Final" after_label="Reference" position="50" width="100%" caption="From a loose reference to a figure drawn from scratch: the authors pointed only to a classic schematic (modified from Fairbridge, 1980), so I redrew the major morphological types of deltas and estuaries on clear, modern concepts." credit="Iporã Possantti" ruler="before">}}

Beyond the figures, the project produced several companion tools and deliverables. 

**Galley Proof website**. This is a private review platform hosted on Cloudflare: authors get access codes by email and can browse, approve, and comment on figures by chapter, so review happens in one place instead of scattered email threads. Its static companion, the **figure catalog**, is a LaTeX-built PDF reference of all figures and metadata.

**LaTeX manuscript system**. A secondary deliverable for the authors: tooling enforcing consistency in symbol notation, formatting, and cross-references across 15 chapters, plus guides for the figure workflow and the LaTeX system, both delivered as PDFs.

The book is in production, figures delivered chapter by chapter. After publication, they're expected to go public for instructors and students to use in lectures and course materials.

{{< img src="https://photos.possantti.net/B005/tuwien_3.jpg" width=80 align="center" caption="Dinner near TU Wien after the retreat week. From left to right: me, Günter Blöschl, Murugesu Sivapalan, Pedro Chaffe, and Ralf Merz, who joined to think about the book's impact." credit="Iporã Possantti">}}

{{< project_footer >}}