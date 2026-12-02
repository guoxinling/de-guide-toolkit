// ---------- 邮件模板 & 跨文化卡数据 ----------
window.MAIL_TEMPLATES = [
  {
    icon: '✅', name: '行程确认',
    subject: 'Bestätigung Ihres Reiseprogramms (Beijing, TT.MM.JJJJ)',
    body: 'Sehr geehrte Damen und Herren,\n\nherzlichen Dank für Ihre Buchung. Hiermit bestätige ich Ihr Reiseprogramm in Beijing vom TT.MM. bis TT.MM. JJJJ:\n\nTag 1: Ankunft, Transfer zum Hotel, Begrüßungsabendessen\nTag 2: Verbotene Stadt, Tiananmen-Platz, Himmelstempel\nTag 3: Große Mauer (Mutianyu), Ming-Gräber\n\nTreffpunkt am Ankunftstag: Ausgang B, Flughafen Beijing Daxing, mit Fahne. Meine Handynummer: +86 XXX XXXX XXXX.\n\nBei Fragen stehe ich jederzeit gerne zur Verfügung.\n\nMit freundlichen Grüßen\nGuo X.',
    vars: 'TT.MM.JJJJ ×3、Stopp（Mutianyu 等）、Handynummer 替换后使用'
  },
  {
    icon: '🔄', name: '行程改期',
    subject: 'Änderung des Programms am TT.MM.JJJJ',
    body: 'Sehr geehrte Damen und Herren,\n\nleider muss ich eine Änderung im Programm mitteilen: Der besuchte Ort (Name) bleibt am TT.MM. wegen ... geschlossen. Als Ersatz schlage ich (Alternative) vor – die Besichtigungsdauer und der Ablauf bleiben unverändert.\n\nDie Zeitfenster für das Mittagessen und die Rückfahrt zum Hotel sind dadurch nicht betroffen.\n\nBitte teilen Sie mir mit, ob diese Alternative für Sie in Ordnung ist. Für die Unannehmlichkeiten entschuldige ich mich in aller Form.\n\nMit freundlichen Grüßen\nGuo X.',
    vars: ' Ort、原因、Alternative 替换；改期一定要给「替代方案」而不只是取消'
  },
  {
    icon: '🙏', name: '致歉信',
    subject: 'Entschuldigung für die Unannehmlichkeiten am TT.MM.',
    body: 'Sehr geehrte Damen und Herren,\n\nich möchte mich aufrichtig für die Unannehmlichkeiten am TT.MM. entschuldigen. (Kurz und sachlich beschreiben: was passiert ist, ohne Ausreden.)\n\nIch habe den Fall an die Agentur gemeldet und folgende Maßnahme veranlasst: (z. B. Zimmerwechsel, kostenfreies Abendessen, 10 % Rabatt auf die Tagesausgabe).\n\nIhre Zufriedenheit ist mir sehr wichtig. Bitte sagen Sie mir, ob diese Lösung für Sie akzeptabel ist – ich bin jederzeit für Sie erreichbar.\n\nMit freundlichen Grüßen\nGuo X.',
    vars: '日期、事实描述（不写主观辩解）、补偿措施'
  },
  {
    icon: '💶', name: '费用催办',
    subject: 'Erinnerung: ausstehende Zahlung für ... (Rechnung Nr. ...)',
    body: 'Sehr geehrte Damen und Herren,\n\nin Erinnerung an unsere Dienstleistung am TT.MM. (Führung, Transfer, Eintrittskarten gem. Vereinbarung) darf ich an die noch ausstehende Zahlung von XXX Yuan (Rechnung Nr. XXX vom TT.MM.) erinnern.\n\nDie Rechnung liegt in der Anlage. Zahlung bitte bis zum TT.MM. auf das bekannte Konto.\n\nFalls die Zahlung bereits veranlasst wurde, betrachten Sie diese Erinnerung bitte als gegenstandslos.\n\nMit freundlichen Grüßen\nGuo X.',
    vars: ' 服务内容、金额、发票号、期限；最后一句保留——对方可能已付，语气不失礼'
  }
];

