/* AI YEAR IN REVIEW cards renderer */
(function(){
var CSS="#oneView{position:fixed;inset:0;z-index:20;background:rgba(5,7,10,.96);display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px}#oneView.on{display:flex}#oneView img{max-width:100%;max-height:78vh;border-radius:4px}#oneView p{margin:0;color:#E8EEF5;font-size:14px;text-align:center}\nbody{margin:0;background:#0A0D12;color:#E8EEF5;font-family:\"Zen Kaku Gothic New\",sans-serif;font-size:15px;line-height:1.7}\n.bar{max-width:440px;margin:0 auto;box-sizing:border-box;position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:14px 20px;background:#0A0D12;border-bottom:1px solid #243041}\n.bar b{font-family:\"Chakra Petch\";letter-spacing:.2em;color:#FFB020;font-size:12px;width:100%}\nbutton{font:inherit;font-weight:700;cursor:pointer;border-radius:4px;padding:8px 14px;border:1px solid #FFB020;background:#FFB020;color:#0A0D12}\nbutton.ghost{background:transparent;color:#E8EEF5;border-color:#243041}\n.st{font-size:13px;color:#35C8FF;width:100%}\n.grid{display:flex;flex-direction:column;gap:16px;padding:16px;max-width:440px;margin:0 auto}\n.frame{position:relative;width:100%;aspect-ratio:1080/1350;overflow:hidden;border:1px solid #243041;border-radius:4px}\n.frame>.card{position:absolute;left:0;top:0;transform-origin:0 0}\n.modal{position:fixed;inset:0;background:rgba(5,7,10,.88);display:none;align-items:center;justify-content:center;padding:16px;z-index:10}\n.modal.on{display:flex}\n.mbox{background:#121821;border:1px solid #243041;border-radius:6px;padding:14px;max-width:min(560px,100%);max-height:100%;overflow:auto;display:flex;flex-direction:column;gap:10px}\n.mbox p{color:#8B97A8;font-size:13px;margin:0}\n.mimgs{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mimgs figure{margin:0;display:flex;flex-direction:column;gap:6px}.mimgs img{width:100%;display:block;border-radius:3px}.mimgs .one{width:100%;padding:8px 6px;font-size:13px}\n#stage{position:fixed;left:-20000px;top:0}#printArea{display:none}\n@page{size:1080px 1350px;margin:0}\n@media print{body>*:not(#printArea){display:none!important}#printArea{display:block!important}#printArea .card{break-after:page}#printArea .card:last-child{break-after:auto}}\n\n/* ===== カード本体：1080×1350 ===== */\n.card{width:1080px;height:1350px;position:relative;overflow:hidden;padding:0;color:#E8EEF5;font-family:\"Zen Kaku Gothic New\",sans-serif;font-feature-settings:\"palt\";line-height:1.5;\n background:radial-gradient(900px 600px at 100% 0%,#13202E 0%,rgba(19,32,46,0) 70%),#0A0D12}\n.card *{margin:0;padding:0;box-sizing:border-box}\n.card .k{font-family:\"Chakra Petch\",sans-serif;font-size:22px;letter-spacing:.24em;color:#FFB020}\n.card .kb{color:#35C8FF}\n.card h1{font-weight:900;font-size:104px;line-height:1.18;margin-top:26px}\n.card h1 em{font-style:normal;color:#FFB020}\n.card h2{font-weight:900;font-size:56px;line-height:1.3;margin-top:14px}\n.card .box{background:#121821;border:1px solid #243041;border-radius:4px}\n.card .foot{position:absolute;left:80px;right:80px;bottom:56px;display:flex;justify-content:space-between;font-family:\"Chakra Petch\",sans-serif;font-size:20px;letter-spacing:.2em;color:#8B97A8;border-top:1px solid #243041;padding-top:22px}\n.card .foot b{color:#FFB020}\n.card .sep{height:1px;background:#243041;margin:46px 0 40px}\n.card .note{margin-top:12px;font-size:17px;color:#8B97A8}\n/* 1枚目 */\n.card .lede{font-size:28px;line-height:1.7;margin-top:30px;color:#A9B4C3;text-wrap:pretty}\n.card .pair{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:64px}\n.card .pair.one{grid-template-columns:1fr}\n.card .pair .box{padding:28px 28px 26px;border-left:4px solid #35C8FF}\n.card .pair small{display:block;font-size:22px;font-weight:700;color:#8B97A8}\n.card .pair b{display:block;font-family:\"Chakra Petch\";font-weight:700;font-size:84px;line-height:1.1;margin:10px 0 8px}\n.card .pair b i{font-style:normal;font-family:\"Zen Kaku Gothic New\";font-size:26px;color:#8B97A8;margin-left:8px}\n.card .pair .hot{color:#FFB020}\n.card .pair span{display:block;font-size:23px;line-height:1.55;color:#C3CCD8}\n.card .rk{margin-top:18px;display:grid;gap:12px}\n.card .rk div{display:grid;grid-template-columns:52px 1fr auto;align-items:center;padding:18px 24px;font-size:27px}\n.card .rk b{font-family:\"Chakra Petch\";color:#35C8FF;font-size:30px}\n.card .rk i{font-style:normal;font-family:\"Chakra Petch\";font-size:30px;color:#8B97A8}\n/* 2枚目 */\n.card .topg{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center;margin-top:30px}\n.card .topg.solo{grid-template-columns:1fr}\n.card .giant{font-weight:900;font-size:104px;line-height:1.05;color:#FFB020;word-break:keep-all;overflow-wrap:anywhere}\n.card .giant small{display:block;font-size:24px;font-weight:700;margin-top:14px}\n.card .rank{display:grid;gap:10px}\n.card .rank div{display:grid;grid-template-columns:40px 1fr auto;padding:13px 20px;font-size:24px;font-weight:700;align-items:center}\n.card .rank b{font-family:\"Chakra Petch\";color:#35C8FF}\n.card .rank i{font-style:normal;font-family:\"Chakra Petch\"}\n.card .peak{display:flex;align-items:baseline;gap:22px;margin:6px 0 18px}\n.card .peak b{font-family:\"Chakra Petch\";font-weight:700;font-size:120px;line-height:1;color:#35C8FF}\n.card .peak b span{font-family:\"Zen Kaku Gothic New\";font-size:36px;font-weight:900;margin-left:6px;color:#E8EEF5}\n.card .peak p{font-size:26px;font-weight:700}\n.card .chart{display:flex;align-items:flex-end;gap:6px;height:150px;border-bottom:1px solid #243041}\n.card .chart i{flex:1;background:#243B52;border-radius:2px 2px 0 0}\n.card .chart i.pk{background:#35C8FF}\n.card .axis{display:flex;justify-content:space-between;font-family:\"Chakra Petch\";font-size:17px;color:#8B97A8;margin-top:6px}\n.card .tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:22px}\n.card .tiles.c2{grid-template-columns:repeat(2,1fr)}.card .tiles.c1{grid-template-columns:1fr}\n.card .tiles div{padding:16px 20px}\n.card .tiles b{display:block;font-family:\"Chakra Petch\";font-weight:700;font-size:50px;line-height:1.1}\n.card .tiles b em{font-style:normal;font-family:\"Zen Kaku Gothic New\";font-size:22px;margin-left:4px;color:#8B97A8}\n.card .tiles span{font-size:20px;color:#A9B4C3;font-weight:700}\n.card .ship{display:flex;align-items:baseline;gap:20px;margin:6px 0 24px}\n.card .ship b{font-family:\"Chakra Petch\";font-weight:700;font-size:120px;line-height:1;color:#35C8FF}\n.card .ship span{font-size:28px;font-weight:700}\n.card .sg{display:grid;gap:12px}\n.card .sg div{padding:18px 24px;position:relative}\n.card .sg div::before{content:\"\";position:absolute;left:0;top:0;width:44px;height:3px;background:#35C8FF}\n.card .sg small{font-family:\"Chakra Petch\";font-size:17px;letter-spacing:.14em;color:#35C8FF}\n.card .sg h3{font-size:30px;font-weight:900;margin-top:2px}\n/* 3枚目 */\n.card .ch{display:grid;gap:22px;margin-top:40px}\n.card .crow{display:grid;grid-template-columns:120px 1fr;gap:22px;padding:24px 26px}\n.card .no{font-family:\"Chakra Petch\";font-weight:700;font-size:72px;line-height:.95;color:#35C8FF}\n.card .no small{display:block;font-size:17px;letter-spacing:.16em;color:#8B97A8;margin-top:10px;font-weight:500}\n.card .crow h3{font-size:31px;font-weight:900;line-height:1.35}\n.card .crow p{font-size:22px;line-height:1.6;color:#A9B4C3;margin-top:8px}\n/* 4枚目 */\n.card .face{display:flex;align-items:baseline;gap:18px;margin:22px 0 18px}\n.card .face b{font-family:\"Chakra Petch\";font-weight:700;font-size:130px;line-height:1;color:#FFB020}\n.card .face span{font-size:40px;font-weight:900}\n.card .chips{display:flex;flex-wrap:wrap;gap:10px}\n.card .chips i{font-style:normal;font-size:24px;font-weight:700;padding:8px 18px;border:1px solid #FFB020;color:#FFB020;border-radius:2px}\n.card .tg{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:40px}\n.card .tg .box{padding:22px 24px}\n.card .tg small{font-size:21px;font-weight:700;color:#A9B4C3}\n.card .tg b{display:block;font-family:\"Chakra Petch\";font-weight:700;font-size:68px;line-height:1.1;margin:4px 0 6px;color:#35C8FF}\n.card .tg b em{font-style:normal;font-family:\"Zen Kaku Gothic New\";font-size:26px;margin-left:6px;color:#E8EEF5}\n.card .tg p{font-size:19px;line-height:1.6;color:#8B97A8}\n.card .tg.dense{gap:12px;margin-top:30px}\n.card .tg.dense .box{padding:16px 22px}\n.card .tg.dense b{font-size:56px}\n/* ハイライト */\n.card .hlb{margin-top:44px;padding:28px 30px;border-left:4px solid #FFB020}\n.card .hlb small{display:block;font-family:\"Chakra Petch\";font-size:18px;letter-spacing:.2em;color:#FFB020}\n.card .hlb h3{font-size:40px;font-weight:900;line-height:1.35;margin-top:10px}\n.card .hlb p{font-size:23px;line-height:1.7;color:#C3CCD8;margin-top:10px}\n.card .hlr{display:grid;gap:14px;margin-top:20px;padding-top:18px;border-top:1px solid #243041}\n.card .hlr dt{font-size:18px;font-weight:700;color:#FFB020}\n.card .hlr dd{font-size:22px;line-height:1.6;color:#E8EEF5;margin-top:2px}\n.card .hlr dd.tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}\n.card .hlr dd.tags i{font-style:normal;font-size:20px;font-weight:700;padding:4px 12px;border:1px solid #243041;background:#0A0D12;border-radius:2px}\n.card .hlb .by{display:block;font-size:15px;color:#8B97A8;margin-top:14px}\n/* 整え（2枚目・4枚目） */\n.card .topg{display:block;margin-top:36px}\n.card .giant{display:block;color:#FFB020}\n.card .giant .gl{display:block;overflow:hidden;font-size:104px;line-height:1.12;font-weight:900;text-wrap:balance}\n.card .giant small{display:block;font-size:24px;font-weight:700;margin-top:12px;color:#FFB020}\n.card .rank{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:34px}\n.card .stb{margin-top:26px;padding:24px 28px;border:1px dashed #35C8FF;border-radius:4px}\n.card .stb small{display:block;font-family:\"Chakra Petch\";font-size:18px;letter-spacing:.2em;color:#35C8FF}\n.card .stb h3{font-size:34px;font-weight:900;line-height:1.4;margin-top:8px}\n.card .stb ul{list-style:none;display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}\n.card .stb li{font-size:21px;font-weight:700;padding:6px 14px;background:#121821;border:1px solid #243041;border-radius:2px}\n.card .stb .hlr dt{color:#35C8FF}\n.card .stb .by{display:block;font-size:15px;color:#8B97A8;margin-top:14px}\n.card .tg{margin-top:30px}\n/* 2枚目：テーマごとの一言・評価・助言 */\n.card .t1{margin-top:30px}\n.card .t1 .giant .gl{font-size:92px}\n.card .t1 .tw{font-size:24px;line-height:1.6;color:#E8EEF5;margin-top:14px}\n.card .tn{display:grid;gap:4px;margin-top:10px}\n.card .tn div{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:baseline}\n.card .tn dt{font-size:17px;font-weight:700;color:#FFB020;padding:1px 8px;border:1px solid #FFB020;border-radius:2px;line-height:1.4}\n.card .tn dd{font-size:20px;line-height:1.55;color:#A9B4C3}\n.card .tn div:nth-child(2) dt{color:#35C8FF;border-color:#35C8FF}\n.card .tl{display:grid;gap:12px;margin-top:28px}\n.card .tl .box{padding:16px 22px}\n.card .tl .th{display:grid;grid-template-columns:34px 1fr auto;align-items:baseline;gap:6px}\n.card .tl .th b{font-family:\"Chakra Petch\";font-size:26px;color:#35C8FF}\n.card .tl .th span{font-size:26px;font-weight:900}\n.card .tl .th i{font-style:normal;font-family:\"Chakra Petch\";font-size:24px;color:#8B97A8}\n.card .tl .tw{font-size:20px;line-height:1.5;color:#E8EEF5;margin-top:4px}\n.card .tl .tn{margin-top:6px}\n.card .tl .tn dd{font-size:18px}\n/* 2枚目：番号をそろえた配置 */\n.card .no2{font-family:\"Chakra Petch\";font-weight:700;line-height:1}\n.card .tb{min-width:0}\n.card .vc1{margin-top:30px;display:grid;grid-template-columns:90px 1fr;gap:18px;padding:22px 24px;border-color:#FFB020}\n.card .vc1 .no2{font-size:88px;color:#FFB020}\n.card .vc1 .lab{font-size:50px;font-weight:900;color:#FFB020;line-height:1.15}\n.card .vc1 small{display:block;font-size:20px;font-weight:700;color:#FFB020;margin-top:6px}\n.card .vc1 .tw{font-size:22px;line-height:1.55;margin-top:8px;color:#E8EEF5}\n.card .vc{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}\n.card .vc .box{display:grid;grid-template-columns:44px 1fr;gap:10px;padding:16px 18px;align-items:start}\n.card .vc .box:last-child:nth-child(odd){grid-column:1/-1}\n.card .vc .no2{font-size:40px;color:#35C8FF}\n.card .vc .lab{font-size:24px;font-weight:900;line-height:1.3}\n.card .vc .lab i{font-style:normal;font-family:\"Chakra Petch\";font-size:18px;color:#8B97A8;margin-left:8px}\n.card .vc .tw{font-size:18px;line-height:1.45;margin-top:4px;color:#E8EEF5}\n.card .vc .tn dd{font-size:16px}\n.card .vb{margin-top:30px;display:grid}\n.card .vb .row{display:grid;grid-template-columns:110px 1fr;gap:18px;padding:18px 0;border-top:1px solid #243041;align-items:start}\n.card .vb .row:last-child{border-bottom:1px solid #243041}\n.card .vb .no2{font-size:56px;line-height:.95;color:#35C8FF}\n.card .vb .lab{font-size:28px;font-weight:900;display:flex;align-items:baseline;gap:12px}\n.card .vb .lab i{font-style:normal;font-family:\"Chakra Petch\";font-size:20px;color:#8B97A8}\n.card .vb .tw{font-size:20px;line-height:1.5;color:#E8EEF5;margin-top:4px}\n.card .vb .first .no2{color:#FFB020;font-size:92px}\n.card .vb .first .lab{font-size:48px;color:#FFB020}\n.card .vb .first .tw{font-size:23px}\n/* カード下端の制作者表記 */\n.card .foot{align-items:baseline}\n.card .foot .fr{display:flex;align-items:baseline;gap:22px}\n.card .foot{gap:24px}\n.card .foot>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.card .foot .fr{flex-shrink:0}\n.card .foot .cr2{font-style:normal;font-family:\"Zen Kaku Gothic New\",sans-serif;font-size:16px;letter-spacing:.04em;color:#5C6878}\n/* はみ出し防止 */\n.card .cbody{position:absolute;left:80px;right:80px;top:84px;bottom:140px;overflow:hidden}\n.card .cbody>.fitbox{transform-origin:0 0}\n.card,.card *{overflow-wrap:anywhere;word-break:normal}\n.card .lede{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n.card .pair span,.card .crow p,.card .tg p{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}\n.card .rk span,.card .rank span,.card .sg h3,.card .tiles span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}\n.card .crow h3{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.card .rk div>*,.card .rank div>*,.card .crow>*,.card .topg>*,.card .tg>*,.card .tiles>*,.card .pair>*{min-width:0}\n\n\n.card .chips{max-height:132px;overflow:hidden}\n";
var BODY="<div class=\"bar\"><b>AI YEAR IN REVIEW</b><button type=\"button\" id=\"makeAll\">画像にして共有・保存</button><button type=\"button\" class=\"ghost\" id=\"printPdf\">PDFで保存</button><span class=\"st\" id=\"st\" role=\"status\"></span></div>\n<div class=\"grid\" id=\"grid\"></div>\n<div class=\"modal\" id=\"modal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"画像の保存\">\n <div class=\"mbox\">\n  <div style=\"display:flex;gap:8px;flex-wrap:wrap\"><button type=\"button\" id=\"mshare\">共有する</button><button type=\"button\" class=\"ghost\" id=\"mzip\">ZIPでダウンロード</button><button type=\"button\" class=\"ghost\" id=\"mclose\">閉じる</button></div>\n  <p>1枚ずつ保存する場合は、各画像の下のボタンを押してください。スマホでは共有メニューの「画像を保存」から写真に保存できます。ボタンが動かない画面（AIのプレビューなど）では、画像を長押し（スマホ）か右クリック（PC）で保存してください。</p>\n  <div class=\"mimgs\" id=\"mimgs\"></div>\n </div>\n</div>\n<div id=\"stage\" aria-hidden=\"true\"></div><div id=\"printArea\" aria-hidden=\"true\"></div>\n";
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
  return '<div class="card"><div class="cbody"><div class="fitbox">'+inner+'</div></div><div class="foot"><span>YEAR IN REVIEW '+esc(year)+' · '+esc(name)+'</span><span class="fr"><em class="cr2">© 2026 制作者 Wadéu・兎音奏多</em><span><b>'+n+'</b> / '+total+'</span></span></div></div>';
}

function card1(d){
  var h='<div class="k">AI YEAR IN REVIEW '+esc(d.year)+'</div><h1>'+esc(d.name)+(d.name==="あなた"?"":"さん")+'と<br><em>'+esc(d.ai_name||"AI")+'</em>の'+esc(d.year)+'年</h1><p class="lede">'+esc(d.lede)+'</p>';
  var fc=d.first_chat&&d.first_chat.date&&d.first_chat.topic?d.first_chat:null;
  var lc=arr(d.longest_chats).filter(function(x){return x&&x.topic&&num(x.turns);}).slice(0,4);
  var cells=[];
  if(fc) cells.push('<div class="box"><small>最初の会話</small><b>'+esc(fc.date)+'</b><span>'+esc(fc.topic)+'</span></div>');
  if(lc.length) cells.push('<div class="box"><small>いちばん長く話した会話</small><b class="hot">'+esc(lc[0].turns)+'<i>ターン</i></b><span>'+esc(lc[0].topic)+'</span></div>');
  if(cells.length) h+='<div class="pair'+(cells.length===1?' one':'')+'">'+cells.join("")+'</div>';
  if(lc.length>1){
    h+='<div class="rk">'+lc.slice(1).map(function(x,i){return '<div class="box"><b>'+(i+2)+'</b><span>'+esc(x.topic)+'</span><i>'+esc(x.turns)+'</i></div>';}).join("")+'</div>';
  }
  var hl=d.highlight;
  if(hl&&hl.title){
    h+='<div class="hlb box"><small>HIGHLIGHT OF THE YEAR</small><h3>'+esc(hl.title)+'</h3>'+(hl.what?'<p>'+esc(hl.what)+'</p>':'');
    var rows=[];
    if(hl.review) rows.push('<div><dt>AIの評価</dt><dd>'+esc(hl.review)+'</dd></div>');
    var nx=arr(hl.next).filter(Boolean).slice(0,3);
    if(nx.length) rows.push('<div><dt>これから活かせる分野</dt><dd class="tags">'+nx.map(function(x){return '<i>'+esc(x)+'</i>';}).join("")+'</dd></div>');
    if(hl.advice) rows.push('<div><dt>AIからの助言</dt><dd>'+esc(hl.advice)+'</dd></div>');
    if(rows.length) h+='<dl class="hlr">'+rows.join("")+'</dl>';
    h+='<span class="by">AIが、あなたの1年を見て書いた評価と助言です</span></div>';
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
  if(plan.c2==="time") th=th.slice(0,3);
  function notes(x){var r=[];if(x.review)r.push('<div><dt>評価</dt><dd>'+esc(x.review)+'</dd></div>');if(x.advice)r.push('<div><dt>助言</dt><dd>'+esc(x.advice)+'</dd></div>');return r.length?'<dl class="tn">'+r.join("")+'</dl>':'';}
  var h='';
  if(th.length){
    h+='<div class="k">YOUR TOP THEMES</div><h2>今年向き合ったテーマ</h2>';
    if(th.length>=3||th.length===1){
      /* 3件以上：1位は大きな枠、2位以降は2列の枠。番号はすべて左上の同じ書式 */
      var t1=th[0];
      h+='<div class="vc1 box"><div class="no2">1</div><div class="tb"><div class="lab">'+esc(t1.label)+'</div><small>'+(hasN?esc(t1.count)+'件の取り組みに登場':'いちばん多く話したテーマ')+'</small>'+(t1.what?'<p class="tw">'+esc(t1.what)+'</p>':'')+notes(t1)+'</div></div>';
      if(th.length>1) h+='<div class="vc">'+th.slice(1).map(function(x,i){return '<div class="box"><div class="no2">'+(i+2)+'</div><div class="tb"><div class="lab">'+esc(x.label)+(hasN?'<i>'+esc(x.count)+'</i>':'')+'</div>'+(x.what?'<p class="tw">'+esc(x.what)+'</p>':'')+notes(x)+'</div></div>';}).join("")+'</div>';
    }else{
      /* 2件：枠なしの一覧。番号を左の縦1列にそろえる */
      h+='<div class="vb">'+th.map(function(x,i){return '<div class="row'+(i===0?' first':'')+'"><div class="no2">0'+(i+1)+'</div><div class="tb"><div class="lab">'+esc(x.label)+(hasN?'<i>'+esc(x.count)+'件</i>':'')+'</div>'+(x.what?'<p class="tw">'+esc(x.what)+'</p>':'')+notes(x)+'</div></div>';}).join("")+'</div>';
    }
  }
  var sep=th.length?'<div class="sep"></div>':'';
  if(plan.c2==="time") h+=sep+timeBlock(d.time);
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
  if(num(d.images_generated)) t.push('<div class="box"><small>AIで生成した画像</small><b>'+esc(d.images_generated)+'<em>枚</em></b><p>本人が画像の一覧を見て数えた枚数</p></div>');
  if(t.length) h+='<div class="tg'+(t.length>4||!faces.length&&t.length>4?' dense':'')+'">'+t.join("")+'</div>';
  var sg=d.strength;
  if(sg&&sg.title){
    var stt=String(sg.title).replace(/^あなたの強みは[、,]?\s*/,"").replace(/[。.]$/,"");
    h+='<div class="stb"><small>YOUR STRENGTH</small><h3>あなたの強みは、'+esc(stt)+'</h3>';
    var pts=arr(sg.points).filter(Boolean).slice(0,3);
    if(pts.length) h+='<ul>'+pts.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul>';
    var rr=[];
    if(sg.review) rr.push('<div><dt>AIの評価</dt><dd>'+esc(sg.review)+'</dd></div>');
    if(sg.advice) rr.push('<div><dt>AIからの助言</dt><dd>'+esc(sg.advice)+'</dd></div>');
    if(rr.length) h+='<dl class="hlr">'+rr.join("")+'</dl>';
    h+='<span class="by">メモリーをもとにした、AIの見立てです</span></div>';
  }
  return {html:h,empty:!faces.length&&!t.length&&!(d.strength&&d.strength.title)};
}

function plan(d){
  var ship=arr(d.shipped).filter(function(x){return x&&x.title;});
  var hasTime=d.time&&arr(d.time.hours).length===24&&d.time.peak_hour!=null;
  var p={ship:ship,c2:null,c4ship:false};
  if(hasTime){p.c2="time";}
  return p;
}

function cut(v,n){v=String(v==null?"":v).trim();return v.length>n?v.slice(0,n-1)+"…":v;}
function normalize(d){
  d.name=d.name?cut(d.name,10):d.name; d.lede=d.lede?cut(d.lede,48):d.lede;
  if(d.first_chat&&d.first_chat.topic) d.first_chat.topic=cut(d.first_chat.topic,20);
  if(d.first_chat&&d.first_chat.date) d.first_chat.date=cut(d.first_chat.date,8);
  if(d.strength&&typeof d.strength==="object"){var S=d.strength;d.strength={title:S.title?cut(S.title,24):null,points:arr(S.points).slice(0,3).map(function(x){return cut(x,12);}),review:S.review?cut(S.review,70):null,advice:S.advice?cut(S.advice,70):null};}
  d.ai_name=d.ai_name?cut(d.ai_name,10):null;
  if(d.highlight&&typeof d.highlight==="object"){var H=d.highlight;d.highlight={title:H.title?cut(H.title,20):null,what:H.what?cut(H.what,90):null,review:H.review?cut(H.review,70):null,next:arr(H.next).slice(0,3).map(function(x){return cut(x,12);}),advice:H.advice?cut(H.advice,70):null};}
  d.longest_chats=arr(d.longest_chats).slice(0,4).map(function(x){return x&&{topic:cut(x.topic,20),turns:x.turns};});
  d.top_themes=arr(d.top_themes).slice(0,5).map(function(x){return x&&{label:cut(x.label,12),count:x.count,what:x.what?cut(x.what,40):null,review:x.review?cut(x.review,36):null,advice:x.advice?cut(x.advice,36):null};});
  d.shipped=arr(d.shipped).map(function(x){return x&&{tag:cut(x.tag,14),month:cut(x.month,3),title:cut(x.title,20)};});
  d.chapters=arr(d.chapters).slice(0,4).map(function(c){return c&&{when:cut(c.when,9),title:cut(c.title,20),items:arr(c.items).slice(0,5).map(function(i){return cut(i,18);})};});
  d.faces=arr(d.faces).slice(0,6).map(function(f){return cut(f,10);});
  if(d.memory){d.memory.fields_note=d.memory.fields_note?cut(d.memory.fields_note,30):d.memory.fields_note;d.memory.rules=arr(d.memory.rules).slice(0,5).map(function(r){return cut(r,15);});}
  return d;
}
function fitAll(){
  document.querySelectorAll(".card").forEach(function(card){
    var g=card.querySelector(".giant");
    if(g){var gl=g.querySelector(".gl");if(gl){gl.style.fontSize="";var fs=104;while((gl.scrollHeight>fs*1.12*2+6||gl.scrollWidth>gl.clientWidth+2)&&fs>56){fs-=4;gl.style.fontSize=fs+"px";}}}
    var cb=card.querySelector(".cbody"),fb=card.querySelector(".fitbox");
    if(cb&&fb){
      fb.style.transform="";fb.style.width="";
      var big=[].slice.call(fb.querySelectorAll(":scope>.pair,:scope>.rk,:scope>.hlb,:scope>.t1,:scope>.tl,:scope>.ch,:scope>.chips,:scope>.tg,:scope>.vb,:scope>.vc1,:scope>.vc,:scope>.stb,:scope>.sep,:scope>.chart,:scope>.tiles"));
      var rows=[].slice.call(fb.querySelectorAll(".ch>.crow,.tl>.box,.rk>.box,.tg>.box,.vb>.row,.vc>.box"));
      big.forEach(function(e){e.style.marginTop="";});rows.forEach(function(e){e.style.paddingTop="";e.style.paddingBottom="";});
      var max=cb.clientHeight,h=fb.scrollHeight;
      if(h<max){
        /* 空白を埋める：1) 各行の上下に余白を足す 2) ブロックの間を広げる 3) 全体を少し大きくする */
        var sc0=Math.min(max/h,1.18),free=(max-h*sc0)/sc0;
        if(rows.length&&free>0){var pr=Math.min(free*0.5/rows.length/2,36);rows.forEach(function(e){var cs=getComputedStyle(e);e.style.paddingTop=(parseFloat(cs.paddingTop)+pr)+"px";e.style.paddingBottom=(parseFloat(cs.paddingBottom)+pr)+"px";});}
        h=fb.scrollHeight;free=(max-h*sc0)/sc0;
        if(big.length&&free>0){var add=Math.min(free/big.length,90);big.forEach(function(e){var mt=parseFloat(getComputedStyle(e).marginTop)||0;e.style.marginTop=(mt+add)+"px";});}
        h=fb.scrollHeight;
      }
      /* 拡大・縮小すると横幅が変わって折り返しも変わるので、収まるまで数回測り直す */
      var sc=Math.min(max/h,1.18);
      for(var it=0;it<6;it++){
        fb.style.width=(100/sc)+"%";
        var hh=fb.scrollHeight,ns=Math.min(max/hh,1.18);
        if(Math.abs(ns-sc)<0.004&&hh*sc<=max+1)break;
        sc=ns;
      }
      /* 倍率と横幅を必ず一致させてから、高さが収まるまで縮めるだけの確認をする */
      fb.style.width=(100/sc)+"%";
      var hf=fb.scrollHeight;
      for(var k=0;k<10&&hf*sc>max;k++){sc=sc*Math.max(0.9,max/(hf*sc))*0.998;fb.style.width=(100/sc)+"%";hf=fb.scrollHeight;}
      if(Math.abs(sc-1)<0.01){fb.style.transform="";fb.style.width="";}
      else{fb.style.transform="scale("+sc+")";}
    }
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
  blobs=bs;mimgs.innerHTML="";cvs.forEach(function(cv,i){var fg=document.createElement("figure");var im=document.createElement("img");im.src=cv.toDataURL("image/jpeg",0.92);im.alt=(i+1)+"枚目";fg.appendChild(im);var bt=document.createElement("button");bt.type="button";bt.className="ghost one";bt.textContent=(i+1)+"枚目を保存";bt.onclick=function(){saveOne(i);};fg.appendChild(bt);mimgs.appendChild(fg);});
  var ok=false;try{ok=!!(navigator.canShare&&navigator.canShare({files:[new File([bs[0]],fname(1),{type:"image/jpeg"})]}));}catch(e){}
  document.getElementById("mshare").style.display=ok?"":"none";var phone=(navigator.maxTouchPoints||0)>0&&Math.min(screen.width,screen.height)<820;document.getElementById("mzip").style.display=phone?"none":"";modal.classList.add("on");say(cards.length+"枚の画像ができました。");
 }).catch(function(){say("画像にできませんでした。スクリーンショットで保存してください。");});
};
var DLNS=null;try{if(window.claude&&typeof window.claude.use==="function")window.claude.use("downloads").then(function(ns){DLNS=ns;},function(){});}catch(e){}
var FRAMED=false;try{FRAMED=window.top!==window.self;}catch(e){FRAMED=true;}
function dl(b,n,idx){
 if(DLNS){DLNS.save({filename:n,data:b}).catch(function(e){if(e&&e.code==="declined")return;if(idx!=null)showOne(idx);else say("この画面では保存できません。画像を長押しか右クリックで保存してください。");});return;}
 if(FRAMED&&idx!=null){showOne(idx);return;}
 var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();},1500);}
