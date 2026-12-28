---
author: "Iporã Possantti"
title: "Mapeando as enchentes de 2024 no Rio Grande do Sul em tempo real"
date: 2024-05-31
featured_image: "https://photos.possantti.net/B008/floods_cover.jpg"
gallery_src: "https://photos.possantti.net/B008/floods_cover.jpg"
gallery_title: "Mapeando as enchentes de 2024"
gallery_caption: "Extensão da inundação, população atingida e abrigos durante o desastre de abril e maio de 2024."
gallery_show: false
math: false
project_motivation: "O que faz um hidrólogo quando uma enchente atinge a sua própria cidade?"
project_title: "Mapeamento rápido das inundações, população atingida e banco de dados de abrigos durante o desastre de 2024 no Rio Grande do Sul"
project_client: "Ação voluntária (sem cliente)"
project_intermediate: "IPH/UFRGS"
project_role: "Coordenador do mapeamento das inundações e dos bancos de dados"
project_abstract: "Resposta voluntária de pesquisadores do IPH/UFRGS e parceiros durante as enchentes de abril e maio de 2024 no Sul do Brasil. Mapeamos cenários de inundação para Porto Alegre antes da chegada da água, depois mapeamos a inundação observada com imagens Sentinel-2, estimamos a população atingida com o Censo 2022 e o cadastro nacional de endereços em dez dias e mantivemos um banco de dados dos abrigos e das suas necessidades. O mapa de inundação passou de 14 milhões de visualizações até o fim de 2024, e o banco de dados aberto no Zenodo já passou de 37 mil downloads."
project_domain: "Hidrologia"
project_category: "Resposta a Emergências"
project_tools: ["QGIS", "Google Earth Engine", "Google My Maps", "ArcGIS StoryMaps", "Zenodo"]
tags: ["enchentes", "comunicação científica", "enchentes de 2024", "mapeamento de riscos", "sensoriamento remoto", "dados abertos"]
---

{{< project_header >}}

{{< img alt="Vista aérea, ao entardecer, de uma cidade inundada por um rio largo e barrento, com a luz dos postes refletida na água entre os telhados." src="https://photos.possantti.net/B008/floods_cover.jpg" width=100 caption="Uma cidade inundada no Rio Grande do Sul no início de maio de 2024." credit="Diego Vara/Reuters">}}

---

## Contexto

**A enchente chegou à minha cidade, e as previsões não tinham mapa.** No fim de abril de 2024, dez dias de chuva extrema levaram cheias recordes dos vales da Serra até o Guaíba, que chegou a 5,37 m em Porto Alegre, acima do recorde de 4,75 m de 1941. Eu moro em Porto Alegre, então vivi o desastre como morador e como hidrólogo. Meus colegas do Instituto de Pesquisas Hidráulicas (IPH/UFRGS) começaram a prever o nível do Guaíba em 1º de maio, e a primeira rodada já apontava acima de 5 m. Uma previsão diz até onde a água vai subir, enquanto as pessoas precisavam saber quais ruas ela alcançaria, e em 2 de maio a Sofia Royer me pediu os mapas de risco.

{{< img src="https://images.possantti.net/story/B008/floods_overview.jpg" width=100 caption="O desastre de abril e maio de 2024 no Rio Grande do Sul: chuva acima de 300, 500 e 650 mm em cinco dias, deslizamentos e inundações nas unidades de paisagem do estado, com o bloqueio atmosférico que manteve a chuva sobre a região (i)." credit="Possantti et al. (2026), Desenvolvimento e Meio Ambiente, CC BY 4.0">}}

**O mapa já existia, de uma cheia menor seis meses antes.** Em novembro de 2023 o Guaíba chegou a 3,46 m, o maior nível desde 1941, e colegas me pediram um mapa do que a cidade enfrentaria sem o seu sistema de proteção contra cheias. Construído sobre o método do José Augusto Müller Neto (Müller Neto et al., 2019), ele saiu no G1 e no Correio do Povo. Em 2024 o pedido voltou, e aquele mapa virou o ponto de partida de um esforço voluntário que seguiu sem parar por pelo menos 12 dias, enquanto eu dava entrevistas constantes para rádio e televisão.

