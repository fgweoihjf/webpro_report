"use strict";
// ===== 基本設定 =====
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ===== ゲームのガチャ履歴（/gacha） =====
// （これから実装する）

// ===== 食べ物のカロリー計算（/calorie） =====
// （これから実装する）

// ===== 家計簿（/kakeibo） =====
// （これから実装する）

// ===== サーバの起動 =====
app.listen(8080, () => console.log("Example app listening on port 8080!"));
