---
title: Der Würfel und die Gruppentheorie
description: 'Warum Mathematiker den Zauberwürfel lieben: Züge, Inverse und Kommutatoren.'
pubDate: 2026-11-10T00:00:00.000Z
tags:
  - math
  - science
cover: ../../../assets/gallery/pattern-checkerboard.png
coverAlt: Schachbrettmuster
i18n:
  source: en
  sourceHash: eb6943eb38ce71fb
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Für Mathematiker bilden die Züge des Würfels eine **Gruppe**: eine Menge von Aktionen, die man kombinieren kann, mit einem „Rückgängig“ für jede.

## Inverse

Jeder Algorithmus hat ein Inverses. Um `R U R' U'` rückgängig zu machen, liest du ihn rückwärts und kehrst jeden Zug um: `U R U' R'`. Genau so
stellen unsere 3D-Player jeden Fall ein – sie wenden das Inverse des Algorithmus auf einen gelösten Würfel an.

## Ordnung

Wiederhole einen Algorithmus oft genug, und der Würfel ist wieder gelöst. `R U R' U'` braucht 6 Wiederholungen, `R U` braucht 105. Diese
Zahl heißt **Ordnung** der Zugfolge.

## Kommutatoren

Eine Folge wie `A B A' B'` heißt **Kommutator**. Wenn A und B fast dieselben Teile betreffen, verändert der Kommutator nur
wenige Teile und lässt den Rest unberührt. Viele Algorithmen – und fast das gesamte Blindlösen – sind so aufgebaut.

Wenn du das nächste Mal einen Algorithmus lernst, achte auf seinen Aufbau. Meist sind es ein paar einfache Ideen, kombiniert.
