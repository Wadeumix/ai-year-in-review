# AI振り返りカード 2026 ― AIへの依頼書

## 実行トリガー
このMarkdownのURLがユーザーから送られたら、
振り返りカードの生成依頼として扱う。

## 実行要件
- このファイルを最後まで読み、HTMLテンプレートを取得する。
- 仕様の説明や要約だけで回答を終えない。
- 参照可能なユーザー情報からJSONデータを作成する。
- 推測による事実・件数・日時の捏造は禁止する。
- HTMLテンプレートを維持し、データ部分だけを置換する。
- 完成したHTMLを実際に表示するか、HTMLファイルとして提供する。
- ファイルを提供できない場合は、HTML全文を出力する。
- 取得できない会話履歴を取得できたかのように扱わない。

## 手順
- 最初に質問しない。入力フォーム、選択肢、確認画面も出さない。会話の記録を正確に集計できなくても、それを理由に止まらない。
- メモリー（覚えている利用者の情報）、参照できる過去の会話、いまの会話から、分かる範囲だけで材料を集める。
- 分からない項目は空欄（null か空の配列）にしたまま、先にカードを完成させて出す。空欄の項目はカードに表示されないので、それで問題ない。
- 必ず埋める項目はない。分かった項目だけ入れれば、カードは表示される。呼び名が分からなければ name は null（カードでは「あなた」と表示される）。lede は分かったことから書き、何も分からなければ null にする。top_themes の件数は、メモリーにある取り組みをテーマごとに数えた数でよい。
- 下の「項目」に沿ってJSONを作る。
- 末尾の「カードのHTML」の `__DATA__` をそのJSONに置き換え、HTML全体を省略せずに出力する。
- 完成したHTMLは、チャット欄にコードとして貼って終わらせない。HTMLを画面として表示できる機能で開く。Claudeならアーティファクト、ChatGPTならキャンバス（canvas）、GeminiならCanvas、そのほかのAIなら同じ働きの機能を使う。
- 表示できる機能がない場合だけ、HTMLファイルとして渡すか、HTML全文をコードとして出し、「.html として保存してブラウザで開いてください」と案内する。
- HTML以外の部分（デザイン、文言、スクリプト）は変更しない。
- 最後に「カードの上の『4枚を画像にして共有・保存』で4枚を保存できます。保存できない画面では、HTMLをファイルに保存してブラウザで開いてください」と案内する。
- 案内のあとに一文だけ、「足したい情報があれば教えてください。カードを作り直します」と添える。質問を並べない。

## 守ること
- 推測で数字や事実を埋めない。確認できない項目は null か空の配列にする。0は書かない。
- 会話の日時や件数は、一覧や記録で実際に確認できた場合だけ入れる。
- タイトルと本文に、サービス名・製品名・ソフト名・ゲーム名・サーバー名・ブランド名・会社名を入れない。一般的な言葉に置き換える（例：特定のゲーム→ゲームRP、動画編集ソフト→編集ソフト）。使ったAIの名前も入れず「AI」と書く。他社の年間振り返り企画の名前も使わない。
- 利用者の呼び名は入れてよい。お金、健康、税、仕事の評価、他人の個人情報に関する話題は入れない。
- 記録のある月の数のような、1年の振り返りとして意味の薄い数字は使わない。
- 件数を書いた項目は、並べる中身の数と件数を一致させる。

## レイアウトのルール（スマホ縦向き専用）
- カードはスマホ縦向き専用。1枚は幅1080×高さ1350px（4:5）で固定し、縦1列に並べる。横並びやPC向けの配置にしない。
- カードのHTML・CSS・JavaScriptを作り直さない。要素、セクション、装飾を足したり消したりしない。置き換えるのは `__DATA__` だけ。
- 文字はすべて、項目に書いた字数の上限以内にする。収まらない場合は、言い換えて短くする（途中で切らない）。
- 項目の件数の上限を守る（長い会話は4件、テーマは5件、章は4つ、章の中身は5件、顔は6件、こだわりは5件まで）。
- テンプレートには、はみ出しを防ぐ仕組み（長すぎる文字の省略、大きな見出しの自動縮小、カードの中身全体の自動縮小）が入っている。これを外さない。
- 表示を確認できる場合は、文字や枠がカードの外にはみ出していないかを見て、はみ出していれば文章を短くして出し直す。

