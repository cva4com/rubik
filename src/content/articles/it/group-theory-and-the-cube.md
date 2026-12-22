---
title: Il cubo e la teoria dei gruppi
description: 'Perché i matematici amano il cubo di Rubik: mosse, inversi e commutatori.'
pubDate: 2026-11-10T00:00:00.000Z
tags:
  - math
  - science
cover: ../../../assets/gallery/pattern-checkerboard.png
coverAlt: Motivo a scacchiera
i18n:
  source: en
  sourceHash: eb6943eb38ce71fb
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Per un matematico, le mosse del cubo formano un **gruppo**: un insieme di azioni che si possono combinare, ognuna con il suo «annulla».

## Inversi

Ogni algoritmo ha un inverso. Per annullare `R U R' U'`, leggilo al contrario e inverti ogni mossa: `U R U' R'`. È proprio così che
i nostri player 3D preparano ogni caso: applicano l'inverso dell'algoritmo a un cubo risolto.

## Ordine

Ripeti un algoritmo abbastanza volte e il cubo torna risolto. `R U R' U'` richiede 6 ripetizioni; `R U` ne richiede 105. Questo
numero si chiama **ordine** della sequenza.

## Commutatori

Una sequenza come `A B A' B'` si chiama **commutatore**. Se A e B toccano quasi gli stessi pezzi, il commutatore cambia solo
pochi pezzi e lascia intatto il resto. Molti algoritmi, e quasi tutta la risoluzione alla cieca, sono costruiti così.

La prossima volta che impari un algoritmo, cerca la sua struttura. Di solito sono poche idee semplici combinate.
