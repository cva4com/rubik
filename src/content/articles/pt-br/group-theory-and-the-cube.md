---
title: O cubo e a teoria dos grupos
description: 'Por que os matemáticos amam o Cubo Mágico: movimentos, inversos e comutadores.'
pubDate: 2026-11-10T00:00:00.000Z
tags:
  - math
  - science
cover: ../../../assets/gallery/pattern-checkerboard.png
coverAlt: Padrão de tabuleiro de xadrez
i18n:
  source: en
  sourceHash: eb6943eb38ce71fb
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Para um matemático, os movimentos do cubo formam um **grupo**: um conjunto de ações que podem ser combinadas, com um "desfazer" para cada uma.

## Inversos

Todo algoritmo tem um inverso. Para desfazer `R U R' U'`, leia de trás para frente e inverta cada movimento: `U R U' R'`. É exatamente assim que
nossos players 3D montam cada caso — eles aplicam o inverso do algoritmo a um cubo resolvido.

## Ordem

Repita qualquer algoritmo vezes suficientes e o cubo volta a ficar resolvido. `R U R' U'` precisa de 6 repetições; `R U` precisa de 105. Esse
número se chama **ordem** da sequência.

## Comutadores

Uma sequência como `A B A' B'` se chama **comutador**. Se A e B afetam quase as mesmas peças, o comutador muda só
algumas peças e deixa o resto intacto. Muitos algoritmos — e quase toda a resolução às cegas — são construídos assim.

Da próxima vez que aprender um algoritmo, procure sua estrutura. Normalmente são algumas ideias simples combinadas.
