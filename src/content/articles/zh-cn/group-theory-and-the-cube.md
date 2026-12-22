---
title: 魔方与群论
description: 数学家为什么喜爱魔方：转动、逆元与交换子。
pubDate: 2026-11-10T00:00:00.000Z
tags:
  - math
  - science
cover: ../../../assets/gallery/pattern-checkerboard.png
coverAlt: 棋盘格图案
i18n:
  source: en
  sourceHash: eb6943eb38ce71fb
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

在数学家眼中，魔方的转动构成了一个**群**：一组可以组合的操作，并且每个操作都有对应的“撤销”。

## 逆公式

每个公式都有逆公式。要撤销 `R U R' U'`，就把它倒过来读，并把每一步反向：`U R U' R'`。我们的 3D 演示器
正是这样设置每种情况的——对一个已还原的魔方执行公式的逆。

## 阶

任何公式重复足够多次，魔方都会回到还原状态。`R U R' U'` 需要重复 6 次；`R U` 需要 105 次。这个
数字叫做转动序列的**阶**。

## 交换子

像 `A B A' B'` 这样的序列叫做**交换子**。如果 A 和 B 影响的几乎是同一批块，交换子只会改变
少数几个块，其余保持不变。许多公式——以及几乎所有盲拧——都是这样构造的。

下次学公式时，留意它的结构。通常它只是几个简单想法的组合。
