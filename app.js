(function(){
  'use strict';
  // ---------- 状态 ----------
  var KEY_MARKS = 'wtMarksV1';      // {id:'ok'|'fav'}
  var KEY_BOOK = 'wtWordbookV1';    // [{zh,de,ts}]
  var KEY_SRC = 'wtSrcV1';          // 'audio'|'tts'
  var marks = {}, wordbook = [], srcPref = 'audio';
  try { marks = JSON.parse(localStorage.getItem(KEY_MARKS) || '{}'); } catch(e){}
  try { wordbook = JSON.parse(localStorage.getItem(KEY_BOOK) || '[]'); } catch(e){}
  try { srcPref = localStorage.getItem(KEY_SRC) || 'audio'; } catch(e){}

  var MODULES = [window.MODULE_GREETING, window.MODULE_EMERGENCY];
  var SOON = [
    { icon:'🚌', name:'大巴词库', desc:'城市概况·线路串词' },
    { icon:'🍜', name:'餐厅全套', desc:'60 道菜单德语表' },
    { icon:'🏨', name:'酒店场景', desc:'入住·投诉·叫早' },
    { icon:'🛍', name:'购物退税', desc:'砍价·真伪·退税' },
    { icon:'🔢', name:'数字训练', desc:'口头译德·欧元换算' },
    { icon:'✉️', name:'邮件模板', desc:'确认·改期·致歉·催款' }
  ];

  var curMod = null, bigMode = false, query = '';
  var elTabs = document.getElementById('tabs');
  var vHome = document.getElementById('v-home');
  var vMod = document.getElementById('v-mod');
  var vBook = document.getElementById('v-book');

  function saveMarks(){ localStorage.setItem(KEY_MARKS, JSON.stringify(marks)); }
  function saveBook(){ localStorage.setItem(KEY_BOOK, JSON.stringify(wordbook)); }
  function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  // ---------- 音源 ----------
  var audio = new Audio();
  var usingTts = srcPref === 'tts';
  var audioOk = null; // audio 目录可用性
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
  function playItem(modId, id, text, btn){
    if (currentPlaying) { audio.pause(); speechSynthesis.cancel(); }
    currentPlaying = id;
    if (usingTts || audioOk === false) { speakTts(text); return; }
    audio.src = 'audio/' + modId + '/' + id + '.mp3';
    audio.play().catch(function(){
      audioOk = false;
      updateSrcBadge();
      speakTts(text);
    });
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
    playItem('greeting', 'g01', 'Herzlich willkommen in Beijing!', null);
  });
  // 音源探测
  fetch('audio/greeting/g01.mp3', { method: 'HEAD' })
    .then(function(r){ audioOk = r.ok; })
    .catch(function(){ audioOk = false; })
    .then(updateSrcBadge);

  // ---------- 渲染：tabs ----------
  function renderTabs(){
    var h = '<button class="tab on" data-view="home">🏠 首页</button>';
    MODULES.forEach(function(m){
      h += '<button class="tab" data-view="mod" data-mod="' + m.id + '">' + m.icon + ' ' + m.name + ' <span class="n">' + countOk(m.id) + '/' + countAll(m.id) + '</span></button>';
    });
    h += '<button class="tab" data-view="book">📓 词本 <span class="n">' + wordbook.length + '</span></button>';
    elTabs.innerHTML = h;
  }
  function countAll(modId){
    var m = MODULES.find(function(x){ return x.id === modId; });
    var n = 0; m.groups.forEach(function(g){ n += g.items.length; }); return n;
  }
  function countOk(modId){
    var m = MODULES.find(function(x){ return x.id === modId; });
    var n = 0; m.groups.forEach(function(g){ g.items.forEach(function(it){ if (marks[it.id] === 'ok') n++; }); }); return n;
  }

  function showView(name, modId){
    elTabs.querySelectorAll('.tab').forEach(function(t){ t.classList.remove('on'); });
    vHome.classList.add('hidden'); vMod.classList.add('hidden'); vBook.classList.add('hidden');
    if (name === 'home') { vHome.classList.remove('hidden'); elTabs.querySelector('[data-view="home"]').classList.add('on'); renderHome(); }
    else if (name === 'mod') {
      vMod.classList.remove('hidden');
      elTabs.querySelector('[data-mod="' + modId + '"]').classList.add('on');
      curMod = MODULES.find(function(x){ return x.id === modId; });
      query = '';
      renderMod();
    }
    else { vBook.classList.remove('hidden'); elTabs.querySelector('[data-view="book"]').classList.add('on'); renderBook(); }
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
    SOON.forEach(function(s){
      h += '<div class="modcard soon"><span class="soon-tag">待开发</span><div class="ic">' + s.icon + '</div><div class="t">' + s.name + '</div><div class="d">' + s.desc + '</div><div class="p">&nbsp;</div></div>';
    });
    h += '<div class="modcard" data-book="1"><div class="ic">📓</div><div class="t">个人词本</div><div class="d">带团后随手记卡壳词</div><div class="p">' + wordbook.length + ' 条</div></div>';
    h += '</div>';
    vHome.innerHTML = h;
  }

  // ---------- 模块页 ----------
  function matchQuery(it){
    if (!query) return true;
    return (it.de + ' ' + it.zh + ' ' + (it.note || '')).toLowerCase().indexOf(query) >= 0;
  }

  function renderMod(){
    var h = '<div class="searchrow"><input id="modSearch" type="search" placeholder="🔍 搜索德语或中文…" value="' + esc(query) + '">' +
      (curMod.big ? '<button class="big-btn' + (bigMode ? ' on' : '') + '" id="bigBtn">Aa 大字</button>' : '') + '</div>';
    var shown = 0;
    curMod.groups.forEach(function(g){
      var matched = g.items.filter(matchQuery);
      if (!matched.length) return;
      var okN = g.items.filter(function(it){ return marks[it.id] === 'ok'; }).length;
      h += '<div class="grouphead"><span>' + g.zh + '</span><span class="cp">已掌握 ' + okN + '/' + g.items.length + '</span></div>';
      matched.forEach(function(it){
        var mk = marks[it.id] || '';
        h += '<div class="card ' + (curMod.big && bigMode ? 'big ' : '') + mk + '" data-id="' + it.id + '">' +
          '<div class="de">' + esc(it.de) + '</div>' +
          '<div class="zh">' + esc(it.zh) + '</div>' +
          (it.note ? '<div class="note">' + esc(it.note) + '</div>' : '') +
          '<div class="btnrow">' +
            '<button class="bt play" data-act="play">🔊 播放</button>' +
            '<button class="bt fav' + (mk === 'fav' ? ' on' : '') + '" data-act="fav">⭐ 常用</button>' +
            '<button class="bt ok' + (mk === 'ok' ? ' on' : '') + '" data-act="ok">✅ 掌握</button>' +
          '</div></div>';
      });
      shown += matched.length;
    });
    if (!shown) h += '<div class="empty">没有符合条件的句子</div>';
    vMod.innerHTML = h;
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
    vMod.querySelectorAll('.card').forEach(function(card){
      var id = card.getAttribute('data-id');
      var item = findItem(id);
      card.querySelectorAll('.bt').forEach(function(btn){
        btn.addEventListener('click', function(e){
          e.stopPropagation();
          var act = btn.getAttribute('data-act');
          if (act === 'play') { playItem(curMod.id, id, item.de, btn); return; }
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
    vBook.innerHTML = h;
    document.getElementById('wbAdd').addEventListener('click', function(){
      var zh = document.getElementById('wbZh').value.trim();
      var de = document.getElementById('wbDe').value.trim();
      if (!de) { alert('德语不能为空'); return; }
      wordbook.push({ zh: zh || '(未填中文)', de: de, ts: Date.now() });
      saveBook(); renderBook(); renderTabs();
    });
    vBook.querySelectorAll('.card').forEach(function(card){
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

  // ---------- 事件 ----------
  elTabs.addEventListener('click', function(e){
    var t = e.target.closest('.tab'); if (!t) return;
    var v = t.getAttribute('data-view');
    showView(v === 'mod' ? 'mod' : v, t.getAttribute('data-mod'));
  });
  vHome.addEventListener('click', function(e){
    var c = e.target.closest('.modcard'); if (!c || c.classList.contains('soon')) return;
    if (c.getAttribute('data-book')) showView('book');
    else showView('mod', c.getAttribute('data-mod'));
  });

  // iOS: 首次交互解锁 TTS
  document.addEventListener('touchstart', function once(){ speechSynthesis.getVoices(); }, { once: true });

  renderTabs();
  showView('home');
})();
