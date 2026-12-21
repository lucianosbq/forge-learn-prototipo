'use strict';
const routes = new Map();
const qaMode = new URLSearchParams(location.search || '').get('qa') === '1';
const key = 'forge-learn-prototipo-v2';
const persistence = qaMode ? sessionStorage : localStorage;
function loadState(){try{return JSON.parse(persistence.getItem(key))||{}}catch{return {}}}
let state = loadState();
state.activity ||= [];
state.theme ||= 'light';
state.role ||= 'student';
state.route ||= 'welcome';
const labels = {student:'Aluno',community:'Comunidade',admin:'Administração'};
const groups = {
 student:[['Aprender',[['student-home','Meu início','⌂'],['catalog','Catálogo de cursos','▦'],['course','Minha trilha','▤'],['lesson','Aula atual','▷'],['practice','Laboratório','⌘'],['glossary','Glossário','ᴀ']]],['Meu desenvolvimento',[['notes','Anotações privadas','✎'],['projects','Projetos','▣'],['progress','Meu progresso','◔'],['certificates','Certificados','✦'],['downloads','Materiais','↓'],['ask','Forge Ask','✧']]],['Interagir',[['community-feed','Comunidade','☷'],['questions','Dúvidas da turma','?'],['events','Agenda','▦'],['notifications','Notificações','●'],['profile','Meu perfil','○']]]],
 community:[['Conectar',[['community-feed','Início da comunidade','⌂'],['spaces','Espaços e grupos','▦'],['questions','Dúvidas da turma','?'],['members','Membros','○'],['connections','Conexões e duplas','∞'],['messages','Mensagens','▤']]],['Participar',[['events','Eventos e plantões','▦'],['challenges','Desafios','⌘'],['leaderboard','Reconhecimento','✦'],['resources','Biblioteca','▣'],['notifications','Notificações','●']]],['Aprender',[['student-home','Meu aprendizado','▷'],['lesson','Voltar à aula','↗'],['profile','Meu perfil','○']]]],
 admin:[['Operação',[['admin-dashboard','Visão geral','⌂'],['admin-inbox','Central de tutoria','?'],['admin-moderation','Moderação','⚑'],['admin-members','Alunos e membros','○'],['admin-groups','Turmas e acessos','▦'],['admin-courses','Cursos e trilhas','▤'],['admin-content','Conteúdo e avaliações','✎'],['admin-events','Eventos','▦']]],['Gestão',[['admin-analytics','Aprendizagem e relatórios','◔'],['admin-certs','Certificados','✦'],['admin-automation','Automações','↻'],['admin-marketing','Comunicação e oferta','↗'],['admin-payments','Pagamentos','▣'],['admin-integrations','Integrações e IA','∞'],['admin-settings','Configurações','⚙'],['admin-audit','Auditoria','▤']]]]
};
function esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function js(value){return JSON.stringify(String(value))}
function register(id,title,render){if(routes.has(id))throw Error('Rota duplicada: '+id);routes.set(id,{title,render})}
function act(label,action,cls=''){return '<button type="button" class="btn '+esc(cls)+'" onclick="'+esc(action)+'">'+esc(label)+'</button>'}
function go(id,label,cls=''){return act(label,'navigate('+js(id)+')',cls)}
function save(){try{persistence.setItem(key,JSON.stringify(state))}catch{}}
function track(event,details={}){state.activity.push({...details,event,at:new Date().toISOString()});save()}
let timer;
function toast(message){const el=document.getElementById('toast');if(!el)return;el.textContent=message;clearTimeout(timer);timer=setTimeout(()=>el.textContent='',4200)}
function applyRouteRole(id){
  if(id.startsWith('admin-'))state.role='admin';
  else if(['community-feed','spaces','members','connections','messages','challenges','leaderboard','resources','questions'].includes(id))state.role='community';
  else if(['student-home','catalog','course','lesson','practice','glossary','notes','projects','progress','certificates','downloads','ask','profile','calendar'].includes(id))state.role='student';
}
function navigate(id){
  if(!routes.has(id)){toast('Tela em revisão');return}
  applyRouteRole(id);state.route=id;save();
  const hash='#'+id;
  if(location.hash!==hash)history.pushState(null,'',hash);
  render();window.scrollTo(0,0);document.getElementById('content')?.focus({preventScroll:true});
}
function refresh(){
  save();
  const active=document.activeElement;
  const selector='button, input, textarea, select, summary, a';
  const controls=active?.matches?.(selector)?[...document.querySelectorAll(selector)]:[];
  const signature=el=>[el.tagName,el.id,el.getAttribute('onclick'),el.getAttribute('name'),el.getAttribute('aria-label'),el.closest('form')?.getAttribute('onsubmit')].join('|');
  const match=active&&controls.length?signature(active):null;
  const position=match?controls.filter(el=>signature(el)===match).indexOf(active):-1;
  const expanded=[...(document.querySelectorAll?.('details')||[])].map(el=>({open:el.open,title:el.querySelector('summary')?.textContent.trim()}));
  render();
  [...(document.querySelectorAll?.('details')||[])].forEach((el,index)=>{if(expanded[index]?.open&&expanded[index].title===el.querySelector('summary')?.textContent.trim())el.open=true});
  const target=active?.id?document.getElementById(active.id):match?[...document.querySelectorAll(selector)].filter(el=>signature(el)===match)[position]:null;
  (target||document.getElementById('content'))?.focus({preventScroll:true});
}
function changeRole(role){state.role=role;navigate(({student:'student-home',community:'community-feed',admin:'admin-dashboard'})[role])}
function toggleTheme(){state.theme=state.theme==='light'?'dark':'light';refresh()}
function drawer(open){
  const sidebar=document.querySelector('.sidebar'), main=document.querySelector('.mainwrap'), trigger=document.querySelector('.mobile');
  sidebar?.classList.toggle('open',open);document.querySelector('.overlay')?.classList.toggle('open',open);
  if(main)main.inert=open;
  if(trigger)trigger.setAttribute('aria-expanded',String(open));
  if(open)sidebar?.querySelector('.drawer-close')?.focus();else trigger?.focus();
}
function skipToContent(event){event.preventDefault();const main=document.getElementById('content');main?.scrollIntoView({block:'start'});main?.focus({preventScroll:true})}
function globalSearch(e){e.preventDefault();state.search=document.getElementById('global-search').value;navigate('search')}
function resetPrototype(){if(!confirm('Reiniciar todas as atividades fictícias neste navegador?'))return;persistence.removeItem(key);location.replace(location.pathname + (qaMode ? '?qa=1' : ''))}
const logo=()=>'<span class="brand"><img src="assets/lakeforge-v4.svg" alt="LakeForge"><b>Forge Learn</b></span>';
function loop(){const entries=[['lesson','Retomar','lesson_view'],['practice','Praticar','practice_complete'],['questions','Receber feedback','question_resolve'],['connections','Colaborar','peer_review'],['student-home','Voltar e avançar','return_to_lesson']];return '<section class="card" aria-label="Core loop da aprendizagem"><div class="row between"><h2 style="margin:0">Seu ciclo de aprendizagem</h2>'+go('progress','Ver evolução','link')+'</div><div class="loop">'+entries.map(([id,label,event],i)=>'<button data-done="'+state.activity.some(x=>x.event===event||(event==='question_resolve'&&x.event==='feedback_view'))+'" onclick="navigate('+esc(js(id))+')"><strong>'+esc(label)+'</strong><span>'+['Abra a aula','Teste sua ideia','Resolva dúvidas','Troque soluções','Siga no seu ritmo'][i]+'</span></button>').join('')+'</div></section>'}
function render(){document.documentElement.dataset.theme=state.theme;const route=routes.get(state.route)||routes.get('welcome');if(!route)return;
 let body=route.render(state);
 if(!/<h1[\s>]/i.test(body))body='<h1 class="route-title">'+esc(route.title)+'</h1>'+body;
 const publicRoute=['welcome','about','business'].includes(state.route);
 document.title=(route.title||'Forge Learn')+' | Forge Learn';
 if(publicRoute){document.getElementById('app').innerHTML='<div class="public-shell"><header class="public-nav">'+logo()+'<nav class="row">'+go('welcome','Início')+go('catalog','Cursos')+go('business','Para empresas')+go('about','Sobre')+go('student-home','Experimentar','primary')+'</nav></header><div class="demo-banner">'+(qaMode?'Sessão de homologação isolada · dados desta aba':'Demonstração independente de produto · use apenas dados fictícios')+'</div><main class="public-main" id="content" tabindex="-1">'+body+'</main><footer class="public-footer"><span>Forge Learn · Aulas de dados e IA em comunidade</span><span>'+go('admin-dashboard','Explorar administração')+'</span></footer></div>';return}
 const nav=groups[state.role]||groups.student;
 const menu=nav.map(([label,items])=>'<div class="navgroup"><h3>'+esc(label)+'</h3>'+items.filter(([id])=>routes.has(id)).map(([id,text,mark])=>'<button class="navbtn" aria-current="'+(state.route===id?'page':'false')+'" onclick="navigate('+esc(js(id))+')"><span class="navmark" aria-hidden="true">'+esc(mark)+'</span>'+esc(text)+'</button>').join('')+'</div>').join('');
 document.getElementById('app').innerHTML='<div class="appframe"><button class="overlay" aria-label="Fechar menu" onclick="drawer(false)"></button><aside class="sidebar" id="sidebar">'+logo()+'<button type="button" class="drawer-close" onclick="drawer(false)">Fechar menu</button><div class="context"><strong>'+({student:'Turma SQL A',community:'Comunidade Forge Learn',admin:'Administração do AVA'}[state.role])+'</strong><br><small>'+ (qaMode?'Sessão de homologação isolada':'Ambiente demonstrativo')+'</small></div><nav aria-label="Navegação principal">'+menu+'</nav><footer>'+go('welcome','Página pública','navbtn')+'</footer></aside><div class="mainwrap"><header class="topbar"><button type="button" class="mobile icon" onclick="drawer(true)" aria-label="Abrir menu" aria-controls="sidebar" aria-expanded="false">☰</button><form class="search" onsubmit="globalSearch(event)"><label class="skip" for="global-search">Buscar telas e recursos</label><input id="global-search" type="search" placeholder="Buscar no protótipo" value="'+esc(state.search||'')+'"><button type="submit" aria-label="Buscar">Buscar</button></form><select class="role" aria-label="Simular perfil" onchange="changeRole(this.value)">'+Object.entries(labels).map(([id,label])=>'<option value="'+id+'" '+(state.role===id?'selected':'')+'>'+label+'</option>').join('')+'</select><button class="icon" onclick="toggleTheme()" aria-label="Alternar modo de cor">'+(state.theme==='dark'?'☀':'☾')+'</button>'+go('notifications','Avisos'+(window.Community?.unreadCount?.()? ' · '+window.Community.unreadCount():''),'desktop-only')+'<span class="avatar" title="Perfil demonstrativo">FL</span></header><main id="content" class="content" tabindex="-1"><div class="breadcrumbs">'+esc(labels[state.role])+' / '+esc(route.title)+'</div>'+body+'</main><footer class="appfooter row between"><span>'+(qaMode?'Homologação isolada · dados desta aba':'Demonstração local · Dados fictícios · Nenhum serviço conectado')+'</span>'+act('Reiniciar protótipo','resetPrototype()','link')+'</footer></div></div>';
}
function start(){const target=location.hash.slice(1);if(routes.has(target))state.route=target;else if(!routes.has(state.route))state.route='welcome';applyRouteRole(state.route);window.addEventListener('popstate',()=>{const id=location.hash.slice(1);if(routes.has(id)){state.route=id;applyRouteRole(id);save();render()}});document.addEventListener('keydown',e=>{const sidebar=document.querySelector('.sidebar.open');if(!sidebar)return;if(e.key==='Escape')drawer(false);if(e.key==='Tab'){const buttons=[...sidebar.querySelectorAll('button')].filter(el=>el.getClientRects().length);const first=buttons[0],last=buttons.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}});render()}
register('welcome','Aprenda em comunidade',()=>'<div class="public-intro"><section><p class="eyebrow">Aulas de dados e IA em comunidade</p><h1>Aprenda a explicar os números que movem o trabalho.</h1><p>Investigue um problema realista, pratique SQL e compare sua solução com a turma. Aprenda no seu ritmo e desenvolva relações profissionais.</p><div class="row">'+go('student-home','Experimentar como aluno','primary')+go('community-feed','Conhecer a comunidade')+'</div></section><div class="data-model"><p style="color:#9cd7fc">SQL em prática</p><h2>Por que a mesma venda aparece duas vezes?</h2><div class="model-grid"><div><small style="color:#bad9ed">Pedidos</small><div class="model-cell highlight">01 · R$ 120</div><div class="model-cell">02 · R$ 80</div></div><div class="arrows" aria-hidden="true">⇉<br><br>→</div><div><small style="color:#bad9ed">Itens</small><div class="model-cell highlight">01 · Item A</div><div class="model-cell highlight">01 · Item B</div><div class="model-cell">02 · Item C</div></div></div><p style="color:#c1daeb">Dois pedidos, três linhas. Quanto foi vendido de verdade?</p>'+act('Abrir exemplo de SQL',"studentActions.open('sql',10)",'primary')+'</div></div><section class="public-section"><h2>Um caminho para cada objetivo</h2><div class="grid"><article class="card"><h3>Analistas</h3><p>SQL, interpretação, indicadores e qualidade de dados.</p>'+go('catalog','Explorar cursos')+'</article><article class="card"><h3>Engenharia de dados</h3><p>Python, Spark, pipelines, lakehouse e arquitetura.</p>'+go('catalog','Explorar trilhas')+'</article><article class="card"><h3>Gestores e empresas</h3><p>Entenda os dados, pratique decisões e desenvolva equipes.</p>'+go('business','Conhecer a proposta')+'</article></div></section><section class="public-section credibility"><p class="eyebrow">Aprendizagem verificável</p><h2>Veja o que você vai aprender antes de começar</h2><div class="grid"><article class="card"><h3>Currículo transparente</h3><p>Consulte objetivos, pré-requisitos, duração prevista e a sequência de aulas.</p>'+go('catalog','Consultar ementas')+'</article><article class="card"><h3>Prática com evidência</h3><p>Compare o resultado de dois casos de SQL e entenda o motivo de cada correção.</p>'+go('practice','Experimentar atividade')+'</article><article class="card"><h3>Portfólio e troca entre colegas</h3><p>Veja como a solução de uma atividade pode ser documentada e revisada pela turma.</p>'+go('projects','Explorar portfólio')+'</article></div><p class="muted">Demonstração curricular. Conteúdo definitivo, instrutores, resultados e certificação dependem de confirmação da LakeForge.</p></section><section class="public-section">'+loop()+'</section><section class="public-section"><h2>Explore os três ambientes</h2><div class="grid">'+[['student-home','Aluno','Aulas, exercícios, projeto e progresso'],['community-feed','Comunidade','Dúvidas, colegas, eventos e desafios'],['admin-dashboard','Administração','Tutoria, operação e indicadores']].map(([id,title,copy])=>'<article class="card"><h3>'+title+'</h3><p>'+copy+'</p>'+go(id,'Abrir ambiente','primary')+'</article>').join('')+'</div></section>');
register('business','Para empresas',()=>'<div class="hero"><h1>Aprendizagem aplicada à rotina de dados.</h1><p>Uma proposta de trilhas por equipe, com prática, troca entre colegas e acompanhamento agregado.</p>'+go('admin-dashboard','Explorar painel demonstrativo','primary')+'</div><div class="public-section grid"><article class="card"><h3>Turmas privadas</h3><p>Espaços por organização e objetivo técnico, com permissões específicas no futuro AVA.</p></article><article class="card"><h3>Trilhas contextualizadas</h3><p>Pratique com dados sintéticos, projetos e discussões guiadas.</p></article><article class="card"><h3>Visão de evolução</h3><p>Acompanhe atividade, resolução e aprendizagem em indicadores separados.</p></article></div>');
register('about','Sobre a Forge Learn',()=>'<div class="hero"><h1>Aulas de dados e IA em comunidade</h1><p>Conceito de experiência educacional da LakeForge. Aprender praticando, receber orientação e construir vínculos com colegas.</p>'+go('student-home','Começar a demonstração','primary')+'</div><section class="public-section card"><h2>Explore o ciclo completo</h2><p>Escolha uma aula, pratique, discuta a solução, retorne e faça a próxima tentativa. O tutor acompanha o que ficou pendente.</p>'+loop()+'</section>');
function normalizeSearch(value){return String(value??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
register('search','Busca',()=>{
  const raw=state.search||'',q=normalizeSearch(raw);
  const screens=[...routes].filter(([id,r])=>id!=='search'&&(!q||normalizeSearch(r.title+' '+id).includes(q)));
  const found=[...(window.studentActions?.searchContent?.(raw)||[]),...(window.Community?.searchContent?.(raw)||[])];
  const unique=[...new Map(found.map(item=>[item.route+'|'+item.title+'|'+item.detail,item])).values()];
  const itemCards=unique.map(item=>'<article class="card"><small class="muted">'+esc(item.detail)+'</small><h3>'+esc(item.title)+'</h3>'+act('Abrir conteúdo',item.action)+'</article>').join('');
  return '<h1>Resultados da busca</h1><p>'+unique.length+' conteúdos e '+screens.length+' telas encontradas.</p>'+(unique.length?'<section class="stack"><h2>Conteúdos</h2><div class="grid">'+itemCards+'</div></section>':'')+(screens.length?'<section class="stack"><h2>Telas e recursos</h2><div class="grid">'+screens.map(([id,r])=>'<article class="card"><h3>'+esc(r.title)+'</h3>'+go(id,'Abrir tela')+'</article>').join('')+'</div></section>':'')+(!unique.length&&!screens.length?'<div class="notice">Tente buscar por SQL, JOIN, aula, curso, tutoria, comunidade ou certificado.</div>':'')
});
