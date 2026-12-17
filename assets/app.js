{
const U = VX.user();
if (!U) location.replace('index.html');
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2400) };
const colors = ['#2bff88', '#00d9ff', '#ff3d81', '#ffd23d', '#a78bfa', '#fb923c'];
const col = s => colors[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % colors.length];
const ini = n => n.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
const avatar = u => u.avatar ? `<img src="${esc(u.avatar)}" alt="">` : esc(ini(u.name));
const I = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  shorts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="m10 9 5 3-5 3z"/></svg>',
  games: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 11v3M5.5 12.5h3M15 12h.01M18 13h.01"/></svg>',
  profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  feedback: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12z"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/></svg>'
};
const NAV = [['home', 'Home'], ['shorts', 'Shorts'], ['games', 'Games'], ['profile', 'Profile'], ['feedback', 'Feedback'], ['help', 'Help']];
$('side').innerHTML = NAV.map(([k, n]) => `<a href="#${k}" data-v="${k}">${I[k]}${n}</a>`).join('');
$('bnav').innerHTML = NAV.slice(0, 5).map(([k, n]) => `<a href="#${k}" data-v="${k}">${I[k]}${n}</a>`).join('');

function head() { const u = VX.user(); $('avb').innerHTML = avatar(u); $('avb').style.background = u.avatar ? 'none' : col(u.name); $('mn').textContent = u.name; $('me').textContent = u.email }
head();
$('avb').onclick = e => { e.stopPropagation(); const m = $('menu'); m.classList.toggle('on'); $('avb').setAttribute('aria-expanded', m.classList.contains('on')) };
addEventListener('click', () => $('menu').classList.remove('on'));
$('out').onclick = () => VX.logout();
$('sr').onsubmit = e => { e.preventDefault(); cat = 'All'; location.hash = 'search=' + encodeURIComponent($('q').value.trim()) };

const card = v => `<button class="vc" data-id="${v.id}" type="button">
  <div class="th"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt=""><span class="d">${esc(v.dur)}</span><div class="pl"><span>▶</span></div></div>
  <div class="mt"><span class="ci" style="background:${col(v.ch)}">${esc(ini(v.ch))}</span><div><h3>${esc(v.t)}</h3><p>${esc(v.ch)}</p><p>${esc(v.views)} views · ${esc(v.age)}</p></div></div></button>`;
const cats = ['All', ...new Set(VX_VIDEOS.map(v => v.cat))];
let cat = 'All';

