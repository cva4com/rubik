---
title: 魔術方塊與群論
description: 數學家為什麼喜愛魔術方塊：轉動、逆元與交換子。
pubDate: 2026-11-10T00:00:00.000Z
tags:
  - math
  - science
cover: ../../../assets/gallery/pattern-checkerboard.png
coverAlt: 棋盤格圖案
i18n:
  source: en
  sourceHash: eb6943eb38ce71fb
  machine: true
  reviewed: false
  translatedAt: '2026-12-16'
  model: claude-opus-5-5
---

在數學家眼中，魔術方塊的轉動構成了一個**群**：一組可以組合的操作，並且每個操作都有對應的「撤銷」。

## 逆公式

每個公式都有逆公式。要撤銷 `R U R' U'`，就把它倒過來讀，並把每一步反向：`U R U' R'`。我們的 3D 演示器
正是這樣設定每種情況的——對一個已還原的魔術方塊執行公式的逆。

## 階

任何公式重複足夠多次，魔術方塊都會回到還原狀態。`R U R' U'` 需要重複 6 次；`R U` 需要 105 次。這個
數字叫做轉動序列的**階**。

## 交換子

像 `A B A' B'` 這樣的序列叫做**交換子**。如果 A 和 B 影響的幾乎是同一批塊，交換子只會改變
少數幾個塊，其餘保持不變。許多公式——以及幾乎所有盲擰——都是這樣構造的。

下次學公式時，留意它的結構。通常它只是幾個簡單想法的組合。