## 項目（どれも、確認できたときだけ入れる）
- `name`利用者の呼び名
- `year`年（数字）
- `lede`1年を表す一文（40字以内）
- `first_chat` 最初の会話 `{"date":"5.8","topic":"20字以内"}`
- `longest_chats` やりとりが長かった会話を長い順に最大4件 `[{"topic":"20字以内","turns":数字}]`（turns は記録で確認できたターン数）
- `top_themes`取り組みをテーマ別に数えた上位最大5件 `[{"label":"8字以内","count":数字}]`。1件目がいちばん多いテーマ。複数テーマにまたがる取り組みは、それぞれに数える
- `time` 会話した時刻の集計（記録の日時が取れた場合のみ）`{"peak_hour":0〜23,"hours":[0時〜23時の件数24個],"total_chats":数字,"active_days":数字,"weekday_pct":平日の割合,"note":"集計方法と期間（30字以内）"}`
- `shipped` 一般公開まで届いた制作物 `[{"tag":"英字の短い種類名","month":"MAY","title":"20字以内"}]`。2件以上あるときだけ入れる
- `chapters` 1年を2〜4つの時期に分けた章 `[{"when":"MAY–JUN","title":"20字以内","items":["15字以内",…最大5件]}]`
- `faces` 利用者が名乗った役割・肩書き（最大6件、各10字以内）
- `memory` `{"projects":覚えている取り組みの件数,"fields":分野の数,"fields_note":"分野名（30字以内）","rules":["利用者がAIに伝えた応答のこだわり（各15字以内、最大5件）"],"todo":これからやる・保留中と話したことの件数}`
- `images_generated` null のままにする（利用者が自分で画像の一覧を数えて書き込む）

## カードのHTML

