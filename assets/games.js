// Vertexa mini-games. Each start(el, save) draws the game into el and returns a stop function.
const GAMES = [
{
  id: 'snake', name: 'Neon Snake', icon: 'S', bg: 'linear-gradient(135deg,#0f3,#0a7)', desc: 'Eat the orbs, grow longer, don’t hit yourself.',
  start(el, save) {
    el.innerHTML = `<div class="score"><div><small>Score</small><b id="ss">0</b></div><div><small>Speed</small><b id="sv">1</b></div></div>
      <canvas class="gm" id="sc" width="400" height="400"></canvas>
      <div class="pad"><span></span><button data-d="0,-1" aria-label="Up">▲</button><span></span><button data-d="-1,0" aria-label="Left">◀</button><button data-d="0,1" aria-label="Down">▼</button><button data-d="1,0" aria-label="Right">▶</button></div>
      <p class="gstat" id="st">Use arrow keys or WASD. Press any arrow to start.</p>`;
    const c = el.querySelector('#sc'), x = c.getContext('2d'), N = 20, S = 20;
    let sn, dir, nd, food, score, t, alive, run;
    const reset = () => { sn = [[10, 10], [9, 10], [8, 10]]; dir = [1, 0]; nd = [1, 0]; score = 0; alive = true; run = false; place(); draw(); el.querySelector('#ss').textContent = 0 };
    const place = () => { do food = [Math.random() * N | 0, Math.random() * N | 0]; while (sn.some(p => p[0] == food[0] && p[1] == food[1])) };
    const draw = () => {
      x.fillStyle = '#05050a'; x.fillRect(0, 0, 400, 400);
      x.fillStyle = '#ff3d81'; x.shadowColor = '#ff3d81'; x.shadowBlur = 14; x.beginPath(); x.arc(food[0] * S + 10, food[1] * S + 10, 7, 0, 7); x.fill();
      x.shadowColor = '#2bff88'; sn.forEach((p, i) => { x.fillStyle = i ? '#1fd873' : '#2bff88'; x.fillRect(p[0] * S + 1, p[1] * S + 1, S - 2, S - 2) }); x.shadowBlur = 0;
    };
    const step = () => {
      dir = nd; const h = [sn[0][0] + dir[0], sn[0][1] + dir[1]];
      if (h[0] < 0 || h[1] < 0 || h[0] >= N || h[1] >= N || sn.some(p => p[0] == h[0] && p[1] == h[1])) {
        alive = false; run = false; clearInterval(t); save(score); el.querySelector('#st').textContent = `Game over! Score ${score}. Press any arrow to play again.`; return;
      }
      sn.unshift(h);
      if (h[0] == food[0] && h[1] == food[1]) { score += 10; el.querySelector('#ss').textContent = score; place(); if (score % 50 == 0) speed() } else sn.pop();
      draw();
    };
    let ms = 130; const speed = () => { ms = Math.max(60, ms - 12); el.querySelector('#sv').textContent = Math.round((130 - ms) / 12) + 1; clearInterval(t); t = setInterval(step, ms) };
    const turn = d => {
      if (!alive) { reset(); ms = 130; el.querySelector('#sv').textContent = 1 }
      if (d[0] == -dir[0] && d[1] == -dir[1]) return; nd = d;
      if (!run) { run = true; el.querySelector('#st').textContent = 'Go!'; clearInterval(t); t = setInterval(step, ms) }
    };
    const K = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
    const kd = e => { const d = K[e.key]; if (d) { e.preventDefault(); turn(d) } };
    addEventListener('keydown', kd);
    el.querySelectorAll('.pad button').forEach(b => b.onclick = () => turn(b.dataset.d.split(',').map(Number)));
    let sx, sy; c.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY }, { passive: true });
    c.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) + Math.abs(dy) > 20) turn(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]) });
    reset();
    return () => { clearInterval(t); removeEventListener('keydown', kd) };
  }
},
{
  id: '2048', name: '2048', icon: '2048', bg: 'linear-gradient(135deg,#f59e0b,#ef4444)', desc: 'Slide tiles, merge numbers, reach 2048.',
  start(el, save) {
    el.innerHTML = `<div class="score"><div><small>Score</small><b id="s2">0</b></div><div><small>Best tile</small><b id="t2">2</b></div></div>
      <div class="b2048" id="b2"></div><p class="gstat" id="st2">Use arrow keys or swipe.</p><div style="text-align:center"><button class="btn" id="nw">New game</button></div>`;
    const cols = { 2: '#26263f', 4: '#2f2f52', 8: '#0e7490', 16: '#0891b2', 32: '#059669', 64: '#16a34a', 128: '#ca8a04', 256: '#ea580c', 512: '#dc2626', 1024: '#db2777', 2048: '#2bff88' };
    let g, score, over;
    const add = () => { const e = []; g.forEach((v, i) => !v && e.push(i)); if (e.length) g[e[Math.random() * e.length | 0]] = Math.random() < .9 ? 2 : 4 };
    const draw = () => {
      el.querySelector('#b2').innerHTML = g.map(v => `<div style="background:${v ? cols[v] || '#2bff88' : ''};color:${v >= 2048 ? '#06120c' : ''}">${v || ''}</div>`).join('');
      el.querySelector('#s2').textContent = score; el.querySelector('#t2').textContent = Math.max(...g);
    };
    const reset = () => { g = Array(16).fill(0); score = 0; over = false; add(); add(); draw(); el.querySelector('#st2').textContent = 'Use arrow keys or swipe.' };
    const line = a => { a = a.filter(Boolean); for (let i = 0; i < a.length - 1; i++) if (a[i] == a[i + 1]) { a[i] *= 2; score += a[i]; a.splice(i + 1, 1) } while (a.length < 4) a.push(0); return a };
    const move = d => {
      if (over) return; const old = g.join();
      for (let k = 0; k < 4; k++) {
        const idx = [0, 1, 2, 3].map(i => d == 'L' ? k * 4 + i : d == 'R' ? k * 4 + 3 - i : d == 'U' ? i * 4 + k : (3 - i) * 4 + k);
        line(idx.map(i => g[i])).forEach((v, i) => g[idx[i]] = v);
      }
      if (g.join() != old) { add(); draw() }
      const canMove = g.some((v, i) => !v || (i % 4 < 3 && v == g[i + 1]) || (i < 12 && v == g[i + 4]));
      if (!canMove) { over = true; save(score); el.querySelector('#st2').textContent = `No moves left! Final score ${score}.` }
      else if (g.includes(2048)) el.querySelector('#st2').textContent = 'You made 2048! Keep going.';
    };
    const K = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D' };
    const kd = e => { if (K[e.key]) { e.preventDefault(); move(K[e.key]) } };
    addEventListener('keydown', kd);
    const b = el.querySelector('#b2'); let sx, sy;
    b.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY }, { passive: true });
    b.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) + Math.abs(dy) > 24) move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'R' : 'L') : (dy > 0 ? 'D' : 'U')) });
    el.querySelector('#nw').onclick = () => { save(score); reset() };
    reset();
    return () => { save(score); removeEventListener('keydown', kd) };
  }
},
{
  id: 'ttt', name: 'Tic-Tac-Toe', icon: 'XO', bg: 'linear-gradient(135deg,#00d9ff,#6366f1)', desc: 'Beat the computer. It plays to win.',
  start(el, save) {
    el.innerHTML = `<div class="score"><div><small>Your wins</small><b id="tw">0</b></div><div><small>Draws</small><b id="td">0</b></div><div><small>Losses</small><b id="tl">0</b></div></div>
      <div class="ttt" id="tb"></div><p class="gstat" id="ts">You are X. Your move.</p><div style="text-align:center"><button class="btn" id="tn">New round</button></div>`;
    const W = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    let b, done, w = 0, d = 0, l = 0;
    const win = (s, p) => W.some(r => r.every(i => s[i] == p));
    const mm = (s, p) => { if (win(s, 'O')) return 1; if (win(s, 'X')) return -1; if (s.every(Boolean)) return 0; const sc = []; s.forEach((v, i) => { if (!v) { s[i] = p; sc.push([mm(s, p == 'O' ? 'X' : 'O'), i]); s[i] = '' } }); return p == 'O' ? Math.max(...sc.map(a => a[0])) : Math.min(...sc.map(a => a[0])) };
    const best = () => { let bs = -2, bi = -1; b.forEach((v, i) => { if (!v) { b[i] = 'O'; const s = mm(b, 'X') + Math.random() * .1; b[i] = ''; if (s > bs) { bs = s; bi = i } } }); return bi };
    const draw = () => el.querySelector('#tb').innerHTML = b.map((v, i) => `<button type="button" data-i="${i}" style="color:${v == 'X' ? '#2bff88' : '#ff3d81'}" aria-label="Cell ${i + 1}">${v}</button>`).join('');
    const end = m => { done = true; el.querySelector('#ts').textContent = m; el.querySelector('#tw').textContent = w; el.querySelector('#td').textContent = d; el.querySelector('#tl').textContent = l; save(w) };
    const reset = () => { b = Array(9).fill(''); done = false; draw(); el.querySelector('#ts').textContent = 'You are X. Your move.' };
    el.querySelector('#tb').onclick = e => {
      const c = e.target.closest('button'); if (!c || done || b[c.dataset.i]) return;
      b[c.dataset.i] = 'X'; draw();
      if (win(b, 'X')) { w++; return end('You win! 🎉') } if (b.every(Boolean)) { d++; return end("It's a draw.") }
      b[best()] = 'O'; draw();
      if (win(b, 'O')) { l++; return end('Computer wins. Try again!') } if (b.every(Boolean)) { d++; return end("It's a draw.") }
    };
    el.querySelector('#tn').onclick = reset; reset();
    return () => {};
  }
},
{
  id: 'memory', name: 'Memory Match', icon: '?', bg: 'linear-gradient(135deg,#ff3d81,#a855f7)', desc: 'Flip cards and find all the pairs fast.',
  start(el, save) {
    el.innerHTML = `<div class="score"><div><small>Moves</small><b id="mv">0</b></div><div><small>Pairs</small><b id="mp">0/8</b></div><div><small>Time</small><b id="mt">0s</b></div></div>
      <div class="mem" id="mb"></div><p class="gstat" id="ms">Find all 8 pairs.</p><div style="text-align:center"><button class="btn" id="mn">New game</button></div>`;
    let cards, open, moves, pairs, lock, t, sec;
    const reset = () => {
      const s = ['A', 'K', 'Q', 'J', '7', '★', '♦', '♣']; cards = [...s, ...s].sort(() => Math.random() - .5);
      open = []; moves = 0; pairs = 0; lock = false; sec = 0; clearInterval(t); t = null;
      el.querySelector('#mb').innerHTML = cards.map((v, i) => `<button type="button" data-i="${i}" aria-label="Card">${v}</button>`).join('');
      upd(); el.querySelector('#ms').textContent = 'Find all 8 pairs.';
    };
    const upd = () => { el.querySelector('#mv').textContent = moves; el.querySelector('#mp').textContent = pairs + '/8'; el.querySelector('#mt').textContent = sec + 's' };
    el.querySelector('#mb').onclick = e => {
      const c = e.target.closest('button'); if (!c || lock || c.classList.contains('up') || c.classList.contains('ok')) return;
      if (!t) t = setInterval(() => { sec++; upd() }, 1000);
      c.classList.add('up'); open.push(c);
      if (open.length == 2) {
        moves++; const [a, b] = open;
        if (cards[a.dataset.i] == cards[b.dataset.i]) { a.className = b.className = 'ok'; open = []; pairs++; if (pairs == 8) { clearInterval(t); const sc = Math.max(10, 200 - moves * 5 - sec); save(sc); el.querySelector('#ms').textContent = `Solved in ${moves} moves and ${sec}s! Score ${sc}.` } }
        else { lock = true; setTimeout(() => { a.classList.remove('up'); b.classList.remove('up'); open = []; lock = false }, 700) }
        upd();
      }
    };
    el.querySelector('#mn').onclick = reset; reset();
    return () => clearInterval(t);
  }
}];
