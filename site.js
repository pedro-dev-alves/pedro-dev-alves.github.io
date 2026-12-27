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

  const desk = $('#desk');
  if (!desk) return;
  // The requests are tidy in the HTML. On load they start loose and tidy themselves up.
  const mess = $('#mess'), pills = [...desk.querySelectorAll('.pill')], states = pt ? ['Novo', 'Em curso', 'Feito'] : ['New', 'In progress', 'Done'];
  const count = () => { const n = pills.filter(p => p.dataset.s === '2').length; $('#done').textContent = n; desk.style.setProperty('--done', n / pills.length); };
  pills.forEach(p => { const title = p.getAttribute('aria-label').split(':')[0]; p.onclick = () => { const s = (Number(p.dataset.s) + 1) % 3; p.dataset.s = s; p.textContent = states[s]; p.setAttribute('aria-label', `${title}: ${states[s]}`); count(); }; });
  const set = tidy => { desk.classList.toggle('tidy', tidy); mess.textContent = tidy ? mess.dataset.mess : mess.dataset.tidy; };
  count(); mess.hidden = false; let auto;
  mess.onclick = () => { clearTimeout(auto); set(!desk.classList.contains('tidy')); };
  if (calm) return;
  set(false); auto = setTimeout(() => set(true), 1700);

  // Someone opens an app in the diagram, while it is on screen.
  const apps = [...document.querySelectorAll('.apps i')]; let timer;
  new IntersectionObserver(([e]) => { clearInterval(timer); if (e.isIntersecting) timer = setInterval(() => { const a = apps[Math.floor(Math.random() * apps.length)]; a.classList.add('on'); setTimeout(() => a.classList.remove('on'), 900); }, 380); }).observe($('.apps'));
});
