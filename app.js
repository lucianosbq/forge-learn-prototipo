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
 student:[['Aprender',[['student-home','Meu início','⌂'],['student-onboarding','Primeiros passos','✦'],['catalog','Catálogo de cursos','▦'],['course','Minha trilha','▤'],['lesson','Aula atual','▷'],['practice','Laboratório','⌘'],['glossary','Glossário','ᴀ']]],['Meu desenvolvimento',[['notes','Anotações privadas','✎'],['projects','Projetos','▣'],['progress','Meu progresso','◔'],['certificates','Certificados','✦'],['downloads','Materiais','↓'],['ask','Forge Ask','✧']]],['Interagir',[['community-feed','Comunidade','☷'],['questions','Dúvidas da turma','?'],['inbox','Caixa de entrada','▤'],['support-chat','Suporte privado','▤'],['events','Agenda','▦'],['study-groups','Grupos de estudo','○'],['referrals','Indicações','↗'],['notifications','Notificações','●'],['profile','Meu perfil','○'],['plans','Meu plano','▣']]]],
 community:[['Conectar',[['community-feed','Início da comunidade','⌂'],['spaces','Espaços e turmas','▦'],['study-groups','Grupos de estudo','○'],['questions','Dúvidas da turma','?'],['members','Membros','○'],['connections','Conexões e duplas','∞'],['inbox','Caixa de entrada','▤'],['messages','Mensagens','▤'],['support-chat','Suporte privado','▤']]],['Participar',[['events','Eventos e plantões','▦'],['challenges','Desafios','⌘'],['gamification','Gamificação','✧'],['leaderboard','Ranking','✦'],['referrals','Indicações','↗'],['resources','Biblioteca','▣'],['notifications','Notificações','●']]],['Aprender',[['student-home','Meu aprendizado','▷'],['lesson','Voltar à aula','↗'],['profile','Meu perfil','○'],['plans','Meu plano','▣']]]],
 admin:[['Operação',[['admin-dashboard','Visão geral','⌂'],['admin-priority-inbox','Caixa de entrada prioritária','▤'],['admin-inbox','Central de tutoria','?'],['admin-support','Suporte aos alunos','▤'],['admin-moderation','Moderação','⚑'],['admin-members','Alunos e membros','○'],['admin-groups','Turmas e acessos','▦'],['admin-courses','Cursos e trilhas','▤'],['admin-content','Conteúdo e avaliações','✎'],['admin-events','Eventos','▦']]],['Gestão',[['admin-analytics','Aprendizagem e relatórios','◔'],['admin-certs','Certificados','✦'],['admin-automation','Automações','↻'],['admin-marketing','Comunicação e oferta','↗'],['admin-payments','Pagamentos','▣'],['admin-plans','Planos e solicitações','▣'],['admin-gamification','Gamificação','✦'],['admin-referrals','Indicações','↗'],['admin-integrations','Integrações e IA','∞'],['admin-settings','Configurações','⚙'],['admin-audit','Auditoria','▤']]]]
};
const iconPaths = {
 logout:'<path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M10 12h11m-4-4 4 4-4 4"/>',
 database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
 home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 book:'<path d="M12 6C9 3 5 3 3 4v15c4-1 7 0 9 2 2-2 5-3 9-2V4c-2-1-6-1-9 2v15"/>',
 play:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 8 6 4-6 4z"/>',
 terminal:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 8 4 4-4 4m6 0h4"/>',
 glossary:'<path d="M5 20V5a2 2 0 0 1 2-2h12v18H7a2 2 0 0 1 0-4h12M9 7h6m-6 4h6"/>',
 note:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M8 12h5m-5 4h8M14 7l4-4 3 3-4 4-4 1z"/>',
 folder:'<path d="M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 chart:'<path d="M3 3v18h18M7 16l4-5 4 3 5-7"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="m8 14-2 7 6-3 6 3-2-7"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
 sparkle:'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5zM19 3v4m-2-2h4"/>',
 people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3m2-15a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 5v1"/>',
 help:'<path d="M6 18 3 21V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3z"/><path d="M9 9a3 3 0 1 1 4 3v1m-1 2h.01"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h2m3 0h2m3 0h1m-11 3h2m3 0h2"/>',
 bell:'<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 3 8H3c1-2 3-3 3-8m4 11a2 2 0 0 0 4 0"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/>',
 link:'<path d="m10 14 4-4m-5 7-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m4-2 2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0" transform="translate(1 0) scale(.92)"/>',
 chat:'<path d="M20 11a8 8 0 0 1-8 8H8l-5 3 1-6a8 8 0 1 1 16-5Z"/><path d="M8 11h8m-8 4h5"/>',
 flag:'<path d="M5 22V3m0 1c5-4 10 4 14 0v11c-4 4-9-4-14 0"/>',
 shield:'<path d="m12 3 8 4v5c0 5-4 8-8 10-4-2-8-5-8-10V7z"/><path d="m8 12 3 3 5-6"/>',
 edit:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6M13 10l6-6 3 3-6 6-4 1z"/>',
 automation:'<path d="M20 9a8 8 0 0 0-14-4L3 8m0-5v5h5m-4 7a8 8 0 0 0 14 4l3-3m0 5v-5h-5"/>',
 megaphone:'<path d="M3 10v4h4l10 5V5L7 10zm4 4 2 6h3l-2-5m10-4h2"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h4"/>',
 plug:'<path d="M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-12 0zm6 9v4"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="m9 3-.7 3-2.7 1.5L3 7l-1 3 2.5 2L5 15l-2 2 2 3 3-1 2 2h4l2-2 3 1 2-3-2-2 .5-3L22 10l-1-3-2.6.5L15.7 6 15 3z"/>',
 audit:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 9h6m-6 4h6m-6 4h4"/>'
};
const routeIcons = {
 'student-home':'home','student-onboarding':'award',catalog:'grid',course:'book',lesson:'play',practice:'terminal',glossary:'glossary',notes:'note',projects:'folder',progress:'chart',certificates:'award',downloads:'download',ask:'sparkle','community-feed':'people',questions:'help',events:'calendar',notifications:'bell',profile:'user',plans:'card','admin-plans':'card',spaces:'grid',members:'people',connections:'link',messages:'chat',inbox:'chat','admin-priority-inbox':'chat','support-chat':'help','admin-support':'chat',challenges:'terminal',leaderboard:'award',gamification:'sparkle','study-groups':'people',referrals:'megaphone','admin-gamification':'award','admin-referrals':'megaphone',resources:'book','admin-dashboard':'home','admin-inbox':'help','admin-moderation':'shield','admin-members':'people','admin-groups':'grid','admin-courses':'book','admin-content':'edit','admin-events':'calendar','admin-analytics':'chart','admin-certs':'award','admin-automation':'automation','admin-marketing':'megaphone','admin-payments':'card','admin-integrations':'plug','admin-settings':'settings','admin-audit':'audit'
};
function lineIcon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">'+(iconPaths[name]||iconPaths.grid)+'</svg>'}
function navIcon(route){return lineIcon(routeIcons[route])}
function esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function js(value){return JSON.stringify(String(value))}
function register(id,title,render){if(routes.has(id))throw Error('Rota duplicada: '+id);routes.set(id,{title,render})}
function act(label,action,cls=''){return '<button type="button" class="btn '+esc(cls)+'" onclick="'+esc(action)+'">'+esc(label)+'</button>'}
function go(id,label,cls=''){return act(label,'navigate('+js(id)+')',cls)}
function save(){try{persistence.setItem(key,JSON.stringify(state))}catch{}}
function track(event,details={}){const entry={actorRole:state.role,...details,event,at:new Date().toISOString()};window.Gamification?.record(entry);state.activity.push(entry);save()}
let timer;
function toast(message){const el=document.getElementById('toast');if(!el)return;el.textContent=message;clearTimeout(timer);timer=setTimeout(()=>el.textContent='',4200)}
function applyRouteRole(id){
  if(id.startsWith('admin-'))state.role='admin';
  else if(id==='support-chat'&&state.role==='admin')state.role='student';
  else if(['community-feed','spaces','members','connections','messages','challenges','leaderboard','resources','questions','gamification','study-groups','referrals','inbox'].includes(id))state.role='community';
  else if(['login','student-home','student-onboarding','catalog','course','lesson','practice','glossary','notes','projects','progress','certificates','downloads','ask','profile','calendar','plans'].includes(id))state.role='student';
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
function showAccountPlan(){navigate('plans')}
function leaveAccount(){state.role='student';navigate('welcome');toast('Você saiu do ambiente demonstrativo.')}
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
function enhanceControls(){
  const parents=new Set([...(document.querySelectorAll?.('main button')||[])].map(button=>button.parentElement));
  for(const parent of parents){
    if(!parent||['flex','inline-flex','grid','inline-grid'].includes(getComputedStyle(parent).display))continue;
    for(const first of [...parent.children]){
      if(first.tagName!=='BUTTON'||first.parentElement!==parent)continue;
      const adjacent=[first];let sibling=first.nextSibling;
      while(sibling){if(sibling.nodeType===3&&!sibling.textContent.trim()){sibling=sibling.nextSibling;continue}if(sibling.nodeName!=='BUTTON')break;adjacent.push(sibling);sibling=sibling.nextSibling}
      if(adjacent.length<2)continue;
      const cluster=document.createElement('div');cluster.className='action-cluster';parent.insertBefore(cluster,first);
      for(const button of adjacent)cluster.appendChild(button);
    }
  }
  const buttons=[...(document.querySelectorAll?.('main button')||[])];
  const totals=new Map();
  for(const button of buttons){const label=button.textContent.trim();totals.set(label,(totals.get(label)||0)+1)}
  for(const button of buttons){
    const label=button.textContent.trim();
    if(totals.get(label)>1&&!button.hasAttribute('aria-label')){
      const region=button.closest('tr, article, .card, .list-item, section');
      const context=region?.querySelector('h1,h2,h3,h4,td,strong')?.textContent.trim();
      if(context&&context!==label)button.setAttribute('aria-label',label+' · '+context);
    }
    if(/^(Abrir pergunta|Ocultar detalhes)$/.test(label))button.setAttribute('aria-expanded',String(label==='Ocultar detalhes'));
    if(/^(Favoritar|Remover favorito|Salvar|Remover dos salvos|Acompanhar|Deixar de acompanhar)$/.test(label))button.setAttribute('aria-pressed',String(/^(Remover|Deixar)/.test(label)));
  }
}
function toggleSidebar(){state.sidebarCollapsed=!state.sidebarCollapsed;refresh()}
function accountMenu(side=false){return '<details class="account-menu'+(side?' account-sidebar':'')+'"><summary class="account-trigger" role="button" aria-expanded="false" aria-label="Abrir menu da conta" title="Conta"><span class="avatar">FL</span>'+(side?'<span class="account-label">Minha conta</span>':'')+'</summary><div class="account-actions"><button class="account-action" type="button" onclick="navigate('+esc(js('profile'))+')">'+lineIcon('user')+'Minha conta</button><button class="account-action" type="button" onclick="showAccountPlan()">'+lineIcon('card')+'Meu plano</button><button class="account-action account-signout" type="button" onclick="leaveAccount()">'+lineIcon('logout')+'Sair</button></div></details>'}
function render(){document.documentElement.dataset.theme=state.theme;const route=routes.get(state.route)||routes.get('welcome');if(!route)return;
 let body=route.render(state);if(state.route==='student-home'&&window.Onboarding)body=Onboarding.widget(state)+body;
 if(!/<h1[\s>]/i.test(body))body='<h1 class="route-title">'+esc(route.title)+'</h1>'+body;
 const publicRoute=['welcome','about','business','login'].includes(state.route);
 document.title=(route.title||'Forge Learn')+' | Forge Learn';
 if(publicRoute){document.getElementById('app').innerHTML='<div class="public-shell"><aside class="public-topstrip" aria-label="Trilhas Forge Learn"><div class="public-topstrip-proof"><span class="public-topstrip-avatars" aria-hidden="true"><img src="assets/enrollment-preview/avatar-1.webp" alt=""><img src="assets/enrollment-preview/avatar-2.webp" alt=""><img src="assets/enrollment-preview/avatar-3.webp" alt=""></span><span class="public-topstrip-count"><strong>8 percursos</strong> planejados para 2027</span></div><div class="public-topstrip-message"><span class="public-topstrip-dot" aria-hidden="true"></span><span>Avance em <strong>dados e IA</strong> com prática e comunidade.</span></div>'+go('catalog','Conheça as trilhas','public-topstrip-action')+'</aside><header class="public-nav">'+logo()+'<nav class="row">'+go('welcome','Início')+go('catalog','Cursos')+go('business','Para empresas')+go('about','Sobre') +go('student-home','Experimentar')+go('login','Entrar','primary')+'</nav></header><div class="demo-banner">'+(qaMode?'Sessão de homologação isolada · dados desta aba':'Demonstração independente de produto · use apenas dados fictícios')+'</div><main class="public-main" id="content" tabindex="-1">'+body+'</main><footer class="public-footer"><span>Forge Learn · Aulas de dados e IA em comunidade</span><span>'+go('admin-dashboard','Explorar administração')+'</span></footer></div>';enhanceControls();window.ForgeTopstrip?.render();window.updateSupportContext?.();window.updatePublicEnrollments?.();return}
 const nav=groups[state.role]||groups.student;
 const menu=nav.map(([label,items])=>'<div class="navgroup"><h3>'+esc(label)+'</h3>'+items.filter(([id])=>routes.has(id)).map(([id,text,mark])=>'<button class="navbtn" aria-label="'+esc(text)+'" title="'+esc(text)+'" aria-current="'+(state.route===id?'page':'false')+'" onclick="navigate('+esc(js(id))+')"><span class="navmark" aria-hidden="true">'+navIcon(id)+'</span><span class="nav-label">'+esc(text)+'</span></button>').join('')+'</div>').join('');
 document.getElementById('app').innerHTML='<div class="appframe'+(state.sidebarCollapsed?' sidebar-collapsed':'')+'"><button class="overlay" aria-label="Fechar menu" onclick="drawer(false)"></button><aside class="sidebar" id="sidebar">'+logo()+'<button type="button" class="sidebar-toggle" aria-expanded="'+!state.sidebarCollapsed+'" aria-label="'+(state.sidebarCollapsed?'Expandir menu':'Recolher menu')+'" title="'+(state.sidebarCollapsed?'Expandir menu':'Recolher menu')+'" onclick="toggleSidebar()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m7-12-4 4 4 4"/></svg></button><button type="button" class="drawer-close" onclick="drawer(false)">Fechar menu</button><div class="context"><strong>'+({student:'Turma SQL A',community:'Comunidade Forge Learn',admin:'Administração do AVA'}[state.role])+'</strong><br><small>'+ (qaMode?'Sessão de homologação isolada':'Ambiente demonstrativo')+'</small></div><nav aria-label="Navegação principal">'+menu+'</nav><footer><button class="navbtn sidebar-home" title="Página pública" aria-label="Página pública" onclick="navigate('+esc(js('welcome'))+')"><span class="navmark">'+lineIcon('home')+'</span><span class="nav-label">Página pública</span></button>'+accountMenu(true)+'</footer></aside><div class="mainwrap"><header class="topbar"><button type="button" class="mobile icon" onclick="drawer(true)" aria-label="Abrir menu" aria-controls="sidebar" aria-expanded="false">☰</button><form class="search" onsubmit="globalSearch(event)"><label class="skip" for="global-search">Buscar telas e recursos</label><input id="global-search" type="search" placeholder="Buscar no protótipo" value="'+esc(state.search||'')+'"><button type="submit" aria-label="Buscar">Buscar</button></form><select class="role" aria-label="Simular perfil" onchange="changeRole(this.value)">'+Object.entries(labels).map(([id,label])=>'<option value="'+id+'" '+(state.role===id?'selected':'')+'>'+label+'</option>').join('')+'</select><button class="icon" onclick="toggleTheme()" aria-label="Alternar modo de cor">'+(state.theme==='dark'?'☀':'☾')+'</button>'+go('notifications','Avisos'+(window.Community?.unreadCount?.()? ' · '+window.Community.unreadCount():''),'desktop-only')+accountMenu()+'</header><main id="content" class="content" tabindex="-1"><div class="breadcrumbs">'+esc(labels[state.role])+' / '+esc(route.title)+'</div>'+body+'</main><footer class="appfooter row between"><span>'+(qaMode?'Homologação isolada · dados desta aba':'Demonstração local · Dados fictícios · Nenhum serviço conectado')+'</span>'+act('Reiniciar protótipo','resetPrototype()','link')+'</footer></div></div>';
 enhanceControls();window.ForgeTopstrip?.render();window.updateSupportContext?.();window.updatePublicEnrollments?.();
}
function start(){window.matchMedia?.('(min-width: 761px)').addEventListener('change',e=>{if(e.matches&&document.querySelector('.sidebar.open'))drawer(false)});document.addEventListener('toggle',e=>{if(e.target.matches?.('.account-menu'))e.target.querySelector('summary')?.setAttribute('aria-expanded',String(e.target.open))},true);document.addEventListener('click',e=>{for(const menu of document.querySelectorAll('.account-menu'))if(menu.open&&!menu.contains(e.target))menu.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const menu of document.querySelectorAll('.account-menu[open]')){menu.open=false;menu.querySelector('summary')?.focus()}});const target=location.hash.slice(1);if(routes.has(target))state.route=target;else if(!routes.has(state.route))state.route='welcome';applyRouteRole(state.route);window.addEventListener('popstate',()=>{const id=location.hash.slice(1);if(routes.has(id)){state.route=id;applyRouteRole(id);save();render()}});document.addEventListener('keydown',e=>{const sidebar=document.querySelector('.sidebar.open');if(!sidebar)return;if(e.key==='Escape')drawer(false);if(e.key==='Tab'){const buttons=[...sidebar.querySelectorAll('button,summary,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length);const first=buttons[0],last=buttons.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}});render()}
register('welcome','Aprenda em comunidade',()=>'<div class="public-intro"><section><p class="eyebrow">Aulas de dados e IA em comunidade</p><h1>Aprenda a interpretar dados e explicar seus resultados.</h1><p>Pratique SQL com exemplos de negócio, compare suas soluções com a turma e faça conexões profissionais no seu ritmo.</p><div class="row">'+go('student-home','Experimentar como aluno','primary')+go('community-feed','Conhecer a comunidade')+'</div></section><div class="data-model"><p style="color:#9cd7fc">SQL em prática</p><h2>Por que a mesma venda aparece duas vezes?</h2><div class="model-grid"><div><small style="color:#bad9ed">Pedidos</small><div class="model-cell highlight">01 · R$ 120</div><div class="model-cell">02 · R$ 80</div></div><div class="arrows" aria-hidden="true">⇉<br><br>→</div><div><small style="color:#bad9ed">Itens</small><div class="model-cell highlight">01 · Item A</div><div class="model-cell highlight">01 · Item B</div><div class="model-cell">02 · Item C</div></div></div><p style="color:#c1daeb">Dois pedidos, três linhas. Quanto foi vendido de verdade?</p>'+act('Abrir exemplo de SQL',"studentActions.open('sql',10)",'primary')+'</div></div><section class="public-section"><h2>Cursos por área de atuação</h2><div class="grid"><article class="card"><h3>Analistas</h3><p>SQL, interpretação, indicadores e qualidade de dados.</p>'+go('catalog','Explorar cursos')+'</article><article class="card"><h3>Engenharia de dados</h3><p>Python, Spark, pipelines, lakehouse e arquitetura.</p>'+go('catalog','Explorar trilhas')+'</article><article class="card"><h3>Gestores e empresas</h3><p>Entenda os dados, pratique decisões e desenvolva equipes.</p>'+go('business','Conhecer a proposta')+'</article></div></section>'+ (window.renderCurriculum?.()||'') +'<section class="public-section credibility"><p class="eyebrow">Ementas e exercícios</p><h2>Veja o que você vai aprender antes de começar</h2><div class="grid"><article class="card"><h3>Ementa e pré-requisitos</h3><p>Consulte objetivos, pré-requisitos, duração prevista e a sequência de aulas.</p>'+go('catalog','Consultar ementas')+'</article><article class="card"><h3>Exercícios com correção</h3><p>Compare o resultado de dois casos de SQL e entenda o motivo de cada correção.</p>'+go('practice','Experimentar atividade')+'</article><article class="card"><h3>Portfólio e troca entre colegas</h3><p>Veja como a solução de uma atividade pode ser documentada e revisada pela turma.</p>'+go('projects','Explorar portfólio')+'</article></div><p class="muted">Demonstração curricular. Conteúdo definitivo, instrutores, resultados e certificação dependem de confirmação da LakeForge.</p></section><section class="public-section">'+loop()+'</section><section class="public-section"><h2>Explore os três ambientes</h2><div class="grid">'+[['student-home','Aluno','Aulas, exercícios, projeto e progresso'],['community-feed','Comunidade','Dúvidas, colegas, eventos e desafios'],['admin-dashboard','Administração','Tutoria, operação e indicadores']].map(([id,title,copy])=>'<article class="card"><h3>'+title+'</h3><p>'+copy+'</p>'+go(id,'Abrir ambiente','primary')+'</article>').join('')+'</div></section>');
register('business','Para empresas',()=>'<div class="hero"><h1>Aprendizagem aplicada à rotina de dados.</h1><p>Proposta de trilhas de estudo por equipe, com exercícios, troca entre colegas e acompanhamento por turma.</p>'+go('admin-dashboard','Explorar painel demonstrativo','primary')+'</div><div class="public-section grid"><article class="card"><h3>Turmas privadas</h3><p>Espaços por organização e objetivo técnico, com permissões específicas no futuro AVA.</p></article><article class="card"><h3>Trilhas contextualizadas</h3><p>Pratique com dados sintéticos, projetos e discussões guiadas.</p></article><article class="card"><h3>Visão de evolução</h3><p>Acompanhe atividade, resolução e aprendizagem em indicadores separados.</p></article></div>');
register('about','Sobre a Forge Learn',()=>'<div class="hero"><h1>Aulas de dados e IA em comunidade</h1><p>Proposta da LakeForge para estudar dados e IA com exercícios, orientação de tutores e troca entre colegas.</p>'+go('student-home','Começar a demonstração','primary')+'</div><section class="public-section card"><h2>Explore o ciclo completo</h2><p>Escolha uma aula, pratique, discuta a solução, retorne e faça a próxima tentativa. O tutor acompanha o que ficou pendente.</p>'+loop()+'</section>');
function normalizeSearch(value){return String(value??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
register('search','Busca',()=>{
  const raw=state.search||'',q=normalizeSearch(raw);
  const screens=[...routes].filter(([id,r])=>id!=='search'&&(!q||normalizeSearch(r.title+' '+id).includes(q)));
  const found=[...(window.studentActions?.searchContent?.(raw)||[]),...(window.Community?.searchContent?.(raw)||[])];
  const unique=[...new Map(found.map(item=>[item.route+'|'+item.title+'|'+item.detail,item])).values()];
  const itemCards=unique.map(item=>'<article class="card"><small class="muted">'+esc(item.detail)+'</small><h3>'+esc(item.title)+'</h3>'+act('Abrir conteúdo',item.action)+'</article>').join('');
  return '<h1>Resultados da busca</h1><p>'+unique.length+' conteúdos e '+screens.length+' telas encontradas.</p>'+(unique.length?'<section class="stack"><h2>Conteúdos</h2><div class="grid">'+itemCards+'</div></section>':'')+(screens.length?'<section class="stack"><h2>Telas e recursos</h2><div class="grid">'+screens.map(([id,r])=>'<article class="card"><h3>'+esc(r.title)+'</h3>'+go(id,'Abrir tela')+'</article>').join('')+'</div></section>':'')+(!unique.length&&!screens.length?'<div class="notice">Tente buscar por SQL, JOIN, aula, curso, tutoria, comunidade ou certificado.</div>':'')
});
