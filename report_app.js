"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ===== ドラえもんの秘密道具 =====
let tools = [
  { id:1, name:"どこでもドア", description:"行きたい場所を思い浮かべて開けると，その場所につながるドア", price:"不明" },
  { id:2, name:"タケコプター", description:"頭につけると空を自由に飛べる道具", price:"不明" },
  { id:3, name:"ほんやくコンニャク", description:"食べるとどんな言葉でも話せて理解できるようになる", price:"不明" },
  { id:4, name:"スモールライト", description:"光を当てたものを小さくするライト", price:"不明" },
  { id:5, name:"タイムふろしき", description:"包んだものの時間を進めたり戻したりできるふろしき", price:"不明" },
];

// ===== ドラえもんの秘密道具のルーティング =====

// 一覧（Read）
app.get("/doraemon", (req, res) => {
  res.render('doraemon', {data: tools} );
});

// 新規登録画面（Create）※/doraemon/:number より前に書く
app.get("/doraemon/create", (req, res) => {
  res.redirect('/public/doraemon_new.html');
});

// 詳細表示（Read）
app.get("/doraemon/:number", (req, res) => {
  const number = req.params.number;
  const detail = tools[ number ];
  if( !detail ) return res.redirect('/doraemon');   // 存在しない番号は一覧へ戻す
  res.render('doraemon_detail', {id: number, data: detail} );
});

// 削除処理（Delete）
app.get("/doraemon/delete/:number", (req, res) => {
  const number = req.params.number;
  if( tools[ number ] ) tools.splice( number, 1 );
  res.redirect('/doraemon');
});

// 新規登録処理（Create）
app.post("/doraemon", (req, res) => {
  // 削除で番号が空いても重複しないよう，今あるidの最大値+1を新しいidにする
  let id = 1;
  for( let row of tools ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const name = req.body.name;
  const description = req.body.description;
  const price = req.body.price;
  tools.push( { id: id, name: name, description: description, price: price } );
  res.redirect('/doraemon');
});

// 編集画面（Update）
app.get("/doraemon/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = tools[ number ];
  if( !detail ) return res.redirect('/doraemon');
  res.render('doraemon_edit', {id: number, data: detail} );
});

// 更新処理（Update）
app.post("/doraemon/update/:number", (req, res) => {
  const number = req.params.number;
  if( !tools[ number ] ) return res.redirect('/doraemon');
  tools[ number ].name = req.body.name;
  tools[ number ].description = req.body.description;
  tools[ number ].price = req.body.price;
  res.redirect('/doraemon');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
