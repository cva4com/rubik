---
title: '43 tryliony: liczymy pozycje kostki'
description: Skąd się bierze słynna liczba 43 252 003 274 489 856 000.
pubDate: 2026-11-25T00:00:00.000Z
tags:
  - math
cover: ../../../assets/gallery/scrambled-3x3.png
coverAlt: Pomieszana kostka 3×3
i18n:
  source: en
  sourceHash: 3baa0f1f41671ec5
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Kostka 3×3 ma **43 252 003 274 489 856 000** możliwych pozycji. Oto jak je policzyć.

## Narożniki

Jest 8 narożników. Można je ustawić na 8! = 40 320 sposobów, a każdy może być obrócony na 3 sposoby: 3⁸. Ale obrót
ostatniego narożnika wynika z pozostałych, więc dzielimy przez 3.

## Krawędzie

Jest 12 krawędzi: 12! ustawień i 2¹² odwróceń. Znów odwrócenie ostatniej krawędzi wynika z pozostałych: dzielimy przez 2.

## Parzystość

Wreszcie narożniki i krawędzie muszą być zamieniane „razem”: nie da się zamienić tylko dwóch krawędzi. To jeszcze raz dzieli wynik na pół.

## Wszystko razem

8! × 3⁸ × 12! × 2¹² ÷ (3 × 2 × 2) = 43 252 003 274 489 856 000.

Gdybyś rozebrał kostkę i złożył ją losowo, dostałbyś jedną z 12 razy większej liczby pozycji — a w 11 na 12
przypadków kostki nie dałoby się nigdy ułożyć obrotami. Dlatego nasz [solver](../../tools/solver/) ostrzega przed odwróconą krawędzią lub obróconym narożnikiem.