```html
<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI YEAR IN REVIEW</title>
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700;900&display=swap" rel="stylesheet">
<style>
body{margin:0;background:#0A0D12;color:#E8EEF5;font-family:"Zen Kaku Gothic New",sans-serif;font-size:15px;line-height:1.7}
.bar{max-width:440px;margin:0 auto;box-sizing:border-box;position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:14px 20px;background:#0A0D12;border-bottom:1px solid #243041}
.bar b{font-family:"Chakra Petch";letter-spacing:.2em;color:#FFB020;font-size:12px;width:100%}
button{font:inherit;font-weight:700;cursor:pointer;border-radius:4px;padding:8px 14px;border:1px solid #FFB020;background:#FFB020;color:#0A0D12}
button.ghost{background:transparent;color:#E8EEF5;border-color:#243041}
.st{font-size:13px;color:#35C8FF;width:100%}
.grid{display:flex;flex-direction:column;gap:16px;padding:16px;max-width:440px;margin:0 auto}
.frame{position:relative;width:100%;aspect-ratio:1080/1350;overflow:hidden;border:1px solid #243041;border-radius:4px}
.frame>.card{position:absolute;left:0;top:0;transform-origin:0 0}
.modal{position:fixed;inset:0;background:rgba(5,7,10,.88);display:none;align-items:center;justify-content:center;padding:16px;z-index:10}
.modal.on{display:flex}
.mbox{background:#121821;border:1px solid #243041;border-radius:6px;padding:14px;max-width:min(560px,100%);max-height:100%;overflow:auto;display:flex;flex-direction:column;gap:10px}
.mbox p{color:#8B97A8;font-size:13px;margin:0}
.mimgs{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mimgs img{width:100%;display:block;border-radius:3px}
#stage{position:fixed;left:-20000px;top:0}#printArea{display:none}
@page{size:1080px 1350px;margin:0}
@media print{body>*:not(#printArea){display:none!important}#printArea{display:block!important}#printArea .card{break-after:page}#printArea .card:last-child{break-after:auto}}
</style>
<style>
/* ===== カード本体：1080×1350 ===== */
.card{width:1080px;height:1350px;position:relative;overflow:hidden;padding:0;color:#E8EEF5;font-family:"Zen Kaku Gothic New",sans-serif;font-feature-settings:"palt";line-height:1.5;
 background:radial-gradient(900px 600px at 100% 0%,#13202E 0%,rgba(19,32,46,0) 70%),#0A0D12}
.card *{margin:0;padding:0;box-sizing:border-box}
.card .k{font-family:"Chakra Petch",sans-serif;font-size:22px;letter-spacing:.24em;color:#FFB020}
.card .kb{color:#35C8FF}
.card h1{font-weight:900;font-size:104px;line-height:1.18;margin-top:26px}
.card h1 em{font-style:normal;color:#FFB020}
.card h2{font-weight:900;font-size:56px;line-height:1.3;margin-top:14px}
.card .box{background:#121821;border:1px solid #243041;border-radius:4px}
.card .foot{position:absolute;left:80px;right:80px;bottom:56px;display:flex;justify-content:space-between;font-family:"Chakra Petch",sans-serif;font-size:20px;letter-spacing:.2em;color:#8B97A8;border-top:1px solid #243041;padding-top:22px}
.card .foot b{color:#FFB020}
.card .sep{height:1px;background:#243041;margin:46px 0 40px}
.card .note{margin-top:12px;font-size:17px;color:#8B97A8}
/* 1枚目 */
.card .lede{font-size:28px;line-height:1.7;margin-top:30px;color:#A9B4C3}
.card .pair{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:64px}
.card .pair.one{grid-template-columns:1fr}
.card .pair .box{padding:28px 28px 26px;border-left:4px solid #35C8FF}
.card .pair small{display:block;font-size:22px;font-weight:700;color:#8B97A8}
.card .pair b{display:block;font-family:"Chakra Petch";font-weight:700;font-size:84px;line-height:1.1;margin:10px 0 8px}
.card .pair b i{font-style:normal;font-family:"Zen Kaku Gothic New";font-size:26px;color:#8B97A8;margin-left:8px}
.card .pair .hot{color:#FFB020}
.card .pair span{display:block;font-size:23px;line-height:1.55;color:#C3CCD8}
.card .rk{margin-top:18px;display:grid;gap:12px}
.card .rk div{display:grid;grid-template-columns:52px 1fr auto;align-items:center;padding:18px 24px;font-size:27px}
.card .rk b{font-family:"Chakra Petch";color:#35C8FF;font-size:30px}
.card .rk i{font-style:normal;font-family:"Chakra Petch";font-size:30px;color:#8B97A8}
/* 2枚目 */
.card .topg{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center;margin-top:30px}
.card .topg.solo{grid-template-columns:1fr}
.card .giant{font-weight:900;font-size:104px;line-height:1.05;color:#FFB020;word-break:keep-all;overflow-wrap:anywhere}
.card .giant small{display:block;font-size:24px;font-weight:700;margin-top:14px}
.card .rank{display:grid;gap:10px}
.card .rank div{display:grid;grid-template-columns:40px 1fr auto;padding:13px 20px;font-size:24px;font-weight:700;align-items:center}
.card .rank b{font-family:"Chakra Petch";color:#35C8FF}
.card .rank i{font-style:normal;font-family:"Chakra Petch"}
.card .peak{display:flex;align-items:baseline;gap:22px;margin:6px 0 18px}
.card .peak b{font-family:"Chakra Petch";font-weight:700;font-size:120px;line-height:1;color:#35C8FF}
.card .peak b span{font-family:"Zen Kaku Gothic New";font-size:36px;font-weight:900;margin-left:6px;color:#E8EEF5}
.card .peak p{font-size:26px;font-weight:700}
.card .chart{display:flex;align-items:flex-end;gap:6px;height:150px;border-bottom:1px solid #243041}
.card .chart i{flex:1;background:#243B52;border-radius:2px 2px 0 0}
.card .chart i.pk{background:#35C8FF}
.card .axis{display:flex;justify-content:space-between;font-family:"Chakra Petch";font-size:17px;color:#8B97A8;margin-top:6px}
.card .tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}
.card .tiles.c2{grid-template-columns:repeat(2,1fr)}.card .tiles.c1{grid-template-columns:1fr}
.card .tiles div{padding:16px 20px}
.card .tiles b{display:block;font-family:"Chakra Petch";font-weight:700;font-size:50px;line-height:1.1}
.card .tiles b em{font-style:normal;font-family:"Zen Kaku Gothic New";font-size:22px;margin-left:4px;color:#8B97A8}
.card .tiles span{font-size:20px;color:#A9B4C3;font-weight:700}
.card .ship{display:flex;align-items:baseline;gap:20px;margin:6px 0 24px}
.card .ship b{font-family:"Chakra Petch";font-weight:700;font-size:120px;line-height:1;color:#35C8FF}
.card .ship span{font-size:28px;font-weight:700}
.card .sg{display:grid;gap:12px}
.card .sg div{padding:18px 24px;position:relative}
.card .sg div::before{content:"";position:absolute;left:0;top:0;width:44px;height:3px;background:#35C8FF}
.card .sg small{font-family:"Chakra Petch";font-size:17px;letter-spacing:.14em;color:#35C8FF}
.card .sg h3{font-size:30px;font-weight:900;margin-top:2px}
/* 3枚目 */
.card .ch{display:grid;gap:22px;margin-top:40px}
.card .crow{display:grid;grid-template-columns:120px 1fr;gap:22px;padding:24px 26px}
.card .no{font-family:"Chakra Petch";font-weight:700;font-size:72px;line-height:.95;color:#35C8FF}
.card .no small{display:block;font-size:17px;letter-spacing:.16em;color:#8B97A8;margin-top:10px;font-weight:500}
.card .crow h3{font-size:31px;font-weight:900;line-height:1.35}
.card .crow p{font-size:22px;line-height:1.6;color:#A9B4C3;margin-top:8px}
/* 4枚目 */
.card .face{display:flex;align-items:baseline;gap:18px;margin:22px 0 18px}
.card .face b{font-family:"Chakra Petch";font-weight:700;font-size:130px;line-height:1;color:#FFB020}
.card .face span{font-size:40px;font-weight:900}
.card .chips{display:flex;flex-wrap:wrap;gap:10px}
.card .chips i{font-style:normal;font-size:24px;font-weight:700;padding:8px 18px;border:1px solid #FFB020;color:#FFB020;border-radius:2px}
.card .tg{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:40px}
.card .tg .box{padding:22px 24px}
.card .tg small{font-size:21px;font-weight:700;color:#A9B4C3}
.card .tg b{display:block;font-family:"Chakra Petch";font-weight:700;font-size:68px;line-height:1.1;margin:4px 0 6px;color:#35C8FF}
.card .tg b em{font-style:normal;font-family:"Zen Kaku Gothic New";font-size:26px;margin-left:6px;color:#E8EEF5}
.card .tg p{font-size:19px;line-height:1.6;color:#8B97A8}
.card .tg.dense{gap:12px;margin-top:30px}
.card .tg.dense .box{padding:16px 22px}
.card .tg.dense b{font-size:56px}
/* はみ出し防止 */
.card .cbody{position:absolute;left:80px;right:80px;top:84px;bottom:140px;overflow:hidden}
.card .cbody>.fitbox{transform-origin:0 0}
.card,.card *{overflow-wrap:anywhere;word-break:normal}
.card .lede{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.card .pair span,.card .crow p,.card .tg p{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.card .rk span,.card .rank span,.card .sg h3,.card .tiles span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.card .crow h3{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.card .rk div>*,.card .rank div>*,.card .crow>*,.card .topg>*,.card .tg>*,.card .tiles>*,.card .pair>*{min-width:0}
.card .giant{white-space:nowrap;overflow:hidden}
.card .giant small{white-space:normal}
.card .chips{max-height:132px;overflow:hidden}
</style></head>
<body>
<!-- ▼ AIはこのJSONだけを書き換える ▼ -->
<script type="application/json" id="yr-data">
__DATA__
</script>
<!-- ▲ ここまで ▲ -->
<div class="bar"><b>AI YEAR IN REVIEW</b><button type="button" id="makeAll">4枚を画像にして共有・保存</button><button type="button" class="ghost" id="printPdf">PDFで保存</button><span class="st" id="st" role="status"></span></div>
<div class="grid" id="grid"></div>
<div class="modal" id="modal" role="dialog" aria-modal="true" aria-label="画像の保存">
 <div class="mbox">
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" id="mshare">共有する</button><button type="button" class="ghost" id="mzip">ZIPでダウンロード</button><button type="button" class="ghost" id="mclose">閉じる</button></div>
  <p>共有やダウンロードが動かない画面（AIのプレビューなど）では、画像を長押し（スマホ）か右クリック（PC）で保存するか、このHTMLをファイルに保存してブラウザで開いてください。</p>
  <div class="mimgs" id="mimgs"></div>
 </div>
</div>
<div id="stage" aria-hidden="true"></div><div id="printArea" aria-hidden="true"></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
<script>
(function(){
var grid=document.getElementById("grid");
var MON={JAN:1,FEB:2,MAR:3,APR:4,MAY:5,JUN:6,JUL:7,AUG:8,SEP:9,OCT:10,NOV:11,DEC:12};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function num(v){return typeof v==="number"&&isFinite(v)&&v>0;}
function arr(v){return Array.isArray(v)?v:[];}

function wrapCard(inner,n,total,name,year){
  return '<div class="card"><div class="cbody"><div class="fitbox">'+inner+'</div></div><div class="foot"><span>YEAR IN REVIEW '+esc(year)+' · '+esc(name)+'</span><span><b>'+n+'</b> / '+total+'</span></div></div>';
}

function card1(d){
  var h='<div class="k">AI YEAR IN REVIEW '+esc(d.year)+'</div><h1>'+esc(d.name)+(d.name==="あなた"?"":"さん")+'と<br><em>AI</em>の'+esc(d.year)+'年</h1><p class="lede">'+esc(d.lede)+'</p>';
  var fc=d.first_chat&&d.first_chat.date&&d.first_chat.topic?d.first_chat:null;
  var lc=arr(d.longest_chats).filter(function(x){return x&&x.topic&&num(x.turns);}).slice(0,4);
  var cells=[];
  if(fc) cells.push('<div class="box"><small>最初の会話</small><b>'+esc(fc.date)+'</b><span>'+esc(fc.topic)+'</span></div>');
  if(lc.length) cells.push('<div class="box"><small>いちばん長く話した会話</small><b class="hot">'+esc(lc[0].turns)+'<i>ターン</i></b><span>'+esc(lc[0].topic)+'</span></div>');
  if(cells.length) h+='<div class="pair'+(cells.length===1?' one':'')+'">'+cells.join("")+'</div>';
  if(lc.length>1){
    h+='<div class="rk">'+lc.slice(1).map(function(x,i){return '<div class="box"><b>'+(i+2)+'</b><span>'+esc(x.topic)+'</span><i>'+esc(x.turns)+'</i></div>';}).join("")+'</div>';
  }
  return h;
}

function timeBlock(t){
  var hours=arr(t.hours); if(hours.length!==24) return "";
  var mx=Math.max.apply(null,hours.map(Number))||1;
  var bars=hours.map(function(v,i){return '<i'+(i===Number(t.peak_hour)?' class="pk"':'')+' style="height:'+Math.max(4,Math.round(Number(v)/mx*150))+'px"></i>';}).join("");
  var tl=[];
  if(num(t.total_chats)) tl.push('<div class="box"><b>'+esc(t.total_chats)+'</b><span>会話の数</span></div>');
  if(num(t.active_days)) tl.push('<div class="box"><b>'+esc(t.active_days)+'<em>日</em></b><span>AIと話した日</span></div>');
  if(num(t.weekday_pct)) tl.push('<div class="box"><b>'+esc(t.weekday_pct)+'<em>%</em></b><span>平日の会話</span></div>');
  return '<div class="k">YOUR AI TIME</div><div class="peak"><b>'+esc(t.peak_hour)+'<span>時台</span></b><p>いちばんAIと話していた時間帯</p></div>'+
   '<div class="chart">'+bars+'</div><div class="axis"><span>0</span><span>6</span><span>12</span><span>18</span><span>24時</span></div>'+
   (tl.length?'<div class="tiles'+(tl.length===2?' c2':tl.length===1?' c1':'')+'">'+tl.join("")+'</div>':'')+
   (t.note?'<p class="note">'+esc(t.note)+'</p>':'');
}
function shipBlock(s){
  return '<div class="k">SHIPPED</div><div class="ship"><b>'+s.length+'</b><span>つが一般公開まで届きました</span></div><div class="sg">'+
   s.slice(0,3).map(function(x){return '<div class="box"><small>'+esc(x.tag||"")+(x.month?' · '+esc(x.month):'')+'</small><h3>'+esc(x.title)+'</h3></div>';}).join("")+'</div>';
}

function card2(d,plan){
  var th=arr(d.top_themes).filter(function(x){return x&&x.label&&num(x.count);}).slice(0,5);
  var h='';
  if(th.length){
  h+='<div class="k">YOUR TOP THEME</div><h2>今年いちばん向き合ったのは</h2>';
  h+='<div class="topg'+(th.length>1?'':' solo')+'"><div class="giant">'+esc(th[0].label)+'<small>'+esc(th[0].count)+'件の取り組みに登場</small></div>';
  if(th.length>1) h+='<div class="rank">'+th.slice(1).map(function(x,i){return '<div class="box"><b>'+(i+2)+'</b><span>'+esc(x.label)+'</span><i>'+esc(x.count)+'</i></div>';}).join("")+'</div>';
  h+='</div>';
  }
  var sep=th.length?'<div class="sep"></div>':'';
  if(plan.c2==="time") h+=sep+timeBlock(d.time);
  else if(plan.c2==="ship") h+=sep+shipBlock(plan.ship);
  return h;
}

function card3(d){
  var ch=arr(d.chapters).filter(function(c){return c&&c.title;}).slice(0,4);
  return '<div class="k">'+(ch.length===4?'FOUR':ch.length===3?'THREE':'TWO')+' CHAPTERS</div><h2>'+ch.length+'つの章で振り返る</h2><div class="ch">'+
   ch.map(function(c,i){var it=arr(c.items).slice(0,5).map(esc).join("／");return '<div class="crow box"><div class="no">0'+(i+1)+'<small>'+esc(c.when||"")+'</small></div><div><h3>'+esc(c.title)+'</h3>'+(it?'<p>'+it+'</p>':'')+'</div></div>';}).join("")+'</div>';
}

function card4(d,plan){
  var faces=arr(d.faces).filter(Boolean).slice(0,6), m=d.memory||{};
  var h='<div class="k">WHAT AI REMEMBERS</div><h2>AIが覚えている、あなたのこと</h2>';
  if(faces.length) h+='<div class="face"><b>'+faces.length+'</b><span>つの顔を持つ人</span></div><div class="chips">'+faces.map(function(f){return '<i>'+esc(f)+'</i>';}).join("")+'</div>';
  var t=[];
  if(num(m.projects)) t.push('<div class="box"><small>AIが覚えている取り組み</small><b>'+esc(m.projects)+'<em>件</em></b><p>進行中と完成済みを合わせた数</p></div>');
  if(num(m.fields)) t.push('<div class="box"><small>取り組んだ分野</small><b>'+esc(m.fields)+'<em>分野</em></b>'+(m.fields_note?'<p>'+esc(m.fields_note)+'</p>':'')+'</div>');
  var rules=arr(m.rules).filter(Boolean).slice(0,5);
  if(rules.length) t.push('<div class="box"><small>AIに伝えたこだわり</small><b>'+rules.length+'<em>つ</em></b><p>'+rules.map(esc).join("／")+'</p></div>');
  if(num(m.todo)) t.push('<div class="box"><small>これからやること</small><b>'+esc(m.todo)+'<em>件</em></b><p>来年も続く、作りかけと保留中のこと</p></div>');
  if(plan.c4ship) t.push('<div class="box"><small>一般公開まで届いた制作物</small><b>'+plan.ship.length+'<em>つ</em></b><p>'+plan.ship.slice(0,3).map(function(x){return esc(x.title);}).join("／")+'</p></div>');
  if(num(d.images_generated)) t.push('<div class="box"><small>AIで生成した画像</small><b>'+esc(d.images_generated)+'<em>枚</em></b><p>本人が画像の一覧を見て数えた枚数</p></div>');
  if(t.length) h+='<div class="tg'+(t.length>4||!faces.length&&t.length>4?' dense':'')+'">'+t.join("")+'</div>';
  return {html:h,empty:!faces.length&&!t.length};
}

function plan(d){
  var ship=arr(d.shipped).filter(function(x){return x&&x.title;});
  var hasTime=d.time&&arr(d.time.hours).length===24&&d.time.peak_hour!=null;
  var p={ship:ship,c2:null,c4ship:false};
  if(hasTime){p.c2="time"; if(ship.length>=2) p.c4ship=true;}
  else if(ship.length>=2){p.c2="ship";}
  return p;
}

function cut(v,n){v=String(v==null?"":v).trim();return v.length>n?v.slice(0,n-1)+"…":v;}
function normalize(d){
  d.name=d.name?cut(d.name,10):d.name; d.lede=d.lede?cut(d.lede,48):d.lede;
  if(d.first_chat&&d.first_chat.topic) d.first_chat.topic=cut(d.first_chat.topic,20);
  d.longest_chats=arr(d.longest_chats).slice(0,4).map(function(x){return x&&{topic:cut(x.topic,20),turns:x.turns};});
  d.top_themes=arr(d.top_themes).slice(0,5).map(function(x){return x&&{label:cut(x.label,8),count:x.count};});
  d.shipped=arr(d.shipped).map(function(x){return x&&{tag:cut(x.tag,14),month:cut(x.month,3),title:cut(x.title,20)};});
  d.chapters=arr(d.chapters).slice(0,4).map(function(c){return c&&{when:cut(c.when,9),title:cut(c.title,20),items:arr(c.items).slice(0,5).map(function(i){return cut(i,15);})};});
  d.faces=arr(d.faces).slice(0,6).map(function(f){return cut(f,10);});
  if(d.memory){d.memory.fields_note=d.memory.fields_note?cut(d.memory.fields_note,30):d.memory.fields_note;d.memory.rules=arr(d.memory.rules).slice(0,5).map(function(r){return cut(r,15);});}
  return d;
}
function fitAll(){
  document.querySelectorAll(".card").forEach(function(card){
    var g=card.querySelector(".giant");
    if(g){g.style.fontSize="";var fs=104;while(g.scrollWidth>g.clientWidth&&fs>40){fs-=4;g.style.fontSize=fs+"px";}}
    var cb=card.querySelector(".cbody"),fb=card.querySelector(".fitbox");
    if(cb&&fb){fb.style.transform="";var h=fb.scrollHeight,max=cb.clientHeight;if(h>max)fb.style.transform="scale("+(max/h)+")";fb.style.width=h>max?(100*h/max)+"%":"";}
  });
}
function validate(d){
  if(!d||typeof d!=="object") return "データの形が正しくありません。";
  if(!d.name) d.name="あなた";
  if(!num(Number(d.year))) d.year=new Date().getFullYear();
  if(!d.lede) d.lede="AIと一緒に過ごした1年をまとめました。";
  normalize(d);
  return "";
}

function build(d){
  var p=plan(d), cards=[], c4=card4(d,p);
  cards.push(card1(d)); var c2h=card2(d,p); if(c2h) cards.push(c2h);
  if(arr(d.chapters).filter(function(c){return c&&c.title;}).length>=2) cards.push(card3(d));
  if(!c4.empty) cards.push(c4.html);
  var total=cards.length;
  grid.innerHTML="";
  cards.forEach(function(inner,i){
    var slot=document.createElement("div");slot.className="slot";
    slot.innerHTML='<div class="frame">'+wrapCard(inner,i+1,total,d.name,d.year)+'</div>';
    grid.appendChild(slot);
  });
  fit();
}
function fit(){
  document.querySelectorAll(".frame").forEach(function(f){var c=f.querySelector(".card");if(c)c.style.transform="scale("+(f.clientWidth/1080)+")";});
}
window.addEventListener("resize",fit);


var st=document.getElementById("st"),modal=document.getElementById("modal"),mimgs=document.getElementById("mimgs"),blobs=[],D=null;
function say(m){st.textContent=m;}
function fname(i){return "AI_Year_in_Review_"+(D&&D.year||"")+"_"+i+".jpg";}
function snap(card){var sg=document.getElementById("stage");sg.innerHTML="";var c=card.cloneNode(true);c.style.transform="none";sg.appendChild(c);
 return html2canvas(c,{scale:2,backgroundColor:"#0A0D12",width:1080,height:1350,useCORS:true,logging:false}).then(function(cv){sg.innerHTML="";return cv;});}
document.getElementById("makeAll").onclick=function(){
 if(typeof html2canvas!=="function"){say("画像化の部品を読み込めませんでした。スクリーンショットで保存してください。");return;}
 say("画像にしています…");var cards=[].slice.call(grid.querySelectorAll(".card")),cvs=[],seq=document.fonts?document.fonts.ready:Promise.resolve();
 cards.forEach(function(c){seq=seq.then(function(){return snap(c).then(function(cv){cvs.push(cv);});});});
 seq.then(function(){return Promise.all(cvs.map(function(cv){return new Promise(function(r){cv.toBlob(r,"image/jpeg",0.92);});}));}).then(function(bs){
  blobs=bs;mimgs.innerHTML="";cvs.forEach(function(cv,i){var im=document.createElement("img");im.src=cv.toDataURL("image/jpeg",0.92);im.alt=(i+1)+"枚目";mimgs.appendChild(im);});
  var ok=false;try{ok=!!(navigator.canShare&&navigator.canShare({files:[new File([bs[0]],fname(1),{type:"image/jpeg"})]}));}catch(e){}
  document.getElementById("mshare").style.display=ok?"":"none";modal.classList.add("on");say(cards.length+"枚の画像ができました。");
 }).catch(function(){say("画像にできませんでした。スクリーンショットで保存してください。");});
};
document.getElementById("mshare").onclick=function(){try{navigator.share({files:blobs.map(function(b,i){return new File([b],fname(i+1),{type:"image/jpeg"});})}).catch(function(){});}catch(e){}};
document.getElementById("mzip").onclick=function(){
 var save=function(b,n){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();},1500);};
 if(typeof JSZip==="function"){var z=new JSZip();blobs.forEach(function(b,i){z.file(fname(i+1),b);});z.generateAsync({type:"blob"}).then(function(zb){save(zb,"AI_Year_in_Review_"+(D&&D.year||"")+".zip");});}
 else blobs.forEach(function(b,i){setTimeout(function(){save(b,fname(i+1));},i*400);});
};
document.getElementById("mclose").onclick=function(){modal.classList.remove("on");};
document.getElementById("printPdf").onclick=function(){var pa=document.getElementById("printArea");pa.innerHTML="";grid.querySelectorAll(".card").forEach(function(c){var k=c.cloneNode(true);k.style.transform="none";pa.appendChild(k);});try{window.print();}catch(e){say("この画面では印刷を開けません。HTMLをファイルに保存し、ブラウザで開いてください。");}};
try{D=JSON.parse(document.getElementById("yr-data").textContent);}catch(e){say("データ（yr-data）の形が正しくありません。");return;}
var er=validate(D);if(er){say(er);return;}
build(D);fitAll();if(document.fonts)document.fonts.ready.then(function(){fitAll();fit();});
})();
</script>
</body>
</html>
```
