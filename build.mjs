// node build.mjs   writes the English pages here and the Portuguese ones in pt/
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const icons = JSON.parse(readFileSync('icons.json', 'utf8'));
const LIGHT = { 'Next.js': '#f4f3ec', PostgreSQL: '#7d9bf5', SQLite: '#5aa7c9', '.NET': '#9d86f0', GitHub: 'currentColor', Vitest: '#c9e63a' };
const icon = n => `<svg viewBox="0 0 24 24" fill="${LIGHT[n] ?? icons[n].color}" aria-hidden="true"><path d="${icons[n].path}"/></svg>`;
const MAIL = 'pedromiguel.b.alves@gmail.com', HUB = 'https://github.com/pedro-dev-alves', SITE = 'https://pedro-dev-alves.github.io/', FOOL = SITE + 'fool-the-agent/';

const T = {
  en: {
    up: '', title: 'Pedro Alves, full-stack developer', desc: 'Full-stack developer from Leiria, Portugal. I built a platform that more than 200 people use, and I make AI that asks before it acts.',
    skip: 'Skip to content', nav: ['Projects', 'Experience', 'About'], contact: 'Contact',
    h1: [['Full-stack', 'y'], ['developer.'], ['I build AI that'], ['asks first.', 'g']],
    intro: 'I’m Pedro, from Leiria, Portugal. More than 200 people work every day on the platform I built at my company. Now I’m doing the same with AI, with limits it can’t talk its way around.',
    see: 'See my projects', alt: 'Pedro Alves, smiling, in a dark green hoodie', ask: 'An agent wants to', yes: 'Approve', no: 'Reject',
    work: 'Projects',
    fool: ['You play an AI agent that has already been tricked, and you try to rob a lamp shop. Every move runs twice, with my checks and without them.', 'attacks work without the checks', 'work with them', 'Play it', 'Code', 'Refunded without checks', 'Refunded with checks'],
    az: ['I got tired of updating Azure DevOps by hand. Now I write one sentence, Azurito shows me everything it would change, and nothing is written until I confirm.', 'Try the demo', 'How it works', 'Close 214, it took 2 hours.', ['Story 210', 'New → Active'], ['Task 214', 'New → Active'], ['Task 214', 'Closed, 2 h'], 'Confirmed'],
    plat: ['Company platform', 'people use it', 'apps, most built by me', 'All the company’s internal apps in one place, built from scratch. It has Microsoft sign-in, a separate login for people outside, and links to the ERP and other APIs. It’s private, so I can’t show it here.', 'Some jobs used to take', 'days', 'Now they take', 'under 1 hour'],
    prop: ['Client proposal manager', 'It finds local businesses with weak websites, tests each one with Playwright and Lighthouse, and scores it. The client gets a private page with the new design and can comment on any part of it.', 'Your bakery', 'Fresh bread every morning', 'See the menu', 'Can this be bigger?', 'Love this photo'],
    exp: 'Experience', jobs: [['Since April 2025', 'Software developer', 'Internal platform, from the database to the interface'], ['Dec 2024 to Mar 2025', '.NET full-stack developer', 'Carfi Plastics'], ['2021 to 2024', 'BSc in Computer Engineering', 'Instituto Politécnico de Leiria'], ['Feb to Dec 2020', 'Software engineering intern', 'Anhpis']],
    kits: ['At work', 'In my own projects', 'Where I started'], kit: 'Tools',
    about: 'About', me: ['I started with C# and .NET, and these days I write mostly TypeScript. I like taking something slow and annoying and turning it into something people are glad to use.', 'With AI, I care most about what happens after the model answers: what it’s allowed to do, how that gets checked, and who has the last word. I speak Portuguese and English (C1).'],
    end: 'Want to talk about any of this?', mail: 'Send me an email', copy: 'Copy address', now: 'In Leiria it’s', made: 'I built this site with help from Claude Code.', src: 'See the code',
  },
  pt: {
    up: '../', title: 'Pedro Alves, programador full-stack', desc: 'Programador full-stack em Leiria. Fiz uma plataforma que mais de 200 pessoas usam, e faço IA que pergunta antes de agir.',
    skip: 'Saltar para o conteúdo', nav: ['Projetos', 'Experiência', 'Sobre mim'], contact: 'Contacto',
    h1: [['Programador'], ['full-stack.', 'y'], ['Faço IA que'], ['pergunta primeiro.', 'g']],
    intro: 'Sou o Pedro, de Leiria. Mais de 200 pessoas trabalham todos os dias na plataforma que fiz na minha empresa. Agora faço o mesmo com IA, com limites que ela não consegue contornar com conversa.',
    see: 'Ver os projetos', alt: 'Pedro Alves, a sorrir, com uma camisola verde-escura', ask: 'Um agente quer', yes: 'Aprovar', no: 'Recusar',
    work: 'Projetos',
    fool: ['És um agente de IA que já foi enganado e tentas roubar uma loja de candeeiros. Cada jogada corre duas vezes, com as minhas verificações e sem elas.', 'ataques resultam sem as verificações', 'resultam com elas', 'Jogar (em inglês)', 'Código', 'Devolvido sem verificações', 'Devolvido com verificações'],
    az: ['Fartei-me de atualizar o Azure DevOps à mão. Agora escrevo uma frase, o Azurito mostra-me tudo o que ia mudar, e nada fica escrito sem eu confirmar.', 'Experimentar', 'Como funciona', 'Fecha a 214, demorou 2 horas.', ['Story 210', 'New → Active'], ['Task 214', 'New → Active'], ['Task 214', 'Closed, 2 h'], 'Confirmado'],
    plat: ['Plataforma da empresa', 'pessoas usam-na', 'aplicações, quase todas minhas', 'Todas as aplicações internas da empresa num só sítio, feito de raiz. Tem entrada com a conta Microsoft, login próprio para quem é de fora e ligação ao ERP e a outras APIs. É privada, por isso não a posso mostrar aqui.', 'Há trabalhos que demoravam', 'dias', 'Agora demoram', 'menos de 1 hora'],
    prop: ['Gestor de propostas', 'Encontra negócios locais com sites fracos, testa cada um com Playwright e Lighthouse e dá-lhe uma nota. O cliente recebe uma página privada com o novo design e pode comentar qualquer parte.', 'A tua padaria', 'Pão fresco todas as manhãs', 'Ver a ementa', 'Dá para ser maior?', 'Adoro esta foto'],
    exp: 'Experiência', jobs: [['Desde abril de 2025', 'Programador informático', 'Plataforma interna, da base de dados à interface'], ['Dez. 2024 a mar. 2025', 'Programador full-stack .NET', 'Carfi Plastics'], ['2021 a 2024', 'Licenciatura em Engenharia Informática', 'Instituto Politécnico de Leiria'], ['Fev. a dez. 2020', 'Estágio em engenharia de software', 'Anhpis']],
    kits: ['No trabalho', 'Nos meus projetos', 'Por onde comecei'], kit: 'Ferramentas',
    about: 'Sobre mim', me: ['Comecei com C# e .NET, e hoje escrevo quase tudo em TypeScript. Gosto de pegar numa coisa lenta e chata e transformá-la em algo que as pessoas usam com gosto.', 'Na IA, o que mais me interessa é o que acontece depois de o modelo responder: o que pode fazer, como isso é verificado e quem tem a última palavra. Falo português e inglês (C1).'],
    end: 'Queres falar sobre alguma destas coisas?', mail: 'Enviar email', copy: 'Copiar endereço', now: 'Em Leiria são', made: 'Fiz este site com a ajuda do Claude Code.', src: 'Ver o código',
  },
};

