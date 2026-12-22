---
title: '43 trillones: contando las posiciones del cubo'
description: De dónde sale el famoso número 43.252.003.274.489.856.000.
pubDate: 2026-11-25T00:00:00.000Z
tags:
  - math
cover: ../../../assets/gallery/scrambled-3x3.png
coverAlt: Un cubo 3×3 desordenado
i18n:
  source: en
  sourceHash: 3baa0f1f41671ec5
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

El 3×3 tiene **43.252.003.274.489.856.000** posiciones posibles. Así se cuentan.

## Esquinas

Hay 8 esquinas. Se pueden colocar de 8! = 40.320 maneras, y cada una puede estar girada de 3 formas: 3⁸. Pero el giro de la
última esquina depende de las demás, así que dividimos entre 3.

## Aristas

Hay 12 aristas: 12! colocaciones y 2¹² volteos. De nuevo, el volteo de la última arista depende de las demás: dividimos entre 2.

## Paridad

Por último, las esquinas y las aristas tienen que intercambiarse «a la vez»: no se pueden intercambiar solo dos aristas. Eso vuelve a dividir el total a la mitad.

## Todo junto

8! × 3⁸ × 12! × 2¹² ÷ (3 × 2 × 2) = 43.252.003.274.489.856.000.

Si desmontaras el cubo y lo volvieras a montar al azar, obtendrías una de 12 veces más posiciones, y en 11 de cada 12
casos el cubo nunca podría resolverse girando. Por eso nuestro [solucionador](../../tools/solver/) te avisa si hay una arista volteada o una esquina girada.
