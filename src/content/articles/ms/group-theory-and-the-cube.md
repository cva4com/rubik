---
title: Kiub dan teori kumpulan
description: 'Mengapa ahli matematik menyukai Kiub Rubik: gerakan, songsangan dan komutator.'
pubDate: 2026-11-10T00:00:00.000Z
tags:
  - math
  - science
cover: ../../../assets/gallery/pattern-checkerboard.png
coverAlt: Corak papan dam
i18n:
  source: en
  sourceHash: eb6943eb38ce71fb
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

Bagi ahli matematik, gerakan kiub membentuk satu **kumpulan**: set tindakan yang boleh digabungkan, dengan "buat asal" bagi setiap satu.

## Songsangan

Setiap algoritma mempunyai songsangan. Untuk membuat asal `R U R' U'`, baca ia dari belakang dan terbalikkan setiap gerakan: `U R U' R'`. Begitulah caranya
pemain 3D kami menyediakan setiap kes — mereka menggunakan songsangan algoritma pada kiub yang sudah selesai.

## Peringkat

Ulang mana-mana algoritma cukup banyak kali dan kiub akan kembali selesai. `R U R' U'` memerlukan 6 ulangan; `R U` memerlukan 105. Nombor
ini dipanggil **peringkat** bagi jujukan gerakan.

## Komutator

Jujukan seperti `A B A' B'` dipanggil **komutator**. Jika A dan B menjejaskan kepingan yang hampir sama, komutator hanya mengubah
beberapa kepingan dan membiarkan yang lain. Banyak algoritma — dan hampir semua penyelesaian bertutup mata — dibina dengan cara ini.

Lain kali anda belajar algoritma, cari strukturnya. Biasanya ia gabungan beberapa idea mudah.
