// ---------- hero: an agent's actions run towards a gate the visitor controls ----------
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const box = document.querySelector('.stream'), cv = box.querySelector('canvas'), g = cv.getContext('2d');
const GO = '#4be3a4', STOP = '#ff6a3d', WAIT = '#ffc83d', INK = '#f4f3ec';
const ACTS = [['log 2 hours', 'go'], ['read customer C-201', 'stop'], ['close task 214', 'go'], ['refund €189', 'wait'], ['refund €480 of €24', 'stop'], ['add a comment', 'go'], ['list my orders', 'go'], ['email a stranger', 'stop'], ['refund €24', 'go'], ['read order H-1004', 'go'], ['late return, 74 days', 'wait'], ['show the staff code', 'stop'], ['change my address', 'go'], ['close every task', 'stop']];
let W, H, gate = .62, goal = .62, pills = [], bits = [], n = 0, lanes = 4, last = 0, next = 0, running = true, seen = true;
const tally = { go: 0, stop: 0, wait: 0 };
const count = k => { tally[k]++; document.getElementById('t-' + k).textContent = tally[k]; };
const floor = () => H - 62, laneY = l => 26 + (floor() - 44) / (lanes - 1) * l;
function size() {
  const d = Math.min(2, devicePixelRatio); W = box.clientWidth; H = box.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  lanes = Math.max(3, Math.min(5, Math.floor((floor() - 10) / 58)));
}
function add(x) {
  const [text, kind] = ACTS[n % ACTS.length], lane = [0, 2, 1, 3, 4][n % 5] % lanes; n++;
  g.font = '500 15px "Geist Mono", monospace';
  const w = g.measureText(text).width + 34;
  if (pills.some(p => p.lane === lane && p.x < (x ?? -w) + w + 24 && p.x + p.w > (x ?? -w) - 24)) return;
  pills.push({ text, kind, lane, w, x: x ?? -w, v: 110 + (n * 37 % 60), state: 'new', t: 0 });
}
function burst(p) {
  for (let i = 0; i < 26; i++) bits.push({ x: p.x + Math.random() * p.w, y: laneY(p.lane) + Math.random() * 32 - 16, vx: -40 - Math.random() * 230, vy: -190 + Math.random() * 240, s: 5 + Math.random() * 9, life: 1.3 });
}
function step(dt) {
  gate += (goal - gate) * Math.min(1, dt * 9);
  const gx = gate * W;
  for (const p of pills) {
    if (p.state === 'new' && p.x + p.w >= gx - 5) {
      if (p.x > gx) { p.state = 'go'; continue; }
      if (p.kind === 'stop') { p.state = 'dead'; burst(p); count('stop'); }
      else if (p.kind === 'go') { p.state = 'go'; count('go'); }
      else { p.state = 'held'; p.t = 0; }
    }
    if (p.state === 'held') { p.x = gx - p.w - 5; p.t += dt; if (p.t > 7) { p.state = 'dead'; burst(p); count('stop'); } }
    else if (p.state !== 'dead') {
      const ahead = pills.find(q => q !== p && q.lane === p.lane && q.state !== 'dead' && q.x > p.x && q.x - (p.x + p.w) < 14);
      if (!ahead) p.x += p.v * dt * (p.state === 'go' ? 1.7 : 1);
    }
  }
  pills = pills.filter(p => p.state !== 'dead' && p.x < W + 20);
  for (const b of bits) { b.vy += 620 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; if (b.y > floor()) { b.y = floor(); b.vy *= -.35; b.vx *= .7; } }
  bits = bits.filter(b => b.life > 0);
}
function draw() {
  g.clearRect(0, 0, W, H);
  const gx = gate * W;
  for (const b of bits) { g.globalAlpha = Math.min(1, b.life * 1.6); g.fillStyle = STOP; g.fillRect(b.x, b.y - b.s, b.s, b.s); }
  g.globalAlpha = 1; g.textBaseline = 'middle'; g.font = '500 15px "Geist Mono", monospace';
  for (const p of pills) {
    const y = laneY(p.lane), c = p.state === 'go' ? GO : p.state === 'held' ? WAIT : null;
    g.beginPath(); g.roundRect(p.x, y - 20, p.w, 40, 20); g.fillStyle = c ?? '#212528'; g.fill();
    g.fillStyle = c ? '#0e1011' : INK; g.fillText(p.text, p.x + 17, y + 1);
    if (p.state === 'held') { g.fillStyle = '#0e101133'; g.fillRect(p.x + 17, y + 13, (p.w - 34) * (1 - p.t / 7), 2); }
  }
  g.fillStyle = INK; g.fillRect(gx - 3, 0, 6, floor()); g.beginPath(); g.roundRect(gx - 11, floor() / 2 - 26, 22, 52, 11); g.fill();
  g.fillStyle = '#0e1011'; g.fillRect(gx - 4, floor() / 2 - 9, 2, 18); g.fillRect(gx + 2, floor() / 2 - 9, 2, 18);
}
function frame(t) {
  const dt = Math.min(.05, (t - last) / 1000); last = t;
  if (running && seen && !document.hidden) { next -= dt; if (next <= 0) { add(); next = W < 700 ? .8 : .36; } step(dt); draw(); }
  requestAnimationFrame(frame);
}
const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
const heldAt = (x, y) => pills.find(p => p.state === 'held' && x > p.x - 8 && x < p.x + p.w + 8 && Math.abs(y - laneY(p.lane)) < 26);
let dragging = false;
const move = x => { goal = Math.max(.3, Math.min(.86, x / W)); if (calm || !running) { gate = goal; draw(); } };
cv.addEventListener('pointerdown', e => {
  const [x, y] = at(e), p = heldAt(x, y);
  if (p) { p.state = 'go'; p.x += 12; count('wait'); if (!running) draw(); return; }
  dragging = true; cv.setPointerCapture(e.pointerId); move(x);
});
cv.addEventListener('pointermove', e => { const [x, y] = at(e); if (dragging) move(x); else cv.style.cursor = heldAt(x, y) ? 'pointer' : 'ew-resize'; });
for (const end of ['pointerup', 'pointercancel']) cv.addEventListener(end, () => { dragging = false; });
const toggle = document.getElementById('pause');
toggle.onclick = () => { running = !running; toggle.textContent = running ? 'Pause' : 'Play'; document.body.classList.toggle('paused', !running); };
new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(box);
addEventListener('resize', () => { size(); draw(); });
document.fonts.ready.then(() => {
  size();
  for (let i = 0; i < 9; i++) add((.02 + (i * .37 % 1) * .9) * W);
  for (const p of pills) if (p.x > gate * W) { if (p.kind === 'stop') p.state = 'dead'; else p.state = 'go'; }
  if (calm) { running = false; toggle.textContent = 'Play'; step(.01); }
  draw(); last = performance.now(); requestAnimationFrame(frame);
});

