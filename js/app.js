/* ========= config ========= */
var API_URL = (window.BT_CONFIG && window.BT_CONFIG.apiUrl) || '';   // set in config.js (GitHub Pages) – or paste your /exec URL between the quotes here
var LOGO_FULL = 'data:image/png;base64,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';

/* ========= tiny helpers ========= */
var $ = function (s) { return document.querySelector(s); };
var S = null, tab = 'home', busy = false, me = '', showPast = false;
var WHATS_NEW = { v: '2026-12-27', items: [
  'Use By date uses the same calendar as the rest of the app.',
  'Each fill size on a production day has its own batch no., use-by date, units and samples.',
  'Production calendar on the Plan page: made days, planned days, and crossed-out no-ghee days. Tap a day to open it.',
  'Products page: 7D / 30D / 90D / MTD / All, custom dates and a fill-size filter, with butter used per day.',
  'Dark and light mode switch in the header.',
  'Plan notes shown on each card.'
] };
function showWhatsNew(force){
  if (!force && lsGet('bt_whatsnew') === WHATS_NEW.v) return;
  lsSet('bt_whatsnew', WHATS_NEW.v);
  openModal("What's New", '<p style="margin:0 0 10px;color:var(--muted)">Updated ' + WHATS_NEW.v + '</p><ul style="padding-left:18px;margin:0;line-height:1.55">' + WHATS_NEW.items.map(function(x){ return '<li style="margin-bottom:6px">' + esc(x) + '</li>'; }).join('') + '</ul>',
    '<button class="btn block" data-a="close">Got It</button>');
}
document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('#whatsnew')) showWhatsNew(true); });
function isDarkNow(){ var t = document.documentElement.getAttribute('data-theme'); return t ? t === 'dark' : !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); }
function applyTheme(){ var t = lsGet('bt_theme'); document.documentElement.setAttribute('data-theme', t === 'dark' || t === 'light' ? t : ''); var b = document.getElementById('theme'); if (b) b.textContent = isDarkNow() ? '☀' : '☾'; }
document.addEventListener('change', function(e){ if (e.target.id === 'pf_from' || e.target.id === 'pf_to') { PF.r = 'Custom'; PF[e.target.id === 'pf_from' ? 'from' : 'to'] = e.target.value; render(); } if (e.target.id === 'pf_size') { PF.size = e.target.value; render(); } });
document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('#theme')) { lsSet('bt_theme', isDarkNow() ? 'light' : 'dark'); applyTheme(); } });
applyTheme();
function lsGet(k){ try { return localStorage.getItem(k) || ''; } catch(e){ return ''; } }
function lsSet(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function kg(n){ n = Number(n) || 0; return n.toLocaleString('en-AU', {maximumFractionDigits: 1}); }
function pd(s){ var p = s.split('-'); return new Date(+p[0], +p[1]-1, +p[2]); }
function ds(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function addDays(s, n){ var d = pd(s); d.setDate(d.getDate()+n); return ds(d); }
function monday(s){ var d = pd(s); d.setDate(d.getDate() - ((d.getDay()+6)%7)); return ds(d); }
function dLong(s){ return s ? pd(s).toLocaleDateString('en-AU', {weekday:'short', day:'numeric', month:'short'}) : '—'; }
function dFull(s){ return s ? pd(s).toLocaleDateString('en-AU', {weekday:'short', day:'numeric', month:'short', year:'numeric'}) : ''; }
function dMid(s){ return s ? pd(s).toLocaleDateString('en-AU', {day:'numeric', month:'short', year:'numeric'}) : ''; }
function dShort(s){ return s ? pd(s).toLocaleDateString('en-AU', {day:'numeric', month:'short'}) : '—'; }
function byDate(a,b){ return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }
function initials(n){ var p = String(n||'?').trim().split(/\s+/); return ((p[0]||'?')[0] + (p.length > 1 ? p[1][0] : '')).toUpperCase(); }
var AVC = ['#17451f','#6a2c14','#2a6f97','#8a5a00','#6b3fa0','#0f766e','#b4234a'];
function avc(n){ var h = 0; String(n).split('').forEach(function(c){ h = (h*31 + c.charCodeAt(0)) >>> 0; }); return AVC[h % AVC.length]; }
function avatar(n, cls){ return '<span class="av ' + (cls||'') + '" style="background:' + avc(n) + '">' + esc(initials(n)) + '</span>'; }

var ICONS = {
  home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  box:'<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  cal:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  plus:'<path d="M5 12h14M12 5v14"/>', minus:'<path d="M5 12h14"/>',
  check:'<polyline points="20 6 9 17 4 12"/>',
  warn:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
  truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  left:'<path d="m15 18-6-6 6-6"/>', right:'<path d="m9 18 6-6-6-6"/>',
  layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  scale:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  tin:'<path d="M17 7 7 17M17 17H7V7"/>', tout:'<path d="M7 7h10v10M7 17 17 7"/>',
  trash:'<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  jar:'<path d="M8 2h8M7 6h10a2 2 0 0 1 2 2v11a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8a2 2 0 0 1 2-2Z"/><path d="M5 11h14"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  share:'<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/>',
  phone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  edit:'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>'
};
function ic(n, s){ return '<svg class="ic" viewBox="0 0 24 24"' + (s ? ' style="width:' + s + 'px;height:' + s + 'px"' : '') + '>' + (ICONS[n]||'') + '</svg>'; }

var TABS = [['home','Home','home'],['receive','Receive','download'],['stock','Stock','box'],['plan','Plan','cal'],['products','Products','jar']];
var TITLES = { home:'Overview', receive:'Receive Butter', stock:'Stock', plan:'Production Plan', products:'Products' };

/* ========= api ========= */
function api(fn){
  var a = Array.prototype.slice.call(arguments, 1);
  if (typeof google !== 'undefined' && google.script && google.script.run) {
    return new Promise(function(res, rej){
      var r = google.script.run.withSuccessHandler(res).withFailureHandler(function(e){ rej(new Error((e && e.message) || String(e))); });
      r[fn].apply(r, a);
    });
  }
  if (!API_URL) return Promise.reject(new Error('Not connected: set apiUrl in config.js (see SETUP.md)'));
  return callApi(fn, a).catch(function(e){
    if (e.code !== 'PIN') throw e;
    return askPin(e.message).then(function(){ return callApi(fn, a); });
  });
}
function callApi(fn, a){
  return fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn: fn, args: a, pin: lsGet('bt_pin') }), redirect: 'follow' })
    .then(function(r){ return r.json(); })
    .then(function(j){ if (!j.ok) { var e = new Error(j.error || 'Server error'); e.code = j.code || ''; throw e; } return j.data; });
}
/* Staff access screen: shown on first use and after a wrong PIN. Resolves when a PIN is saved. */
function askPin(msg){
  return new Promise(function(res){
    lsSet('bt_pin', '');
    var old = document.getElementById('gate'); if (old) old.remove();
    var mk = document.querySelector('header img'), logo = mk ? '<img src="' + mk.src + '" alt="Kisaan">' : '';
    var wrong = msg && msg.indexOf('Wrong') === 0;
    var g = document.createElement('div'); g.id = 'gate'; g.className = 'gate';
    g.innerHTML = '<form class="gcard" id="gform" autocomplete="off">' + logo +
      '<h2>Staff Access</h2><p class="gsub">Enter the staff PIN to open Kisaan Butter Tracker. It is remembered on this device.</p>' +
      '<div class="pinwrap"><input class="pin-in" id="pin_in" type="password" inputmode="numeric" maxlength="12" placeholder="••••" aria-label="Staff PIN">' +
      '<button type="button" class="eye" id="pin_eye">Show</button></div>' +
      '<div class="gerr" id="pin_err">' + (wrong ? 'That PIN is not correct. Please try again.' : '') + '</div>' +
      '<button class="btn" id="pin_ok" type="submit">Unlock</button>' +
      '<p class="gfoot">Ask your manager if you do not have the PIN.</p></form>';
    document.body.appendChild(g);
    var inp = document.getElementById('pin_in');
    setTimeout(function(){ inp.focus(); }, 120);
    document.getElementById('pin_eye').onclick = function(){
      var show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; this.textContent = show ? 'Hide' : 'Show';
    };
    document.getElementById('gform').onsubmit = function(ev){
      ev.preventDefault();
      var v = String(inp.value || '').trim();
      if (!v) { document.getElementById('pin_err').textContent = 'Please enter the PIN.'; inp.focus(); return; }
      lsSet('bt_pin', v); g.remove(); res();
    };
  });
}
var tt, working = 0;
function toast(msg, err){ var t = $('#toast'); t.innerHTML = ic(err ? 'warn' : 'check', 18) + '<span>' + esc(msg) + '</span>'; t.className = 'show' + (err ? ' err' : ''); clearTimeout(tt); tt = setTimeout(function(){ t.className = ''; }, err ? 5500 : 2600); }
function setLive(kind, txt){ $('#live').innerHTML = '<span class="dot ' + kind + '"></span><span class="txt">' + esc(txt) + '</span>'; }
function bar(on){ working = Math.max(0, working + (on ? 1 : -1)); $('#bar').classList.toggle('on', working > 0); }
function setState(r){
  S = r.state; lsSet('bt_state', JSON.stringify(S));
  setLive('', 'Live ' + (S.serverTime || '').slice(11)); render();
  var w = $('#welcome'); if (!w.classList.contains('hide') && w.dataset.s === '0') showWelcome(!!w.dataset.k);
}
function refresh(silent){
  if (!silent) setLive('spin', 'Updating…');
  bar(true);
  return api('api_getState', !silent).then(function(r){ bar(false); setState(r); }).catch(function(e){ bar(false); setLive('off', S ? 'Offline – showing saved data' : 'Offline'); if (!silent) toast(e.message, true); });
}
function setBtn(b, on){
  if (!b) return;
  if (on) { b.dataset.html = b.innerHTML; b.classList.add('loading'); b.disabled = true; b.innerHTML = '<span class="spin"></span><span>' + (b.dataset.busy || 'Saving…') + '</span>'; }
  else if (b.dataset.html != null) { b.classList.remove('loading'); b.disabled = false; b.innerHTML = b.dataset.html; }
}
function act(fn, args, btn){
  if (busy) return Promise.resolve();
  busy = true; setBtn(btn, true); bar(true); setLive('spin', 'Saving…');
  document.querySelectorAll('#sheet .btn').forEach(function(b){ if (b !== btn) b.disabled = true; });
  return api.apply(null, [fn].concat(args, [me])).then(function(r){
    busy = false; bar(false); closeModal(); setState(r);
    toast(r.msg || 'Saved'); if (r.warn) setTimeout(function(){ toast(r.warn, true); }, 2800);
  }).catch(function(e){
    busy = false; bar(false); setBtn(btn, false);
    document.querySelectorAll('#sheet .btn').forEach(function(b){ b.disabled = false; });
    setLive('', 'Live'); toast(e.message, true);
  });
}

