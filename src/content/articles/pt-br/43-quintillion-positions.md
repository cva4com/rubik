---
title: '43 quintilhões: contando as posições do cubo'
description: De onde vem o famoso número 43.252.003.274.489.856.000.
pubDate: 2026-11-25T00:00:00.000Z
tags:
  - math
cover: ../../../assets/gallery/scrambled-3x3.png
coverAlt: Um cubo 3×3 embaralhado
i18n:
  source: en
  sourceHash: 3baa0f1f41671ec5
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

O 3×3 tem **43.252.003.274.489.856.000** posições possíveis. Veja como contá-las.

## Cantos

São 8 cantos. Eles podem ser organizados de 8! = 40.320 formas, e cada um pode estar girado de 3 maneiras: 3⁸. Mas o giro do
último canto é determinado pelos outros, então dividimos por 3.

## Arestas

São 12 arestas: 12! arranjos e 2¹² inversões. De novo, a inversão da última aresta é determinada pelas outras: dividimos por 2.

## Paridade

Por fim, cantos e arestas precisam ser trocados "juntos": não dá para trocar só duas arestas. Isso divide o total pela metade mais uma vez.

## Juntando tudo

8! × 3⁸ × 12! × 2¹² ÷ (3 × 2 × 2) = 43.252.003.274.489.856.000.

Se você desmontasse o cubo e o montasse de novo ao acaso, obteria uma entre 12 vezes mais posições — e em 11 de cada 12
casos o cubo nunca poderia ser resolvido girando. É por isso que nosso [resolvedor](../../tools/solver/) avisa sobre uma aresta invertida ou um canto girado.
