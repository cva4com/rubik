---
title: '43 trillions : compter les positions du cube'
description: D'où vient le célèbre nombre 43 252 003 274 489 856 000.
pubDate: 2026-11-25T00:00:00.000Z
tags:
  - math
cover: ../../../assets/gallery/scrambled-3x3.png
coverAlt: Un cube 3×3 mélangé
i18n:
  source: en
  sourceHash: 3baa0f1f41671ec5
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Le 3×3 compte **43 252 003 274 489 856 000** positions possibles. Voici comment les dénombrer.

## Les coins

Il y a 8 coins. On peut les disposer de 8! = 40 320 façons, et chacun peut être tourné de 3 manières : 3⁸. Mais l'orientation du
dernier coin est imposée par les autres : on divise donc par 3.

## Les arêtes

Il y a 12 arêtes : 12! dispositions et 2¹² retournements. Là encore, le retournement de la dernière arête est imposé par les autres : on divise par 2.

## La parité

Enfin, coins et arêtes doivent être échangés « ensemble » : impossible d'échanger seulement deux arêtes. Cela divise encore le total par deux.

## En résumé

8! × 3⁸ × 12! × 2¹² ÷ (3 × 2 × 2) = 43 252 003 274 489 856 000.

Si vous démontiez le cube et le remontiez au hasard, vous obtiendriez l'une de 12 fois plus de positions — et dans 11 cas sur 12,
le cube ne pourrait jamais être résolu en tournant les faces. C'est pourquoi notre [solveur](../../tools/solver/) vous prévient en cas d'arête retournée ou de coin tourné.
