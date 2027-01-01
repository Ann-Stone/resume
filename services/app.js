// 像素版 index.html 與商務版 business.html 共用：服務與資歷的內容、動畫。外觀由各頁的 CSS 與 template 決定。
// 節點格式：[負責者, 文字]；負責者 h=人、a=AI、s=程式。一個步驟放多個節點代表分岔。
var SERVICES = [
  { tab:'會計師', title:'營所稅底稿自動化',
    pain:'原本要跨多份文件下載報表、手動彙整，再逐條檢查。',
    steps:[[['h','會計師在 Telegram 下指令']],[['s','下載企業報表']],[['s','整合資料']],[['s','產出底稿']],[['s','依規則表檢核']],[['h','會計師確認後申報']]],
    gain:'多份文件的人工作業，變成一個操作入口。稅務檢核用固定規則，不讓 AI 猜。' },
  { tab:'包租代管', title:'LINE AI 客服',
    pain:'租客的問題很多，答案散在 SOP、房務規範和房源資料裡。',
    steps:[[['h','租客在 LINE 提問']],[['a','查 SOP 與房源資料']],[['a','判斷有沒有把握']],[['a','有把握：直接回覆'],['h','沒把握：業者審核']]],
    gain:'常見問題 AI 先回答，沒把握的轉給真人，不讓 AI 亂講話影響營運。' },
  { tab:'房仲', title:'LINE 業務管理與培訓平台',
    pain:'業績、行程和新人訓練各管各的，主管很難一次看清楚。',
    steps:[[['h','業務在 LINE 更新行程與業績']],[['s','自動提醒與追蹤']],[['a','整理晨報、分析謄本']],[['a','出每日教學與考題']],[['h','主管掌握團隊狀況']]],
    gain:'日常營運、業務管理和員工培訓，都在大家本來就在用的 LINE 裡完成。' },
  { tab:'房務訂房', title:'讓 AI 電話客服接上舊系統',
    pain:'既有的房務系統沒有 API，AI 客服查不到房源，也訂不了房。',
    steps:[[['h','客人打電話詢問']],[['a','AI 電話客服聽懂需求']],[['s','中介層代替人操作舊系統']],[['s','查房源、送出預訂']],[['a','回覆客人結果']]],
    gain:'不用大改原本的系統，也能讓 AI 查房源和訂房。' },
  { tab:'零售品牌', title:'跨部門流程梳理與自動化（進行中）',
    pain:'同一件事經過好幾個部門，每個部門都有自己的表格和做法。',
    steps:[[['h','訪談各部門實際做法']],[['h','找出重複的工作']],[['s','做成線上系統']],[['h','部門試用並回饋']],[['a','AI 開發團隊協助維運（測試中）']]],
    gain:'先看懂現場怎麼做事，再決定哪一段值得自動化。' },
  { tab:'線上課程', title:'課程與 AI 工具存取平台',
    pain:'AI 工具的網址一旦外流，沒買課的人也能用。',
    steps:[[['h','學員購買課程']],[['s','平台確認購買權限']],[['s','後端代為開啟工具']],[['a','學員使用 AI 工具']]],
    gain:'買了課才能用工具，原始網址不會直接暴露。' },
  { tab:'短影音', title:'講稿變成影片的產線',
    pain:'每支影片都要配音、對字幕、剪接，再加上片頭片尾。',
    steps:[[['h','提供講稿與錄影']],[['a','AI 配音']],[['s','對齊畫面與字幕']],[['s','加片頭片尾、輸出影片']]],
    gain:'創作者專心寫內容，重複的後製交給流程。' },
  { tab:'軟體團隊', title:'AI 開發與驗收流水線',
    pain:'工程師花很多時間在檢查、截圖驗收和寫說明文件。',
    steps:[[['h','建立需求單']],[['a','AI 分析並開發']],[['s','自動檢查與測試']],[['a','沒過就修正，直到通過']],[['s','截圖錄影回寫需求單']],[['h','工程師審核後合併']]],
    gain:'重複的檢查交給 AI，要不要上線由工程師決定。' }
];
var JOBS = [
  ['遊戲公司實習','遊戲橘子數位科技','和同期實習生一起做出測試追蹤系統，把散落的測試清單與問題回報集中管理。'],
  ['醫院與議會系統','全端工程師','開發耕莘醫院線上測驗系統與台北市議會系統，開始直接和承辦人員談需求。'],
  ['政府系統','全端工程師・凌群電腦','參與勞保局、公路監理與警政署等系統。把約 3 分鐘的報表縮短到 1 分鐘內，也把要進機房用 USB 搬檔的工作搬到座位上完成。'],
  ['電商平台','全端工程師・東森得易購','開發 B2B／B2C 網站與圖片管理系統，減少人工管理素材與上架的工作。'],
  ['企業辦公軟體','前端工程師','開發集團內部的聊天與辦公桌面軟體，請假、報帳、審批都能在聊天訊息裡處理。'],
  ['即時通訊與大型平台','前端工程師','負責跨電腦、手機與桌面版的即時通訊產品架構，處理大量即時資料同步。'],
  ['AI 工具實驗','自由接案','用 AI 快速完成看盤通知、語音翻譯、資產管理等工具，親手驗證 AI 能做到哪裡。'],
  ['企業 AI 自動化','現在','直接和各產業的企業主合作，從訪談、設計、開發到部署，把人工流程變成 AI 工作流程。']
];
var ROLE = { h:['human','人'], a:['ai','AI'], s:['sys','程式'] };
var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
var narrow = matchMedia('(max-width:760px)');
var $ = function(id){ return document.getElementById(id); };
function el(tag, cls, text){ var e = document.createElement(tag); if(cls) e.className = cls; if(text) e.textContent = text; return e; }
$('yr').textContent = new Date().getFullYear();

