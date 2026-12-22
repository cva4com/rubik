---
title: El cubo y la teoría de grupos
description: >-
  Por qué a los matemáticos les encanta el cubo de Rubik: movimientos, inversos
  y conmutadores.
pubDate: 2026-11-10T00:00:00.000Z
tags:
  - math
  - science
cover: ../../../assets/gallery/pattern-checkerboard.png
coverAlt: Patrón de tablero de ajedrez
i18n:
  source: en
  sourceHash: eb6943eb38ce71fb
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Para un matemático, los movimientos del cubo forman un **grupo**: un conjunto de acciones que se pueden combinar, con un «deshacer» para cada una.

## Inversos

Todo algoritmo tiene un inverso. Para deshacer `R U R' U'`, léelo al revés e invierte cada movimiento: `U R U' R'`. Así es exactamente como
nuestros reproductores 3D preparan cada caso: aplican el inverso del algoritmo a un cubo resuelto.

## Orden

Repite cualquier algoritmo suficientes veces y el cubo vuelve a estar resuelto. `R U R' U'` necesita 6 repeticiones; `R U` necesita 105. Este
número se llama **orden** de la secuencia.

## Conmutadores

Una secuencia como `A B A' B'` se llama **conmutador**. Si A y B afectan casi a las mismas piezas, el conmutador solo cambia
unas pocas piezas y deja el resto intacto. Muchos algoritmos, y casi toda la resolución a ciegas, se construyen así.

La próxima vez que aprendas un algoritmo, busca su estructura. Normalmente son unas pocas ideas sencillas combinadas.