const views = {
  home(q) {
    const list = VX_VIDEOS.filter(v => (cat == 'All' || v.cat == cat) && (!q || (v.t + ' ' + v.ch + ' ' + v.cat).toLowerCase().includes(q.toLowerCase())));
    return `<div class="chips" id="chips">${cats.map(c => `<button type="button" aria-pressed="${c == cat}">${esc(c)}</button>`).join('')}</div>
      ${q ? `<div class="hdr"><div><h2>Results for “${esc(q)}”</h2><p>${list.length} videos</p></div></div>` : `<div class="hdr"><div><h2>Welcome back, ${esc(VX.user().name.split(' ')[0])}</h2><p>Trending gameplay picked for you</p></div></div>`}
      ${list.length ? `<div class="vg">${list.map(card).join('')}</div>` : '<p class="empty">No videos match your search. Try “Minecraft”, “Valorant” or “GTA”.</p>'}`;
  },
  watch(id) {
    const v = VX_VIDEOS.find(x => x.id == id) || VX_VIDEOS[0];
    const u = VX.user(); u.watched = (u.watched || 0) + 1; VX.save(u);
    const next = VX_VIDEOS.filter(x => x.id != v.id).sort((a, b) => (b.cat == v.cat) - (a.cat == v.cat)).slice(0, 10);
    return `<div class="watch"><div>
      <div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0" title="${esc(v.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
      <h1>${esc(v.t)}</h1>
      <div class="wm"><div style="display:flex;gap:10px;align-items:center"><span class="av" style="background:${col(v.ch)};cursor:default">${esc(ini(v.ch))}</span><div><b style="color:var(--ink)">${esc(v.ch)}</b><p style="margin:0;font-size:13px">${esc(v.views)} views · ${esc(v.age)} · ${esc(v.cat)}</p></div></div>
      <a class="btn" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Open on YouTube ↗</a></div>
    </div><aside class="upn"><h3 style="font-size:20px">Up next</h3>${next.map(card).join('')}</aside></div>`;
  },
  shorts() {
    return `<div class="sh" id="sh">${VX_SHORTS.map(s => `<div class="si" data-id="${s.id}"><div class="ph" style="background-image:url(https://i.ytimg.com/vi/${s.id}/hqdefault.jpg)"></div><div class="cap">${esc(s.t)}<br><small style="opacity:.8">${esc(s.ch)}</small></div></div>`).join('')}</div>
      <div class="shn"><button type="button" id="up" aria-label="Previous short">▲</button><button type="button" id="dn" aria-label="Next short">▼</button></div>`;
  },
  games() {
    const hs = VX.get('scores', {});
    return `<div class="hdr"><div><h2>Play games</h2><p>Quick games you can play right in your browser. Your best scores are saved.</p></div></div>
      <div class="gg">${GAMES.map(g => `<button class="gc" type="button" data-g="${g.id}"><span class="hs">Best: ${hs[g.id] ?? '–'}</span><div class="art2" style="background:${g.bg}">${g.icon}</div><div class="in"><h3>${g.name}</h3><p>${g.desc}</p></div></button>`).join('')}</div>`;
  },
  profile() {
    const u = VX.user(), hs = VX.get('scores', {});
    return `<div class="hdr"><div><h2>Your profile</h2><p>Update how you appear on Vertexa.</p></div></div>
      <div class="panel"><div class="prof"><span class="av" id="pav" style="background:${u.avatar ? 'none' : col(u.name)}">${avatar(u)}</span>
        <div><label class="btn" for="pf" style="cursor:pointer">Upload photo</label><input type="file" id="pf" accept="image/*" hidden> ${u.avatar ? '<button class="btn" type="button" id="prm">Remove</button>' : ''}</div></div>
        <form id="pform"><div class="fld"><label for="pn">Display name</label><input class="inp" id="pn" value="${esc(u.name)}"></div>
        <div class="fld"><label for="pg">Favourite game</label><input class="inp" id="pg" value="${esc(u.fav || '')}" placeholder="e.g. Valorant"></div>
        <div class="fld"><label>Email</label><input class="inp" value="${esc(u.email)}" disabled></div>
        <button class="btn pr" type="submit">Save changes</button></form></div>
      <div class="stats"><div><b>${u.watched || 0}</b>Videos watched</div>${GAMES.map(g => `<div><b>${hs[g.id] ?? 0}</b>${g.name} best</div>`).join('')}<div><b>${new Date(u.joined).toLocaleDateString()}</b>Joined</div></div>`;
  },
  feedback() {
    const all = VX.get('feedback', []);
    return `<div class="hdr"><div><h2>Send feedback</h2><p>Tell us what you like or what we should add next.</p></div></div>
      <form class="panel" id="fform"><div class="stars" id="stars" role="group" aria-label="Rating">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-n="${n}" aria-label="${n} stars">★</button>`).join('')}</div>
      <div class="fld"><label for="ft">Topic</label><select class="inp" id="ft"><option>Videos</option><option>Shorts</option><option>Games</option><option>Something else</option></select></div>
      <div class="fld"><label for="fm">Message</label><textarea class="inp" id="fm" placeholder="Your feedback…"></textarea></div>
      <p class="err" id="ferr"></p><button class="btn pr" type="submit">Submit feedback</button></form>
      ${all.length ? `<div class="fb"><h3 style="font-size:22px">Your feedback</h3>${all.slice().reverse().map(f => `<div><b style="color:#ffd23d">${'★'.repeat(f.r)}</b> <b style="color:var(--ink)">${esc(f.t)}</b><p style="margin:6px 0 0">${esc(f.m)}</p><small style="color:var(--mt)">${new Date(f.at).toLocaleString()}</small></div>`).join('')}</div>` : ''}`;
  },
  help() {
    const qa = [['How do I watch a video?', 'Click any video card on Home. It opens in the player with an “Up next” list. Use the category chips or the search bar to find a game.'],
      ['How do Shorts work?', 'Open Shorts and scroll up or down (or use the arrow buttons). Each Short starts playing when it reaches the middle of the screen.'],
      ['Where are my game scores saved?', 'Your best score for each game is saved in this browser and shown on the Games page and your profile.'],
      ['How do I change my name or photo?', 'Open the account menu (your avatar in the top right) and choose Edit profile.'],
      ['Is my account stored online?', 'Vertexa is a demo project, so accounts are saved only in this browser. Clearing your browser data removes them.']];
    return `<div class="hdr"><div><h2>Help centre</h2><p>Answers to common questions.</p></div></div>${qa.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}`;
  }
};

let shObs;
function render() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'home';
  let [k, arg] = h.split('=');
  if (!views[k] && k != 'search') k = 'home';
  if (shObs) { shObs.disconnect(); shObs = null }
  $('view').innerHTML = k == 'search' ? views.home(arg) : views[k](arg);
  document.querySelectorAll('[data-v]').forEach(a => a.classList.toggle('on', a.dataset.v == (k == 'watch' || k == 'search' ? 'home' : k)));
  scrollTo(0, 0); bind(k);
}
function bind(k) {
  $('view').querySelectorAll('.vc').forEach(b => b.onclick = () => location.hash = 'watch=' + b.dataset.id);
  const chips = $('chips');
  if (chips) chips.onclick = e => { const b = e.target.closest('button'); if (b) { cat = b.textContent; render() } };
  if (k == 'shorts') {
    const items = [...document.querySelectorAll('.si')];
    shObs = new IntersectionObserver(es => es.forEach(e => {
      const el = e.target;
      if (e.isIntersecting && e.intersectionRatio > .6) { if (!el.querySelector('iframe')) el.insertAdjacentHTML('afterbegin', `<iframe src="https://www.youtube-nocookie.com/embed/${el.dataset.id}?autoplay=1&loop=1&playlist=${el.dataset.id}&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="Short"></iframe>`) }
      else el.querySelector('iframe')?.remove();
    }), { threshold: [0, .6, 1] });
    items.forEach(i => shObs.observe(i));
    const go = d => { const sh = $('sh'); sh.scrollBy({ top: d * (items[0].offsetHeight + 20), behavior: 'smooth' }) };
    $('up').onclick = () => go(-1); $('dn').onclick = () => go(1);
  }
  if (k == 'games') $('view').querySelectorAll('.gc').forEach(b => b.onclick = () => openGame(b.dataset.g));
  if (k == 'profile') {
    const u = VX.user();
    $('pf').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 160; const x = c.getContext('2d'), s = Math.min(im.width, im.height); x.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 160, 160); u.avatar = c.toDataURL('image/jpeg', .85); VX.save(u); head(); render(); toast('Photo updated') }; im.src = r.result }; r.readAsDataURL(f) };
    if ($('prm')) $('prm').onclick = () => { u.avatar = ''; VX.save(u); head(); render() };
    $('pform').onsubmit = e => { e.preventDefault(); const n = $('pn').value.trim(); if (n.length < 2) return toast('Name must be at least 2 characters'); u.name = n; u.fav = $('pg').value.trim(); VX.save(u); head(); toast('Profile saved') };
  }
  if (k == 'feedback') {
    let r = 0; const st = $('stars');
    st.onclick = e => { const b = e.target.closest('button'); if (!b) return; r = +b.dataset.n; st.querySelectorAll('button').forEach(x => x.classList.toggle('on', +x.dataset.n <= r)) };
    $('fform').onsubmit = e => { e.preventDefault(); const m = $('fm').value.trim(); if (!r) return $('ferr').textContent = 'Please choose a rating.'; if (m.length < 5) return $('ferr').textContent = 'Please write a short message.'; const all = VX.get('feedback', []); all.push({ r, t: $('ft').value, m, at: Date.now() }); VX.set('feedback', all); render(); toast('Thanks for your feedback!') };
  }
}
let stopGame = null;
function openGame(id) {
  const g = GAMES.find(x => x.id == id); $('gmt').textContent = g.name; $('gm').classList.add('on');
  stopGame = g.start($('gmb'), s => { const hs = VX.get('scores', {}); if (s > (hs[id] || 0)) { hs[id] = s; VX.set('scores', hs); toast('New best score: ' + s) } });
}
const closeGame = () => { $('gm').classList.remove('on'); if (stopGame) stopGame(); stopGame = null; $('gmb').innerHTML = ''; if ((location.hash || '#home') == '#games') render() };
$('gmx').onclick = closeGame; $('gm').onclick = e => { if (e.target == $('gm')) closeGame() };
addEventListener('keydown', e => { if (e.key == 'Escape' && $('gm').classList.contains('on')) closeGame() });
addEventListener('hashchange', render); render();
}
