---
title: 中間層
summary: 把中間層的四個稜塊向右或向左插入。
day: 4
minutes: 15
tasks:
  - kind: read
    ref: 3x3-beginner/04-second-layer
  - kind: selfmake
    alg: U R U' R' U' F' U F
    setup: F' U' F U R U R' U'
  - kind: selfmake
    alg: U' L' U L U F U' F'
    setup: F U F' U' L' U' L U
i18n:
  source: en
  sourceHash: 53976fca5e4defc0
  machine: true
  reviewed: false
  translatedAt: '2026-12-22'
  model: claude-sonnet-5-6
---

- 從打亂狀態把前兩層還原兩次。
- 如果某個稜塊錯誤地卡在中間層，就把任意一個頂層稜塊插到那裡，把它換出來。
