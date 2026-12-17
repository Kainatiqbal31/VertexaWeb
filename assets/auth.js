// Vertexa accounts: stored in this browser (demo project, no server needed)
const VX = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('vx_' + k)) ?? d } catch (e) { return d } },
  set(k, v) { try { localStorage.setItem('vx_' + k, JSON.stringify(v)) } catch (e) {} },
  async hash(s) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('vertexa:' + s));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  },
  user() { const e = VX.get('session'); return e ? (VX.get('users', {})[e] || null) : null },
  save(u) { const all = VX.get('users', {}); all[u.email] = u; VX.set('users', all) },
  async signup(name, email, pass) {
    email = email.trim().toLowerCase();
    if (name.trim().length < 2) return 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email.';
    if (pass.length < 6) return 'Password must be at least 6 characters.';
    const all = VX.get('users', {});
    if (all[email]) return 'An account with this email already exists. Please log in.';
    VX.save({ name: name.trim(), email, pass: await VX.hash(pass), joined: Date.now(), watched: 0, avatar: '', fav: '' });
    VX.set('session', email); return '';
  },
  async login(email, pass) {
    email = email.trim().toLowerCase();
    const u = VX.get('users', {})[email];
    if (!u) return 'No account found with this email. Please sign up first.';
    if (u.pass !== await VX.hash(pass)) return 'Incorrect password. Please try again.';
    VX.set('session', email); return '';
  },
  guest() {
    const email = 'guest@vertexa.gg';
    if (!VX.get('users', {})[email]) VX.save({ name: 'Guest Player', email, pass: '', joined: Date.now(), watched: 0, avatar: '', fav: '' });
    VX.set('session', email);
  },
  logout() { localStorage.removeItem('vx_session'); location.href = 'index.html' }
};