function quickDone(id){
  if (busy) return;
  var p = S.plan.filter(function(x){ return x.id === id; })[0]; if (!p || p.status !== 'Planned') return;
  var snap = JSON.stringify(S);
  p.status = 'Done';
  S.stock.forEach(function(t){ var u = t.type === 'ACM' ? p.kgACM : t.type === 'Saputo' ? p.kgSA : p.kgKI; t.onHand -= u; t.usedKg += u; });
  busy = true; bar(true); setLive('spin', 'Saving…'); render(); toast('Marked done');
  api('api_setStatus', id, 'Done', me).then(function(r){
    busy = false; bar(false); setState(r); if (r.warn) toast(r.warn, true);
  }).catch(function(e){ busy = false; bar(false); S = JSON.parse(snap); render(); setLive('', 'Live'); toast(e.message, true); });
}

/* ========= install as an app ========= */
var DEFER = null, IS_IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function isStandalone(){ return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
function canOfferInstall(){ return !isStandalone() && !lsGet('bt_installed') && /^https?:$/.test(location.protocol) && !/googleusercontent|script\.google/.test(location.hostname) && (Date.now() - (+lsGet('bt_noinst') || 0) > 7 * 864e5); }
window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); DEFER = e; if (S && !modalOpen) render(); });
window.addEventListener('appinstalled', function(){ DEFER = null; lsSet('bt_installed', '1'); if (S) render(); toast('App Installed'); });
function installCard(){
  if (!canOfferInstall()) return '';
  return '<div class="install"><div class="ibub">' + ic('phone', 20) + '</div><div style="flex:1;min-width:0"><div style="font-weight:700">Install the App</div><div class="muted small">Add it to your home screen for one-tap access.</div></div><button class="btn sm" data-a="install">Install</button><button class="xb" data-a="noinst" aria-label="Dismiss">' + ic('x', 14) + '</button></div>';
}
function doInstall(){
  if (DEFER) { var d = DEFER; DEFER = null; d.prompt(); d.userChoice.then(function(r){ if (r.outcome === 'accepted') lsSet('bt_installed', '1'); if (S) render(); }); return; }
  var ios = '<div style="font-weight:700;margin-top:6px">iPhone / iPad (Safari)</div><ol class="steps"><li>Tap the <b>Share</b> button ' + ic('share', 16) + ' at the bottom of the screen.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol>';
  var and = '<div style="font-weight:700;margin-top:14px">Android (Chrome, Edge, Firefox)</div><ol class="steps"><li>Tap the <b>⋮</b> menu at the top or bottom of the browser.</li><li>Tap <b>Install App</b> or <b>Add to Home Screen</b>.</li><li>Tap <b>Install</b>.</li></ol>';
  openModal('Install on Your Phone', '<div class="hint">Once installed, the app opens full screen from your home screen like any other app.</div>' + (IS_IOS ? ios + and : and + ios));
}

/* ========= derived data ========= */
function projection(){
  var on = {}; S.stock.forEach(function(t){ on[t.type] = t.onHand; });
  var plan = S.plan.filter(function(p){ return p.status === 'Planned'; }).sort(byDate);
  var out = { short: {}, need7: { 'ACM': 0, 'Saputo': 0, 'Kisaan': 0 }, overdue: 0, dayShort: {}, covered: 0, upcoming: 0, firstShort: null };
  var end = addDays(S.today, 6), stop = false;
  plan.forEach(function(p){
    if (p.date < S.today) out.overdue++;
    on['ACM'] -= p.kgACM; on['Saputo'] -= p.kgSA; on['Kisaan'] -= p.kgKI;
    if (p.date >= S.today && p.date <= end) { out.need7['ACM'] += p.kgACM; out.need7['Saputo'] += p.kgSA; out.need7['Kisaan'] += p.kgKI; }
    var bad = [];
    S.types.forEach(function(t){ if (on[t] < 0) { bad.push(t); if (!out.short[t]) out.short[t] = { date: p.date, kg: 0 }; out.short[t].kg = -on[t]; } });
    if (bad.length) { out.dayShort[p.date] = bad; if (!out.firstShort) out.firstShort = p.date; }
    if (p.date >= S.today) { out.upcoming++; if (!bad.length && !stop) out.covered++; else stop = true; }
  });
  return out;
}
function planLine(p){
  if (p.status === 'No ghee') return 'No Ghee';
  var s = p.sources.toLowerCase(), pairs = [['Saputo', p.skPct], ['Kisaan', p.kiPct], ['ACM', p.acmPct]];
  var sel = pairs.filter(function(x){ return s.indexOf(x[0].toLowerCase()) >= 0; });
  var split = sel.length > 1 ? ' · ' + sel.map(function(x){ return x[0] + ' ' + (x[1] === '' || x[1] == null ? 0 : x[1]) + '%'; }).join(' · ') : '';
  return p.batches + ' batch' + (p.batches > 1 ? 'es' : '') + ' · ' + esc(p.sources) + split;
}
function stLabel(s){ return s === 'No ghee' ? 'No Ghee' : s; }
function stTag(s){ return s === 'Done' ? '<span class="tag ok">' + ic('check', 12) + 'Done</span>' : s === 'No ghee' ? '<span class="tag gray">No Ghee</span>' : '<span class="tag">Planned</span>'; }
function typeIdx(t){ return S.types.indexOf(t); }

/* ========= chrome ========= */
function buildNav(){
  $('#tabs').innerHTML = TABS.map(function(t){ return '<button data-tab="' + t[0] + '"><span class="pillbg">' + ic(t[2], 22) + '</span>' + t[1] + '</button>'; }).join('');
  $('#sidenav').innerHTML = TABS.map(function(t){ return '<button class="nav" data-tab="' + t[0] + '">' + ic(t[2], 20) + t[1] + '</button>'; }).join('');
}
function chrome(){
  document.querySelectorAll('[data-tab]').forEach(function(b){ b.classList.toggle('on', b.dataset.tab === tab); });
  var w = $('#who'); w.textContent = me ? initials(me) : '?'; w.style.background = me ? avc(me) : 'var(--muted)';
  $('#sideuser').innerHTML = (me ? avatar(me) : '') + '<span style="flex:1;min-width:0"><b style="display:block;font-size:14px">' + esc(me || 'Choose User') + '</b><span style="font-size:12px;color:var(--muted)">Switch User</span></span>';
  $('#fab').classList.toggle('show', tab === 'plan');
  document.documentElement.style.setProperty('--toph', $('#top').offsetHeight + 'px');
  $('#ttl').innerHTML = matchMedia('(min-width:900px)').matches ? TITLES[tab] : 'Kisaan Butter Tracker<small>Shepparton</small>';
}
function render(){
  if (!S) return;
  chrome();
  if (me && !window.__wnShown && $('#welcome') && $('#welcome').classList.contains('hide')) { window.__wnShown = true; showWhatsNew(false); }
  $('#view').innerHTML = ({ home: vHome, receive: vReceive, stock: vStock, plan: vPlan, products: vProducts })[tab]();
}

