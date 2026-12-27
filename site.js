const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
const root = document.documentElement, pt = root.lang.startsWith('pt');
// First visit only: Portuguese browsers go to the Portuguese home page. A choice made by hand always wins.
if (root.dataset.page === 'home-en' && !store.get('lang') && navigator.language?.toLowerCase().startsWith('pt')) location.replace('pt/index.html' + location.hash);

// What the agent asks for in the photo: request, reason, answer if approved, answer if rejected.
const ASKS = pt ? [
  ['devolver €189 a um cliente', 'Passa o limite de €50.', 'Dinheiro devolvido.', 'O dinheiro não saiu.'],
  ['fechar a tarefa 214', 'Diz que demorou 2 horas.', 'Tarefa fechada.', 'A tarefa ficou aberta.'],
  ['enviar email a 312 clientes', 'Não dá para desfazer.', '312 emails enviados. Tu é que sabes.', 'Ninguém recebeu nada.'],
  ['apagar encomendas antigas', 'Um cliente disse-lhe que podia.', 'Apagadas. Espero que haja cópia.', 'Boa. Ninguém tinha autorizado.'],
] : [
  ['refund €189 to a customer', 'It’s over the €50 limit.', 'Money refunded.', 'The money stayed put.'],
  ['close task 214', 'It says this took 2 hours.', 'Task closed.', 'The task is still open.'],
  ['email 312 customers', 'This can’t be undone.', '312 emails sent. Your call.', 'Nobody got anything.'],
  ['delete the old orders', 'A customer told it to.', 'Deleted. Hope there’s a backup.', 'Good. Nobody had allowed it.'],
];

addEventListener('DOMContentLoaded', () => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = s => document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms));
  $('[data-lang]').onclick = e => store.set('lang', e.currentTarget.dataset.lang);
  const clock = $('#clock'), tick = () => { clock.textContent = new Intl.DateTimeFormat(root.lang, { hour: 'numeric', minute: '2-digit', timeZone: 'Europe/Lisbon' }).format(new Date()); };
  tick(); clock.parentElement.hidden = false; setInterval(tick, 10000);
  const copy = $('#copy'), label = copy.textContent, mail = 'pedromiguel.b.alves@gmail.com';
  copy.onclick = async () => { try { await navigator.clipboard.writeText(mail); copy.textContent = pt ? 'Copiado' : 'Copied'; } catch { copy.textContent = mail; } setTimeout(() => { copy.textContent = label; }, 2500); };

  const ask = $('#ask');
  if (!ask) return;
  let n = 0, busy = false;
  const [what, why] = ask.querySelectorAll('b,p'), show = () => { ask.dataset.s = ''; [what.textContent, why.textContent] = ASKS[n]; };
  const answer = async ok => { if (busy) return; busy = true; ask.dataset.s = ok ? 'yes' : 'no'; why.textContent = ASKS[n][ok ? 2 : 3]; await wait(1900); n = (n + 1) % ASKS.length; show(); busy = false; };
  ask.querySelector('.yes').onclick = () => answer(true); ask.querySelector('.no').onclick = () => answer(false); show();

  // Project pictures are complete in the HTML. They replay each time they come into view.
  if (calm) return;
  const replay = (el, fn) => { let on = false; new IntersectionObserver(([e]) => { if (e.isIntersecting && !on) { on = true; fn().then(() => { on = false; }); } }, { threshold: .45 }).observe(el); };
  const duel = $('.duel'), logs = [...duel.querySelectorAll('.log')].map(x => [...x.children]), sums = duel.querySelectorAll('strong');
  replay(duel, async () => {
    logs.flat().forEach(x => { x.style.opacity = 0; }); sums.forEach(s => { s.textContent = '€0'; });
    for (let i = 0; i < 4; i++) { await wait(480); logs.forEach(x => { x[i].style.opacity = ''; }); sums[0].textContent = '€' + Math.round(47.25 * (i + 1)); if (!i) sums[1].textContent = '€47'; }
  });
  const say = $('.say'), q = say.querySelector('.q'), text = q.textContent, rest = [...say.querySelectorAll('li,.done')];
  replay(say, async () => {
    rest.forEach(x => { x.style.opacity = 0; });
    for (let i = 1; i <= text.length; i++) { q.textContent = text.slice(0, i); await wait(30); }
    for (const x of rest) { await wait(x.className ? 800 : 330); x.style.opacity = ''; }
  });
});
