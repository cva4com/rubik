---
title: Kubus dan teori grup
description: 'Mengapa matematikawan menyukai Rubik''s Cube: gerakan, invers, dan komutator.'
pubDate: 2026-11-10T00:00:00.000Z
tags:
  - math
  - science
cover: ../../../assets/gallery/pattern-checkerboard.png
coverAlt: Pola papan catur
i18n:
  source: en
  sourceHash: eb6943eb38ce71fb
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Bagi matematikawan, gerakan kubus membentuk sebuah **grup**: kumpulan aksi yang bisa digabungkan, dengan "batalkan" untuk masing-masing.

## Invers

Setiap algoritma punya invers. Untuk membatalkan `R U R' U'`, baca terbalik dan balik setiap gerakan: `U R U' R'`. Persis seperti itulah
pemutar 3D kami menyiapkan setiap kasus — menerapkan invers algoritma pada kubus yang sudah selesai.

## Orde

Ulangi algoritma apa pun cukup banyak kali, dan kubus akan kembali selesai. `R U R' U'` butuh 6 kali ulang; `R U` butuh 105. Angka
ini disebut **orde** dari urutan gerakan.

## Komutator

Urutan seperti `A B A' B'` disebut **komutator**. Jika A dan B memengaruhi kepingan yang hampir sama, komutator hanya mengubah
beberapa kepingan dan membiarkan sisanya. Banyak algoritma — dan hampir semua penyelesaian dengan mata tertutup — dibangun dengan cara ini.

Lain kali kamu mempelajari algoritma, cari strukturnya. Biasanya itu gabungan beberapa ide sederhana.
