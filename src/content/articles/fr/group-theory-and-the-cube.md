---
title: Le cube et la théorie des groupes
description: >-
  Pourquoi les mathématiciens adorent le Rubik's Cube : mouvements, inverses et
  commutateurs.
pubDate: 2026-11-10T00:00:00.000Z
tags:
  - math
  - science
cover: ../../../assets/gallery/pattern-checkerboard.png
coverAlt: Motif en damier
i18n:
  source: en
  sourceHash: eb6943eb38ce71fb
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Pour un mathématicien, les mouvements du cube forment un **groupe** : un ensemble d'actions que l'on peut combiner, avec une « annulation » pour chacune.

## Inverses

Tout algorithme a un inverse. Pour annuler `R U R' U'`, lisez-le à l'envers et inversez chaque mouvement : `U R U' R'`. C'est exactement ainsi que
nos lecteurs 3D préparent chaque cas : ils appliquent l'inverse de l'algorithme à un cube résolu.

## Ordre

Répétez n'importe quel algorithme assez de fois et le cube revient résolu. `R U R' U'` demande 6 répétitions ; `R U` en demande 105. Ce
nombre s'appelle l'**ordre** de la séquence.

## Commutateurs

Une séquence comme `A B A' B'` s'appelle un **commutateur**. Si A et B touchent presque les mêmes pièces, le commutateur ne change que
quelques pièces et laisse le reste intact. Beaucoup d'algorithmes — et presque toute la résolution à l'aveugle — sont construits ainsi.

La prochaine fois que vous apprendrez un algorithme, cherchez sa structure. Ce sont généralement quelques idées simples combinées.
