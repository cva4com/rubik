---
title: '43 Trillionen: die Stellungen des Würfels zählen'
description: Woher die berühmte Zahl 43.252.003.274.489.856.000 kommt.
pubDate: 2026-11-25T00:00:00.000Z
tags:
  - math
cover: ../../../assets/gallery/scrambled-3x3.png
coverAlt: Ein verdrehter 3×3-Würfel
i18n:
  source: en
  sourceHash: 3baa0f1f41671ec5
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Der 3×3 hat **43.252.003.274.489.856.000** mögliche Stellungen. So kann man sie zählen.

## Ecken

Es gibt 8 Ecken. Sie lassen sich auf 8! = 40.320 Arten anordnen, und jede kann auf 3 Arten verdreht sein: 3⁸. Die Drehung der
letzten Ecke ergibt sich aber aus den anderen, also teilen wir durch 3.

## Kanten

Es gibt 12 Kanten: 12! Anordnungen und 2¹² Kippungen. Auch hier ergibt sich die Kippung der letzten Kante aus den anderen: durch 2 teilen.

## Parität

Schließlich müssen Ecken und Kanten „gemeinsam“ getauscht werden: Man kann nicht nur zwei Kanten vertauschen. Das halbiert die Summe noch einmal.

## Alles zusammen

8! × 3⁸ × 12! × 2¹² ÷ (3 × 2 × 2) = 43.252.003.274.489.856.000.

Würdest du den Würfel auseinandernehmen und zufällig wieder zusammensetzen, bekämst du eine von 12-mal so vielen Stellungen – und in 11 von 12
Fällen ließe sich der Würfel durch Drehen nie lösen. Deshalb warnt dich unser [Löser](../../tools/solver/) vor einer gekippten Kante oder verdrehten Ecke.