/* ---------- 服務流程 ---------- */
var flow = $('flow'), packet, svc = 0, step = 0, playing = !reduced, visible = false, tour = true, timer;
SERVICES.forEach(function(s, i){
  var b = el('button', '', s.tab); b.type = 'button';
  b.onclick = function(){ tour = false; showService(i); schedule(); };
  $('tabs').appendChild(b);
});
function showService(i){
  svc = i;
  var s = SERVICES[i];
  [].forEach.call($('tabs').children, function(b, k){ b.setAttribute('aria-pressed', String(k === i)); });
  $('svc-title').textContent = s.title;
  $('svc-pain').textContent = s.pain;
  $('svc-gain').textContent = s.gain;
  flow.textContent = '';
  s.steps.forEach(function(nodes){
    var li = el('li', 'step');
    nodes.forEach(function(n){
      var d = el('div', 'node ' + ROLE[n[0]][0]);
      d.appendChild(el('small', '', ROLE[n[0]][1]));
      d.appendChild(document.createTextNode(n[1]));
      li.appendChild(d);
    });
    flow.appendChild(li);
  });
  packet = el('li', 'packet'); packet.setAttribute('aria-hidden', 'true');
  packet.appendChild($('packet-art').content.cloneNode(true));
  if (!reduced) flow.insertBefore(packet, flow.firstChild);
  setStep(reduced ? s.steps.length - 1 : 0);
}
function steps(){ return flow.querySelectorAll('.step'); }
function setStep(n){
  step = n;
  [].forEach.call(steps(), function(li, k){
    li.classList.toggle('done', k <= n);
    li.classList.toggle('now', k === n && !reduced);
  });
  placePacket();
}
function placePacket(){
  var li = steps()[step]; if (!li) return;
  var vertical = narrow.matches;
  var x = vertical ? 0 : li.offsetLeft + li.offsetWidth / 2;
  var y = vertical ? li.offsetTop + li.offsetHeight / 2 : -6;
  packet.style.transform = 'translate(' + x + 'px,' + y + 'px)';
}
function schedule(){
  clearTimeout(timer);
  if (!playing || !visible) return;
  var last = step >= SERVICES[svc].steps.length - 1;
  timer = setTimeout(function(){
    // 點過分頁就停在那個服務重播；手機版也不自動換，避免下方內容跳動
    if (!last) setStep(step + 1);
    else showService(tour && !narrow.matches ? (svc + 1) % SERVICES.length : svc);
    schedule();
  }, last ? 4200 : 1500);
}
function setPlaying(p){ playing = p; $('play').textContent = p ? '暫停' : '播放'; schedule(); }
$('play').onclick = function(){ tour = true; setPlaying(!playing); };
new IntersectionObserver(function(es){ visible = es[es.length - 1].isIntersecting; schedule(); }).observe($('services'));