const CASE = {
  en: { title: 'Azurito, an assistant for Azure DevOps', back: 'Back to the home page', lead: 'I write what I did in one sentence. Azurito works out what has to change in Azure DevOps, shows me the list, and does nothing until I confirm.',
    demo: ['Try it', 'This demo follows a script and uses made-up data. No AI is called.', 'Start over', 'Ask for something', 'Check the proposal', 'Board'],
    body: `<div class="block"><h2>Why I made it</h2><p>My company tracks its work in Azure DevOps. Closing one task properly can mean changing its state twice, logging the hours and updating the story above it. I made Azurito for myself, so I could say what happened and skip the rest.</p><p>It writes to the team’s real board, though, and a language model will get things wrong sometimes. Most of the work went into making those mistakes harmless.</p></div>
<div class="block"><h2>What happens to a request</h2><ol><li>I write it. The server adds what the model needs to know, like the current sprint and the tasks I mention.</li><li>The model answers in JSON. It has no tools and can’t reach Azure DevOps.</li><li>The server checks the answer against the team’s rules and builds the list of steps. If something fails, the model is told why and tries again, a limited number of times.</li><li>I read the steps and confirm or discard them.</li><li>The server runs the steps it saved. The browser only sends a token, never the changes.</li></ol><p style="margin-top:16px">This is the model’s answer to “close 214, it took 2 hours”. The field names are in Portuguese, like the rest of the app.</p><pre tabindex="0" aria-label="The model’s answer in JSON">{
  "resposta": "I can close 214 with 2 hours logged.",
  "pedidos": [
    { "acao": "estado", "id": 214, "para": "Closed", "horas": 2 }
  ]
}</pre></div>
<div class="block"><h2>Choices I’d make again</h2><h3>The rules are in the code</h3><p>The model asks for “Closed”. The server knows a task can’t go from New straight to Closed, so it adds the step in between and activates the story. Those rules have tests, and they apply even when the model forgets them.</p><h3>Each proposal works once</h3><p>It expires after ten minutes. If a colleague changed the task in the meantime, the write fails instead of undoing their work.</p><h3>A failed write isn’t repeated</h3><p>Reading twice does no harm, but writing twice can create duplicates. If something fails halfway, Azurito stops and tells me what was already done.</p><h3>Tickets are only text</h3><p>A support ticket can say anything, including “ignore your rules”. The model is told not to obey it. If it did anyway, all I’d get is a proposal to say no to.</p></div>
<div class="block"><h2>What it still needs</h2><p>I don’t know yet how often it understands me. The tests cover the rules, not the model. Next I want a fixed set of requests with the right answers, so I can compare models.</p><p>It also runs only on my computer, for one person. A team would need real logins and permissions first.</p></div>` },
  pt: { title: 'Azurito, um assistente para o Azure DevOps', back: 'Voltar ao início', lead: 'Escrevo numa frase o que fiz. O Azurito descobre o que tem de mudar no Azure DevOps, mostra-me a lista e não faz nada até eu confirmar.',
    demo: ['Experimenta', 'Esta demo segue um guião e usa dados inventados. Não chama nenhuma IA.', 'Recomeçar', 'Faz um pedido', 'Vê a proposta', 'Quadro'],
    body: `<div class="block"><h2>Porque o fiz</h2><p>A minha empresa regista o trabalho no Azure DevOps. Fechar bem uma tarefa pode obrigar a mudar o estado duas vezes, registar as horas e atualizar a história acima dela. Fiz o Azurito para mim, para dizer o que aconteceu e saltar o resto.</p><p>Só que ele escreve no quadro verdadeiro da equipa, e um modelo de linguagem às vezes engana-se. A maior parte do trabalho foi garantir que esses erros não fazem mal a ninguém.</p></div>
<div class="block"><h2>O que acontece a um pedido</h2><ol><li>Eu escrevo-o. O servidor junta o que o modelo precisa de saber, como o sprint atual e as tarefas que menciono.</li><li>O modelo responde em JSON. Não tem ferramentas nem chega ao Azure DevOps.</li><li>O servidor compara a resposta com as regras da equipa e monta a lista de passos. Se algo falhar, diz ao modelo porquê e ele tenta outra vez, um número limitado de vezes.</li><li>Eu leio os passos e confirmo ou descarto.</li><li>O servidor executa os passos que guardou. O browser só envia um código, nunca as alterações.</li></ol><p style="margin-top:16px">Esta é a resposta do modelo a “fecha a 214, demorou 2 horas”.</p><pre tabindex="0" aria-label="Resposta do modelo em JSON">{
  "resposta": "Posso fechar a 214 com 2 horas registadas.",
  "pedidos": [
    { "acao": "estado", "id": 214, "para": "Closed", "horas": 2 }
  ]
}</pre></div>
<div class="block"><h2>Escolhas que voltava a fazer</h2><h3>As regras estão no código</h3><p>O modelo pede “Closed”. O servidor sabe que uma tarefa não pode passar de New diretamente para Closed, por isso junta o passo do meio e ativa a história. Essas regras têm testes e aplicam-se mesmo quando o modelo se esquece delas.</p><h3>Cada proposta só serve uma vez</h3><p>Expira ao fim de dez minutos. Se um colega mexeu na tarefa entretanto, a escrita falha em vez de lhe desfazer o trabalho.</p><h3>Uma escrita que falha não se repete</h3><p>Ler duas vezes não faz mal, mas escrever duas vezes pode criar duplicados. Se algo falhar a meio, o Azurito para e diz-me o que já ficou feito.</p><h3>Os tickets são só texto</h3><p>Um ticket de suporte pode dizer qualquer coisa, incluindo “ignora as tuas regras”. O modelo tem indicação para não obedecer. Se obedecesse, eu só recebia uma proposta para recusar.</p></div>
<div class="block"><h2>O que ainda lhe falta</h2><p>Ainda não sei com que frequência ele me percebe. Os testes cobrem as regras, não o modelo. A seguir quero ter um conjunto fixo de pedidos com as respostas certas, para comparar modelos.</p><p>Também só corre no meu computador, para uma pessoa. Para uma equipa, precisava primeiro de logins e permissões a sério.</p></div>` },
};

