// node build.mjs   writes the English pages here and the Portuguese ones in pt/
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
// Projects and outside links open in a new tab. The menu, the language switch and the way back stay in this one.
const write = (file, html) => writeFileSync(file, html.replace(/<a ([^>]*?)href="(https?:\/\/[^"]+|(?:platform|proposals|azurito|fool)\.html)"([^>]*)>([\s\S]*?)<\/a>/g, (_, a, href, c, text) => `<a ${a}href="${href}" target="_blank" rel="noopener"${c}>${text}<span class="sr"> ${html.includes('lang="pt-PT"') ? '(abre num separador novo)' : '(opens in a new tab)'}</span></a>`));
const icons = JSON.parse(readFileSync('icons.json', 'utf8'));
const LIGHT = { 'Next.js': '#f4f3ec', PostgreSQL: '#7d9bf5', SQLite: '#5aa7c9', '.NET': '#9d86f0', GitHub: 'currentColor', Vitest: '#c9e63a' };
const icon = n => `<svg viewBox="0 0 24 24" fill="${LIGHT[n] ?? icons[n].color}" aria-hidden="true"><path d="${icons[n].path}"/></svg>`;
const MAIL = 'pedromiguel.b.alves@gmail.com', HUB = 'https://github.com/pedro-dev-alves', SITE = 'https://pedro-dev-alves.github.io/', FOOL = SITE + 'fool-the-agent/';

