---
title: '43 trilioni: contare le posizioni del cubo'
description: Da dove viene il famoso numero 43.252.003.274.489.856.000.
pubDate: 2026-11-25T00:00:00.000Z
tags:
  - math
cover: ../../../assets/gallery/scrambled-3x3.png
coverAlt: Un cubo 3×3 mescolato
i18n:
  source: en
  sourceHash: 3baa0f1f41671ec5
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Il 3×3 ha **43.252.003.274.489.856.000** posizioni possibili. Ecco come contarle.

## Angoli

Ci sono 8 angoli. Si possono disporre in 8! = 40.320 modi, e ognuno può essere ruotato in 3 modi: 3⁸. Ma la rotazione
dell'ultimo angolo è determinata dagli altri, quindi dividiamo per 3.

## Spigoli

Ci sono 12 spigoli: 12! disposizioni e 2¹² capovolgimenti. Anche qui il capovolgimento dell'ultimo spigolo è determinato dagli altri: dividiamo per 2.

## Parità

Infine, angoli e spigoli devono essere scambiati «insieme»: non si possono scambiare solo due spigoli. Questo dimezza ancora il totale.

## Mettendo tutto insieme

8! × 3⁸ × 12! × 2¹² ÷ (3 × 2 × 2) = 43.252.003.274.489.856.000.

Se smontassi il cubo e lo rimontassi a caso, otterresti una tra 12 volte più posizioni, e in 11 casi su 12
il cubo non si potrebbe mai risolvere girando. Per questo il nostro [risolutore](../../tools/solver/) ti avvisa se c'è uno spigolo capovolto o un angolo ruotato.
