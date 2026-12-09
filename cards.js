/* AI YEAR IN REVIEW cards renderer */
(function(){
var CSS="body{margin:0;background:#0A0D12;color:#E8EEF5;font-family:\"Zen Kaku Gothic New\",sans-serif;font-size:15px;line-height:1.7}\n.bar{max-width:440px;margin:0 auto;box-sizing:border-box;position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:14px 20px;background:#0A0D12;border-bottom:1px solid #243041}\n.bar b{font-family:\"Chakra Petch\";letter-spacing:.2em;color:#FFB020;font-size:12px;width:100%}\nbutton{font:inherit;font-weight:700;cursor:pointer;border-radius:4px;padding:8px 14px;border:1px solid #FFB020;background:#FFB020;color:#0A0D12}\nbutton.ghost{background:transparent;color:#E8EEF5;border-color:#243041}\n.st{font-size:13px;color:#35C8FF;width:100%}\n.grid{display:flex;flex-direction:column;gap:16px;padding:16px;max-width:440px;margin:0 auto}\n.frame{position:relative;width:100%;aspect-ratio:1080/1350;overflow:hidden;border:1px solid #243041;border-radius:4px}\n.frame>.card{position:absolute;left:0;top:0;transform-origin:0 0}\n.modal{position:fixed;inset:0;background:rgba(5,7,10,.88);display:none;align-items:center;justify-content:center;padding:16px;z-index:10}\n.modal.on{display:flex}\n.mbox{background:#121821;border:1px solid #243041;border-radius:6px;padding:14px;max-width:min(560px,100%);max-height:100%;overflow:auto;display:flex;flex-direction:column;gap:10px}\n.mbox p{color:#8B97A8;font-size:13px;margin:0}\n.mimgs{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mimgs img{width:100%;display:block;border-radius:3px}\n#stage{position:fixed;left:-20000px;top:0}#printArea{display:none}\n@page{size:1080px 1350px;margin:0}\n@media print{body>*:not(#printArea){display:none!important}#printArea{display:block!important}#printArea .card{break-after:page}#printArea .card:last-child{break-after:auto}}\n\n/* ===== カード本体：1080×1350 ===== */\n.card{width:1080px;height:1350px;position:relative;overflow:hidden;padding:0;color:#E8EEF5;font-family:\"Zen Kaku Gothic New\",sans-serif;font-feature-settings:\"palt\";line-height:1.5;\n background:radial-gradient(900px 600px at 100% 0%,#13202E 0%,rgba(19,32,46,0) 70%),#0A0D12}\n.card *{margin:0;padding:0;box-sizing:border-box}\n.card .k{font-family:\"Chakra Petch\",sans-serif;font-size:22px;letter-spacing:.24em;color:#FFB020}\n.card .kb{color:#35C8FF}\n.card h1{font-weight:900;font-size:104px;line-height:1.18;margin-top:26px}\n.card h1 em{font-style:normal;color:#FFB020}\n.card h2{font-weight:900;font-size:56px;line-height:1.3;margin-top:14px}\n.card .box{background:#121821;border:1px solid #243041;border-radius:4px}\n.card .foot{position:absolute;left:80px;right:80px;bottom:56px;display:flex;justify-content:space-between;font-family:\"Chakra Petch\",sans-serif;font-size:20px;letter-spacing:.2em;color:#8B97A8;border-top:1px solid #243041;padding-top:22px}\n.card .foot b{color:#FFB020}\n.card .sep{height:1px;background:#243041;margin:46px 0 40px}\n.card .note{margin-top:12px;font-size:17px;color:#8B97A8}\n/* 1枚目 */\n.card .lede{font-size:28px;line-height:1.7;margin-top:30px;color:#A9B4C3}\n.card .pair{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:64px}\n.card .pair.one{grid-template-columns:1fr}\n.card .pair .box{padding:28px 28px 26px;border-left:4px solid #35C8FF}\n.card .pair small{display:block;font-size:22px;font-weight:700;color:#8B97A8}\n.card .pair b{display:block;font-family:\"Chakra Petch\";font-weight:700;font-size:84px;line-height:1.1;margin:10px 0 8px}\n.card .pair b i{font-style:normal;font-family:\"Zen Kaku Gothic New\";font-size:26px;color:#8B97A8;margin-left:8px}\n.card .pair .hot{color:#FFB020}\n.card .pair span{display:block;font-size:23px;line-height:1.55;color:#C3CCD8}\n.card .rk{margin-top:18px;display:grid;gap:12px}\n.card .rk div{display:grid;grid-template-columns:52px 1fr auto;align-items:center;padding:18px 24px;font-size:27px}\n.card .rk b{font-family:\"Chakra Petch\";color:#35C8FF;font-size:30px}\n.card .rk i{font-style:normal;font-family:\"Chakra Petch\";font-size:30px;color:#8B97A8}\n/* 2枚目 */\n.card .topg{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center;margin-top:30px}\n.card .topg.solo{grid-template-columns:1fr}\n.card .giant{font-weight:900;font-size:104px;line-height:1.05;color:#FFB020;word-break:keep-all;overflow-wrap:anywhere}\n.card .giant small{display:block;font-size:24px;font-weight:700;margin-top:14px}\n.card .rank{display:grid;gap:10px}\n.card .rank div{display:grid;grid-template-columns:40px 1fr auto;padding:13px 20px;font-size:24px;font-weight:700;align-items:center}\n.card .rank b{font-family:\"Chakra Petch\";color:#35C8FF}\n.card .rank i{font-style:normal;font-family:\"Chakra Petch\"}\n.card .peak{display:flex;align-items:baseline;gap:22px;margin:6px 0 18px}\n.card .peak b{font-family:\"Chakra Petch\";font-weight:700;font-size:120px;line-height:1;color:#35C8FF}\n.card .peak b span{font-family:\"Zen Kaku Gothic New\";font-size:36px;font-weight:900;margin-left:6px;color:#E8EEF5}\n.card .peak p{font-size:26px;font-weight:700}\n.card .chart{display:flex;align-items:flex-end;gap:6px;height:150px;border-bottom:1px solid #243041}\n.card .chart i{flex:1;background:#243B52;border-radius:2px 2px 0 0}\n.card .chart i.pk{background:#35C8FF}\n.card .axis{display:flex;justify-content:space-between;font-family:\"Chakra Petch\";font-size:17px;color:#8B97A8;margin-top:6px}\n.card .tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}\n.card .tiles.c2{grid-template-columns:repeat(2,1fr)}.card .tiles.c1{grid-template-columns:1fr}\n.card .tiles div{padding:16px 20px}\n.card .tiles b{display:block;font-family:\"Chakra Petch\";font-weight:700;font-size:50px;line-height:1.1}\n.card .tiles b em{font-style:normal;font-family:\"Zen Kaku Gothic New\";font-size:22px;margin-left:4px;color:#8B97A8}\n.card .tiles span{font-size:20px;color:#A9B4C3;font-weight:700}\n.card .ship{display:flex;align-items:baseline;gap:20px;margin:6px 0 24px}\n.card .ship b{font-family:\"Chakra Petch\";font-weight:700;font-size:120px;line-height:1;color:#35C8FF}\n.card .ship span{font-size:28px;font-weight:700}\n.card .sg{display:grid;gap:12px}\n.card .sg div{padding:18px 24px;position:relative}\n.card .sg div::before{content:\"\";position:absolute;left:0;top:0;width:44px;height:3px;background:#35C8FF}\n.card .sg small{font-family:\"Chakra Petch\";font-size:17px;letter-spacing:.14em;color:#35C8FF}\n.card .sg h3{font-size:30px;font-weight:900;margin-top:2px}\n/* 3枚目 */\n.card .ch{display:grid;gap:22px;margin-top:40px}\n.card .crow{display:grid;grid-template-columns:120px 1fr;gap:22px;padding:24px 26px}\n.card .no{font-family:\"Chakra Petch\";font-weight:700;font-size:72px;line-height:.95;color:#35C8FF}\n.card .no small{display:block;font-size:17px;letter-spacing:.16em;color:#8B97A8;margin-top:10px;font-weight:500}\n.card .crow h3{font-size:31px;font-weight:900;line-height:1.35}\n.card .crow p{font-size:22px;line-height:1.6;color:#A9B4C3;margin-top:8px}\n/* 4枚目 */\n.card .face{display:flex;align-items:baseline;gap:18px;margin:22px 0 18px}\n.card .face b{font-family:\"Chakra Petch\";font-weight:700;font-size:130px;line-height:1;color:#FFB020}\n.card .face span{font-size:40px;font-weight:900}\n.card .chips{display:flex;flex-wrap:wrap;gap:10px}\n.card .chips i{font-style:normal;font-size:24px;font-weight:700;padding:8px 18px;border:1px solid #FFB020;color:#FFB020;border-radius:2px}\n.card .tg{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:40px}\n.card .tg .box{padding:22px 24px}\n.card .tg small{font-size:21px;font-weight:700;color:#A9B4C3}\n.card .tg b{display:block;font-family:\"Chakra Petch\";font-weight:700;font-size:68px;line-height:1.1;margin:4px 0 6px;color:#35C8FF}\n.card .tg b em{font-style:normal;font-family:\"Zen Kaku Gothic New\";font-size:26px;margin-left:6px;color:#E8EEF5}\n.card .tg p{font-size:19px;line-height:1.6;color:#8B97A8}\n.card .tg.dense{gap:12px;margin-top:30px}\n.card .tg.dense .box{padding:16px 22px}\n.card .tg.dense b{font-size:56px}\n/* はみ出し防止 */\n.card .cbody{position:absolute;left:80px;right:80px;top:84px;bottom:140px;overflow:hidden}\n.card .cbody>.fitbox{transform-origin:0 0}\n.card,.card *{overflow-wrap:anywhere;word-break:normal}\n.card .lede{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n.card .pair span,.card .crow p,.card .tg p{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n.card .rk span,.card .rank span,.card .sg h3,.card .tiles span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}\n.card .crow h3{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.card .rk div>*,.card .rank div>*,.card .crow>*,.card .topg>*,.card .tg>*,.card .tiles>*,.card .pair>*{min-width:0}\n.card .giant{white-space:nowrap;overflow:hidden}\n.card .giant small{white-space:normal}\n.card .chips{max-height:132px;overflow:hidden}\n";
var BODY="<div class=\"bar\"><b>AI YEAR IN REVIEW</b><button type=\"button\" id=\"makeAll\">4枚を画像にして共有・保存</button><button type=\"button\" class=\"ghost\" id=\"printPdf\">PDFで保存</button><span class=\"st\" id=\"st\" role=\"status\"></span></div>\n<div class=\"grid\" id=\"grid\"></div>\n<div class=\"modal\" id=\"modal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"画像の保存\">\n <div class=\"mbox\">\n  <div style=\"display:flex;gap:8px;flex-wrap:wrap\"><button type=\"button\" id=\"mshare\">共有する</button><button type=\"button\" class=\"ghost\" id=\"mzip\">ZIPでダウンロード</button><button type=\"button\" class=\"ghost\" id=\"mclose\">閉じる</button></div>\n  <p>共有やダウンロードが動かない画面（AIのプレビューなど）では、画像を長押し（スマホ）か右クリック（PC）で保存するか、このHTMLをファイルに保存してブラウザで開いてください。</p>\n  <div class=\"mimgs\" id=\"mimgs\"></div>\n </div>\n</div>\n<div id=\"stage\" aria-hidden=\"true\"></div><div id=\"printArea\" aria-hidden=\"true\"></div>\n";
function load(src){return new Promise(function(r){var s=document.createElement("script");s.src=src;s.onload=r;s.onerror=r;document.head.appendChild(s);});}
function start(){
  var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
  if(!document.querySelector('link[href*="Zen+Kaku"]')){var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700;900&display=swap";document.head.appendChild(l);}
  var w=document.createElement("div");w.innerHTML=BODY;while(w.firstChild)document.body.appendChild(w.firstChild);
  Promise.all([load("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"),load("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js")]);
  main();
}
function main(){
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
  else if(num(d.saved_memories)) cells.push('<div class="box"><small>AIが覚えている記憶</small><b class="hot">'+esc(d.saved_memories)+'<i>件</i></b><span>メモリーに保存されている、あなたの情報</span></div>');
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
  var th=arr(d.top_themes).filter(function(x){return x&&x.label;}).slice(0,5);var hasN=th.length&&th.every(function(x){return num(x.count);});
  var h='';
  if(th.length){
  h+='<div class="k">YOUR TOP THEME</div><h2>今年いちばん向き合ったのは</h2>';
  h+='<div class="topg'+(th.length>1?'':' solo')+'"><div class="giant">'+esc(th[0].label)+'<small>'+(hasN?esc(th[0].count)+'件の取り組みに登場':'いちばん多く話したテーマ')+'</small></div>';
  if(th.length>1) h+='<div class="rank">'+th.slice(1).map(function(x,i){return '<div class="box"><b>'+(i+2)+'</b><span>'+esc(x.label)+'</span><i>'+(hasN?esc(x.count):'')+'</i></div>';}).join("")+'</div>';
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
  if(d.first_chat&&d.first_chat.date) d.first_chat.date=cut(d.first_chat.date,8);
  d.saved_memories=Number(d.saved_memories)||null;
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
try{var el=document.getElementById("yr-data");D=JSON.parse(el.textContent);}catch(e){say("データ（yr-data）の形が正しくありません。");return;}
var er=validate(D);if(er){say(er);return;}
build(D);fitAll();if(document.fonts)document.fonts.ready.then(function(){fitAll();fit();});
})();

}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
