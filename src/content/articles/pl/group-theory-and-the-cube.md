---
title: Kostka i teoria grup
description: 'Dlaczego matematycy kochają kostkę Rubika: ruchy, odwrotności i komutatory.'
pubDate: 2026-11-10T00:00:00.000Z
tags:
  - math
  - science
cover: ../../../assets/gallery/pattern-checkerboard.png
coverAlt: Wzór szachownicy
i18n:
  source: en
  sourceHash: eb6943eb38ce71fb
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Dla matematyka ruchy kostki tworzą **grupę**: zbiór działań, które można łączyć, z „cofnięciem” dla każdego z nich.

## Odwrotności

Każdy algorytm ma swoją odwrotność. Aby cofnąć `R U R' U'`, przeczytaj go od tyłu i odwróć każdy ruch: `U R U' R'`. Dokładnie tak
nasze odtwarzacze 3D przygotowują każdy przypadek — stosują odwrotność algorytmu do ułożonej kostki.

## Rząd

Powtórz dowolny algorytm wystarczająco wiele razy, a kostka wróci do ułożenia. `R U R' U'` wymaga 6 powtórzeń, `R U` — 105. Ta
liczba nazywa się **rzędem** sekwencji.

## Komutatory

Sekwencję taką jak `A B A' B'` nazywamy **komutatorem**. Jeśli A i B dotyczą prawie tych samych elementów, komutator zmienia tylko
kilka z nich, a resztę zostawia nietkniętą. Tak zbudowanych jest wiele algorytmów — i prawie całe układanie na ślepo.

Gdy następnym razem będziesz uczyć się algorytmu, poszukaj jego struktury. Zwykle to kilka prostych pomysłów połączonych razem.
