const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
const root = document.documentElement, pt = root.lang.startsWith('pt');
// First visit only: Portuguese browsers go to the Portuguese home page. A choice made by hand always wins.
if (root.dataset.page === 'home-en' && !store.get('lang') && navigator.language?.toLowerCase().startsWith('pt')) location.replace('pt/index.html' + location.hash);

addEventListener('DOMContentLoaded', () => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = s => document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms));
  $('[data-lang]').onclick = e => store.set('lang', e.currentTarget.dataset.lang);
  const clock = $('#clock'), tick = () => { clock.textContent = new Intl.DateTimeFormat(root.lang, { hour: 'numeric', minute: '2-digit', timeZone: 'Europe/Lisbon' }).format(new Date()); };
  tick(); clock.parentElement.hidden = false; setInterval(tick, 10000);
  const copy = $('#copy'), label = copy.textContent, mail = 'pedromiguel.b.alves@gmail.com';
  copy.onclick = async () => { try { await navigator.clipboard.writeText(mail); copy.textContent = pt ? 'Copiado' : 'Copied'; } catch { copy.textContent = mail; } setTimeout(() => { copy.textContent = label; }, 2500); };

  // Menu shows where you are.
  const links = [...document.querySelectorAll('.links a')], spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50%' });
  if (root.dataset.page.startsWith('home')) document.querySelectorAll('.hero,section,footer').forEach(x => spy.observe(x));

  const stack = $('#stack');
  const runApps = () => { // Someone opens an app in the drawing, while it is on screen.
    const apps = [...document.querySelectorAll('.apps i')]; let timer;
    if (apps.length && !calm) new IntersectionObserver(([e]) => { clearInterval(timer); if (e.isIntersecting) timer = setInterval(() => { const a = apps[Math.floor(Math.random() * apps.length)]; a.classList.add('on'); setTimeout(() => a.classList.remove('on'), 900); }, 380); }).observe($('.apps'));
  };
  runApps();
  if (!stack) return;

  // Projects: the picture follows the row under the pointer or the keyboard.
  const rows = [...document.querySelectorAll('#list > li')], q = $('.q'), text = q.textContent, steps = [...document.querySelectorAll('.say li,.saved')]; let turn = 0;
  const type = async () => {
    const me = ++turn, live = () => me === turn;
    steps.forEach(x => { x.style.opacity = 0; }); q.textContent = '';
    for (let i = 1; i <= text.length && live(); i++) { q.textContent = text.slice(0, i); await wait(24); }
    for (const x of steps) { await wait(240); if (live()) x.style.opacity = ''; }
  };
  const show = r => { if (r.classList.contains('on')) return; rows.forEach(x => x.classList.toggle('on', x === r)); if (!calm && r.querySelector('.say')) type(); };
  rows.forEach(r => { r.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(r); }); r.addEventListener('focusin', () => show(r)); });

  // The stack opens on load and leans with the pointer. Save sends a request down to the database and back.
  const scene = stack.querySelector('.scene'), save = $('#save'), pulse = stack.querySelector('.pulse'), lines = [...stack.querySelectorAll('pre span')], label2 = save.textContent;
  let busy = false, used = false, seen = false;
  // The dot is drawn over the scene and follows the plugs, wherever the layers are at that moment.
  const plugs = ['.db', '.srv', '.ui'].map(x => stack.querySelector(x + ' .plug'));
  const at = k => { const r = plugs[k + 1].getBoundingClientRect(), s = stack.getBoundingClientRect(); return [r.left + r.width / 2 - s.left, r.top + r.height / 2 - s.top]; };
  const hop = (from, to) => calm ? null : new Promise(done => {
    const t0 = performance.now();
    const step = now => {
      const p = Math.min(1, Math.max(0, (now - t0) / 560)), k = p < .5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2, a = at(from), b = at(to);
      pulse.style.cssText = `opacity:1;transform:translate(${a[0] + (b[0] - a[0]) * k}px,${a[1] + (b[1] - a[1]) * k}px)`;
      if (p < 1) requestAnimationFrame(step); else { pulse.style.opacity = 0; done(); }
    };
    requestAnimationFrame(step);
  });
  const lit = async i => { lines.forEach((x, n) => x.classList.toggle('lit', n === i)); if (i != null) await wait(calm ? 0 : 300); };
  const send = async () => {
    if (busy) return; busy = true;
    save.classList.add('press'); scene.classList.add('fresh', 'trip'); save.textContent = label2; await wait(170); save.classList.remove('press');
    await hop(1, 0); await lit(0); await lit(1); await lit(2); await hop(0, -1);
    scene.classList.remove('fresh'); scene.classList.add('hold'); await wait(330);
    await hop(-1, 0); await lit(3); await lit(null); await hop(0, 1);
    scene.classList.remove('hold', 'trip'); save.textContent = save.dataset.saved; await wait(1500); save.textContent = label2; busy = false;
  };
  save.onclick = () => { used = true; send(); };
  if (calm) return;
  scene.classList.add('in');
  if (matchMedia('(hover: hover)').matches) $('.hero').addEventListener('pointermove', e => { stack.style.setProperty('--rz', (-40 + (e.clientX / innerWidth - .5) * 26).toFixed(1) + 'deg'); stack.style.setProperty('--rx', (55 - (e.clientY / innerHeight - .5) * 14).toFixed(1) + 'deg'); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: .4 }).observe(stack);
  // It plays by itself until the visitor presses the button.
  setTimeout(send, 2100); setInterval(() => { if (seen && !used && !document.hidden) send(); }, 7000);
});
