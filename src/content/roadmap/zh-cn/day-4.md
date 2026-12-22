---
title: 中间层
summary: 把中间层的四个棱块向右或向左插入。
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

- 从打乱状态把前两层还原两次。
- 如果某个棱块错误地卡在中间层，就把任意一个顶层棱块插到那里，把它换出来。
