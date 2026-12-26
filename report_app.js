"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ===== ドラえもんの秘密道具 =====
let tools = [
  { id:1, name:"どこでもドア", description:"行きたい場所を思い浮かべて開けると，その場所につながるドア", price:"5000円" },
  { id:2, name:"タケコプター", description:"頭につけると空を自由に飛べる道具", price:"1000円" },
  { id:3, name:"ほんやくコンニャク", description:"食べるとどんな言葉でも話せて理解できるようになる", price:"500円" },
  { id:4, name:"スモールライト", description:"光を当てたものを小さくするライト", price:"1000円" },
  { id:5, name:"タイムふろしき", description:"包んだものの時間を進めたり戻したりできるふろしき", price:"5000円" },
];

// ===== ドラえもんの秘密道具のルーティング =====

// 一覧（Read）と検索
app.get("/doraemon", (req, res) => {
  let keyword = req.query.price;      // 検索欄に入力された参考価格
  if( keyword == undefined ) keyword = "";
  let result = [];
  let number = 0;
  for( let row of tools ) {
    // 検索欄が空ならすべて，入力があれば参考価格が一致するものだけを選ぶ
    if( keyword == "" || row.price == keyword ) {
      result.push( { number: number, row: row } );   // 元の配列の番号も一緒に記録する
    }
    number += 1;
  }
  res.render('doraemon', {data: result, keyword: keyword} );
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

// ===== ONE OK ROCKの楽曲 =====
let songs = [
  { id:1, title:"完全感覚Dreamer", album:"Niche Syndrome", year:2010 },
  { id:2, title:"Wherever you are", album:"Niche Syndrome", year:2010 },
  { id:3, title:"The Beginning", album:"人生×僕=", year:2013 },
  { id:4, title:"Mighty Long Fall", album:"35xxxv", year:2015 },
  { id:5, title:"We are", album:"Ambitions", year:2017 },
  { id:6, title:"Stand Out Fit In", album:"Eye of the Storm", year:2019 },
];

// ===== ONE OK ROCKの楽曲のルーティング =====

// 一覧（Read）と検索
app.get("/oneokrock", (req, res) => {
  let keyword = req.query.album;      // 検索欄に入力されたアルバム名
  if( keyword == undefined ) keyword = "";
  let result = [];
  let number = 0;
  for( let row of songs ) {
    // 検索欄が空ならすべて，入力があればアルバム名が一致するものだけを選ぶ
    if( keyword == "" || row.album == keyword ) {
      result.push( { number: number, row: row } );   // 元の配列の番号も一緒に記録する
    }
    number += 1;
  }
  res.render('oneokrock', {data: result, keyword: keyword} );
});

// 新規登録画面（Create）※/oneokrock/:number より前に書く
app.get("/oneokrock/create", (req, res) => {
  res.redirect('/public/oneokrock_new.html');
});

// 詳細表示（Read）
app.get("/oneokrock/:number", (req, res) => {
  const number = req.params.number;
  const detail = songs[ number ];
  if( !detail ) return res.redirect('/oneokrock');   // 存在しない番号は一覧へ戻す
  res.render('oneokrock_detail', {id: number, data: detail} );
});

// 削除処理（Delete）
app.get("/oneokrock/delete/:number", (req, res) => {
  const number = req.params.number;
  if( songs[ number ] ) songs.splice( number, 1 );
  res.redirect('/oneokrock');
});

// 新規登録処理（Create）
app.post("/oneokrock", (req, res) => {
  // 削除で番号が空いても重複しないよう，今あるidの最大値+1を新しいidにする
  let id = 1;
  for( let row of songs ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const title = req.body.title;
  const album = req.body.album;
  const year = Number( req.body.year );   // フォームの値は文字列なので数値に変換
  songs.push( { id: id, title: title, album: album, year: year } );
  res.redirect('/oneokrock');
});

// 編集画面（Update）
app.get("/oneokrock/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = songs[ number ];
  if( !detail ) return res.redirect('/oneokrock');
  res.render('oneokrock_edit', {id: number, data: detail} );
});

// 更新処理（Update）
app.post("/oneokrock/update/:number", (req, res) => {
  const number = req.params.number;
  if( !songs[ number ] ) return res.redirect('/oneokrock');
  songs[ number ].title = req.body.title;
  songs[ number ].album = req.body.album;
  songs[ number ].year = Number( req.body.year );
  res.redirect('/oneokrock');
});

// ===== 今週のランチメニュー =====
let lunches = [
  { id:1, day:"月曜日", menu:"カレーライス", price:450 },
  { id:2, day:"火曜日", menu:"唐揚げ定食", price:550 },
  { id:3, day:"水曜日", menu:"醤油ラーメン", price:480 },
  { id:4, day:"木曜日", menu:"親子丼", price:500 },
  { id:5, day:"金曜日", menu:"ハンバーグ定食", price:600 },
];

// ===== 今週のランチメニューのルーティング =====

// 一覧（Read）と検索
app.get("/lunch", (req, res) => {
  let keyword = req.query.day;      // 検索欄に入力された曜日
  if( keyword == undefined ) keyword = "";
  let result = [];
  let number = 0;
  for( let row of lunches ) {
    // 検索欄が空ならすべて，入力があれば曜日が一致するものだけを選ぶ
    if( keyword == "" || row.day == keyword ) {
      result.push( { number: number, row: row } );   // 元の配列の番号も一緒に記録する
    }
    number += 1;
  }
  res.render('lunch', {data: result, keyword: keyword} );
});

// 新規登録画面（Create）※/lunch/:number より前に書く
app.get("/lunch/create", (req, res) => {
  res.redirect('/public/lunch_new.html');
});

// 詳細表示（Read）
app.get("/lunch/:number", (req, res) => {
  const number = req.params.number;
  const detail = lunches[ number ];
  if( !detail ) return res.redirect('/lunch');   // 存在しない番号は一覧へ戻す
  res.render('lunch_detail', {id: number, data: detail} );
});

// 削除処理（Delete）
app.get("/lunch/delete/:number", (req, res) => {
  const number = req.params.number;
  if( lunches[ number ] ) lunches.splice( number, 1 );
  res.redirect('/lunch');
});

// 新規登録処理（Create）
app.post("/lunch", (req, res) => {
  // 削除で番号が空いても重複しないよう，今あるidの最大値+1を新しいidにする
  let id = 1;
  for( let row of lunches ) {
    if( row.id >= id ) id = row.id + 1;
  }
  const day = req.body.day;
  const menu = req.body.menu;
  const price = Number( req.body.price );   // フォームの値は文字列なので数値に変換
  lunches.push( { id: id, day: day, menu: menu, price: price } );
  res.redirect('/lunch');
});

// 編集画面（Update）
app.get("/lunch/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = lunches[ number ];
  if( !detail ) return res.redirect('/lunch');
  res.render('lunch_edit', {id: number, data: detail} );
});

// 更新処理（Update）
app.post("/lunch/update/:number", (req, res) => {
  const number = req.params.number;
  if( !lunches[ number ] ) return res.redirect('/lunch');
  lunches[ number ].day = req.body.day;
  lunches[ number ].menu = req.body.menu;
  lunches[ number ].price = Number( req.body.price );
  res.redirect('/lunch');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
