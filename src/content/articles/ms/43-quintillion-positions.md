---
title: '43 kuintilion: mengira kedudukan kiub'
description: 'Dari mana datangnya nombor terkenal 43,252,003,274,489,856,000.'
pubDate: 2026-11-25T00:00:00.000Z
tags:
  - math
cover: ../../../assets/gallery/scrambled-3x3.png
coverAlt: Kiub 3×3 yang berselerak
i18n:
  source: en
  sourceHash: 3baa0f1f41671ec5
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Kiub 3×3 mempunyai **43,252,003,274,489,856,000** kedudukan yang mungkin. Begini cara mengiranya.

## Bucu

Terdapat 8 bucu. Ia boleh disusun dalam 8! = 40,320 cara, dan setiap satu boleh dipiuh dalam 3 cara: 3⁸. Tetapi piuhan
bucu terakhir ditentukan oleh yang lain, jadi kita bahagi dengan 3.

## Tepi

Terdapat 12 tepi: 12! susunan dan 2¹² terbalikan. Sekali lagi, terbalikan tepi terakhir ditentukan oleh yang lain: bahagi dengan 2.

## Pariti

Akhir sekali, bucu dan tepi mesti ditukar "bersama": anda tidak boleh menukar dua tepi sahaja. Ini membahagi dua jumlahnya sekali lagi.

## Semua sekali

8! × 3⁸ × 12! × 2¹² ÷ (3 × 2 × 2) = 43,252,003,274,489,856,000.

Jika anda membuka kiub dan memasangnya semula secara rawak, anda akan mendapat salah satu daripada 12 kali lebih banyak kedudukan — dan dalam 11 daripada 12
kes kiub itu tidak akan dapat diselesaikan dengan memusing. Sebab itulah [penyelesai](../../tools/solver/) kami memberi amaran tentang tepi terbalik atau bucu terpiuh.