{{< img src="https://photos.possantti.net/B008/floods_cnn.jpg" width=60 align="center" caption="Na CNN Brasil, explicando a previsão do segundo pico do Guaíba." credit="Iporã Possantti">}}

---

## Abordagem

**O primeiro mapa foi feito para alcançar as pessoas, no QGIS e no Google My Maps.** Com os boletins acima do recorde histórico, mapeei cenários hidrostáticos para Porto Alegre até 7,00 m, a extensão que a cidade enfrentaria se o sistema de proteção falhasse, e publiquei o mapa na noite de 2 de maio, dois dias antes de a enchente atingir a cidade. Sem um canal coordenado de comunicação de risco, mandei o mapa com um aviso curto para quase todos os meus contatos no WhatsApp. Ele se espalhou por encaminhamento, e na manhã seguinte a minha mensagem virou a base da nota do IPH pedindo que a cidade se preparasse para a evacuação. As versões seguintes incluíram a inundação observada, as casas de bombas, as estações de tratamento e os abrigos.

{{< img src="https://images.possantti.net/story/B008/floods_poa_map.jpg" width=80 align="center" caption="O mapa de cenários de inundação de Porto Alegre no Google My Maps, publicado pela primeira vez em 2 de maio de 2024, aqui com o cenário de 5,00 m e o sistema de proteção (Muro da Mauá e diques)." credit="Possantti et al. (2026), Desenvolvimento e Meio Ambiente, CC BY 4.0">}}

{{< img src="https://photos.possantti.net/B008/floods_gasometro.jpg" width=80 align="center" caption="A água entrando no Centro de Porto Alegre, ao lado da Usina do Gasômetro, em maio de 2024." credit="Iporã Possantti">}}

**Da projeção à observação, e da observação às pessoas.** A partir de 6 de maio processamos as primeiras cenas Sentinel-2 sem nuvens no Google Earth Engine, mapeando a água com o NDWI e a lama com o Índice de Solo Exposto, com refinamento manual nas áreas urbanas. O cruzamento da área inundada com o Censo 2022 e o Cadastro Nacional de Endereços para Fins Estatísticos (CNEFE), liberado antes do previsto por causa da enchente, deu as primeiras estimativas de pessoas e domicílios atingidos por município, publicadas como infográficos em 9 e 10 de maio. Liderei esse trabalho com colegas, e outra equipe depois refinou a extensão com imagens de maior resolução. Tudo foi para o Repositório de Mapas, lançado na página inicial da UFRGS em 10 de maio.

{{< img src="https://images.possantti.net/story/B008/floods_impact.jpg" width=100 caption="Primeiras estimativas de impacto: (a) inundação e lama mapeadas com o Sentinel-2 em 6 de maio (i), cruzadas com os pontos de endereço de Canoas e Porto Alegre (ii); (b) o infográfico que estimou 242 mil domicílios diretamente afetados na Região Metropolitana de Porto Alegre." credit="Possantti et al. (2026), Desenvolvimento e Meio Ambiente, CC BY 4.0">}}

**Depois o problema passou da água para os abrigos.** Centenas de abrigos improvisados abriram sem nenhum registro unificado de onde estavam ou do que precisavam. Um grupo de trabalho de cerca de 30 pesquisadores voluntários, da UFRGS, do WRI Brasil e do laboratório Mãos, entre outros, reuniu as fontes dispersas, geolocalizou cada abrigo e deu a cada um um código baseado nas suas coordenadas para resolver as duplicatas. Cada registro trazia capacidade, serviços, necessidade de voluntários e os itens em falta, para que as doações seguissem as necessidades reais. O mapa teve dez atualizações até 27 de maio. Coordenei a maior parte desse esforço e construí parte dele eu mesmo.

