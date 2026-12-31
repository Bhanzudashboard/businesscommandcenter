/* ══ Command Centre look (shared by every page): the new look from midnight, 1 Jan 2027 IST; Light/Dark switch; Happy New Year on 1 Jan only.
   It only sets attributes on <html> and adds its own elements: no page reload, so nothing half-typed is lost. ══ */
(function () {
  const AT = Date.parse('2027-01-01T00:00:00+05:30'), END = Date.parse('2027-01-02T00:00:00+05:30');
  const H = document.documentElement, HOME = H.hasAttribute('data-home'), RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const now = () => window.__lookNow ? window.__lookNow() : Date.now();                     // __lookNow: preview only
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } } };
  const theme = () => { const t = ls.get('bcc.theme'); return t === 'light' || t === 'dark' ? t : HOME ? 'light' : 'dark'; };
  const smooth = f => document.startViewTransition && !RM && !document.hidden ? document.startViewTransition(f) : f();
  const ICON = { dark: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.7 14.6A8.8 8.8 0 0 1 9.4 3.3a.6.6 0 0 0-.8-.7 9.8 9.8 0 1 0 12.8 12.8.6.6 0 0 0-.7-.8z"/></svg>',
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg>' };
  let on = false;

  function paint() {
    const t = theme(); H.dataset.theme = t; H.dataset.look = HOME ? 'home' : 'new';
    const b = document.getElementById('lkTg'); if (b) { const to = t === 'dark' ? 'light' : 'dark'; b.innerHTML = ICON[to] + '<span>' + (to === 'light' ? 'Light' : 'Dark') + '</span>'; b.setAttribute('aria-label', 'Switch to ' + to + ' mode'); b.title = 'Switch to ' + to + ' mode'; }
    stars();
  }
  function button() {
    const nav = document.querySelector('.apptabs,.bcc-apptabs,.gnav .in'); if (!nav || document.getElementById('lkTg')) return;
    const b = document.createElement('button'); b.id = 'lkTg'; b.type = 'button'; nav.appendChild(b);
    b.onclick = () => { ls.set('bcc.theme', theme() === 'dark' ? 'light' : 'dark'); smooth(paint); };
  }
  /* a still sky, drawn once: costs nothing while people work */
  function stars() {
    if (HOME || !document.body) return; let c = document.getElementById('lkStars'); if (!c) { c = document.createElement('canvas'); c.id = 'lkStars'; c.setAttribute('aria-hidden', 'true'); document.body.prepend(c); addEventListener('resize', stars); }
    const W = c.width = innerWidth, Y = c.height = innerHeight, x = c.getContext('2d'), dark = theme() === 'dark';
    const glow = (gx, gy, r, col) => { const g = x.createRadialGradient(gx, gy, 0, gx, gy, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(124,92,255,0)'); x.fillStyle = g; x.fillRect(0, 0, W, Y); };
    glow(W * .82, -Y * .1, Y * 1.1, dark ? 'rgba(124,92,255,.22)' : 'rgba(124,92,255,.20)'); glow(W * .1, Y * 1.05, Y * .9, dark ? 'rgba(255,79,216,.09)' : 'rgba(56,189,248,.18)');
    if (dark) for (let i = 0, n = Math.round(W * Y / 5200); i < n; i++) { x.globalAlpha = .25 + Math.random() * .6; x.fillStyle = '#fff'; x.beginPath(); x.arc(Math.random() * W, Math.random() * Y, Math.random() * 1.1 + .2, 0, 6.29); x.fill(); }
  }

  /* ── Happy New Year: once per person per browser, 1 Jan only, closes itself, lets clicks through ── */
  function greet() {
    if (now() < AT || now() >= END || ls.get('bcc.ny2027') || document.hidden || document.getElementById('lkNY')) return;
    ls.set('bcc.ny2027', '1');
    const a = document.activeElement, ov = document.getElementById('overlay'), busy = (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) || !!(ov && ov.innerHTML.trim());
    const d = document.createElement('div'); d.id = 'lkNY'; d.setAttribute('role', 'status'); if (busy) d.className = 'mini';
    d.innerHTML = '<canvas aria-hidden="true"></canvas><div class="m"><h2>Happy New Year</h2><div class="y">2027</div><p>Wishing you and your family good health, happiness and your best year yet.</p><button type="button">Continue</button></div>';
    document.body.appendChild(d); void d.offsetWidth; d.classList.add('in');
    let live = true; const close = () => { if (!live) return; live = false; d.classList.remove('in'); setTimeout(() => d.remove(), 750); removeEventListener('keydown', esc); }, esc = e => { if (e.key === 'Escape') close(); };
    d.querySelector('button').onclick = close; addEventListener('keydown', esc); setTimeout(close, busy ? 9000 : 11000);
    if (!RM && !busy) fireworks(d.querySelector('canvas'), () => live);
  }
  function fireworks(c, alive) {
    const W = c.width = c.clientWidth, Y = c.height = c.clientHeight, x = c.getContext('2d'), COL = ['#7dd3fc', '#a78bfa', '#f9a8d4', '#fde68a', '#6ee7b7', '#ffffff'], P = []; let last = 0, next = 0; const k = Math.min(1, W / 900);
    const burst = () => { const wide = W > 900, side = Math.random() < .5, bx = W * (wide ? (side ? .04 + Math.random() * .2 : .76 + Math.random() * .2) : .1 + Math.random() * .8), by = Y * (wide ? .12 + Math.random() * .6 : side ? .06 + Math.random() * .12 : .82 + Math.random() * .12), col = COL[Math.random() * COL.length | 0], n = 46 + 40 * k; for (let i = 0; i < n; i++) { const a = i / n * 6.283, v = (110 + Math.random() * 150) * (.45 + .55 * k); P.push({ x: bx, y: by, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: .5 + Math.random() * .4, c: Math.random() < .2 ? '#fff' : col }); } };
    (function step(t) { if (!alive() && !P.length || !c.isConnected) return; const dt = Math.min(.04, (t - last) / 1000 || .016); last = t; if (alive() && t > next) { burst(); if (Math.random() < .4) burst(); next = t + 420 + Math.random() * 420; }
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(0, 0, W, Y); x.globalCompositeOperation = 'lighter';
      for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.l -= dt * p.d; if (p.l <= 0) { P.splice(i, 1); continue; } p.vx *= .975; p.vy = p.vy * .975 + 95 * dt; p.x += p.vx * dt; p.y += p.vy * dt; x.globalAlpha = p.l; x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, 2.1, 0, 6.29); x.fill(); }
      requestAnimationFrame(step); })(performance.now());
  }

  function start(atMidnight) {
    if (on) return; on = true; const go = () => { button(); paint(); const c = document.querySelector('.apptabs .on,.bcc-apptabs .on,.gnav [aria-current=page]'); if (c && innerWidth <= 640) c.parentNode.scrollLeft = c.offsetLeft - 24; dispatchEvent(new Event('look:on')); };
    if (atMidnight) smooth(go); else go(); greet();
  }
  function check(first) { if (now() >= AT) { if (!on) start(!first); else greet(); } }
  if (now() >= AT) { H.dataset.theme = theme(); H.dataset.look = HOME ? 'home' : 'new'; }    // before the first paint, so no flash of the old look
  const ready = () => { check(true); setInterval(() => check(false), 1000); document.addEventListener('visibilitychange', () => check(false));
    addEventListener('storage', e => { if (on && e.key === 'bcc.theme') paint(); });
    document.addEventListener('click', e => { if (!on || RM || HOME || !e.target.closest('.vtab,.ltabs button,.tabs button')) return; const v = document.getElementById('view') || document.getElementById('viewRep') || document.getElementById('app'); if (v) requestAnimationFrame(() => { v.classList.remove('lk-go'); void v.offsetWidth; v.classList.add('lk-go'); }); }); };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', ready); else ready();
  window.LOOK = { on: () => on };
})();