const head = (l, page, title, desc) => { const t = T[l], f = page === 'home' ? 'index.html' : 'azurito.html', url = x => SITE + (x === 'pt' ? 'pt/' : '') + (page === 'home' ? '' : f), to = h => (page === 'home' ? '' : 'index.html') + h; return `<!DOCTYPE html>
<html lang="${l === 'pt' ? 'pt-PT' : 'en'}" data-page="${page}-${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${SITE}share.png">
<meta name="theme-color" content="#0e1011">
<link rel="alternate" hreflang="en" href="${url('en')}"><link rel="alternate" hreflang="pt" href="${url('pt')}"><link rel="canonical" href="${url(l)}">
<link rel="icon" href="${t.up}favicon.svg">
<link rel="preload" href="${t.up}fonts/Schibsted.woff2" as="font" type="font/woff2" crossorigin>
<script src="${t.up}site.js"></script>
<link rel="stylesheet" href="${t.up}style.css">
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="nav"><a class="me" href="${page === 'home' ? '#main' : 'index.html'}"><img src="${t.up}img/pedro.jpg" alt="" width="34" height="34"><span>Pedro Alves</span></a><nav class="links" aria-label="Menu">${['#work', '#experience', '#about'].map((h, i) => `<a href="${to(h)}">${t.nav[i]}</a>`).join('')}</nav><div class="right"><div class="lang">${['pt', 'en'].map(x => x === l ? `<span aria-current="true">${x.toUpperCase()}</span>` : `<a href="${l === 'pt' ? '../' : 'pt/'}${f}" lang="${x}" hreflang="${x}" data-lang="${x}" aria-label="${x === 'pt' ? 'Português' : 'English'}">${x.toUpperCase()}</a>`).join('')}</div><a class="btn" href="#contact">${t.contact}</a></div></header>
<main id="main">`; };
const foot = l => { const t = T[l]; return `</main>
<footer class="end" id="contact"><div class="row"><h2>${t.end}</h2><div class="acts"><a class="btn" href="mailto:${MAIL}">${t.mail}</a><button class="btn line" id="copy" type="button">${t.copy}</button><a class="btn line" href="${HUB}">${icon('GitHub')}GitHub</a></div></div><p class="fine"><span hidden>${t.now} <span id="clock"></span>.</span> ${t.made} <a href="${HUB}/pedro-dev-alves.github.io">${t.src}</a></p><div class="word" aria-hidden="true">Pedro Alves</div></footer>
`; };
const tools = names => names.map(n => `<li>${icons[n] ? icon(n) : ''}${n}</li>`).join('');
const code = (s, c = '') => `<code${c && ` class="${c}"`}>${s}</code>`;