{{< img src="https://images.possantti.net/story/B008/floods_shelters.jpg" width=100 caption="O mapa de abrigos no Google My Maps: (a) o mapa, (b) o registro de um abrigo com os itens em falta e a necessidade de voluntários, e (c) os pontos mapeados crescendo de 210 em 8 de maio para 919 em 24 de maio." credit="Possantti et al. (2026), Desenvolvimento e Meio Ambiente, CC BY 4.0">}}

---

## Resultados

**O mapa de inundação virou a referência do público durante a crise.** Mais de um milhão de pessoas o abriram nos primeiros dias, e ele passou de 14 milhões de visualizações até o fim de 2024. Ele também teve efeito no terreno: um abrigo montado em 2 de maio no Pepsi On Stage, numa área de alto risco de inundação, foi transferido depois que o mapa se espalhou e a imprensa assumiu o caso.

**O banco de dados de abrigos chegou às plataformas que as pessoas já usavam.** Dos 1.110 registros, 920 foram validados e publicados, alimentando o Vivo, o Waze e as iniciativas Ajuda/RS e SOS/RS, e o mapa teve milhões de visualizações. A Prefeitura de Porto Alegre não integrou os dados ao seu próprio sistema.

**Tudo terminou num banco de dados aberto e em dois artigos.** O banco de dados no Zenodo para a bacia do Guaíba passou de 37 mil downloads até dezembro de 2026, e o IPEA usou o seu mapa de inundação para estimar a assistência necessária ao Ministério do Desenvolvimento Social. O trabalho me tornou conhecido na minha área, no estado e em altos níveis do governo: nos primeiros dias eu estava explicando o mapa a um servidor da Casa Civil que reportava à Presidência. Documentamos tudo em dois artigos, um sobre a hidrologia do evento, em que trabalhei na redação e nas visualizações, e um relato da resposta voluntária, que coordenei.

**Recursos:**

- <a href="https://drive.google.com/file/d/147gRbWoIAPJMq3lpSRmK9lmylo99QWVs/view?usp=drive_link" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Possantti et al. (2026)](https://doi.org/10.5380/dma.v67i.99041): *Um relato sobre a experiência da comunicação de riscos por pesquisadores voluntários durante o desastre climático de 2024 no Rio Grande do Sul, Brasil.* Desenvolvimento e Meio Ambiente.
- <a href="https://drive.google.com/file/d/15kQJWOf6oDOi27Odh19lIj9Cv6Fjnt0A/view?usp=sharing" class="pub-pdf" target="_blank" title="Download PDF"><img src="/icons/pdf-b.svg" class="pdf-icon" alt="PDF"></a> [Collischonn et al. (2025)](https://doi.org/10.1590/2318-0331.302520240119): *The exceptional hydrological disaster of April-May 2024 in southern Brazil* (em inglês). Revista Brasileira de Recursos Hídricos.
- [Possantti et al. (2024)](https://doi.org/10.5281/zenodo.11164049): *Banco de dados das cheias na Região Hidrográfica do Lago Guaíba em Maio de 2024.* Zenodo.
- [Repositório de Mapas](https://storymaps.arcgis.com/stories/a81d69f4bccf42989609e3fe64d8ef48): o portal da UFRGS que reuniu os mapas e as análises produzidos durante a crise.
- [Acho que vai descer uma água](/pt-br/blog/some-water-is-coming-down/): o meu post no blog sobre aquelas semanas, um ano depois.
- [Nexo Jornal (2024)](https://www.nexojornal.com.br/profissoes/2024/06/05/ipora-possantti-hidrologo-linha-de-frente-rio-grande-do-sul): *'Reconstrução deve se dar a partir da adaptação climática'*, entrevista.

{{< project_footer >}}