/* ---------- 資歷地圖 ---------- */
var map = $('map'), stops = [], job = 0, walkTimer, walkWatch, NS = 'http://www.w3.org/2000/svg';
var svg = document.createElementNS(NS, 'svg'), road = document.createElementNS(NS, 'polyline'), trail = document.createElementNS(NS, 'polyline');
svg.setAttribute('aria-hidden', 'true');
road.setAttribute('class', 'road'); trail.setAttribute('class', 'road trail');
svg.appendChild(road); svg.appendChild(trail);
map.appendChild(svg);
JOBS.forEach(function(j, i){
  var li = el('li', 'stop'), b = el('button'); b.type = 'button';
  b.appendChild(el('span', '', j[0]));
  b.onclick = function(){ clearTimeout(walkTimer); if (walkWatch) walkWatch.disconnect(); setJob(i); };
  li.appendChild(b); map.appendChild(li); stops.push(li);
});
var sprite = el('li', 'hero-sprite'); sprite.setAttribute('aria-hidden', 'true');
sprite.appendChild($('sprite-art').content.cloneNode(true));
map.appendChild(sprite);
function layoutMap(){
  // 蛇行排列：偶數列由左到右，奇數列由右到左，讓路線連續
  var cols = narrow.matches ? 2 : 4;
  stops.forEach(function(li, i){
    var r = Math.floor(i / cols), c = i % cols;
    li.style.gridRow = r + 1;
    li.style.gridColumn = (r % 2 ? cols - c : c + 1);
  });
  drawMap();
}
function centre(li){ return [li.offsetLeft + li.offsetWidth / 2, li.offsetTop + 16]; }
function drawMap(){
  var pts = stops.map(centre);
  road.setAttribute('points', pts.join(' '));
  trail.setAttribute('points', pts.slice(0, job + 1).join(' '));
  sprite.style.transform = 'translate(' + pts[job][0] + 'px,' + pts[job][1] + 'px)';
}
function setJob(i){
  job = i;
  stops.forEach(function(li, k){ li.classList.toggle('past', k <= i); li.classList.toggle('here', k === i); });
  $('job-title').textContent = JOBS[i][0] + '｜' + JOBS[i][1];
  $('job-text').textContent = JOBS[i][2];
  drawMap();
}
function walk(){ if (job < JOBS.length - 1) { setJob(job + 1); walkTimer = setTimeout(walk, 2600); } }

/* ---------- 啟動 ---------- */
showService(0);
layoutMap();
setJob(reduced ? JOBS.length - 1 : 0);
if (reduced) $('play').hidden = true;
else {
  walkWatch = new IntersectionObserver(function(es, ob){
    if (es[0].isIntersecting) { ob.disconnect(); walkTimer = setTimeout(walk, 1800); }
  }, { threshold: .4 });
  walkWatch.observe($('career'));
}
function relayout(){ placePacket(); layoutMap(); }
addEventListener('resize', relayout);
document.fonts.ready.then(relayout);