window.CULTURE_CARDS = [
  { icon: '⏰', t: '极度准时', back: '德国客人视迟到为失礼，哪怕5分钟也会皱眉。' },
  { icon: '🗣', t: '直接纠错', back: '发现导游说错会当场指出，不是冒犯，是参与。就事论事回应即可，别玻璃心。' },
  { icon: '♻️', t: '环保意识', back: '过度包装、塑料袋、每天换毛巾会被质疑。主动提供可重复水瓶、说明酒店环保政策。' },
  { icon: '🐾', t: '动物保护', back: '动物表演、野生动物产品、活体摊位容易引起反感。主动说明行程不含此类项目。' },
  { icon: '🔒', t: '隐私边界', back: '不问收入、年龄、婚姻、政治立场。聊足球、旅行经历、德式生活最安全。' },
  { icon: '💶', t: '小费文化', back: '德国习惯给小费，中国不给。主动说清「中国无小费文化」，客人反而放心。' },
  { icon: '📜', t: '说到做到', back: '口头承诺=合同。改行程必须提前解释原因并道歉，事后补救=差评。' },
  { icon: '🚭', t: '禁烟严格', back: '德国公共场所全面禁烟。主动指明室内吸烟区位置，避免客人尴尬。' },
  { icon: '🏊', t: '暑假节奏', back: '7-8月是德国全民度假季，圣诞前2周是第二高峰。旺季接团多、行程要提前锁定。' },
  { icon: '🧊', t: '冰水之争', back: '德国人喝冰水习惯和中国温水相反。餐厅点单时先问「mit oder ohne Eis」省去麻烦。' },
  { icon: '🤫', t: '安静敏感', back: '德国对噪音敏感：早7点前、晚10点后保持安静。安排卡拉OK、夜市要提前说明。' },
  { icon: '🤝', t: '称呼规范', back: '用 Herr/Frau + 姓氏称呼客人，Dr./Prof. 头衔别漏。熟了再问是否能直呼名字。' }
];