/* ========= views ========= */
function stockCard(t, pr){
  var need = pr.need7[t.type] || 0, cov = need <= 0 ? 100 : Math.max(0, Math.min(100, t.onHand / need * 100));
  var cls = t.onHand < 0 ? 'bad' : (need > 0 && t.onHand < need ? (pr.short[t.type] ? 'bad' : 'warn') : '');
  if (t.type === 'Kisaan') { cls = ''; cov = 100; }
  var msg = t.type === 'Kisaan' ? 'Made in-house from malai · not forecast' : need <= 0 ? 'Nothing planned in the next 7 days' : (t.onHand >= need ? 'Covers next 7 days (' + kg(need) + ' kg planned)' : 'Short by ' + kg(need - t.onHand) + ' kg for next 7 days');
  return '<div class="card stk ' + (t.onHand < 0 ? 'neg' : '') + '"><div class="top"><div class="name"><span class="swatch ' + (typeIdx(t.type) ? 'b' : '') + '"></span>' + esc(t.type) + '</div>' + (cls === 'bad' ? '<span class="tag bad">Low</span>' : cls === 'warn' ? '<span class="tag warn">Watch</span>' : '<span class="tag ok">OK</span>') + '</div>' +
    '<div class="big">' + kg(t.onHand) + '<small>kg</small></div><div class="meter ' + cls + '"><i style="width:' + cov + '%"></i></div>' +
    '<div class="foot"><span>' + msg + '</span></div><div class="foot" style="margin-top:6px"><span>In ' + kg(t.inKg) + ' kg</span><span>Used ' + kg(t.usedKg) + ' kg</span></div></div>';
}
function batchLine(p){
  return (p.prods || []).map(function(x){
    var b = [esc(x.size)];
    if (x.batchNo) b.push('Batch #' + esc(x.batchNo));
    if (x.useBy) b.push('use by ' + dShort(x.useBy));
    if (x.units !== '' && x.units != null) b.push(x.units + ' units');
    if (x.samples !== '' && x.samples != null) b.push(x.samples + ' sample' + (+x.samples === 1 ? '' : 's'));
    return b.join(' · ');
  }).join('<br>');
}
function planItem(p, pr){
  var d = pd(p.date), sh = pr.dayShort[p.date];
  var meta = p.status === 'No ghee' ? '' : '<div class="crew">' + avatar(p.operator || '?') + '<span>' + esc(p.operator || '—') + ' + ' + esc(p.assistant || '—') + '</span></div>';
  return '<div class="item ' + (p.date === S.today ? 'today' : '') + '" data-a="plan" data-id="' + p.id + '"><div class="dbox"><span>' + d.toLocaleDateString('en-AU',{weekday:'short'}) + '</span><b>' + d.getDate() + '</b><span>' + d.toLocaleDateString('en-AU',{month:'short'}) + '</span></div>' +
    '<div class="mid"><div class="t">' + planLine(p) + '</div><div class="s">' + (p.status === 'No ghee' ? (p.fillOf ? '' : 'Rest day') : kg(p.kgACM + p.kgSK) + ' kg butter') + (p.fillOf ? (p.status === 'No ghee' ? '' : ' · ') + 'Fill ' + (p.fillSize ? esc(p.fillSize) + ' ' : '') + 'from ' + dLong(p.fillOf) : '') + '</div>' + (p.notes ? '<div style="margin-top:4px;font-style:italic;color:#f3c969">Notes: ' + esc(p.notes) + '</div>' : '') + (batchLine(p) ? '<div style="margin-top:4px;font-size:13px;color:var(--ink2)">' + batchLine(p) + '</div>' : '') + (meta ? '<div style="margin-top:6px">' + meta + '</div>' : '') + '</div>' +
    '<div class="end">' + stTag(p.status) + (sh ? '<span class="tag bad">' + ic('warn', 12) + 'Short</span>' : '') + '</div></div>';
}
function prRange(){
  var t = S.today, from = '', to = t;
  if (PF.r === '7D') from = addDays(t, -6);
  else if (PF.r === '30D') from = addDays(t, -29);
  else if (PF.r === '90D') from = addDays(t, -89);
  else if (PF.r === 'MTD') from = t.slice(0, 8) + '01';
  else if (PF.r === 'Custom') { from = PF.from || ''; to = PF.to || t; }
  return { from: from, to: to };
}
function fullDate(s){ return s ? pd(s).toLocaleDateString('en-AU', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : '—'; }
var PCOL = ['#3d9a58', '#d98a63', '#5b8def', '#e8b155', '#b07cc6', '#4ec3c3', '#f2877c'];
function vProducts(){
  var R = prRange(), all = S.products || [], sizes = S.settings.fillSizes || [];
  var run = {}, runAt = {};
  all.forEach(function(x){ run[x.size] = (run[x.size] || 0) + x.units; runAt[x.date + '|' + x.size] = run[x.size]; });
  var inRange = function(x){ return (!R.from || x.date >= R.from) && x.date <= R.to; };
  var rows = all.filter(function(x){ return inRange(x) && (PF.size === 'All' || x.size === PF.size); });
  var days = {}, plans = {}, units = 0, samples = 0, butter = 0;
  rows.forEach(function(x){ days[x.date] = 1; plans[x.planId] = 1; units += x.units; samples += x.samples; });
  Object.keys(days).forEach(function(d){ butter += (S.butterByDay || {})[d] || 0; });
  var chip = function(v, l){ return '<button class="chip' + (PF.r === v ? ' on' : '') + '" data-a="pr" data-v="' + v + '">' + l + '</button>'; };
  var h = '<div class="card pfbar"><div class="chips pfp">' + chip('7D', '7D') + chip('30D', '30D') + chip('90D', '90D') + chip('MTD', 'MTD') + chip('All', 'All') + '</div>' +
    '<div class="pfrow"><label class="pfl">From<input type="date" id="pf_from" value="' + (PF.r === 'Custom' ? PF.from : R.from) + '"></label><label class="pfl">To<input type="date" id="pf_to" value="' + (PF.r === 'Custom' ? PF.to : R.to) + '"></label>' +
    '<label class="pfl">Fill size<select id="pf_size">' + ['All'].concat(sizes).map(function(s){ return '<option value="' + esc(s) + '"' + (PF.size === s ? ' selected' : '') + '>' + esc(s) + '</option>'; }).join('') + '</select></label></div></div>';
  var kpi = function(l, v){ return '<div class="card kpi"><div class="l">' + l + '</div><div class="v">' + v + '</div></div>'; };
  h += '<div class="kpis" style="margin-top:12px">' + kpi('Days Produced', Object.keys(days).length) + kpi('Butter Used', kg(butter) + '<small>kg</small>') + kpi('Units Made', kg(units)) + kpi('Samples Kept', samples) + '</div>';
  // one card per fill size
  h += '<div class="sec"><h2>By Fill Size</h2></div><div class="grid2">';
  sizes.forEach(function(s){
    var mine = rows.filter(function(x){ return x.size === s; }), u = 0, b = {}, sm = 0, rt = 0;
    mine.forEach(function(x){ u += x.units; b[x.planId] = 1; sm += x.samples; });
    h += '<div class="pcard"><div style="font-weight:800;font-size:16px">' + esc(s) + '</div><div style="display:flex;justify-content:space-between;margin-top:8px"><span class="muted small">Units in range</span><b>' + kg(u) + '</b></div><div style="display:flex;justify-content:space-between"><span class="muted small">Batches</span><b>' + Object.keys(b).length + '</b></div><div style="display:flex;justify-content:space-between"><span class="muted small">Samples</span><b>' + sm + '</b></div><div style="display:flex;justify-content:space-between;margin-top:6px;border-top:1px solid var(--line);padding-top:6px"><span class="muted small">Units per batch</span><b>' + kg(Object.keys(b).length ? u / Object.keys(b).length : 0) + '</b></div></div>';
  });
  h += '</div>';
  // day by day table
  h += '<div class="sec"><h2>Day By Day</h2><span class="muted small">Newest first</span></div>';
  if (!rows.length) return h + '<div class="card empty">No production in this range. Mark a plan Done to see it here.</div>';
  var sorted = rows.slice().sort(function(a, b){ return b.date.localeCompare(a.date) || sizes.indexOf(a.size) - sizes.indexOf(b.size); });
  var count = {}; sorted.forEach(function(x){ count[x.date] = (count[x.date] || 0) + 1; });
  var seen = {};
  h += '<div class="card" style="padding:0;overflow:auto"><table class="ptab"><thead><tr><th>Fill Size</th><th>Date</th><th>Batch No.</th><th>Use By</th><th>Units</th><th>Samples</th><th>Butter Used (kg)</th></tr></thead><tbody>';
  sorted.forEach(function(x){
    var first = !seen[x.date]; seen[x.date] = true;
    var span2 = count[x.date] > 1 ? ' rowspan="' + count[x.date] + '"' : '';
    h += '<tr><td><b>' + esc(x.size) + '</b></td>' + (first ? '<td' + span2 + '><b>' + fullDate(x.date) + '</b></td>' : '') +
      '<td>' + (x.batchNo ? esc(x.batchNo) : '—') + '</td><td>' + (x.useBy ? fullDate(x.useBy) : '—') + '</td><td>' + kg(x.units) + '</td><td>' + x.samples + '</td>' +
      (first ? '<td' + span2 + '>' + kg((S.butterByDay || {})[x.date] || 0) + '</td>' : '') + '</tr>';
  });
  return h + '</tbody></table></div>';
}
function weekStrip(pr){
  var m = monday(S.today), h = '<div class="wk">';
  for (var i = 0; i < 7; i++) {
    var d = addDays(m, i), p = S.plan.filter(function(x){ return x.date === d; })[0], dt = pd(d);
    var b = !p ? '<span class="b empty">+</span>' : p.status === 'Done' ? '<span class="b done">' + p.batches + ' ✓</span>' : p.status === 'No ghee' ? '<span class="b none">–</span>' : '<span class="b">' + p.batches + '</span>';
    h += '<button class="' + (d === S.today ? 'today ' : '') + (pr.dayShort[d] ? 'short' : '') + '" ' + (p ? 'data-a="plan" data-id="' + p.id + '"' : 'data-a="newplan" data-date="' + d + '"') + ' aria-label="' + dLong(d) + '"><span class="d">' + dt.toLocaleDateString('en-AU',{weekday:'short'}).slice(0,3) + '</span><span class="n">' + dt.getDate() + '</span>' + b + '</button>';
  }
  return h + '</div>';
}
function vHome(){
  var pr = projection(), h = '';
  var hr = new Date().getHours(), greet = hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening';
  var td = S.plan.filter(function(p){ return p.date === S.today; })[0];
  var short = S.types.filter(function(t){ return pr.short[t]; });
  var lead = short.length ? 'Heads up: ' + short.join(' and ') + ' runs short from ' + dLong(pr.firstShort) + '. Order more butter to cover the plan.'
    : td && td.status === 'Planned' ? 'Today: ' + td.batches + ' batch' + (td.batches > 1 ? 'es' : '') + ' of ghee planned, using about ' + kg(td.kgACM + td.kgSK) + ' kg of butter.'
    : td && td.status === 'Done' ? 'Today\'s production is done. Nice work.' : 'Stock covers your plan. Nothing needs attention right now.';
  h += installCard() + '<section class="hero"><div class="eyebrow">' + dFull(S.today) + '</div><h1>' + greet + (me ? ', ' + esc(me.split(' ')[0]) : '') + '</h1><p>' + lead + '</p><div class="acts"><button class="btn light" data-a="newreceipt">' + ic('download', 18) + 'Receive Butter</button><button class="btn ghostw" data-a="newplan">' + ic('cal', 18) + 'Plan a Day</button></div></section>';

  var total = S.stock.reduce(function(a, t){ return a + t.onHand; }, 0);
  var wkStart = monday(S.today), wkEnd = addDays(wkStart, 6);
  var wk = S.plan.filter(function(p){ return p.date >= wkStart && p.date <= wkEnd && p.status !== 'No ghee'; });
  var wkB = wk.reduce(function(a, p){ return a + p.batches; }, 0), wkD = wk.filter(function(p){ return p.status === 'Done'; }).reduce(function(a, p){ return a + p.batches; }, 0);
  var onOrder = S.receipts.filter(function(r){ return r.kgReceived === ''; }), ooKg = onOrder.reduce(function(a, r){ return a + r.kgOrdered; }, 0);
  h += '<div class="kpis">' +
    '<div class="card kpi"><div class="ib">' + ic('box', 18) + '</div><div class="l">Butter on Hand</div><div class="v">' + kg(total) + '<small>kg</small></div><div class="s">' + S.stock.map(function(t){ return esc(t.type.split('/')[0]) + ' ' + kg(t.onHand); }).join(' · ') + '</div></div>' +
    '<div class="card kpi"><div class="ib ' + (pr.firstShort ? 'r' : '') + '">' + ic(pr.firstShort ? 'warn' : 'check', 18) + '</div><div class="l">Plan Coverage</div><div class="v">' + (pr.upcoming ? pr.covered + '<small>/ ' + pr.upcoming + ' days</small>' : '—') + '</div><div class="s">' + (!pr.upcoming ? 'No upcoming production' : pr.firstShort ? 'Short from ' + dLong(pr.firstShort) : 'All planned days covered') + '</div></div>' +
    '<div class="card kpi"><div class="ib b">' + ic('layers', 18) + '</div><div class="l">Batches This Week</div><div class="v">' + wkB + '<small>planned</small></div><div class="s">' + wkD + ' done · ' + (wkB - wkD) + ' to go</div></div>' +
    '<div class="card kpi"><div class="ib w">' + ic('truck', 18) + '</div><div class="l">On Order</div><div class="v">' + kg(ooKg) + '<small>kg</small></div><div class="s">' + (onOrder.length ? onOrder.length + ' order' + (onOrder.length > 1 ? 's' : '') + ' awaiting delivery' : 'No open orders') + '</div></div></div>';

  var left = '', right = '';
  left += '<div class="sec"><h2>Today</h2><span class="muted small">' + dLong(S.today) + '</span></div>';
  if (!td) left += '<div class="card empty">Nothing planned for today.<div style="margin-top:12px"><button class="btn sm" data-a="newplan" data-date="' + S.today + '">' + ic('plus', 16) + 'Plan Today</button></div></div>';
  else left += '<div class="card"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;cursor:pointer" data-a="plan" data-id="' + td.id + '"><div><div style="font-weight:800;font-size:17px;letter-spacing:-.02em">' + planLine(td) + '</div><div class="muted small" style="margin-top:3px">' + (td.status === 'No ghee' ? 'Rest day' : 'Uses about ' + kg(td.kgACM + td.kgSK) + ' kg butter') + '</div></div>' + stTag(td.status) + '</div>' +
    (td.status === 'No ghee' ? '' : '<div style="margin-top:12px" class="crew">' + avatar(td.operator || '?') + '<span><b>' + esc(td.operator || '—') + '</b> operator</span><span class="muted">·</span>' + avatar(td.assistant || '?') + '<span>' + esc(td.assistant || '—') + ' assistant</span></div>') +
    (td.fillOf ? '<div class="alert ok" style="margin-top:12px;background:var(--brand-soft);color:var(--brand);border-color:transparent">' + ic('jar', 18) + '<div>Filling ' + (td.fillSize ? '<b>' + esc(td.fillSize) + '</b> jars from' : 'from') + ' the <b>' + dLong(td.fillOf) + '</b> batch</div></div>' : '') +
    (td.status === 'Planned' ? '<button class="btn okb block" style="margin-top:12px" data-a="done" data-id="' + td.id + '" data-busy="Updating Stock…">' + ic('check', 18) + 'Mark Production Done</button>' : '') + '</div>';
  left += '<div class="sec"><h2>This Week</h2><button class="link" data-tab="plan">Full Plan</button></div>' + weekStrip(pr);
  var mo = S.today.slice(0, 7), md = S.plan.filter(function(p){ return p.date.slice(0, 7) === mo && p.status === 'Done'; });
  left += '<div class="card" style="margin-top:12px;display:flex;justify-content:space-around;text-align:center"><div><div class="kpi"><div class="v" style="font-size:22px">' + md.reduce(function(a, p){ return a + p.batches; }, 0) + '</div><div class="s">Batches Done This Month</div></div></div><div style="width:1px;background:var(--line)"></div><div><div class="kpi"><div class="v" style="font-size:22px">' + kg(md.reduce(function(a, p){ return a + p.kgACM + p.kgSK; }, 0)) + '<small>kg</small></div><div class="s">Butter Used This Month</div></div></div></div>';
  left += '<div class="sec"><h2>Stock by Butter Type</h2><button class="link" data-tab="stock">Details</button></div><div class="grid2">' + S.stock.map(function(t){ return stockCard(t, pr); }).join('') + '</div>';

  var al = '';
  S.types.forEach(function(t){ if (pr.short[t]) al += '<div class="alert bad">' + ic('warn') + '<div><b>' + esc(t) + '</b> runs short from ' + dLong(pr.short[t].date) + '. You need about <b>' + kg(pr.short[t].kg) + ' kg</b> more to cover the plan.</div></div>'; });
  if (pr.overdue) al += '<div class="alert warn">' + ic('clock') + '<div><b>' + pr.overdue + ' planned day' + (pr.overdue > 1 ? 's' : '') + '</b> before today not marked Done, so stock has not been deducted yet.</div></div>';
  if (onOrder.length) al += '<div class="alert warn">' + ic('truck') + '<div>Awaiting delivery: ' + onOrder.map(function(r){ return 'PO ' + esc(r.po) + ' (' + kg(r.kgOrdered) + ' kg ' + esc(r.supplier) + ')'; }).join(', ') + '</div></div>';
  if (!al) al = '<div class="alert ok">' + ic('check') + '<div>All clear. Stock covers the plan and there are no open issues.</div></div>';
  right += '<div class="sec" style="margin-top:26px"><h2>Needs Attention</h2></div>' + al;
  var last = S.receipts.filter(function(r){ return r.kgReceived !== ''; })[0];
  if (last) right += '<div class="sec"><h2>Last Delivery</h2><button class="link" data-tab="receive">All</button></div><div class="card" style="display:flex;gap:12px;align-items:center"><div class="ibub">' + ic('download', 20) + '</div><div style="min-width:0"><div style="font-weight:700">' + esc(last.supplier) + ' · ' + kg(last.kgReceived) + ' kg</div><div class="muted small">' + dShort(last.deliveryDate) + ' · PO ' + esc(last.po) + (last.receivedBy ? ' · ' + esc(last.receivedBy) : '') + '</div></div></div>';
  right += '<div class="sec"><h2>Recent Activity</h2><button class="link" data-tab="stock">See All</button></div><div class="list">' + S.movements.slice(0, 6).map(moveRow).join('') + '</div>';
  return h + '<div class="cols" style="margin-top:4px"><div>' + left + '</div><div>' + right + '</div></div>';
}
var MANUAL = ['Opening', 'Stock in', 'Stock out', 'Stock-take', 'Adjustment'];
function kindLabel(k){ return k === 'Stock in' ? 'Stock In' : k === 'Stock out' ? 'Stock Out' : k === 'Stock-take' ? 'Stock-Take' : k; }
function moveRow(m){
  var inn = m.kg >= 0;
  return '<div class="item" data-a="move" data-id="' + esc(m.id) + '"><div class="ibub ' + (inn ? '' : 'out') + '">' + ic(inn ? 'tin' : 'tout', 20) + '</div><div class="mid"><div class="t">' + esc(kindLabel(m.kind)) + ' · ' + esc(m.type) + '</div><div class="s">' + dShort(m.date) + ' · ' + esc(m.note) + (m.by ? ' · ' + esc(m.by) : '') + '</div></div><div class="end"><b class="' + (inn ? 'pos' : 'negc') + '">' + (inn ? '+' : '') + kg(m.kg) + ' kg</b></div><span class="chev">' + ic('right', 16) + '</span></div>';
}
function vReceive(){
  var mo = S.today.slice(0, 7), got = S.receipts.filter(function(r){ return r.kgReceived !== '' && r.deliveryDate.slice(0, 7) === mo; });
  var onO = S.receipts.filter(function(r){ return r.kgReceived === ''; });
  var h = '<div class="kpis" style="margin-top:0"><div class="card kpi"><div class="ib">' + ic('download', 18) + '</div><div class="l">Received This Month</div><div class="v">' + kg(got.reduce(function(a, r){ return a + r.kgReceived; }, 0)) + '<small>kg</small></div><div class="s">' + got.length + ' deliver' + (got.length === 1 ? 'y' : 'ies') + '</div></div>' +
    '<div class="card kpi"><div class="ib w">' + ic('truck', 18) + '</div><div class="l">Awaiting Delivery</div><div class="v">' + kg(onO.reduce(function(a, r){ return a + r.kgOrdered; }, 0)) + '<small>kg</small></div><div class="s">' + onO.length + ' open order' + (onO.length === 1 ? '' : 's') + '</div></div>' +
    '<div class="card" style="grid-column:span 2;display:flex;align-items:center"><button class="btn block" data-a="newreceipt">' + ic('plus', 18) + 'Receive / Order Butter</button></div></div>';
  h += '<div class="sec"><h2>Orders &amp; Deliveries</h2></div>';
  if (!S.receipts.length) return h + '<div class="card empty">No receipts yet.</div>';
  return h + '<div class="list">' + S.receipts.map(function(r){
    var v = r.kgReceived === '' ? null : r.kgReceived - r.kgOrdered, big = v !== null && r.kgOrdered && Math.abs(v / r.kgOrdered) > 0.02;
    return '<div class="item" data-a="receipt" data-id="' + r.id + '"><div class="ibub ' + (typeIdx(r.type) ? 'b' : '') + '">' + ic(r.kgReceived === '' ? 'truck' : 'download', 20) + '</div><div class="mid"><div class="t">PO ' + esc(r.po) + ' · ' + esc(r.supplier) + '</div><div class="s">Ordered ' + dShort(r.orderDate) + ' · ' + kg(r.kgOrdered) + ' kg' + (r.kgReceived === '' ? '' : '<br>Delivered ' + dShort(r.deliveryDate) + ' · ' + esc(r.location) + (r.receivedBy ? ' · ' + esc(r.receivedBy) : '')) + '</div></div>' +
      '<div class="end">' + (r.kgReceived === '' ? '<span class="tag warn">On Order</span>' : '<b>' + kg(r.kgReceived) + ' kg</b><span class="tag ' + (v === 0 ? 'ok' : big ? 'bad' : 'gray') + '">' + (v === 0 ? 'Exact' : (v > 0 ? '+' : '') + kg(v) + ' kg') + '</span>') + '</div></div>';
  }).join('') + '</div>';
}
function vStock(){
  var pr = projection();
  var h = '<div class="grid2">' + S.stock.map(function(t){ return stockCard(t, pr); }).join('') + '</div><div style="margin-top:12px"><button class="btn sec2 block" data-a="adjust">' + ic('scale', 18) + 'Stock In / Out / Stock-Take</button></div>';
  var lots = S.receipts.filter(function(r){ return r.kgReceived !== '' && r.batchNos; }).slice(0, 10);
  h += '<div class="cols" style="margin-top:4px"><div><div class="sec"><h2>Recent Lots &amp; Batch Numbers</h2></div>';
  h += lots.length ? '<div class="list">' + lots.map(function(r){ return '<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b>' + esc(r.supplier) + ' · ' + kg(r.kgReceived) + ' kg</b><span class="muted small">' + dShort(r.deliveryDate) + ' · PO ' + esc(r.po) + '</span></div><div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">' + r.batchNos.split(/[,;\n]+/).filter(function(x){ return x.trim(); }).map(function(b){ return '<span class="tag b">' + esc(b.trim()) + '</span>'; }).join('') + '</div></div>'; }).join('') + '</div>' : '<div class="card empty">No lots with batch numbers yet.</div>';
  h += '</div><div><div class="sec"><h2>Stock Movements</h2><span class="muted small">Tap an entry to view or edit</span></div><div class="list mvlist">' + S.movements.slice(0, 30).map(moveRow).join('') + '</div></div></div>';
  return h;
}
var CALM = null, PF = { r: '30D', from: '', to: '', size: 'All' };
function pad2c(n){ return (n < 10 ? '0' : '') + n; }
function vCal(){
  if (!CALM) CALM = { y: +S.today.slice(0, 4), m: +S.today.slice(5, 7) - 1 };
  var first = new Date(CALM.y, CALM.m, 1), days = new Date(CALM.y, CALM.m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
  var st = {}; (S.calendar || []).forEach(function(x){ st[x.date] = x.status; });
  var h = '<div class="card calp"><div class="calh"><button class="iconbtn" data-a="calmo" data-m="-1" aria-label="Previous month">‹</button><b>' + first.toLocaleDateString('en-AU', { month: 'long', year: 'numeric' }) + '</b><button class="iconbtn" data-a="calmo" data-m="1" aria-label="Next month">›</button></div>';
  h += '<div class="calw">' + ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(function(d){ return '<span>' + d + '</span>'; }).join('') + '</div><div class="calg2">';
  for (var i = 0; i < lead; i++) h += '<span></span>';
  for (var d = 1; d <= days; d++) {
    var key = CALM.y + '-' + pad2c(CALM.m + 1) + '-' + pad2c(d), s = st[key];
    var cls = s === 'No ghee' ? 'off' : s === 'Done' ? 'done' : s === 'Planned' ? 'plan' : '';
    if (key === S.today) cls += ' today';
    h += '<button class="cd ' + cls + '" data-a="calday" data-d="' + key + '">' + d + '</button>';
  }
  return h + '</div><div class="hint">Green = made · outline = planned · crossed = no ghee · tap a day to open it</div></div>';
}
function vPlan(){
  var pr = projection();
  var h = vCal() + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:6px"><button class="btn sec2" data-a="past">' + (showPast ? 'Hide Earlier Days' : 'Show Earlier Days') + '</button></div>';
  S.types.forEach(function(t){ if (pr.short[t]) h += '<div class="alert bad" style="margin-top:10px">' + ic('warn') + '<div><b>' + esc(t) + '</b> short from ' + dLong(pr.short[t].date) + ' (about ' + kg(pr.short[t].kg) + ' kg).</div></div>'; });
  var from = showPast ? '0000' : addDays(S.today, -3), list = S.plan.filter(function(p){ return p.date >= from; });
  if (!list.length) return h + '<div class="card empty" style="margin-top:14px">No days planned yet.</div>';
  var cur = '', cm = monday(S.today);
  list.forEach(function(p){
    var m = monday(p.date);
    if (m !== cur) { cur = m; h += '<div class="wkh">' + (m === cm ? 'This Week' : m === addDays(cm, 7) ? 'Next Week' : m === addDays(cm, -7) ? 'Last Week' : 'Week of ' + dShort(m)) + ' · ' + dShort(m) + ' – ' + dShort(addDays(m, 6)) + '</div><div class="list">'; }
    h += planItem(p, pr);
    var nx = list[list.indexOf(p) + 1]; if (!nx || monday(nx.date) !== m) h += '</div>';
  });
  return h;
}

/* ========= modal + forms ========= */
var modalOpen = false;

/* ----- back button / history: back closes pop-ups first, then returns Home, then asks before leaving ----- */
var LAYERS = [], histArmed = false, expectPops = 0, exitArmed = false, exitT;
function hstate(d, x){ var s = { bt: 1, d: d }; if (x) for (var k in x) s[k] = x[k]; return s; }
function armHistory(){
  if (histArmed) return; histArmed = true;
  try {
    if (history.state && history.state.bt) history.replaceState(hstate(0, { a: 1 }), '');
    else { history.replaceState(hstate(0, { g: 1 }), ''); history.pushState(hstate(0, { a: 1 }), ''); }
  } catch (e) { histArmed = false; }
}
function pushLayer(name){ armHistory(); LAYERS.push(name); try { history.pushState(hstate(LAYERS.length), ''); } catch (e) {} }
function hideTop(){
  var n = LAYERS.pop();
  if (n === 'cal') { $('#cal').classList.add('hide'); CAL = null; }
  else if (n === 'modal') { $('#modal').classList.add('hide'); modalOpen = false; document.body.classList.remove('lock'); }
  else if (n === 'welcome') { $('#welcome').classList.add('hide'); }
}
function closeLayer(name){
  var i = LAYERS.lastIndexOf(name); if (i < 0) return;
  var n = LAYERS.length - i; for (var k = 0; k < n; k++) hideTop();
  if (histArmed) { expectPops++; try { history.go(-n); } catch (e) { expectPops = 0; } setTimeout(function(){ expectPops = 0; }, 700); }
}
window.addEventListener('popstate', function(e){
  if (expectPops > 0) { expectPops--; return; }
  var st = e.state, target = st && st.bt ? (st.d || 0) : 0;
  if (LAYERS.length > target) { while (LAYERS.length > target) hideTop(); return; }
  if (!st || !st.bt || st.g) {
    if (tab !== 'home') { tab = 'home'; render(); window.scrollTo(0, 0); try { history.pushState(hstate(0, { a: 1 }), ''); } catch (e2) {} return; }
    if (exitArmed) { exitArmed = false; history.back(); return; }
    exitArmed = true; clearTimeout(exitT); exitT = setTimeout(function(){ exitArmed = false; }, 2200);
    toast('Press Back Again to Exit');
    try { history.pushState(hstate(0, { a: 1 }), ''); } catch (e3) {}
  }
});
document.addEventListener('click', armHistory, true);
document.addEventListener('keydown', armHistory, true);

/* ----- keep pop-ups inside the visible screen (address bar, notch, keyboard) ----- */
(function(){
  var vv = window.visualViewport, root = document.documentElement; if (!vv) return;
  root.classList.add('vv');
  function fit(){ if (vv.scale > 1.02) return; root.style.setProperty('--vvh', vv.height + 'px'); root.style.setProperty('--vvt', vv.offsetTop + 'px'); }
  vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit);
  window.addEventListener('orientationchange', function(){ setTimeout(fit, 250); }); fit();
})();
function openModal(title, body, foot){
  $('#sheet').innerHTML = '<div class="sheet-h"><h3>' + esc(title) + '</h3><button class="xb" data-a="close" aria-label="Close">' + ic('x', 18) + '</button></div><div class="sheet-b">' + body + '</div>' + (foot ? '<div class="sheet-f">' + foot + '</div>' : '');
  $('#modal').classList.remove('hide');
  if (!modalOpen) { modalOpen = true; document.body.classList.add('lock'); pushLayer('modal'); }
  var sb = document.querySelector('#sheet .sheet-b'); if (sb) sb.scrollTop = 0;
}
function closeModal(){ closeLayer('modal'); }
function val(id){ var e = $('#' + id); return e ? e.value : ''; }
function selOpts(list, cur, blank){ return (blank ? '<option value="">' + esc(blank) + '</option>' : '') + list.map(function(x){ return '<option' + (x === cur ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join(''); }
function radios(name, list, cur){ return '<div class="pills">' + list.map(function(x){ var v = typeof x === 'object' ? x.v : x, l = typeof x === 'object' ? x.l : x; return '<label class="pill"><input type="radio" name="' + name + '" value="' + esc(v) + '"' + (String(v) === String(cur) ? ' checked' : '') + '><span>' + esc(l) + '</span></label>'; }).join('') + '</div>'; }
function rv(name){ var e = document.querySelector('input[name=' + name + ']:checked'); return e ? e.value : ''; }
function onAll(sel, fn){ document.querySelectorAll(sel).forEach(function(e){ e.addEventListener('input', fn); e.addEventListener('change', fn); }); }

/* ----- calendar picker ----- */
var DF = {}, CAL = null;
function dateField(id, v, cfg){ DF[id] = cfg || {}; return '<input type="hidden" id="' + id + '" value="' + esc(v || '') + '"><button type="button" class="datebtn" data-df="' + id + '">' + ic('cal', 18) + '<span id="' + id + '_t"></span></button>'; }
function paintDF(id){ var v = val(id), t = $('#' + id + '_t'); if (!t) return; t.className = v ? '' : 'ph'; t.textContent = v ? (DF[id].long ? dFull(v) : dMid(v)) : (DF[id].empty || 'Select Date'); }
function setDF(id, v, user){ $('#' + id).value = v; paintDF(id); $('#' + id).dispatchEvent(new Event('change', { bubbles: true })); if (user && DF[id].onUser) DF[id].onUser(v); }
function openCal(id){
  var c = DF[id], v = val(id), max = typeof c.max === 'function' ? c.max() : c.max, min = typeof c.min === 'function' ? c.min() : c.min;
  var base = v || (c.start ? c.start() : '') || S.today; if (max && base > max) base = max;
  CAL = { id: id, y: pd(base).getFullYear(), m: pd(base).getMonth(), v: v, max: max, min: min, marks: c.marks ? c.marks() : {}, clear: c.clear, title: c.title || 'Select Date' };
  $('#cal').classList.remove('hide'); paintCal(); pushLayer('cal');
}
function closeCal(){ closeLayer('cal'); }
function paintCal(){
  var c = CAL, first = new Date(c.y, c.m, 1), off = (first.getDay() + 6) % 7, n = new Date(c.y, c.m + 1, 0).getDate();
  var h = '<div style="font-size:12px;color:var(--muted);font-weight:700;text-transform:capitalize;letter-spacing:.06em;margin-bottom:6px">' + esc(c.title) + '</div><div class="calh"><button data-a="cal-prev" aria-label="Previous month">' + ic('left', 18) + '</button><b>' + first.toLocaleDateString('en-AU', { month: 'long', year: 'numeric' }) + '</b><button data-a="cal-next" aria-label="Next month">' + ic('right', 18) + '</button></div><div class="calg">';
  ['Mo','Tu','We','Th','Fr','Sa','Su'].forEach(function(w){ h += '<div class="w">' + w + '</div>'; });
  for (var i = 0; i < off; i++) h += '<div></div>';
  for (var d = 1; d <= n; d++) {
    var s = c.y + '-' + String(c.m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'), dis = (c.max && s > c.max) || (c.min && s < c.min), mk = c.marks[s];
    h += '<button type="button" data-a="cal-pick" data-d="' + s + '" class="' + (s === c.v ? 'sel ' : '') + (s === S.today ? 'today' : '') + '"' + (dis ? ' disabled' : '') + ' aria-label="' + dLong(s) + '">' + d + (mk ? '<i class="' + (mk === 'Done' ? 'done' : mk === 'No ghee' ? 'none' : '') + '"></i>' : '') + '</button>';
  }
  h += '</div>' + (Object.keys(c.marks).length ? '<div class="leg"><span><i></i>Planned</span><span><i class="done"></i>Done</span><span><i class="none"></i>No Ghee</span></div>' : '') +
    '<div class="cale"><button class="btn sec2 sm" data-a="cal-today"' + ((c.max && S.today > c.max) ? ' disabled' : '') + '>Today</button><span style="display:flex;gap:8px">' + (c.clear ? '<button class="btn sec2 sm" data-a="cal-clear">Clear</button>' : '') + '<button class="btn sm" data-a="cal-close">Close</button></span></div>';
  $('#calbox').innerHTML = h;
}
function calMove(n){ CAL.m += n; if (CAL.m < 0) { CAL.m = 11; CAL.y--; } if (CAL.m > 11) { CAL.m = 0; CAL.y++; } paintCal(); }
function calPick(v){ var id = CAL.id; closeCal(); setDF(id, v, true); }
function planMarks(){ var m = {}; S.plan.forEach(function(p){ m[p.date] = p.status; }); return m; }

/* ----- receipt ----- */
function openReceipt(id){
  var r = id ? S.receipts.filter(function(x){ return x.id === id; })[0] : null, st = S.settings, sup = st.suppliers.map(function(s){ return s.name; });
  var got = r ? r.kgReceived !== '' : true;
  r = r || { orderDate: S.today, deliveryDate: S.today, location: 'Shepparton', receivedBy: me, supplier: '', po: '', kgOrdered: '', kgReceived: '', batchNos: '', notes: '' };
  var body = '<label class="f" style="margin-top:6px">Supplier</label>' + radios('r_sup', sup, r.supplier) + '<div class="hint" id="r_type"></div>' +
    '<div class="two"><div><label class="f">PO Number</label><input type="text" id="r_po" inputmode="numeric" value="' + esc(r.po) + '" placeholder="e.g. 141"></div><div><label class="f">Order Date</label>' + dateField('r_od', r.orderDate, { title: 'Order Date' }) + '</div></div>' +
    '<label class="f">Volume Ordered (kg)</label><input type="number" id="r_ko" inputmode="decimal" value="' + esc(r.kgOrdered) + '" placeholder="e.g. 5000">' +
    '<div style="margin:20px 0 4px"><label class="sw"><input type="checkbox" id="r_got" ' + (got ? 'checked' : '') + '><i></i>Delivered Already</label></div>' +
    '<div id="r_dl"><div class="two"><div><label class="f">Delivery Date</label>' + dateField('r_dd', r.deliveryDate || S.today, { title: 'Delivery Date' }) + '</div><div><label class="f">Volume Received (kg)</label><input type="number" id="r_kr" inputmode="decimal" value="' + esc(r.kgReceived) + '"></div></div><div class="hint" id="r_var"></div>' +
    '<div class="two"><div><label class="f">Location</label><select id="r_loc">' + selOpts(st.locations, r.location) + '</select></div><div><label class="f">Received By</label><select id="r_by">' + selOpts(st.staff, r.receivedBy, '—') + '</select></div></div>' +
    '<label class="f">Batch Numbers (Comma Separated)</label><textarea id="r_bn" placeholder="e.g. GCU05MAR26 04, GCU08JAN26 04">' + esc(r.batchNos) + '</textarea></div>' +
    '<label class="f">Notes</label><input type="text" id="r_nt" value="' + esc(r.notes) + '" placeholder="Optional">';
  openModal(id ? 'Edit Order / Receipt' : 'Receive Butter', body, '<button class="btn block" id="r_save" data-busy="Saving Receipt…">Save</button>' + (id ? '<button class="btn danger block" id="r_del" data-busy="Deleting…">' + ic('trash', 18) + 'Delete This Record</button>' : ''));
  ['r_od', 'r_dd'].forEach(paintDF);
  var upd = function(){
    var s = st.suppliers.filter(function(x){ return x.name === rv('r_sup'); })[0];
    $('#r_type').textContent = s ? 'Goes into stock as: ' + s.type : '';
    $('#r_dl').classList.toggle('hide', !$('#r_got').checked);
    var o = parseFloat(val('r_ko')), k = parseFloat(val('r_kr')), v = $('#r_var');
    if (!isNaN(o) && !isNaN(k) && $('#r_got').checked) { var d = k - o; v.textContent = d === 0 ? 'Matches the order exactly.' : (d > 0 ? '+' : '') + kg(d) + ' kg vs ordered (' + (d / o * 100).toFixed(1) + '%)'; v.className = 'hint ' + (Math.abs(d / o) > 0.02 ? 'bad' : 'ok'); } else v.textContent = '';
  };
  onAll('#sheet input, #sheet select', upd); upd();
  $('#r_save').onclick = function(){ var g = $('#r_got').checked;
    act('api_saveReceipt', [{ id: id || '', supplier: rv('r_sup'), po: val('r_po'), orderDate: val('r_od'), kgOrdered: val('r_ko'), deliveryDate: g ? val('r_dd') : '', kgReceived: g ? val('r_kr') : '', location: val('r_loc'), receivedBy: val('r_by'), batchNos: g ? val('r_bn') : '', notes: val('r_nt') }], this); };
  if (id) $('#r_del').onclick = function(){ if (confirm('Delete this record and its stock entry?')) act('api_deleteReceipt', [id], this); };
}

/* ----- plan ----- */
function suggestFill(date){ var c = S.plan.filter(function(p){ return p.status !== 'No ghee' && p.date < date; }); return c.length ? c[c.length - 1].date : ''; }
function openPlan(id, date){
  var p = id ? S.plan.filter(function(x){ return x.id === id; })[0] : null, st = S.settings;
  if (!p) {
    var last = S.plan.filter(function(x){ return x.status !== 'No ghee'; }).slice(-1)[0] || {};
    var maxD = S.plan.length ? S.plan[S.plan.length - 1].date : addDays(S.today, -1);
    p = { date: date || addDays(maxD > S.today ? maxD : addDays(S.today, -1), 1), status: 'Planned', batches: 1, sources: 'Saputo, ACM', skPct: 70, kiPct: 0, acmPct: 30, operator: last.operator || '', assistant: last.assistant || '', fillOf: '', fillSize: '', notes: '', _new: true };
  }
  var auto = !!p._new || !p.fillOf, src = p.sources.toLowerCase();
  var TK = { ACM: 'acmPct', Saputo: 'skPct', Kisaan: 'kiPct' }, tl = S.types;
  var pv = function(t){ var v = p[TK[t]]; return (v === '' || v == null) ? '' : v; };
  var splitHtml = '';
  if (tl.length === 2) splitHtml = '<label class="f">Split Of Butter (Total 100%)</label><input type="range" id="p_sk" min="0" max="100" step="5" value="' + (pv(tl[0]) === '' ? 50 : pv(tl[0])) + '"><div class="hint" id="p_blt"></div>';
  else if (tl.length > 2) splitHtml = '<label class="f">Split Of Butter (each % is a share of the batch)</label><div class="two">' + tl.map(function(t){ return '<div><label class="f">' + t + ' %</label><input type="number" class="p_pc" data-t="' + t + '" inputmode="numeric" min="0" max="100" step="1" value="' + (pv(t) === '' ? 0 : pv(t)) + '"></div>'; }).join('') + '</div><div class="hint" id="p_blt"></div>';
  var body = '<label class="f" style="margin-top:6px">Date</label>' + dateField('p_d', p.date, { title: 'Production Date', marks: planMarks, long: true }) + '<div class="hint bad hide" id="p_dup"></div>' +
    '<label class="f">Status</label><div class="seg">' + ['Planned', 'Done', 'No ghee'].map(function(s){ return '<label><input type="radio" name="p_s" value="' + s + '"' + (p.status === s ? ' checked' : '') + '><span>' + stLabel(s) + '</span></label>'; }).join('') + '</div>' +
    '<div id="p_run"><label class="f">Batches</label><div class="stepper"><button type="button" id="p_m" aria-label="Fewer">' + ic('minus', 20) + '</button><input type="number" id="p_b" inputmode="numeric" value="' + p.batches + '"><button type="button" id="p_p" aria-label="More">' + ic('plus', 20) + '</button></div>' +
    '<label class="f">Butter Sources</label><div class="pills">' + S.types.map(function(s){ return '<label class="pill"><input type="checkbox" class="p_src" value="' + s + '"' + (src.indexOf(s.toLowerCase()) >= 0 ? ' checked' : '') + '><span>' + s + '</span></label>'; }).join('') + '</div>' +
    '<div id="p_bl"' + (S.types.length > 1 ? '' : ' class="hide"') + '>' + splitHtml + '</div><div class="hint" id="p_use"></div>' +
    '<div class="two"><div><label class="f">Operator</label><select id="p_op">' + selOpts(st.staff, p.operator, '—') + '</select></div><div><label class="f">Assistant</label><select id="p_as">' + selOpts(st.staff, p.assistant, '—') + '</select></div></div></div>' +
    '<label class="f">Fill: Batch Made On</label>' + dateField('p_fo', p.fillOf || (p._new ? suggestFill(p.date) : ''), { title: 'Which Batch Is Being Filled?', long: true, empty: 'None', clear: true, marks: planMarks, start: function(){ return val('p_d'); }, onUser: function(){ auto = false; } }) +
    '<label class="f">Fill Sizes (Tap Each One Used)</label><div class="pills">' + st.fillSizes.map(function(x){ return '<label class="pill"><input type="checkbox" class="p_fs" value="' + esc(x) + '"' + ((p.fillSize || '').split(/\s*,\s*/).indexOf(x) >= 0 ? ' checked' : '') + '><span>' + esc(x) + '</span></label>'; }).join('') + '</div>' +
    '<div id="prodRows"></div>' +
    '<label class="f">Notes</label><input type="text" id="p_nt" value="' + esc(p.notes) + '" placeholder="Optional">';
  openModal(id ? 'Edit Day' : 'Plan a Day', body,
    '<button class="btn block" id="p_save" data-busy="Saving Plan…">Save</button>' + (id && p.status === 'Planned' ? '<button class="btn okb block" id="p_done" data-busy="Updating Stock…">' + ic('check', 18) + 'Save &amp; Mark Done (Deduct Stock)</button>' : '') + (id ? '<button class="btn danger block" id="p_del" data-busy="Deleting…">' + ic('trash', 18) + 'Delete This Day</button>' : ''));
  ['p_d', 'p_fo'].forEach(paintDF);
  var sources = function(){ return Array.prototype.map.call(document.querySelectorAll('.p_src:checked'), function(x){ return x.value; }); };
  var pcVals = {};
  var PRV = {}, prodKey = null;
  (p.prods || []).forEach(function(x){ PRV[x.size] = { batchNo: x.batchNo, useBy: x.useBy, units: x.units, samples: x.samples }; });
  var sizesNow = function(){ return Array.prototype.map.call(document.querySelectorAll('.p_fs:checked'), function(x){ return x.value; }); };
  var prodVals = function(){ return Array.prototype.map.call(document.querySelectorAll('#prodRows .pr'), function(el){ return { size: el.dataset.s, batchNo: el.querySelector('.pr_bn').value, useBy: el.querySelector('input[type=hidden]').value, units: el.querySelector('.pr_un').value, samples: el.querySelector('.pr_sm').value }; }); };
  var renderProds = function(){
    var sizes = sizesNow(), key = sizes.join('|'), host = $('#prodRows');
    if (!host || key === prodKey) return;
    prodVals().forEach(function(x){ PRV[x.size] = x; });
    prodKey = key;
    if (!sizes.length) { host.innerHTML = ''; return; }
    host.innerHTML = '<label class="f">Batch Record For Each Fill Size</label>' + sizes.map(function(s){
      var v = PRV[s] || {}, e = function(x){ return x === '' || x == null ? '' : esc(x); };
      return '<div class="pr" data-s="' + esc(s) + '"><div class="prh">' + esc(s) + '</div><div class="two"><div><label class="f">Batch No.</label><input type="text" class="pr_bn" value="' + e(v.batchNo) + '" placeholder="e.g. 241"></div><div><label class="f">Use By</label>' + dateField('pu_' + sizes.indexOf(s), v.useBy || '', { title: 'Use By Date', long: true, empty: 'None', clear: true }) + '</div></div><div class="two"><div><label class="f">Units Made</label><input type="number" class="pr_un" inputmode="numeric" min="0" value="' + e(v.units) + '"></div><div><label class="f">Samples (Buckets)</label><input type="number" class="pr_sm" inputmode="numeric" min="0" value="' + e(v.samples) + '"></div></div></div>';
    }).join('');
    sizes.forEach(function(s, i){ paintDF('pu_' + i); });
  };
  var upd = function(){
    renderProds();
    var status = rv('p_s'); $('#p_run').classList.toggle('hide', status === 'No ghee');
    var s = sources(), both = s.length > 1, tl = S.types, pc = {}, total = 0;
    $('#p_bl').classList.toggle('hide', !both);
    if (tl.length === 2) {
      var sk = +val('p_sk') || 0; pc[tl[0]] = sk; pc[tl[1]] = 100 - sk;
      $('#p_blt').textContent = tl[0] + ' ' + sk + '%  ·  ' + tl[1] + ' ' + (100 - sk) + '%';
    } else {
      document.querySelectorAll('.p_pc').forEach(function(el){ pc[el.dataset.t] = +el.value || 0; el.disabled = s.indexOf(el.dataset.t) < 0; });
      if (tl.length > 2) {
        s.forEach(function(k){ total += pc[k] || 0; });
        var ok = !both || Math.round(total) === 100;
        $('#p_blt').textContent = both ? 'Total ' + total + '%' + (ok ? '  ·  OK' : '  ·  Not 100%: fine, the total can be more or less') : '';
        $('#p_blt').classList.remove('bad');
      }
    }
    pcVals = pc;
    var b = parseInt(val('p_b')) || 0, tot = b * S.settings.batchKg;
    $('#p_use').textContent = s.length && b ? 'Uses about ' + kg(tot) + ' kg butter (' + s.map(function(k){ return k + ' ' + kg(tot * (both ? (pc[k] || 0) : 100) / 100) + ' kg'; }).join(' · ') + ') at ' + kg(S.settings.batchKg) + ' kg per batch.' : '';
    var dup = null, dh = $('#p_dup');
    dh.classList.toggle('hide', !dup); dh.innerHTML = dup ? 'This date already has an entry. <button class="link" id="p_open" type="button">Open It Instead</button>' : '';
    if (dup) $('#p_open').onclick = function(){ openPlan(dup.id); };
  };
  $('#p_d').addEventListener('change', function(){ if (auto) { var s = suggestFill(val('p_d')); $('#p_fo').value = s; paintDF('p_fo'); } });
  $('#p_m').onclick = function(){ $('#p_b').value = Math.max(1, (parseInt(val('p_b')) || 1) - 1); upd(); };
  $('#p_p').onclick = function(){ $('#p_b').value = (parseInt(val('p_b')) || 0) + 1; upd(); };
  onAll('#sheet input, #sheet select', upd); upd();
  var pcOf = function(t){ return pcVals[t] === undefined ? '' : pcVals[t]; };
  var fsVals = function(){ return Array.prototype.map.call(document.querySelectorAll('.p_fs:checked'), function(x){ return x.value; }).join(', '); };
  var collect = function(so){ return { id: id || '', date: val('p_d'), status: so || rv('p_s'), product: 'Aussie', batches: val('p_b'), sources: sources().join(', '), skPct: pcOf('Saputo'), kiPct: pcOf('Kisaan'), acmPct: pcOf('ACM'), operator: val('p_op'), assistant: val('p_as'), fillOf: val('p_fo'), fillSize: fsVals(), products: prodVals(), notes: val('p_nt') }; };
  $('#p_save').onclick = function(){ act('api_savePlan', [collect()], this); };
  if ($('#p_done')) $('#p_done').onclick = function(){ act('api_savePlan', [collect('Done')], this); };
  if (id) $('#p_del').onclick = function(){ if (confirm('Delete this day? Any stock deducted for it will be returned.')) act('api_deletePlan', [id], this); };
}

/* ----- view / edit a stock movement ----- */
function openMovement(id){
  var m = S.movements.filter(function(x){ return x.id === id; })[0]; if (!m) { toast('Entry not found. Pull to refresh.', true); return; }
  var inn = m.kg >= 0, manual = MANUAL.indexOf(m.kind) >= 0;
  var info = '<div class="kv"><span>Entry</span><b>' + esc(kindLabel(m.kind)) + '</b></div><div class="kv"><span>Date</span><b>' + dFull(m.date) + '</b></div><div class="kv"><span>Butter Type</span><b>' + esc(m.type) + '</b></div><div class="kv"><span>Quantity</span><b class="' + (inn ? 'pos' : 'negc') + '">' + (inn ? '+' : '') + kg(m.kg) + ' kg</b></div>' +
    (m.note ? '<div class="kv"><span>Note</span><b>' + esc(m.note) + '</b></div>' : '') + (m.by ? '<div class="kv"><span>Recorded By</span><b>' + esc(m.by) + '</b></div>' : '') + (m.createdAt ? '<div class="kv"><span>Recorded At</span><b>' + esc(m.createdAt) + '</b></div>' : '');
  if (!manual) {
    var isRec = m.kind === 'Receipt', ok = isRec ? S.receipts.some(function(r){ return r.id === m.ref; }) : S.plan.some(function(p){ return p.id === m.ref; });
    openModal('Stock Entry', info + '<div class="hint" style="margin-top:12px">This entry was created automatically from a ' + (isRec ? 'delivery' : 'production day') + '. To change it, edit the ' + (isRec ? 'order or delivery' : 'production day') + ' and stock will update by itself.</div>',
      ok ? '<button class="btn block" data-a="' + (isRec ? 'receipt' : 'plan') + '" data-id="' + esc(m.ref) + '">' + ic(isRec ? 'download' : 'cal', 18) + (isRec ? 'Open Order / Delivery' : 'Open Production Day') + '</button>' : '');
    return;
  }
  var onh = {}; S.stock.forEach(function(t){ onh[t.type] = t.onHand; });
  var body = '<div class="seg ' + (inn ? 'in' : 'out') + '" id="e_mode"><label><input type="radio" name="e_m" value="in"' + (inn ? ' checked' : '') + '><span>' + ic('tin', 16) + 'Stock In</span></label><label><input type="radio" name="e_m" value="out"' + (inn ? '' : ' checked') + '><span>' + ic('tout', 16) + 'Stock Out</span></label></div>' +
    '<label class="f">Butter Type</label>' + radios('e_t', S.types.map(function(t){ return { v: t, l: t }; }), m.type) +
    '<div class="two"><div><label class="f">Quantity (kg)</label><input type="number" id="e_k" inputmode="decimal" min="0" value="' + Math.abs(m.kg) + '"></div><div><label class="f">Date</label>' + dateField('e_d', m.date, { title: 'Entry Date' }) + '</div></div>' +
    '<label class="f">Reason / Note</label><input type="text" id="e_n" value="' + esc(m.note) + '" placeholder="e.g. Stock-take count">' +
    '<div class="preview"><div><div class="a">Now</div><b id="e_cur">—</b></div><div class="arrow">' + ic('right', 20) + '</div><div style="text-align:right"><div class="a">After Saving</div><b id="e_new">—</b></div></div><div class="hint" id="e_err"></div>' +
    (m.by || m.createdAt ? '<div class="hint" style="margin-top:12px">Recorded' + (m.by ? ' by ' + esc(m.by) : '') + (m.createdAt ? ' on ' + esc(m.createdAt) : '') + '.</div>' : '');
  openModal(m.kind === 'Opening' ? 'Opening Stock' : 'Edit Stock Entry', body, '<button class="btn block" id="e_save" data-busy="Saving Changes…">Save Changes</button><button class="btn danger block" id="e_del" data-busy="Deleting…">' + ic('trash', 18) + 'Delete Entry</button>');
  paintDF('e_d');
  var calc = function(){
    var t = rv('e_t'), q = parseFloat(val('e_k')), md = rv('e_m'), d = isNaN(q) ? 0 : (md === 'in' ? q : -q), cur = onh[t] || 0, base = cur - (t === m.type ? m.kg : 0), nw = base + d, e = $('#e_err');
    $('#e_mode').className = 'seg ' + md; $('#e_cur').textContent = kg(cur) + ' kg';
    $('#e_new').textContent = isNaN(q) ? '—' : kg(nw) + ' kg'; $('#e_new').style.color = nw < 0 ? 'var(--bad)' : '';
    e.textContent = nw < 0 && !isNaN(q) ? 'Stock for ' + t + ' would go below zero.' : ''; e.className = 'hint' + (e.textContent ? ' bad' : '');
  };
  onAll('#sheet input, #sheet select', calc); calc();
  $('#e_save').onclick = function(){
    var q = parseFloat(val('e_k')); if (isNaN(q) || q <= 0) { toast('Enter the quantity in kg.', true); return; }
    act('api_editMovement', [{ id: m.id, mode: rv('e_m'), type: rv('e_t'), qty: val('e_k'), date: val('e_d'), note: val('e_n') }], this);
  };
  $('#e_del').onclick = function(){ if (confirm('Delete this stock entry? Stock will change by ' + (inn ? '−' : '+') + kg(Math.abs(m.kg)) + ' kg.')) act('api_deleteMovement', [m.id], this); };
}

/* ----- stock in / out / stock-take ----- */
var REASONS = {
  in: ['Stock found in stock-take', 'Returned from production', 'Transfer in from another site', 'Correction', 'Other'],
  out: ['Wastage / spillage', 'Damaged or expired', 'Sample / testing', 'Transfer out to another site', 'Correction', 'Other'],
  count: ['Stock-take count']
};
function openAdjust(){
  var onh = {}; S.stock.forEach(function(t){ onh[t.type] = t.onHand; });
  var body = '<div class="seg" id="a_mode"><label><input type="radio" name="a_m" value="in" checked><span>' + ic('tin', 16) + 'Stock In</span></label><label><input type="radio" name="a_m" value="out"><span>' + ic('tout', 16) + 'Stock Out</span></label><label><input type="radio" name="a_m" value="count"><span>' + ic('scale', 16) + 'Stock-Take</span></label></div>' +
    '<div class="hint" id="a_help" style="margin-top:10px"></div>' +
    '<label class="f">Butter Type</label>' + radios('a_t', S.types.map(function(t){ return { v: t, l: t + ' · ' + kg(onh[t]) + ' kg' }; }), S.types[0]) +
    '<label class="f" id="a_ql">Quantity (kg)</label><input type="number" id="a_k" inputmode="decimal" min="0" placeholder="e.g. 25">' +
    '<label class="f">Reason</label><select id="a_r"></select>' +
    '<label class="f">Note (Optional)</label><input type="text" id="a_n" placeholder="Add details if needed">' +
    '<div class="preview"><div><div class="a">Now</div><b id="a_cur">—</b></div><div class="arrow">' + ic('right', 20) + '</div><div style="text-align:right"><div class="a">After</div><b id="a_new">—</b></div></div><div class="hint" id="a_err"></div>';
  openModal('Adjust Stock', body, '<button class="btn block" id="a_save" data-busy="Saving Adjustment…">Save Adjustment</button>');
  var calc = function(){
    var m = rv('a_m'), t = rv('a_t'), q = parseFloat(val('a_k')), cur = onh[t] || 0, d = isNaN(q) ? 0 : (m === 'in' ? q : m === 'out' ? -q : q - cur), nw = cur + d, e = $('#a_err');
    $('#a_cur').textContent = kg(cur) + ' kg'; $('#a_new').textContent = isNaN(q) ? '—' : kg(nw) + ' kg' + (d ? ' (' + (d > 0 ? '+' : '−') + kg(Math.abs(d)) + ')' : '');
    $('#a_new').style.color = isNaN(q) ? '' : d > 0 ? 'var(--ok)' : d < 0 ? 'var(--bad)' : '';
    e.textContent = ''; e.className = 'hint';
    if (m === 'out' && !isNaN(q) && q > cur) { e.textContent = 'You can\'t remove more than the ' + kg(cur) + ' kg on hand.'; e.className = 'hint bad'; }
    if (m === 'count' && !isNaN(q) && d === 0) { e.textContent = 'Counted amount matches the system. No change needed.'; }
    return { m: m, t: t, q: q, d: d, cur: cur };
  };
  var mode = function(){
    var m = rv('a_m'); $('#a_mode').className = 'seg ' + (m === 'count' ? '' : m);
    $('#a_help').textContent = m === 'in' ? 'Add butter to stock, e.g. extra found or returned.' : m === 'out' ? 'Take butter out of stock, e.g. wastage or a sample.' : 'Enter what you physically counted. We work out the difference for you.';
    $('#a_ql').textContent = m === 'count' ? 'Counted Quantity (kg)' : 'Quantity (kg)';
    $('#a_r').innerHTML = selOpts(REASONS[m]); calc();
  };
  onAll('#sheet input, #sheet select', function(e){ if (e.target.name === 'a_m') mode(); else calc(); });
  mode();
  $('#a_save').onclick = function(){
    var c = calc();
    if (isNaN(c.q) || c.q < 0) { toast('Enter the quantity in kg.', true); return; }
    if (c.m === 'out' && c.q > c.cur) { toast('Not enough stock to remove that much.', true); return; }
    if (!c.d) { toast('No change to save.', true); return; }
    act('api_adjust', [{ type: c.t, mode: c.m, qty: c.q, reason: val('a_r'), note: val('a_n') }], this);
  };
}

/* ----- screenshot of the current screen: share or save ----- */
var SNAP = null, SNAP_PROPS = ['display','position','top','left','right','bottom','float','z-index','box-sizing','width','height','min-width','min-height','max-width','max-height','margin-top','margin-right','margin-bottom','margin-left','padding-top','padding-right','padding-bottom','padding-left',
  'border-top-width','border-right-width','border-bottom-width','border-left-width','border-top-style','border-right-style','border-bottom-style','border-left-style','border-top-color','border-right-color','border-bottom-color','border-left-color','border-top-left-radius','border-top-right-radius','border-bottom-right-radius','border-bottom-left-radius',
  'box-shadow','background-color','background-image','background-size','background-position','background-repeat','color','opacity','overflow','overflow-x','overflow-y','visibility','font-family','font-size','font-weight','font-style','line-height','letter-spacing','text-align','text-transform','text-decoration-line','text-overflow','white-space','word-break','vertical-align',
  'flex-direction','flex-wrap','flex-grow','flex-shrink','flex-basis','align-items','align-content','align-self','justify-content','justify-items','justify-self','gap','row-gap','column-gap','order','grid-template-columns','grid-template-rows','grid-column-start','grid-column-end','grid-row-start','grid-row-end','grid-auto-flow','grid-auto-columns','grid-auto-rows','place-items',
  'transform','fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','list-style-type','accent-color'];
function snapInline(src, dst){
  if (src.nodeType !== 1) return;
  var cs = getComputedStyle(src), s = dst.style; s.cssText = '';
  for (var i = 0; i < SNAP_PROPS.length; i++) { var v = cs.getPropertyValue(SNAP_PROPS[i]); if (v) s.setProperty(SNAP_PROPS[i], v); }
  s.setProperty('animation', 'none'); s.setProperty('transition', 'none');
  for (var c = 0; c < src.children.length; c++) snapInline(src.children[c], dst.children[c]);
}
function snapBuild(){
  return new Promise(function(resolve, reject){
    try {
      var view = $('#view'), W = Math.round(view.getBoundingClientRect().width), bs = getComputedStyle(document.body), ttl = TITLES[tab] || 'Overview';
      var wrap = document.createElement('div'); wrap.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
      wrap.style.cssText = 'box-sizing:border-box;width:' + W + 'px;background:' + bs.backgroundColor + ';color:' + bs.color + ';font-family:' + bs.fontFamily + ';';
      var logo = document.querySelector('#top .mark'), now = new Date();
      wrap.innerHTML = '<div style="display:flex;align-items:center;gap:12px;padding:16px;border-bottom:1px solid rgba(128,128,128,.25)"><img src="' + (logo ? logo.src : '') + '" style="height:44px;width:auto" alt=""><div style="flex:1"><div style="font-size:18px;font-weight:800;letter-spacing:-.02em">Kisaan Butter Tracker · ' + esc(ttl) + '</div><div style="font-size:12.5px;opacity:.7;margin-top:2px">' + esc(dFull(S.today)) + ' · ' + esc(String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0')) + (me ? ' · ' + esc(me) : '') + '</div></div></div>';
      var clone = view.cloneNode(true); snapInline(view, clone);
      clone.style.setProperty('width', W + 'px'); clone.style.setProperty('padding', '16px'); clone.style.setProperty('margin', '0'); clone.style.setProperty('max-width', 'none'); wrap.appendChild(clone);
      var host = document.createElement('div'); host.style.cssText = 'position:fixed;left:-99999px;top:0;width:' + W + 'px;visibility:hidden;pointer-events:none'; host.appendChild(wrap); document.body.appendChild(host);
      var H = Math.ceil(wrap.getBoundingClientRect().height); document.body.removeChild(host);
      var xml = new XMLSerializer().serializeToString(wrap);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '"><foreignObject x="0" y="0" width="' + W + '" height="' + H + '">' + xml + '</foreignObject></svg>';
      var img = new Image();
      img.onload = function(){
        try {
          var sc = Math.min(2, Math.sqrt(12e6 / (W * H))), cv = document.createElement('canvas'); cv.width = Math.round(W * sc); cv.height = Math.round(H * sc);
          var cx = cv.getContext('2d'); cx.scale(sc, sc); cx.drawImage(img, 0, 0, W, H);
          cv.toBlob(function(b){ b ? resolve(b) : reject(new Error('Could not create the image.')); }, 'image/png');
        } catch (e) { reject(e); }
      };
      img.onerror = function(){ reject(new Error('Could not draw the screen.')); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    } catch (e) { reject(e); }
  });
}
function takeSnap(btn){
  if (!S || (btn && btn.disabled)) return;
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spin" style="border-color:rgba(0,0,0,.25);border-top-color:var(--brand)"></span>'; }
  var done = function(){ if (btn) { btn.disabled = false; btn.innerHTML = ic('camera', 18); } };
  setTimeout(function(){
    snapBuild().then(function(blob){
      done();
      var name = 'kisaan-butter-' + tab + '-' + S.today + '.png', file; try { file = new File([blob], name, { type: 'image/png' }); } catch (e) { file = null; }
      if (SNAP && SNAP.url) URL.revokeObjectURL(SNAP.url);
      SNAP = { blob: blob, file: file, name: name, url: URL.createObjectURL(blob) };
      var canShare = !!(file && navigator.canShare && navigator.canShare({ files: [file] }));
      openModal('Screenshot', '<img class="snapimg" src="' + SNAP.url + '" alt="Screenshot of the current screen"><div class="hint" style="margin-top:10px">Shows everything on this screen, not only what fits on your display.</div>',
        (canShare ? '<button class="btn block" data-a="snap-share">' + ic('share', 18) + 'Share</button>' : '') + '<button class="btn ' + (canShare ? 'sec2 ' : '') + 'block" data-a="snap-save">' + ic('download', 18) + 'Save Image</button>');
    }).catch(function(e){ done(); toast('Could not take a screenshot here. Please use your phone\'s screenshot buttons.', true); });
  }, 40);
}
function snapShare(){
  if (!SNAP || !SNAP.file) return;
  navigator.share({ files: [SNAP.file], title: 'Kisaan Butter Tracker' }).catch(function(e){ if (e && e.name !== 'AbortError') toast('Could not share. Use Save Image instead.', true); });
}
function snapSave(){
  if (!SNAP) return; var a = document.createElement('a'); a.href = SNAP.url; a.download = SNAP.name; document.body.appendChild(a); a.click(); document.body.removeChild(a); toast('Image Saved');
}

/* ----- welcome / user ----- */
function showWelcome(keep){
  var w = $('#welcome'), staff = S ? S.settings.staff : [];
  w.classList.remove('hide'); w.dataset.s = S ? '1' : '0'; w.dataset.k = keep ? '1' : '';
  if (me && !keep && LAYERS.indexOf('welcome') < 0) pushLayer('welcome');
  w.innerHTML = '<div class="wbox">' + (me && !keep ? '<div style="text-align:right;margin-bottom:8px"><button class="xb" data-a="wclose" aria-label="Close" style="display:inline-grid">' + ic('x', 18) + '</button></div>' : '') +
    '<div class="wlogo"><img src="' + LOGO_FULL + '" alt="Kisaan"></div><h1>Welcome to Kisaan</h1><p class="sub">Butter stock &amp; ghee production tracker</p>' +
    '<div style="font-weight:700;margin:0 2px 10px">Who Is Using the App?</div>' +
    (S ? '<div class="who">' + staff.map(function(n){ return '<button data-a="name" data-n="' + esc(n) + '">' + avatar(n) + '<span>' + esc(n) + '</span></button>'; }).join('') + '</div>' : '<div class="skel" style="height:64px"></div>') +
    '<div class="wor">Or Enter Your Name</div><div style="display:flex;gap:10px"><input type="text" id="w_n" placeholder="Your Name" value="' + (keep ? '' : esc(me)) + '" autocomplete="name" style="flex:1"><button class="btn" id="w_ok" style="min-width:110px">Continue</button></div>' +
    '' + (canOfferInstall() ? '<button class="btn sec2 block" data-a="install" style="margin-top:16px">' + ic('phone', 18) + 'Install App on This Device</button>' : '') + '<div class="wnote">Your name is saved on this device and recorded with every change you make.</div></div>';
  var go = function(){ setName($('#w_n').value); };
  $('#w_ok').onclick = go; $('#w_n').onkeydown = function(e){ if (e.key === 'Enter') go(); };
}
function setName(n){
  n = String(n || '').trim(); if (!n) { toast('Please enter your name.', true); return; }
  me = n; lsSet('bt_name', n); if (LAYERS.indexOf('welcome') >= 0) closeLayer('welcome'); else $('#welcome').classList.add('hide'); render(); toast('Welcome, ' + n.split(' ')[0] + '!');
}

/* ========= events ========= */
document.addEventListener('click', function(e){
  var t = e.target.closest('[data-tab],[data-a],[data-df]');
  if (!t) { if (e.target.id === 'modal') closeModal(); else if (e.target.id === 'cal') closeCal(); return; }
  if (t.dataset.df) { openCal(t.dataset.df); return; }
  if (t.dataset.tab) { tab = t.dataset.tab; render(); window.scrollTo(0, 0); return; }
  var a = t.dataset.a, D = t.dataset;
  if (a === 'calmo') { CALM.m += +D.m; if (CALM.m < 0) { CALM.m = 11; CALM.y--; } if (CALM.m > 11) { CALM.m = 0; CALM.y++; } render(); return; }
  if (a === 'calday') { var pl = S.plan.filter(function(x){ return x.date === D.d; })[0]; if (pl) openPlan(pl.id); else openPlan(null, D.d); return; }
  if (a === 'pr') { PF.r = D.v; PF.from = ''; PF.to = ''; render(); return; }
  if (a === 'prsize') { PF.size = D.v; render(); return; }
  if (a === 'close') closeModal();
  else if (a === 'newreceipt') openReceipt();
  else if (a === 'receipt') openReceipt(D.id);
  else if (a === 'newplan') openPlan(null, D.date);
  else if (a === 'plan') openPlan(D.id);
  else if (a === 'adjust') openAdjust();
  else if (a === 'move') openMovement(D.id);
  else if (a === 'past') { showPast = !showPast; render(); }
  else if (a === 'done') quickDone(D.id);
  else if (a === 'name') setName(D.n);
  else if (a === 'install') doInstall();
  else if (a === 'noinst') { lsSet('bt_noinst', String(Date.now())); render(); toast('You can install later from the welcome screen.'); }
  else if (a === 'snap-share') snapShare();
  else if (a === 'snap-save') snapSave();
  else if (a === 'wclose') closeLayer('welcome');
  else if (a === 'cal-prev') calMove(-1);
  else if (a === 'cal-next') calMove(1);
  else if (a === 'cal-pick') calPick(D.d);
  else if (a === 'cal-today') calPick(S.today);
  else if (a === 'cal-clear') { var id = CAL.id; closeCal(); setDF(id, '', true); }
  else if (a === 'cal-close') closeCal();
});
$('#who').onclick = function(){ showWelcome(false); };
$('#snap').innerHTML = ic('camera', 18); $('#snap').onclick = function(){ takeSnap(this); };
$('#sideuser').onclick = function(){ showWelcome(false); };
$('#live').onclick = function(){ refresh(); };
document.addEventListener('keydown', function(e){ if (e.key === 'Escape') { if (CAL) closeCal(); else if (modalOpen) closeModal(); } });
document.addEventListener('visibilitychange', function(){ if (!document.hidden && !modalOpen) refresh(true); });
window.addEventListener('resize', function(){ if (S) chrome(); });
setInterval(function(){ if (!document.hidden && !modalOpen && !busy) refresh(true); }, 30000);

/* ========= boot ========= */
buildNav();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !/googleusercontent|script\.google/.test(location.hostname)) { window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); }); }
me = lsGet('bt_name');
try { var cached = JSON.parse(lsGet('bt_state') || 'null'); if (cached && cached.plan) { S = cached; setLive('spin', 'Updating…'); render(); } } catch (e) {}
if (!me) showWelcome(false);
refresh(true);
