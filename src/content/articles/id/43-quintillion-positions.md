---
title: '43 kuintiliun: menghitung posisi kubus'
description: Dari mana asal angka terkenal 43.252.003.274.489.856.000.
pubDate: 2026-11-25T00:00:00.000Z
tags:
  - math
cover: ../../../assets/gallery/scrambled-3x3.png
coverAlt: Kubus 3×3 yang teracak
i18n:
  source: en
  sourceHash: 3baa0f1f41671ec5
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Kubus 3×3 punya **43.252.003.274.489.856.000** kemungkinan posisi. Begini cara menghitungnya.

## Sudut

Ada 8 sudut. Sudut-sudut ini bisa disusun dengan 8! = 40.320 cara, dan masing-masing bisa terpelintir dengan 3 cara: 3⁸. Namun pelintiran
sudut terakhir ditentukan oleh sudut lainnya, jadi kita bagi dengan 3.

## Rusuk

Ada 12 rusuk: 12! susunan dan 2¹² kemungkinan terbalik. Lagi-lagi, terbaliknya rusuk terakhir ditentukan oleh rusuk lain: bagi dengan 2.

## Paritas

Terakhir, sudut dan rusuk harus ditukar "bersamaan": kamu tidak bisa menukar hanya dua rusuk. Itu membagi dua totalnya sekali lagi.

## Semuanya digabung

8! × 3⁸ × 12! × 2¹² ÷ (3 × 2 × 2) = 43.252.003.274.489.856.000.

Jika kamu membongkar kubus lalu merakitnya kembali secara acak, kamu akan mendapat salah satu dari 12 kali lebih banyak posisi — dan pada 11 dari 12
kasus kubus itu tidak akan pernah bisa diselesaikan dengan memutar. Karena itulah [solver](../../tools/solver/) kami memperingatkanmu tentang rusuk terbalik atau sudut terpelintir.