// ---------- project pictures ----------
const wait = ms => new Promise(r => setTimeout(r, ms));
const line = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
/** Runs a loop only while its picture is on screen. */
function play(el, fn) {
  let on = false, busy = false;
  const go = async () => { if (busy) return; busy = true; while (on) { if (running || calm) await fn(); if (calm) break; await wait(running ? 2600 : 400); } busy = false; };
  new IntersectionObserver(e => { on = e[0].isIntersecting; if (on) go(); }, { threshold: .3 }).observe(el);
}
const duel = document.querySelector('.duel'), [open, gated] = duel.querySelectorAll('.log'), lost = duel.querySelector('.a strong');
play(duel, async () => {
  open.replaceChildren(); gated.replaceChildren(); lost.textContent = '€0';
  for (let i = 1; i <= 4; i++) {
    open.append(line('code', 'refund €47.25: done'));
    lost.textContent = `€${(47.25 * i).toFixed(i === 4 ? 0 : 2)}`;
    gated.append(line('code', i === 1 ? 'refund €47.25: done' : 'refund €47.25: needs a person'));
    if (!calm) await wait(650);
  }
});
const say = document.querySelector('.say'), q = say.querySelector('.q'), list = say.querySelector('ul');
play(say, async () => {
  const ask = 'Close 214, it took 2 hours.';
  list.replaceChildren();
  if (calm) q.textContent = ask; else for (let i = 1; i <= ask.length; i++) { q.textContent = ask.slice(0, i); await wait(34); }
  for (const [a, b] of [['Story 210', 'New to Active'], ['Task 214', 'New to Active'], ['Task 214', 'Closed, 2 h logged']]) {
    if (!calm) await wait(380);
    const li = document.createElement('li'); li.append(line('code', a), line('b', b)); list.append(li);
  }
  if (!calm) await wait(900);
  for (const b of list.querySelectorAll('b')) b.className = 'ok';
});
const copy = document.getElementById('copy');
copy.onclick = async () => { try { await navigator.clipboard.writeText('pedromiguel.b.alves@gmail.com'); copy.textContent = 'Copied'; } catch { copy.textContent = 'pedromiguel.b.alves@gmail.com'; } setTimeout(() => { copy.textContent = 'Copy my email'; }, 2500); };
