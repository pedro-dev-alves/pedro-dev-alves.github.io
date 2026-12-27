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

  const face = $('#face');
  if (!face || calm) return;
  // The sheets behind the photo lean away from the pointer.
  if (matchMedia('(hover: hover)').matches) $('.hero').addEventListener('pointermove', e => { const b = face.getBoundingClientRect(); face.style.setProperty('--x', Math.max(-1, Math.min(.2, (b.left + b.width / 2 - e.clientX) / innerWidth * 1.6)).toFixed(3)); face.style.setProperty('--y', ((b.top + b.height / 2 - e.clientY) / innerHeight).toFixed(3)); });

  // Project pictures are complete in the HTML. They replay each time they come into view.
  const replay = (el, fn) => { let on = false; new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; fn().then(() => { on = false; }); } }, { threshold: .45 }).observe(el); };
  const duel = $('.duel'), logs = [...duel.querySelectorAll('.log')].map(x => [...x.children]), sums = duel.querySelectorAll('strong');
  replay(duel, async () => {
    logs.flat().forEach(x => { x.style.opacity = 0; }); sums.forEach(s => { s.textContent = '€0'; });
    for (let i = 0; i < 4; i++) { await wait(480); logs.forEach(x => { x[i].style.opacity = ''; }); sums[0].textContent = '€' + Math.round(47.25 * (i + 1)); if (!i) sums[1].textContent = '€47'; }
  });
  const time = $('.time'), short = time.querySelector('.s');
  replay(time, async () => { short.style.cssText = 'transition:none;width:100%'; await wait(700); short.style.cssText = ''; await wait(1500); });
  const pins = document.querySelectorAll('.pin');
  replay($('.pins'), async () => { pins.forEach(p => p.classList.add('off')); for (const p of pins) { await wait(650); p.classList.remove('off'); } });
  const say = $('.say'), q = say.querySelector('.q'), text = q.textContent, rest = [...say.querySelectorAll('li,.done')];
  replay(say, async () => {
    rest.forEach(x => { x.style.opacity = 0; });
    for (let i = 1; i <= text.length; i++) { q.textContent = text.slice(0, i); await wait(30); }
    for (const x of rest) { await wait(x.className ? 800 : 330); x.style.opacity = ''; }
  });
});