// 德语数字转文字
(function(){
  var SMALL = ['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf'];
  var TENS = ['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
  function u100(n){
    if (n < 13) return SMALL[n];
    if (n < 20) return ({13:'dreizehn',14:'vierzehn',15:'fünfzehn',16:'sechzehn',17:'siebzehn',18:'achtzehn',19:'neunzehn'})[n];
    var t = Math.floor(n/10), o = n%10;
    if (o === 0) return TENS[t];
    var on = o===1 ? 'ein' : SMALL[o];
    if (o === 6) on = 'sechs';
    if (o === 7) on = 'sieben';
    return on + 'und' + TENS[t];
  }
  window.deNumWords = function(n){
    n = Math.floor(n);
    if (n < 100) return u100(n);
    if (n < 1000){
      var h = Math.floor(n/100), r = n%100;
      return (h===1?'ein':'') + SMALL[h] + 'hundert' + (r ? u100(r) : '');
    }
    if (n < 1000000){
      var t = Math.floor(n/1000), r2 = n%1000;
      return (t===1 ? 'ein' : (t<100 ? u100(t) : window.deNumWords(t))) + 'tausend' + (r2 ? (r2<100 ? u100(r2) : window.deNumWords(r2)) : '');
    }
    return String(n);
  };
  window.deDigits = function(s){
    var D = ['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun'];
    return s.split('').map(function(c){ return D[parseInt(c,10)] || c; }).join(' ');
  };
})();

(function(){
  'use strict';
  // ---------- 状态 ----------
  var KEY_MARKS = 'wtMarksV1';
  var KEY_BOOK = 'wtWordbookV1';
  var KEY_SRC = 'wtSrcV1';
  var marks = {}, wordbook = [], srcPref = 'audio';
  try { marks = JSON.parse(localStorage.getItem(KEY_MARKS) || '{}'); } catch(e){}
  try { wordbook = JSON.parse(localStorage.getItem(KEY_BOOK) || '[]'); } catch(e){}
  try { srcPref = localStorage.getItem(KEY_SRC) || 'audio'; } catch(e){}

  var MODULES = [window.MODULE_GREETING, window.MODULE_EMERGENCY, window.MODULE_MENU, window.MODULE_BUS, window.MODULE_HOTEL, window.MODULE_SHOP];
  var EXTRA = [
    { icon:'🔢', name:'数字训练', desc:'口头译德语 · 欧元换算', view:'num' },
    { icon:'✉️', name:'邮件模板', desc:'确认·改期·致歉·催款', view:'mail' },
    { icon:'🇩🇪', name:'跨文化卡', desc:'12 张德国客人画像', view:'culture' }
  ];

  var curMod = null, bigMode = false, query = '';
  var elTabs = document.getElementById('tabs');
  var views = {
    home: document.getElementById('v-home'),
    mod: document.getElementById('v-mod'),
    book: document.getElementById('v-book'),
    num: document.getElementById('v-num'),
    mail: document.getElementById('v-mail'),
    culture: document.getElementById('v-culture')
  };

  function saveMarks(){ localStorage.setItem(KEY_MARKS, JSON.stringify(marks)); }
  function saveBook(){ localStorage.setItem(KEY_BOOK, JSON.stringify(wordbook)); }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  // ---------- 音源 ----------
  var audio = new Audio();
  var usingTts = srcPref === 'tts';
  var audioOk = null;
  var currentPlaying = null;

  function speakTts(text){
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'de-DE';
      u.rate = 0.92;
      var vs = speechSynthesis.getVoices().filter(function(v){ return v.lang && v.lang.indexOf('de') === 0; });
      if (vs.length) u.voice = vs[0];
      speechSynthesis.speak(u);
    } catch(e){ console.warn('tts fail', e); }
  }
  function playText(id, text, ttsOnly){
    if (currentPlaying) { audio.pause(); speechSynthesis.cancel(); }
    currentPlaying = id;
    if (ttsOnly || usingTts || audioOk === false) { speakTts(text); return; }
    audio.src = 'audio/' + curAudioDir + '/' + id + '.mp3';
    audio.play().catch(function(){ audioOk = false; updateSrcBadge(); speakTts(text); });
  }
  audio.addEventListener('ended', function(){ currentPlaying = null; });
  audio.addEventListener('error', function(){ if (audioOk !== false){ audioOk = false; updateSrcBadge(); } });

  function updateSrcBadge(){
    var b = document.getElementById('srcBadge');
    var t = document.getElementById('toggleSrc');
    if (usingTts || audioOk === false) {
      b.textContent = '🔊 系统语音（TTS）';
      t.textContent = '切换为预合成音频';
      t.classList.add('on');
    } else {
      b.textContent = audioOk === true ? '🔊 Katja 预合成音频' : '🔊 音源检测中…';
      t.textContent = '切换为系统语音';
      t.classList.remove('on');
    }
  }
  document.getElementById('toggleSrc').addEventListener('click', function(){
    usingTts = !usingTts;
    srcPref = usingTts ? 'tts' : 'audio';
    localStorage.setItem(KEY_SRC, srcPref);
    updateSrcBadge();
  });
  document.getElementById('testAudio').addEventListener('click', function(){
    var save = curAudioDir; curAudioDir = 'greeting';
    playText('g01', 'Herzlich willkommen in Beijing!', false);
    curAudioDir = save;
  });
  fetch('audio/greeting/g01.mp3', { method: 'HEAD' })
    .then(function(r){ audioOk = r.ok; })
    .catch(function(){ audioOk = false; })
    .then(updateSrcBadge);

  var curAudioDir = 'greeting';

  // ---------- tabs ----------
  function renderTabs(){
    var h = '<button class="tab on" data-view="home">🏠 首页</button>';
    MODULES.forEach(function(m){
      h += '<button class="tab" data-view="mod" data-mod="' + m.id + '">' + m.icon + ' ' + m.name + ' <span class="n">' + countOk(m.id) + '/' + countAll(m.id) + '</span></button>';
    });
    EXTRA.forEach(function(m){
      h += '<button class="tab" data-view="' + m.view + '">' + m.icon + ' ' + m.name + '</button>';
    });
    h += '<button class="tab" data-view="book">📓 词本 <span class="n">' + wordbook.length + '</span></button>';
    elTabs.innerHTML = h;
  }
  function getMod(id){ return MODULES.find(function(x){ return x.id === id; }); }
  function countAll(modId){
    var m = getMod(modId); var n = 0;
    m.groups.forEach(function(g){ n += g.items.length; }); return n;
  }
  function countOk(modId){
    var m = getMod(modId); var n = 0;
    m.groups.forEach(function(g){ g.items.forEach(function(it){ if (marks[it.id] === 'ok') n++; }); }); return n;
  }

  function hideAll(){ Object.keys(views).forEach(function(k){ views[k].classList.add('hidden'); }); }

  function showView(name, modId){
    elTabs.querySelectorAll('.tab').forEach(function(t){ t.classList.remove('on'); });
    hideAll();
    if (name === 'home') { views.home.classList.remove('hidden'); elTabs.querySelector('[data-view="home"]').classList.add('on'); renderHome(); }
    else if (name === 'mod') {
      views.mod.classList.remove('hidden');
      elTabs.querySelector('[data-mod="' + modId + '"]').classList.add('on');
      curMod = getMod(modId);
      query = '';
      renderMod();
    }
    else if (views[name]) {
      views[name].classList.remove('hidden');
      var tb = elTabs.querySelector('[data-view="' + name + '"]');
      if (tb) tb.classList.add('on');
      if (name === 'book') renderBook();
      if (name === 'num') renderNum();
      if (name === 'mail') renderMail();
      if (name === 'culture') renderCulture();
    }
    window.scrollTo(0, 0);
  }

  // ---------- 首页 ----------
  function renderHome(){
    var totalAll = 0, okAll = 0;
    MODULES.forEach(function(m){ totalAll += countAll(m.id); okAll += countOk(m.id); });
    var h = '<div class="statrow"><span>已掌握 <b>' + okAll + '</b> / ' + totalAll + ' 句</span>' +
      '<span>词本 <b>' + wordbook.length + '</b> 条</span>' +
      '<span>音源 <b>' + (usingTts ? '系统语音' : '预合成') + '</b></span></div>';
    h += '<div class="modgrid">';
    MODULES.forEach(function(m){
      h += '<div class="modcard" data-mod="' + m.id + '"><div class="ic">' + m.icon + '</div><div class="t">' + m.name + '</div><div class="d">' + m.desc + '</div><div class="p">已掌握 ' + countOk(m.id) + ' / ' + countAll(m.id) + '</div></div>';
    });
    EXTRA.forEach(function(m){
      h += '<div class="modcard" data-view="' + m.view + '"><div class="ic">' + m.icon + '</div><div class="t">' + m.name + '</div><div class="d">' + m.desc + '</div><div class="p">&nbsp;</div></div>';
    });
    h += '<div class="modcard" data-book="1"><div class="ic">📓</div><div class="t">个人词本</div><div class="d">带团后随手记卡壳词</div><div class="p">' + wordbook.length + ' 条</div></div>';
    h += '</div>';
    views.home.innerHTML = h;
  }

  // ---------- 模块页 ----------
  function matchQuery(it){
    if (!query) return true;
    return ((it.de || '') + ' ' + (it.zh || '') + ' ' + (it.desc || '') + ' ' + (it.note || '')).toLowerCase().indexOf(query) >= 0;
  }
  function playTextOf(it){
    return it.de + (it.desc ? '. ' + it.desc : '');
  }

  function renderMod(){
    var h = '<div class="searchrow"><input id="modSearch" type="search" placeholder="🔍 搜索德语或中文…" value="' + esc(query) + '">' +
      (curMod.big ? '<button class="big-btn' + (bigMode ? ' on' : '') + '" id="bigBtn">Aa 大字</button>' : '') + '</div>';
    var shown = 0;
    curAudioDir = curMod.id;
    curMod.groups.forEach(function(g){
      var matched = g.items.filter(matchQuery);
      if (!matched.length) return;
      var okN = g.items.filter(function(it){ return marks[it.id] === 'ok'; }).length;
      h += '<div class="grouphead"><span>' + esc(g.zh) + '</span><span class="cp">已掌握 ' + okN + '/' + g.items.length + '</span></div>';
      matched.forEach(function(it){
        var mk = marks[it.id] || '';
        h += '<div class="card ' + (curMod.big && bigMode ? 'big ' : '') + mk + '" data-id="' + it.id + '">' +
          '<div class="de">' + esc(it.de) + '</div>' +
          (it.desc ? '<div class="zh desc">…' + esc(it.desc) + '</div>' : '') +
          (it.zh ? '<div class="zh' + (it.desc ? '' : '') + '">' + esc(it.zh) + '</div>' : '') +
          (it.note ? '<div class="note">' + esc(it.note) + '</div>' : '') +
          '<div class="btnrow">' +
            '<button class="bt play" data-act="play">' + (it.ttsOnly ? '🔊 朗读' : '🔊 播放') + '</button>' +
            '<button class="bt fav' + (mk === 'fav' ? ' on' : '') + '" data-act="fav">⭐ 常用</button>' +
            '<button class="bt ok' + (mk === 'ok' ? ' on' : '') + '" data-act="ok">✅ 掌握</button>' +
          '</div></div>';
      });
      shown += matched.length;
    });
    if (!shown) h += '<div class="empty">没有符合条件的句子</div>';
    views.mod.innerHTML = h;
    bindMod();
  }

  function bindMod(){
    var inp = document.getElementById('modSearch');
    if (inp) {
      var timer = null;
      inp.addEventListener('input', function(){
        clearTimeout(timer);
        timer = setTimeout(function(){ query = inp.value.trim().toLowerCase(); renderMod(); }, 250);
      });
    }
    var bigBtn = document.getElementById('bigBtn');
    if (bigBtn) bigBtn.addEventListener('click', function(){ bigMode = !bigMode; renderMod(); });
    views.mod.querySelectorAll('.card').forEach(function(card){
      var id = card.getAttribute('data-id');
      var item = findItem(id);
      card.querySelectorAll('.bt').forEach(function(btn){
        btn.addEventListener('click', function(e){
          e.stopPropagation();
          var act = btn.getAttribute('data-act');
          if (act === 'play') { playText(id, playTextOf(item), !!item.ttsOnly); return; }
          if (marks[id] === act) delete marks[id]; else marks[id] = act;
          saveMarks();
          card.classList.toggle('ok', marks[id] === 'ok');
          card.classList.toggle('fav', marks[id] === 'fav');
          btn.classList.toggle('on', marks[id] === act);
          renderTabs();
        });
      });
    });
  }

  function findItem(id){
    for (var i = 0; i < MODULES.length; i++) {
      var m = MODULES[i];
      for (var j = 0; j < m.groups.length; j++) {
        var it = m.groups[j].items.find(function(x){ return x.id === id; });
        if (it) return it;
      }
    }
    return null;
  }

  // ---------- 词本 ----------
  function renderBook(){
    var v = views.book;
    var h = '<div class="addform">' +
      '<input id="wbZh" type="text" placeholder="中文（如：发票）">' +
      '<input id="wbDe" type="text" placeholder="德语（如：die Rechnung）">' +
      '<button id="wbAdd">＋ 加入词本</button></div>';
    if (!wordbook.length) {
      h += '<div class="empty">词本还是空的——带团时听到不会的词，随手记在这里</div>';
    } else {
      wordbook.slice().reverse().forEach(function(w, idx){
        var i = wordbook.length - 1 - idx;
        h += '<div class="card" data-wb="' + i + '"><div class="de">' + esc(w.de) + '</div><div class="zh">' + esc(w.zh) + '</div>' +
          '<div class="btnrow"><button class="bt play" data-act="play">🔊 播放</button><button class="del" data-act="del">删除</button></div></div>';
      });
    }
    v.innerHTML = h;
    document.getElementById('wbAdd').addEventListener('click', function(){
      var zh = document.getElementById('wbZh').value.trim();
      var de = document.getElementById('wbDe').value.trim();
      if (!de) { alert('德语不能为空'); return; }
      wordbook.push({ zh: zh || '(未填中文)', de: de, ts: Date.now() });
      saveBook(); renderBook(); renderTabs();
    });
    v.querySelectorAll('.card').forEach(function(card){
      var i = parseInt(card.getAttribute('data-wb'), 10);
      var w = wordbook[i];
      card.querySelectorAll('.bt, .del').forEach(function(btn){
        btn.addEventListener('click', function(){
          if (btn.getAttribute('data-act') === 'play') { speakTts(w.de); }
          else {
            if (confirm('删除这条：' + w.de + '？')) {
              wordbook.splice(i, 1); saveBook(); renderBook(); renderTabs();
            }
          }
        });
      });
    });
  }

  // ---------- 数字训练 ----------
  var numDone = 0, numAnswer = null, numType = null;
  function rnd(a, b){ return Math.floor(Math.random() * (b - a + 1)) + a; }
  function newNumQ(){
    var types = ['number', 'number', 'year', 'phone', 'price', 'price'];
    numType = types[rnd(0, types.length - 1)];
    if (numType === 'number') {
      var v = rnd(1, 99999);
      numAnswer = window.deNumWords(v);
      return { q: String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), hint: '数字 → 德语读法' };
    }
    if (numType === 'year') {
      var y = rnd(1206, 2026);
      var w = window.deNumWords(y);
      numAnswer = 'im Jahre ' + w + ' / ' + y + ' liest man: ' + w + (y % 100 === 0 ? '' : '') + '（jüngere Lesart: zweistellig „zwanzig…hundert…“）';
      return { q: String(y), hint: '年份 → 德语读法（历史年份常用 hundertzweiundzwanzig… 式读法）' };
    }
    if (numType === 'phone') {
      var s = '1' + String(rnd(30, 89)) + '-' + String(rnd(1000, 9999)) + '-' + String(rnd(1000, 9999));
      numAnswer = window.deDigits(s.replace(/-/g, ''));
      return { q: s, hint: '电话号 → 逐位读法' };
    }
    var yuan = rnd(1, 999) * 5;
    var euro = Math.round(yuan / 7.8 * 10) / 10;
    numAnswer = yuan + ' Yuan, das sind ungefähr ' + String(euro).replace('.', ',') + ' Euro.';
    return { q: yuan + ' ¥', hint: '金额 → 说出欧元换算（按 1 € ≈ 7,8 ¥）' };
  }
  function renderNum(){
    var q = newNumQ();
    numDone++;
    var h = '<div class="numhead"><span>第 ' + numDone + ' 题</span><button class="minibtn" id="numNext">下一题 →</button></div>' +
      '<div class="numcard"><div class="numq">' + esc(q.q) + '</div><div class="numhint">' + esc(q.hint) + '</div>' +
      '<button class="numshow" id="numShow">显示读法</button><div class="numans hidden" id="numAns">' + esc(numAnswer) + '</div>' +
      '<div class="btnrow"><button class="bt play" id="numSay">🔊 朗读答案</button></div></div>';
    views.num.innerHTML = h;
    document.getElementById('numNext').addEventListener('click', renderNum);
    document.getElementById('numShow').addEventListener('click', function(){
      document.getElementById('numAns').classList.remove('hidden');
    });
    document.getElementById('numSay').addEventListener('click', function(){
      speakTts(numAnswer);
    });
  }

  // ---------- 邮件模板 ----------
  function renderMail(){
    var h = '<div class="mailtip">点「📋 复制」粘贴到微信/邮件；方括号内容替换后使用</div>';
    window.MAIL_TEMPLATES.forEach(function(t, i){
      h += '<div class="mailcard" data-i="' + i + '">' +
        '<div class="mh">' + t.icon + ' ' + esc(t.name) + '</div>' +
        '<div class="msubj">Betreff: ' + esc(t.subject) + '</div>' +
        '<pre class="mbody">' + esc(t.body) + '</pre>' +
        '<div class="mvars">💡 ' + esc(t.vars) + '</div>' +
        '<div class="btnrow"><button class="bt copy" data-act="copy">📋 复制全文</button>' +
        '<button class="bt play" data-act="say">🔊 朗读</button></div></div>';
    });
    views.mail.innerHTML = h;
    views.mail.querySelectorAll('.mailcard').forEach(function(mc){
      var i = parseInt(mc.getAttribute('data-i'), 10);
      var t = window.MAIL_TEMPLATES[i];
      mc.querySelectorAll('.bt').forEach(function(btn){
        btn.addEventListener('click', function(){
          if (btn.getAttribute('data-act') === 'copy') {
            var text = 'Betreff: ' + t.subject + '\n\n' + t.body;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(text).then(function(){ btn.textContent = '✅ 已复制'; setTimeout(function(){ btn.textContent = '📋 复制全文'; }, 1500); });
            } else {
              var ta = document.createElement('textarea');
              ta.value = text; document.body.appendChild(ta); ta.select();
              try { document.execCommand('copy'); btn.textContent = '✅ 已复制'; setTimeout(function(){ btn.textContent = '📋 复制全文'; }, 1500); } catch(e){ alert('复制失败，请手动长按选择'); }
              document.body.removeChild(ta);
            }
          } else {
            speakTts(t.subject + '. ' + t.body.replace(/\n+/g, '. '));
          }
        });
      });
    });
  }

  // ---------- 跨文化卡 ----------
  function renderCulture(){
    var h = '<div class="mailtip">点卡片翻转——正面是「德国客人怎么想」，背面是「你的应对」</div><div class="cgrid">';
    window.CULTURE_CARDS.forEach(function(c, i){
      h += '<div class="ccard" data-i="' + i + '"><div class="cfront"><div class="ic">' + c.icon + '</div><div class="ct">' + esc(c.t) + '</div><div class="cflip">点击翻转</div></div>' +
        '<div class="cback hidden">' + esc(c.back) + '<div class="cflip">再点翻回</div></div></div>';
    });
    h += '</div>';
    views.culture.innerHTML = h;
    views.culture.querySelectorAll('.ccard').forEach(function(cc){
      cc.addEventListener('click', function(){
        cc.querySelector('.cfront').classList.toggle('hidden');
        cc.querySelector('.cback').classList.toggle('hidden');
      });
    });
  }

  // ---------- 事件 ----------
  elTabs.addEventListener('click', function(e){
    var t = e.target.closest('.tab'); if (!t) return;
    showView(t.getAttribute('data-view'), t.getAttribute('data-mod'));
  });
  views.home.addEventListener('click', function(e){
    var c = e.target.closest('.modcard'); if (!c) return;
    if (c.getAttribute('data-book')) showView('book');
    else if (c.getAttribute('data-view')) showView(c.getAttribute('data-view'));
    else showView('mod', c.getAttribute('data-mod'));
  });

  document.addEventListener('touchstart', function once(){ speechSynthesis.getVoices(); }, { once: true });

  renderTabs();
  showView('home');
})();