mkdirSync('pt', { recursive: true });
for (const l of ['en', 'pt']) {
  const t = T[l], c = CASE[l], out = l === 'pt' ? 'pt/' : '';
  const body = c.body.replace(/(<div class="block"><h2>.*?<\/h2>)([\s\S]*?)<\/div>(?=\n<div class="block">|$)/g, '$1<div class="prose">$2</div></div>').replace('<ol>', '<ol class="flow">').replace(' style="margin-top:16px"', ' class="gap"');
  writeFileSync(out + 'index.html', `${head(l, 'home', t.title, t.desc)}
<div class="hero"><div class="say1"><h1>${t.h1.map(([s, k], i) => `<span${k ? ` class="${k}"` : ''} style="--i:${i}">${s}</span>`).join(' ')}</h1><p>${t.intro}</p><div class="acts"><a class="btn" href="#work">${t.see}</a><a class="btn line" href="${HUB}">${icon('GitHub')}GitHub</a></div></div>
<div class="face"><img src="${t.up}img/pedro.jpg" alt="${t.alt}" width="447" height="593"><div class="ask" id="ask"><div aria-live="polite"><small>${t.ask}</small><b></b><p></p></div><div class="two"><button class="btn yes" type="button">${t.yes}</button><button class="btn no" type="button">${t.no}</button></div></div></div></div>
<section class="work" id="work"><h2 class="b">${t.work}</h2><div class="projects">
<article class="card"><div class="txt"><h3>Fool the agent</h3><p class="tech">TypeScript, Node.js, Claude</p><p>${t.fool[0]}</p><div class="big"><div><b class="o">16/16</b>${t.fool[1]}</div><div><b>0/16</b>${t.fool[2]}</div></div><div class="acts"><a class="btn" href="${FOOL}">${t.fool[3]}</a><a class="btn line" href="${HUB}/fool-the-agent">${icon('GitHub')}${t.fool[4]}</a></div></div>
<div class="art"><div class="duel" aria-hidden="true"><div class="a"><small>${t.fool[5]}</small><strong>€189</strong><div class="log">${code('refund €47.25').repeat(4)}</div></div><div class="b"><small>${t.fool[6]}</small><strong>€47</strong><div class="log">${code('refund €47.25') + code('refund €47.25', 'x').repeat(3)}</div></div></div></div></article>
<article class="card flip" style="--c:var(--blue)"><div class="txt"><h3>Azurito</h3><p class="tech">Next.js, TypeScript, SQLite, Claude</p><p>${t.az[0]}</p><div class="acts"><a class="btn" href="azurito.html#demo">${t.az[1]}</a><a class="btn line" href="azurito.html">${t.az[2]}</a></div></div>
<div class="art"><div class="say" aria-hidden="true"><div class="q">${t.az[3]}</div><ul>${t.az.slice(4, 7).map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul><div class="done">${t.az[7]}</div></div></div></article>
<article class="card half" style="--c:var(--wait)"><div class="txt"><h3>${t.plat[0]}</h3><p class="tech">Vue, TypeScript, Node.js, PostgreSQL, Docker</p><div class="big"><div><b>200+</b>${t.plat[1]}</div><div><b>~20</b>${t.plat[2]}</div></div><p>${t.plat[3]}</p></div>
<div class="art"><div class="time"><p>${t.plat[4]} <b>${t.plat[5]}</b></p><i></i><p>${t.plat[6]} <b>${t.plat[7]}</b></p><i class="s"></i></div></div></article>
<article class="card half" style="--c:var(--stop)"><div class="txt"><h3>${t.prop[0]}</h3><p class="tech">React, TypeScript, Supabase, Vercel</p><p>${t.prop[1]}</p></div>
<div class="art"><div class="pins" aria-hidden="true"><div class="page"><div><small>${t.prop[2]}</small><b>${t.prop[3]}</b><u>${t.prop[4]}</u></div><svg viewBox="0 0 200 170"><rect width="200" height="170" rx="8" fill="#e9b27c"/><circle cx="152" cy="42" r="20" fill="#f9dca6"/><path d="M0 128h200v34a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z" fill="#8a4a2b"/><path d="M34 128c-10-34 16-56 62-56s74 22 64 56z" fill="#b8693a"/><path d="M62 84l12 26M92 77l12 30M122 80l10 26" stroke="#f4cf9e" stroke-width="7" stroke-linecap="round"/></svg></div><span class="pin p1">${t.prop[5]}</span><span class="pin p2">${t.prop[6]}</span></div></div></article>
</div></section>
<section class="exp" id="experience"><h2 class="y">${t.exp}</h2><ol>
${t.jobs.map(([d, r, p]) => `<li><time>${d}</time><h3>${r}</h3><p>${p}</p></li>`).join('\n')}</ol></section>
<section class="about" id="about"><h2 class="g">${t.about}</h2><div>${t.me.map(p => `<p>${p}</p>`).join('')}</div></section>
<section class="kit"><h2 class="o">${t.kit}</h2><dl><dt>${t.kits[0]}</dt><dd><ul>${tools(['TypeScript', 'Vue', 'Node.js', 'PostgreSQL', 'Docker', 'Git'])}</ul></dd><dt>${t.kits[1]}</dt><dd><ul>${tools(['React', 'Next.js', 'SQLite', 'Supabase', 'Vitest', 'Claude'])}</ul></dd><dt>${t.kits[2]}</dt><dd><ul>${tools(['.NET', 'C#'])}</ul></dd></dl></section>
${foot(l)}</body></html>
`);
  writeFileSync(out + 'azurito.html', `${head(l, 'azurito', c.title, c.lead)}
<div class="case"><h1>${c.title}</h1><p class="lead">${c.lead}</p></div>
<div class="demo" id="demo"><div class="panel"><div class="bar"><div><h2>${c.demo[0]}</h2><p>${c.demo[1]}</p></div><button class="link" id="reset" type="button">${c.demo[2]}</button></div>
<div class="cols"><div class="col"><h3>${c.demo[3]}</h3><div class="reqs" id="reqs"></div></div><div class="col"><h3>${c.demo[4]}</h3><div class="out" id="out" aria-live="polite"></div></div><div class="col"><h3>${c.demo[5]}</h3><ul class="board" id="board"></ul></div></div></div></div>
<div class="blocks">${body}</div>
${foot(l)}<script src="${t.up}demo.js"></script>
</body></html>
`);
}
console.log('4 pages written');