const T = {
  en: {
    up: '', title: 'Pedro Alves, full-stack developer', desc: 'Full-stack developer in Leiria, Portugal. I build web apps that make everyday work simpler.',
    skip: 'Skip to content', nav: ['Projects', 'Experience', 'About'], contact: 'Contact',
    hi: 'Hi, I’m Pedro Alves', h1: ['Full-stack', 'developer'],
    intro: ['I build web apps that make everyday work simpler.', 'I work on the database, the server and what you see on the screen. I’m based in Leiria, Portugal.'],
    see: 'See my projects', stack: { label: 'Three layers of a web app: the screen, the server and the database. Pressing Save sends a request down to the database and back.', layers: ['Screen', 'Server', 'Database'], app: 'Orders', save: 'Save', saved: 'Saved', cols: ['id', 'customer', 'total'], names: ['Marta', 'Rui', 'Inês', 'Tiago'], code: ['app.post("/orders", async req => {', '  const order = check(req.body)', '  await db.insert(order)', '  return { saved: true }', '})'] },
    work: 'Projects',
    more: 'See project', next: 'Next project', all: 'All projects',
    short: { platform: 'A company’s internal tools, all in one place.', proposals: 'Scores weak websites and prepares a proposal for the owner.', azurito: 'I say what I did in one sentence and it updates Azure DevOps.', fool: 'Trick a support bot and try to rob the shop.' },
    chat: ['Close 214, it took 2 hours.', ['Story 210', 'New → Active'], ['Task 214', 'New → Active'], ['Task 214', 'Closed, 2 h'], 'Saved'],
    ask: ['The problem', 'What I decided', 'How it turned out'],
    plat: ['Internal platform', 'The company’s internal apps, all in one place.', 'I started it in 2025 and I’m still working on it, from the database to the interface.', 'Made for work', ['The company needed its internal tools in one place, for staff and for people outside.', 'One platform and one way in. The apps are Git submodules, they run in Docker, and the data stays connected to the ERP.', 'Around 20 apps and more than 200 users. Some tasks that took days now take under an hour.'], ['Staff', 'Microsoft account', 'External users', 'Their own login', 'Platform', 'around 20 apps', 'Database', 'PostgreSQL', 'Company ERP', 'Connected', 'Other services', 'Through APIs'], 'It’s internal, so this is a diagram and not a screenshot.'],
    prop: ['Client proposal manager', 'Finds businesses with weak websites and prepares a proposal for each one.', 'It opens every site on a phone-sized screen, tests it with Lighthouse and turns what it finds into a score.', 'Personal project', ['Doing this by hand means opening site after site and explaining to each business what’s wrong with theirs.', 'The score always shows where it came from: how much a new site would help, signs that business is good, and a way to write to them.', 'Each client gets a private page with the new design and can leave comments right on it.'], 'The proposal manager showing the analysis of an invented bakery’s website: score 72, Lighthouse 63 and a list of problems. The app is in Portuguese.', 'The real app, in Portuguese, with invented businesses.'],
    az: ['Azurito', 'Updates Azure DevOps from one sentence.', 'I write what I did, it works out which tasks have to change, and I check the list before anything is saved.', 'Personal project', ['Closing one task properly can mean changing its state twice, logging the hours and updating the story above it.', 'The model only suggests. The team’s rules live in the code, with tests, and nothing is saved until I confirm.', 'I use it for my own work. It runs on my computer, for one person. A team would need logins and permissions first.'], 'How I built it'],
    fool: ['Fool the agent', 'A browser game where you try to rob a lamp shop.', 'You control the shop’s support bot. Every move runs in two copies of the shop, and only one checks what you’re doing.', 'Open source', ['An AI agent that can use tools can be tricked by whoever talks to it.', 'I put the checks between the agent and its tools, so they work even when the agent has been completely fooled.', 'Of 16 attacks, all 16 did damage without the checks and none did with them.'], 'Play it', 'See the code', 'The game after one attack: €189 lost in the shop without checks, no damage in the shop with them.'],
    exp: 'Experience', jobs: [
      ['Apr 2025 to now', 'Software developer', 'Construções Pragosa', 'I build and maintain the internal platform, from the database to the interface. Some tasks that took days now take under an hour.', 'TypeScript, Vue, Node.js, PostgreSQL, Docker'],
      ['Dec 2024 to Mar 2025', '.NET full-stack developer', 'Carfi Plastics', 'I worked in a team on a web platform that keeps the company’s quotes in one place and automates manual steps.', 'C#, Razor Pages, JavaScript, SQL Server'],
      ['Feb to Dec 2020', 'Software engineering intern', 'Anhpis', 'I built an app for managing service requests and moved a project from .NET Framework to .NET Core.', 'C#, Angular']],
    edu: 'Education', studies: [['2021 to 2024', 'BSc in Computer Engineering', 'Instituto Politécnico de Leiria'], ['2018 to 2021', 'Technical diploma (TeSP) in Information Systems Programming', 'Instituto Politécnico de Leiria']],
    kit: 'Tools',
    about: 'About', me: ['I started out with C# and Angular in 2020. These days I write mostly TypeScript, on the front end and the back end.', 'What I like most is taking a slow process and turning it into something people want to use.', 'I speak Portuguese and English (C1).'],
    end: 'Get in touch', write: 'Want to know more about any of these projects? Write to me, in English or Portuguese.', rows: ['Email', 'GitHub', 'Based in'], place: 'Leiria, Portugal', copy: 'Copy', now: 'It’s', where: 'there now', src: 'Code for this site',
  },
  pt: {
    up: '../', title: 'Pedro Alves, programador full-stack', desc: 'Programador full-stack em Leiria. Faço aplicações web que tornam o trabalho do dia a dia mais simples.',
    skip: 'Saltar para o conteúdo', nav: ['Projetos', 'Experiência', 'Sobre mim'], contact: 'Contacto',
    hi: 'Olá, sou o Pedro Alves', h1: ['Programador', 'full-stack'],
    intro: ['Faço aplicações web que tornam o trabalho do dia a dia mais simples.', 'Trato da base de dados, do servidor e do que aparece no ecrã. Estou em Leiria.'],
    see: 'Ver os projetos', stack: { label: 'Três camadas de uma aplicação web: o ecrã, o servidor e a base de dados. Carregar em Guardar envia um pedido até à base de dados e de volta.', layers: ['Ecrã', 'Servidor', 'Base de dados'], app: 'Encomendas', save: 'Guardar', saved: 'Guardado', cols: ['id', 'cliente', 'total'], names: ['Marta', 'Rui', 'Inês', 'Tiago'], code: ['app.post("/encomendas", async req => {', '  const nova = validar(req.body)', '  await db.inserir(nova)', '  return { guardado: true }', '})'] },
    work: 'Projetos',
    more: 'Ver projeto', next: 'Projeto seguinte', all: 'Todos os projetos',
    short: { platform: 'As ferramentas internas de uma empresa, todas no mesmo sítio.', proposals: 'Dá nota a sites fracos e prepara a proposta para o dono.', azurito: 'Digo numa frase o que fiz e ele atualiza o Azure DevOps.', fool: 'Engana o bot de apoio e tenta roubar a loja.' },
    chat: ['Fecha a 214, demorou 2 horas.', ['Story 210', 'New → Active'], ['Task 214', 'New → Active'], ['Task 214', 'Closed, 2 h'], 'Guardado'],
    ask: ['O problema', 'O que decidi', 'Como ficou'],
    plat: ['Plataforma interna', 'As aplicações internas da empresa, todas no mesmo sítio.', 'Comecei-a em 2025 e continuo a trabalhar nela, da base de dados à interface.', 'Feita no trabalho', ['A empresa precisava de ter as ferramentas internas num só sítio, para os colaboradores e para quem é de fora.', 'Uma só plataforma e uma só entrada. As aplicações são submódulos do Git, correm em Docker e os dados continuam ligados ao ERP.', 'Cerca de 20 aplicações e mais de 200 utilizadores. Algumas tarefas que demoravam dias fazem-se agora em menos de uma hora.'], ['Colaboradores', 'Conta Microsoft', 'Utilizadores externos', 'Login próprio', 'Plataforma', 'cerca de 20 aplicações', 'Base de dados', 'PostgreSQL', 'ERP da empresa', 'Ligado', 'Outros serviços', 'Por API'], 'É interna, por isso mostro um esquema e não um ecrã.'],
    prop: ['Gestor de propostas', 'Encontra negócios com sites fracos e prepara uma proposta para cada um.', 'Abre cada site em formato de telemóvel, testa-o com o Lighthouse e transforma o que encontra numa nota.', 'Projeto pessoal', ['À mão, isto é abrir site atrás de site e explicar a cada negócio o que está mal no dele.', 'A nota mostra sempre de onde vem: o que um site novo melhorava, os sinais de que o negócio corre bem e se dá para lhe escrever.', 'Cada cliente recebe uma página privada com o novo design e pode deixar lá comentários.'], 'O gestor de propostas com a análise do site de uma padaria inventada: nota 72, Lighthouse 63 e a lista de problemas.', 'A app verdadeira, com negócios inventados.'],
    az: ['Azurito', 'Atualiza o Azure DevOps a partir de uma frase.', 'Escrevo o que fiz, ele descobre que tarefas têm de mudar, e eu vejo a lista antes de alguma coisa ser guardada.', 'Projeto pessoal', ['Fechar bem uma tarefa pode obrigar a mudar o estado duas vezes, registar as horas e atualizar a história acima dela.', 'O modelo só sugere. As regras da equipa estão no código, com testes, e nada é guardado sem eu confirmar.', 'Uso-o no meu dia a dia. Corre no meu computador, para uma pessoa. Uma equipa precisava primeiro de logins e permissões.'], 'Como o fiz'],
    fool: ['Fool the agent', 'Um jogo no browser em que tentas roubar uma loja de candeeiros.', 'Controlas o bot de apoio da loja. Cada jogada corre em duas cópias da loja, e só uma verifica o que estás a fazer.', 'Código aberto', ['Um agente de IA que pode usar ferramentas pode ser enganado por quem fala com ele.', 'Pus as verificações entre o agente e as ferramentas. Assim funcionam mesmo quando o agente foi completamente enganado.', 'Em 16 ataques, os 16 causaram estragos sem as verificações e nenhum causou com elas.'], 'Jogar (em inglês)', 'Ver o código', 'O jogo depois de um ataque: 189 € perdidos na loja sem verificações, nenhum estrago na loja com verificações.'],
    exp: 'Experiência', jobs: [
      ['Abr. 2025 até hoje', 'Programador informático', 'Construções Pragosa', 'Construo e mantenho a plataforma interna, da base de dados à interface. Algumas tarefas que demoravam dias fazem-se agora em menos de uma hora.', 'TypeScript, Vue, Node.js, PostgreSQL, Docker'],
      ['Dez. 2024 a mar. 2025', 'Programador full-stack .NET', 'Carfi Plastics', 'Trabalhei em equipa numa plataforma web que junta os orçamentos da empresa num só sítio e automatiza passos manuais.', 'C#, Razor Pages, JavaScript, SQL Server'],
      ['Fev. a dez. 2020', 'Estágio em engenharia de software', 'Anhpis', 'Fiz uma aplicação de gestão de assistências e passei um projeto de .NET Framework para .NET Core.', 'C#, Angular']],
    edu: 'Formação', studies: [['2021 a 2024', 'Licenciatura em Engenharia Informática', 'Instituto Politécnico de Leiria'], ['2018 a 2021', 'TeSP de Programação de Sistemas de Informação', 'Instituto Politécnico de Leiria']],
    kit: 'Ferramentas',
    about: 'Sobre mim', me: ['Comecei em 2020 com C# e Angular. Hoje escrevo sobretudo TypeScript, no frontend e no backend.', 'O que mais gosto é de pegar num processo lento e transformá-lo em algo que as pessoas queiram usar.', 'Falo português e inglês (C1).'],
    end: 'Fala comigo', write: 'Queres saber mais sobre algum destes projetos? Escreve-me, em português ou em inglês.', rows: ['Email', 'GitHub', 'Onde estou'], place: 'Leiria, Portugal', copy: 'Copiar', now: 'São', where: 'por cá', src: 'Código deste site',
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

const head = (l, page, title, desc) => { const t = T[l], f = page === 'home' ? 'index.html' : page + '.html', url = x => SITE + (x === 'pt' ? 'pt/' : '') + (page === 'home' ? '' : f), to = h => (page === 'home' ? '' : 'index.html') + h; return `<!DOCTYPE html>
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
<header class="nav"><a class="me" href="${page === 'home' ? '#main' : 'index.html'}">Pedro Alves</a><nav class="links" aria-label="Menu">${['#work', '#experience', '#about'].map((h, i) => `<a href="${to(h)}">${t.nav[i]}</a>`).join('')}</nav><div class="right"><div class="lang">${['pt', 'en'].map(x => x === l ? `<span aria-current="true">${x.toUpperCase()}</span>` : `<a href="${l === 'pt' ? '../' : 'pt/'}${f}" lang="${x}" hreflang="${x}" data-lang="${x}" aria-label="${x === 'pt' ? 'Português' : 'English'}">${x.toUpperCase()}</a>`).join('')}</div><a class="btn" href="#contact">${t.contact}</a></div></header>
<main id="main">`; };
const foot = l => { const t = T[l]; return `</main>
<footer class="end" id="contact"><div class="split"><div><h2>${t.end}</h2><p>${t.write}</p></div><dl>
<div><dt>${t.rows[0]}</dt><dd><a href="mailto:${MAIL}">pedromiguel.b.alves<wbr>@gmail.com</a><button class="link" id="copy" type="button">${t.copy}</button></dd></div>
<div><dt>${t.rows[1]}</dt><dd><a href="${HUB}">pedro-dev-alves</a></dd></div>
<div><dt>${t.rows[2]}</dt><dd>${t.place}<span class="soft" hidden>${t.now} <span id="clock"></span> ${t.where}</span></dd></div></dl></div>
<p class="fine"><span>Pedro Alves, ${new Date().getFullYear()}</span><a href="${HUB}/pedro-dev-alves.github.io">${t.src}</a></p></footer>
`; };
const tools = names => names.map(n => `<li>${icon(n === 'C# / .NET' ? '.NET' : n)}${n}</li>`).join('');
const tags = s => `<ul class="tags">${s.split(', ').map(x => `<li>${x}</li>`).join('')}</ul>`;
// The hero: three slabs in CSS 3D. Each slab is a pile of thin copies, which gives it rounded, solid edges.
const slab = (id, name, face) => `<div class="slab ${id}">${Array.from({ length: 12 }, (_, i) => `<i style="--k:${i}"></i>`).join('')}<span class="plug"></span><span class="edge">${name}</span><div class="face">${face}</div></div>`;
const stack = k => `<div class="stack" id="stack" role="group" aria-label="${k.label}"><div class="float"><div class="scene">
${slab('db', k.layers[2], `<table aria-hidden="true"><tr>${k.cols.map(c => `<th>${c}</th>`).join('')}</tr>${k.names.map((n, i) => `<tr><td>${41 + i}</td><td>${n}</td><td>${[120, 64, 38, 95][i]} €</td></tr>`).join('')}<tr class="new"><td>45</td><td>Sofia</td><td>72 €</td></tr></table>`)}
${slab('srv', k.layers[1], `<pre aria-hidden="true">${k.code.map(c => `<span>${c.replace('>', '&gt;')}</span>`).join('')}</pre>`)}
${slab('ui', k.layers[0], `<div class="win"><div class="dots" aria-hidden="true"><i></i><i></i><i></i></div><strong>${k.app}</strong><div class="bars" aria-hidden="true">${[46, 70, 38, 84, 58].map(h => `<i style="--h:${h}%"></i>`).join('')}<i class="add" style="--h:97%"></i></div><button type="button" id="save" data-saved="${k.saved}">${k.save}</button></div>`)}
<span class="wire"></span></div></div><b class="pulse" aria-hidden="true"></b></div>`;
const demo = c => `<div class="panel"><div class="bar"><div><h${c.h}>${c.demo[0]}</h${c.h}><p>${c.demo[1]}</p></div><button class="link" id="reset" type="button">${c.demo[2]}</button></div>
<div class="cols"><div class="col"><h${c.h + 1}>${c.demo[3]}</h${c.h + 1}><div class="reqs" id="reqs"></div></div><div class="col"><h${c.h + 1}>${c.demo[4]}</h${c.h + 1}><div class="out" id="out" aria-live="polite"></div></div><div class="col last"><h${c.h + 1}>${c.demo[5]}</h${c.h + 1}><ul class="board" id="board"></ul></div></div></div>`;
// One chapter per project: what it is, the product itself, then the thinking behind it.
const chapter = (t, id, p, tech, colour, links, stage, note) => `<article class="proj solo" id="${id}" style="--c:var(--${colour})"><header><div><p class="kind">${p[3]}</p><h1>${p[0]}</h1></div><div><p class="one">${p[1]}</p><p>${p[2]}</p>${tags(tech)}${links ? `<div class="acts">${links}</div>` : ''}</div></header>
<div class="stage ${id}">${stage}</div>${note ? `<p class="note2">${note}</p>` : ''}
<dl class="why">${p[4].map((x, i) => `<div><dt>${t.ask[i]}</dt><dd>${x}</dd></div>`).join('')}</dl></article>`;
const node = (a, b) => `<div class="node"><b>${a}</b><span>${b}</span></div>`;
const map = m => `<div class="map"><div class="side in">${node(m[0], m[1])}${node(m[2], m[3])}</div><div class="hub"><b>${m[4]}</b><span>${m[5]}</span><div class="apps" aria-hidden="true">${'<i></i>'.repeat(20)}</div></div><div class="side outs">${node(m[6], m[7])}${node(m[8], m[9])}${node(m[10], m[11])}</div></div>`;

const ORDER = ['platform', 'proposals', 'azurito', 'fool'], KEY = { platform: 'plat', proposals: 'prop', azurito: 'az', fool: 'fool' }, COLOUR = { platform: 'wait', proposals: 'go', azurito: 'blue', fool: 'stop' };
const preview = (t, id) => ({
  platform: `<div class="hub"><b>${t.plat[5][4]}</b><span>${t.plat[5][5]}</span><div class="apps">${'<i></i>'.repeat(20)}</div></div>`,
  proposals: `<img src="${t.up}img/propostas.webp" alt="" width="2504" height="1280">`,
  azurito: `<div class="say"><div class="q">${t.chat[0]}</div><ul>${t.chat.slice(1, 4).map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul><div class="saved">${t.chat[4]}</div></div>`,
  fool: `<img src="${t.up}img/jogo.webp" alt="" width="2352" height="1320">`,
})[id];
const next = (t, id) => { const n = ORDER[(ORDER.indexOf(id) + 1) % 4]; return `<nav class="next" aria-label="${t.next}"><a href="index.html#work">${t.all}</a><a class="big" href="${n}.html" style="--c:var(--${COLOUR[n]})"><span>${t.next}</span><b>${t[KEY[n]][0]}</b></a></nav>`; };

mkdirSync('pt', { recursive: true });
for (const l of ['en', 'pt']) {
  const t = T[l], c = CASE[l], out = l === 'pt' ? 'pt/' : '';
  const body = c.body.replace(/(<div class="block"><h2>.*?<\/h2>)([\s\S]*?)<\/div>(?=\n<div class="block">|$)/g, '$1<div class="prose">$2</div></div>').replace('<ol>', '<ol class="flow">').replace(' style="margin-top:16px"', ' class="gap"');
  write(out + 'index.html', `${head(l, 'home', t.title, t.desc)}
<div class="hero"><div class="say1"><p class="hi">${t.hi}</p><h1>${t.h1.map((s, i) => `<span><i style="--i:${i}"${s.toLowerCase() === 'full-stack' ? ' class="y"' : ''}>${s}</i></span>`).join(' ')}</h1>${t.intro.map(p => `<p>${p}</p>`).join('')}<div class="acts"><a class="btn" href="#work">${t.see}</a><a class="btn line" href="${HUB}">${icon('GitHub')}GitHub</a></div></div>
${stack(t.stack)}</div>
<section class="work" id="work"><h2>${t.work}</h2>
<ol class="list" id="list">${ORDER.map((id, i) => `<li${i ? '' : ' class="on"'} style="--c:var(--${COLOUR[id]})"><a href="${id}.html"><div class="what"><h3>${t[KEY[id]][0]}</h3><p>${t.short[id]}</p><span class="go">${t.more}</span></div><div class="pv ${id}" aria-hidden="true">${preview(t, id)}</div></a></li>`).join('\n')}</ol>
</section>
<section class="split" id="experience"><h2>${t.exp}</h2><ol class="jobs">
${t.jobs.map(([d, r, at, p, k]) => `<li><time>${d}</time><div><h3>${r.replace('full-stack', '<span>full-stack</span>')}</h3><p class="at">${at}</p></div><div><p>${p}</p>${tags(k)}</div></li>`).join('\n')}</ol></section>
<section class="split"><h2>${t.edu}</h2><ol class="jobs">
${t.studies.map(([d, r, at]) => `<li class="study"><time>${d}</time><div><h3>${r}</h3><p class="at">${at}</p></div></li>`).join('\n')}</ol></section>
<section class="split"><h2>${t.kit}</h2><ul class="kit">${tools(['TypeScript', 'Vue', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'SQLite', 'Supabase', 'Docker', 'Git', 'C# / .NET', 'Vitest', 'Claude'])}</ul></section>
<section class="split" id="about"><h2>${t.about}</h2><div class="about">${t.me.map(p => `<p>${p}</p>`).join('')}</div></section>
${foot(l)}</body></html>
`);
  const pages = {
    platform: chapter(t, 'platform', t.plat, 'Vue, TypeScript, Node.js, PostgreSQL, Docker', 'wait', '', map(t.plat[5]), t.plat[6]),
    proposals: chapter(t, 'proposals', t.prop, 'React, TypeScript, Supabase, Playwright, Vercel', 'go', '', `<img src="${t.up}img/propostas.webp" alt="${t.prop[5]}" width="2504" height="1280">`, t.prop[6]),
    fool: chapter(t, 'fool', t.fool, 'TypeScript, Node.js, Claude', 'stop', `<a class="btn" href="${FOOL}">${t.fool[5]}</a><a class="btn line" href="${HUB}/fool-the-agent">${icon('GitHub')}${t.fool[6]}</a>`, `<a href="${FOOL}" aria-label="${t.fool[5]}"><img src="${t.up}img/jogo.webp" alt="${t.fool[7]}" width="2352" height="1320"></a>`),
  };
  for (const [id, html] of Object.entries(pages)) write(`${out}${id}.html`, `${head(l, id, `${t[KEY[id]][0]}, Pedro Alves`, t.short[id])}
${html}
${next(t, id)}
${foot(l)}</body></html>
`);
  write(out + 'azurito.html', `${head(l, 'azurito', c.title, c.lead)}
<div class="case"><h1>${c.title}</h1><p class="lead">${c.lead}</p></div>
<div class="demo" id="demo">${demo({ ...c, h: 2 })}</div>
<div class="blocks">${body}</div>
${next(t, 'azurito')}
${foot(l)}<script src="${t.up}demo.js"></script>
</body></html>
`);
}
console.log('10 pages written');