function showOne(i){var src=mimgs.querySelectorAll("img")[i];if(!src)return;var ov=document.getElementById("oneView");
 if(!ov){ov=document.createElement("div");ov.id="oneView";ov.innerHTML='<p>画像を長押し（スマホ）か右クリック（PC）して保存してください。</p><img alt=""><button type="button" class="ghost">戻る</button>';document.body.appendChild(ov);ov.querySelector("button").onclick=function(){ov.classList.remove("on");};}
 ov.querySelector("img").src=src.src;ov.querySelector("img").alt=src.alt;ov.classList.add("on");}
function saveOne(i){var b=blobs[i];if(!b)return;var f=new File([b],fname(i+1),{type:"image/jpeg"});var can=false;try{can=!!(navigator.canShare&&navigator.canShare({files:[f]}));}catch(e){}
 if(DLNS){dl(b,fname(i+1),i);return;}if(can&&!FRAMED&&(navigator.maxTouchPoints||0)>0){navigator.share({files:[f]}).catch(function(){});}else{dl(b,fname(i+1),i);}}
document.getElementById("mshare").onclick=function(){try{navigator.share({files:blobs.map(function(b,i){return new File([b],fname(i+1),{type:"image/jpeg"});})}).catch(function(){});}catch(e){}};
document.getElementById("mzip").onclick=function(){
 var save=function(b,n){dl(b,n,null);};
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
