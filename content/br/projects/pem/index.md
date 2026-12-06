---
author: "Iporã Possantti"
title: "Planejamento espacial marinho no sul do Brasil"
date: 2026-04-20
featured_image: "https://photos.possantti.net/covers/tramandai-pier-1600.jpg"
gallery_src: "https://images.possantti.net/story/A001/gallery_pemsul_pt.jpeg"
gallery_title: "Planejamento espacial marinho no sul do Brasil"
gallery_caption: "Definindo uma visão compartilhada para o uso sustentável do oceano no sul do Brasil."
gallery_show: true
gallery_order: 3
project_motivation: "Como dividir o espaço do mar entre usos que competem entre si?"
project_title: "Planejamento espacial marinho no sul do Brasil"
project_client: "BNDES"
project_intermediate: "Codex / UFRGS / UFSC"
project_role: "Analista Espacial e Modelador Ambiental"
project_abstract: "O PEM Sul é o projeto-piloto nacional de planejamento espacial marinho no Brasil, cobrindo a região marinha sul nos estados do Paraná, Santa Catarina e Rio Grande do Sul. O trabalho desenvolve um Índice de Desempenho composto (IDUSE-Mar) que avalia cada parte do oceano pela sua distância a um ideal de alto benefício econômico, baixo risco aos habitats e baixo conflito entre usuários, para apoiar a gestão sustentável e multissetorial do oceano."
project_domain: "Planejamento Ambiental"
project_category: "Suporte ao Desenvolvimento"
project_tools: ["Python", "R", "QGIS", "InVEST"]
project_team: ["Tiago Gandra (IFSUL Rio Grande)", "Júlia Nyland (FURG)", "Márcio Nora Barbosa (FURG)", "Gibran Teixeira (FURG)", "Milton Asmus (FURG)", "Tatiana Silva (IGEO/UFRGS)"]
categories: ["projects"]
tags: ["msp", "ecosystem services"]
---

{{< project_header >}}

{{< img alt="Vista aérea da plataforma de pesca de Tramandaí avançando sobre o mar agitado, com fileiras de ondas quebrando ao longo de uma costa arenosa." src="https://photos.possantti.net/covers/tramandai-pier-1600.jpg" width=100 caption="O desafio do PEM-Sul é alocar o espaço oceânico no sul do Brasil de forma justa e sustentável" credit="Gabriel Gomes" >}}

---

## Contexto

O planejamento espacial marinho (PEM) é um processo público e participativo de distribuição das atividades humanas no espaço marinho, que busca ao mesmo tempo objetivos ecológicos, econômicos e sociais. No Brasil, o oceano responde por cerca de 19% do PIB numa jurisdição nacional de 5,7 milhões de km². Gerir esse espaço sem acumular conflitos exige um arcabouço espacial, além da regulação setorial.

O programa brasileiro de Planejamento Espacial Marinho é coordenado pela CIRM sob decreto federal de 2025 e organizado em quatro regiões marinhas. A região sul (Paraná, Santa Catarina e Rio Grande do Sul) é o projeto-piloto nacional, com 53% de conclusão no final de 2025, à frente de todas as demais regiões e estabelecendo o precedente metodológico para o restante do país.

{{< img src="https://photos.possantti.net/A001/pem-bsb.jpeg" width=100 caption="Apresentando a lógica dos índices na oficina técnica no Ministério do Meio Ambiente (MMA), em Brasília, em abril de 2026. Na tela, o Índice de Benefício: como o valor gerado por cada usuário do oceano é alocado aos polos costeiros." credit="">}}

---

## Abordagem

O núcleo analítico é o ***IDUSE-Mar***, um Índice de Desempenho que avalia o quão bem cada parte do oceano é usada em três dimensões. O Índice de Benefício mapeia o valor econômico que os usuários do oceano trazem aos polos costeiros. O Índice de Risco aos Habitats adapta a Avaliação de Risco de Habitat do InVEST para impactos cumulativos e não lineares sobre os habitats. O Índice de Conflito mede o quanto usuários sobrepostos são incompatíveis, par a par.

O desempenho é medido como uma distância. Cada lugar vira um ponto no espaço dos três índices, e a sua nota depende de quão longe ele fica de um ponto ideal de máximo benefício, mínimo risco aos habitats e mínimo conflito. As águas costeiras concentram os usos de maior valor e, com eles, o maior risco e conflito, por isso ficam longe do ideal (seta vermelha abaixo). As águas oceânicas trazem menos benefício, mas sofrem pouca pressão, e ficam mais perto dele (seta verde).

{{< img src="https://images.possantti.net/story/A001/gallery_pemsul_pt.jpeg" width=100 caption="Como funciona o Índice de Desempenho. Cada lugar é posicionado pelo seu benefício econômico, risco aos habitats e potencial de conflito, e avaliado pela sua distância ao ponto ideal. O mapa usa a mesma escala, do pior (vermelho) ao melhor (verde)." credit="Iporã Possantti">}}

Os índices são calculados numa malha hexagonal que cobre toda a região sul e depois agregados às unidades de planejamento e gestão do plano, de modo que o mesmo resultado pode ser lido nas duas escalas. Meu papel cobre o pipeline analítico: preparação de dados, os modelos dos índices em Python e R e a simulação de cenários de planejamento, tudo em scripts para garantir reprodutibilidade.

---

## Um exemplo de produto

O projeto está em andamento, e o mapa abaixo é um exemplo de produto de julho de 2026, apresentado para ilustrar o que o arcabouço produz. Valores e unidades ainda podem mudar com o avanço do plano.

{{< img src="https://images.possantti.net/story/A001/pem_performance_example.jpg" width=100 caption="Exemplo de produto (julho de 2026, preliminar): o Índice de Desempenho na malha hexagonal (a), agregado às micro (b) e macro (c) unidades de planejamento e gestão. O desempenho é menor junto à costa e aumenta em direção ao mar aberto." credit="Iporã Possantti">}}

A faixa costeira tem as notas mais baixas porque é ali que os usos de maior benefício se sobrepõem, entre si e com os habitats mais sensíveis. A agregação às unidades de planejamento preserva esse gradiente, de modo que o índice pode orientar o zoneamento na escala em que o plano trabalha.

---

## Resultados

Métodos e scripts estão documentados e arquivados publicamente, e esta página será atualizada conforme os resultados do plano forem divulgados.

[Documentação do PEM](https://doi.org/10.5281/zenodo.17475714)

{{< project_footer >}}
