/* Comunidade Forge Learn — demonstração local com perfis e conteúdos fictícios. */
(() => {
  const groups = [
    {id:'sql', name:'SQL e análise de dados', category:'Turmas e trilhas', description:'Investigue indicadores, junções e consultas úteis.', icon:'database', count:24},
    {id:'python', name:'Python e automação', category:'Turmas e trilhas', description:'Compartilhe scripts e automatize tarefas de análise.', icon:'terminal', count:17},
    {id:'bi', name:'BI e visualização', category:'Turmas e trilhas', description:'Construa dashboards que ajudam o negócio a decidir.', icon:'chart', count:21},
    {id:'carreira', name:'Carreira em dados', category:'Conexões e carreira', description:'Troque experiências sobre portfólio, entrevistas e evolução.', icon:'award', count:48},
    {id:'projetos', name:'Projetos e portfólios', category:'Prática e colaboração', description:'Apresente seus projetos e peça uma avaliação estruturada.', icon:'folder', count:33},
    {id:'boas-vindas', name:'Boas-vindas', category:'Conexões e carreira', description:'Conheça a comunidade, seus colegas e os combinados de convivência.', icon:'people', count:52}
  ];
  const people = [
    {id:'lia', name:'Lia Martins', initials:'LM', role:'Analista de dados', group:'SQL A', interests:['SQL','Power BI'], bio:'Estudando como transformar relatórios em decisões.', available:true},
    {id:'rafa', name:'Rafael Nunes', initials:'RN', role:'Estudante', group:'SQL A', interests:['Python','SQL'], bio:'Quero aprender com projetos e revisar consultas em dupla.', available:true},
    {id:'camila', name:'Camila Duarte', initials:'CD', role:'Tutora', group:'SQL A', interests:['SQL','Mentoria'], bio:'Apoio a turma na investigação de problemas de dados.', available:true},
    {id:'marcos', name:'Marcos Reis', initials:'MR', role:'Analista de BI', group:'SQL B', interests:['Power BI','Modelagem'], bio:'Trabalho com indicadores e modelos de dados.', available:false},
    {id:'ana', name:'Ana Castro', initials:'AC', role:'Estudante', group:'SQL A', interests:['SQL','Carreira'], bio:'Criando meu primeiro portfólio na área de dados.', available:false},
    {id:'joao', name:'João Lima', initials:'JL', role:'Engenheiro de dados', group:'SQL A', interests:['Python','Engenharia'], bio:'Compartilho boas práticas de documentação.', available:true}
  ];
  const assetList = [
    {id:'join', title:'Guia de junções SQL', category:'SQL', type:'Guia', desc:'Entenda cardinalidade, chaves e por que a soma pode duplicar.', text:'Junções um-para-muitos repetem os valores da tabela original. Agrupe primeiro cada pedido por sua chave e somente depois some o valor.'},
    {id:'check', title:'Checklist de qualidade dos dados', category:'Dados', type:'Checklist', desc:'Valide nulidade, unicidade, domínio e consistência.', text:'1. Identifique o grão. 2. Conte linhas e chaves distintas. 3. Investigue duplicidades e nulos. 4. Compare com uma segunda fonte.'},
    {id:'peer', title:'Roteiro para revisar uma consulta', category:'SQL', type:'Template', desc:'Ajude um colega a descobrir se o resultado é confiável.', text:'Explique a intenção da consulta. Confira o grão. Teste um conjunto de dados mínimo. Mostre um caso em que a regra falha. Proponha um próximo teste.'},
    {id:'portfolio', title:'Modelo de relato de projeto', category:'Carreira', type:'Template', desc:'Transforme uma investigação técnica em portfólio.', text:'Contextualize a pergunta de negócio. Apresente dados fictícios, metodologia, validação, limitações e resultados. Remova dados pessoais ou confidenciais.'}
  ];
  const initialEvents = [
    {id:'e1',title:'Clínica de SQL · Junções sem duplicidade',day:'2027-01-12',hour:'19:00',host:'Camila Duarte',space:'SQL e análise de dados',description:'Traga uma pergunta de prática. Vamos conferir cardinalidade e agregações com dados fictícios.',capacity:30,attendees:12,joined:false},
    {id:'e2',title:'Café com dados · Conheça sua turma',day:'2027-01-15',hour:'18:30',host:'Equipe Forge Learn',space:'Boas-vindas',description:'Apresente suas metas e descubra colegas para trocar experiências.',capacity:45,attendees:19,joined:false},
    {id:'e3',title:'Mostra de portfólios',day:'2027-01-21',hour:'19:00',host:'Rafael Nunes',space:'Projetos e portfólios',description:'Apresente um projeto de dados sem compartilhar informações confidenciais.',capacity:20,attendees:8,joined:false}
  ];
  const initialQuestions = [
    {id:101,title:'Por que a receita duplicou depois do JOIN?',body:'Dois pedidos se juntaram a três itens. Por que a soma mudou?',author:'Lia Martins',group:'SQL A',lesson:'Junções que duplicam linhas',courseId:'sql',lessonIndex:10,status:'Respondida',owner:'Camila Duarte',reply:'Descubra o grão antes de somar. Agregue os itens por chave do pedido e confira a contagem de pedidos distintos.',flag:false,time:'Ontem',own:false,helpful:4},
    {id:102,title:'Posso usar SUM(DISTINCT valor) para resolver?',body:'A consulta passou com valores diferentes. Quero testar dois pedidos de R$ 120.',author:'Você',group:'SQL A',lesson:'Junções que duplicam linhas',status:'Aberta',owner:'',reply:'',flag:false,time:'Hoje',own:true,helpful:0,courseId:'sql',lessonIndex:10},
    {id:103,title:'Qual a diferença entre chave primária e estrangeira?',body:'Preciso identificar a chave correta antes da junção.',author:'Rafael Nunes',group:'SQL A',lesson:'Tabelas, linhas e colunas',courseId:'sql',lessonIndex:0,status:'Resolvida',owner:'Camila Duarte',reply:'A chave primária identifica uma linha. A estrangeira referencia uma chave em outra tabela. Teste se a relação é um-para-muitos.',flag:false,time:'Há 2 dias',own:false,helpful:6},
    {id:104,title:'Como organizar uma primeira consulta de BI?',body:'Quero conhecer a granularidade dos dados antes do painel.',author:'Marcos Reis',group:'SQL B',lesson:'Tabelas, linhas e colunas',status:'Aberta',owner:'',reply:'',flag:false,time:'Hoje',own:false,helpful:0}
  ];
  const defaults = {
    joined:['sql','boas-vindas'], posts:[
      {id:1,author:'Camila Duarte',title:'Como conferir se um relatório está correto?',body:'Quando um indicador muda, compare as contagens antes e depois da junção. Compartilhe uma estratégia de validação e proponha um caso limite.',space:'sql',time:'Hoje',likes:8,liked:false,saved:false,comments:[{author:'Lia Martins',text:'Vou começar pela chave única de cada pedido.'}],flag:false,moderation:'Liberada'},
      {id:2,author:'Ana Castro',title:'Meu primeiro projeto de portfólio',body:'Comecei por um pequeno relatório de vendas fictícias. Gostaria de receber dicas de documentação e boas práticas.',space:'projetos',time:'Ontem',likes:5,liked:false,saved:false,comments:[],flag:false,moderation:'Liberada'},
      {id:3,author:'Equipe Forge Learn',title:'Apresente seu objetivo de aprendizagem',body:'Qual habilidade você quer desenvolver nesta semana? Compartilhe uma meta e ajude um colega a encontrar um próximo passo.',space:'boas-vindas',time:'Ontem',likes:12,liked:false,saved:false,comments:[],flag:false,moderation:'Liberada'}
    ],
    connections:['lia'], pending:[], blocked:[], messages:{lia:[{author:'Lia Martins',text:'Olá! Podemos comparar as consultas quando você quiser.',time:'Ontem'}]}, activeChat:'lia',
    events:initialEvents, notifications:[{id:1,text:'Lia convidou você para revisar uma consulta.',target:'connections',time:'Hoje',read:false},{id:2,text:'O plantão de SQL está aberto para inscrições.',target:'events',time:'Hoje',read:false}],
    challenges:[
      {id:'c1',title:'Receita confiável',desc:'Demonstre que dois pedidos de mesmo valor são duas vendas legítimas.',level:'Iniciante',reward:50,joined:false,done:false,answer:''},
      {id:'c2',title:'Dicionário da sua consulta',desc:'Explique o significado de uma chave, uma junção e uma agregação para um iniciante.',level:'Iniciante',reward:30,joined:false,done:false,answer:''},
      {id:'c3',title:'Painel que responde uma pergunta',desc:'Descreva o indicador, sua granularidade e um teste de consistência.',level:'Intermediário',reward:80,joined:false,done:false,answer:''}
    ],
    following:[], helpful:[], resourceSaved:[], shownRank:false, points:0, peer:false, peerFeedback:'', peerReviewed:false, chatMuted:[], search:'', feedMode:'Todos', activeSpace:'', questionFilter:'Todas', questionSearch:'', memberSearch:'', eventFilter:'Todos', selectedQuestion:null, composedLesson:'', memberProfile:'', resourceSearch:'',
    memberInterest:'Todos', memberAvailable:false, directoryVisible:true, dmEnabled:true, noticeFilter:'Caixa de entrada',
    chatReports:[], preferences:{Perguntas:true,Conexões:true,Eventos:true,Reconhecimento:true,Publicações:true,Mensagens:true,Resumo:true}, selectedEvent:'', selectedPost:null, resourceMode:'Todos', feedSort:'Recentes', pollAnswers:{}, pollTitle:'', pollChoices:''
  };
  const clone=value=>JSON.parse(JSON.stringify(value));
  function ensure(s=state) {
    s.community ||= clone(defaults);
    for (const [key,value] of Object.entries(defaults)) if (s.community[key]===undefined) s.community[key]=clone(value);
    if (!Array.isArray(s.questions)) s.questions=clone(initialQuestions);
    const c=s.community,p=s.student?.profile;
    if(!c.learningPreferencesSynced){
      c.preferences={...defaults.preferences,...c.preferences};
      if(p){c.directoryVisible=c.directoryVisible!==false&&p.publicProfile!==false;c.preferences.Perguntas=c.preferences.Perguntas!==false&&p.notifications!==false;c.preferences.Resumo=c.preferences.Resumo!==false&&p.digest!==false;}
      c.learningPreferencesSynced=true;
    }
    if(!c.directoryVisible)c.shownRank=false;
    if(p){p.publicProfile=c.directoryVisible;p.notifications=c.preferences.Perguntas;p.digest=c.preferences.Resumo;}
    const oldReports=c.chatReports;
    if(oldReports.some(item=>typeof item==='string')){
      const reports=oldReports.filter(item=>typeof item!=='string');
      for(const memberId of oldReports.filter(item=>typeof item==='string')){
        if(!reports.some(report=>report.memberId===memberId))reports.push(makeChatReport(c, memberId, Math.max(0,...reports.map(report=>Number(report.id)||0))+1));
      }
      c.chatReports=reports;
    }
    return c;
  }
  function makeChatReport(c,memberId,id) {
    const member=people.find(p=>p.id===memberId);
    return {id,memberId,title:'Conversa com '+(member?.name||memberId),body:(c.messages[memberId]||[]).slice(-10).map(m=>m.author+': '+m.text).join(' | '),moderation:'Em revisão',flag:true,moderationHistory:[]};
  }
  const chatReport=(c,id)=>c.chatReports.find(report=>report.memberId===id);
  const get = () => ensure();
  function lessonLink(q) {return window.studentActions?.resolveLesson?.(q.lesson,q.courseId,q.lessonIndex)||null;}
  const nextId = items => Math.max(0,...items.map(i=>Number(i.id)||0))+1;
  const nameOf = id => groups.find(g=>g.id===id)?.name || id;
  const same = (a,b)=>String(a||'').trim().normalize('NFC').toLocaleLowerCase('pt-BR')===String(b||'').trim().normalize('NFC').toLocaleLowerCase('pt-BR');
  const normalize = text=>String(text||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
  const contains = (text,query)=>normalize(text).includes(normalize(query));
  const safe = value=>esc(String(value??''));
  const inline = (name,arg='') => 'Community.'+name+'('+arg+')';
  const b = (title,name,arg='',cls='')=>act(title,inline(name,arg),cls);
  const num = id=>Number(id);
  const param = id=>JSON.stringify(String(id));
  const input = (id,label,value='',placeholder='')=>'<label class="field" for="'+id+'">'+label+'<input type="search" id="'+id+'" value="'+safe(value)+'" placeholder="'+safe(placeholder)+'"></label>';
  const field = (id,label,placeholder='',value='')=>'<label class="field" for="'+id+'">'+label+'<textarea id="'+id+'" rows="4" maxlength="1200" placeholder="'+safe(placeholder)+'">'+safe(value)+'</textarea></label>';
  const textfield = (id,label,value='',placeholder='')=>'<label class="field" for="'+id+'">'+label+'<input id="'+id+'" maxlength="140" value="'+safe(value)+'" placeholder="'+safe(placeholder)+'"></label>';
  const select = (id,label,options,value)=>'<label class="field" for="'+id+'">'+label+'<select id="'+id+'">'+options.map(o=>'<option value="'+safe(o.id??o)+'"'+(same(o.id??o,value)?' selected':'')+'>'+safe(o.name??o)+'</option>').join('')+'</select></label>';
  const tag = text=>'<span class="badge">'+safe(text)+'</span>';
  const card = (content,variant='')=>'<article class="card '+variant+'">'+content+'</article>';
  const cols = (...content)=>'<div class="grid cf-card-grid '+(content.length>2?'three':'two')+'">'+content.join('')+'</div>';
  const row = (...content)=>'<div class="row">'+content.join(' ')+'</div>';
  const empty = message=>card('<p class="muted" role="status">'+safe(message)+'</p>');
  const heading = (label,title,description) => '<section class="hero"><div><div class="eyebrow">'+safe(label)+'</div><h1>'+safe(title)+'</h1><p>'+safe(description)+'</p></div></section>';
  const avatar = p=>'<span aria-hidden="true" class="cf-avatar">'+safe(p.initials||p.author?.split(' ').slice(0,2).map(x=>x[0]).join('')||'FL')+'</span>';
  const byId = id => document.getElementById(id);
  const val = id => byId(id)?.value?.trim()||'';
  function finish(message='') {save();refresh();if(message) toast(message);}
  function form(content,submit) {return '<form class="stack" onsubmit="event.preventDefault();'+safe(submit)+'">'+content+'</form>';}
  function btnSubmit(label) {return '<button class="btn primary" type="submit">'+label+'</button>';}
  function blockedAuthor(c,author) {return c.blocked.includes(people.find(p=>p.name===author)?.id);}
  function canPost(c,space) {return c.joined.includes(space);}
  function canReadPost(c,p) {return p.moderation!=='Ocultada'&&!blockedAuthor(c,p.author)&&(p.space!=='sql'||c.joined.includes('sql'));}
  function visibleQuestions(s) {return (s.questions||[]).filter(q=>q.group==='SQL A'&&q.moderation!=='Ocultada'&&!blockedAuthor(ensure(s),q.author));}
  const categoryOf = target=>({questions:'Perguntas',connections:'Conexões',events:'Eventos',leaderboard:'Reconhecimento','community-feed':'Publicações',messages:'Mensagens'})[target]||'Publicações';
  const replyKey = q=>[q.replyVersion||0,q.respondedAt||q.repliedAt||'',q.reply||''].join('|');
  function note(s,text,target,questionId=null,version='') {
    const c=ensure(s);
    const category=categoryOf(target);
    if(c.preferences[category]===false) return;
    c.notifications.unshift({id:nextId(c.notifications),text,target,time:'Agora',read:false,archived:false,category,questionId,version});
  }
  function record(event,key,details={}) {if(typeof track==='function')track(event,{...details,key:String(key)});}
  function eventGroupId(e) {return e.studyGroupId??null;}
  function eventVisible(e,s=state) {const groupId=eventGroupId(e);return e.status!=='Cancelado'&&(groupId?Boolean(window.StudyGroups?.isJoined?.(groupId,s)):!e.group||['SQL A','Todos'].includes(e.group));}
  function challengeReward(id) {return window.Gamification?.challengeReward(id)??0;}
  function toggle(list,id) {const i=list.indexOf(id);if(i>=0){list.splice(i,1);return false;}list.push(id);return true;}
  function pollCard(p,c) {
    if(!p.poll) return '';
    const voted=c.pollAnswers[p.id], total=p.poll.reduce((n,option)=>n+(Number(option.votes)||0),0);
    return '<section class="cf-answer" aria-label="Enquete"><strong>Enquete</strong><p class="muted">'+total+' votos fictícios'+(voted!==undefined?' · sua resposta foi registrada':'')+'</p><div class="stack">'+p.poll.map((option,i)=>'<div>'+(canPost(c,p.space)?b(option.label,'votePoll',num(p.id)+','+i,voted===i?'primary':''):'<span>'+safe(option.label)+'</span>')+(voted!==undefined?'<progress aria-label="'+safe(option.label)+'" max="'+Math.max(1,total)+'" value="'+(Number(option.votes)||0)+'"></progress><small class="muted">'+(total?Math.round((Number(option.votes)||0)*100/total):0)+'%</small>':'')+'</div>').join('')+'</div>'+(canPost(c,p.space)?'<small class="muted">Selecione novamente a resposta para retirar o voto.</small>':b('Participar para votar','joinSpace',param(p.space),'primary'))+'</section>';
  }
  function postCard(p,c) {
    const comments=(p.comments||[]).filter(comment=>!blockedAuthor(c,comment.author)).map(comment=>'<div class="cf-comment"><strong>'+safe(comment.author)+'</strong><p>'+safe(comment.text)+'</p></div>').join('');
    const member=canPost(c,p.space);
    return card('<div class="row">'+avatar(p)+'<div><strong>'+safe(p.author)+'</strong><small class="muted">'+safe(nameOf(p.space))+' · '+safe(p.time)+'</small></div></div><h2>'+safe(p.title)+'</h2><p class="cf-wrap">'+safe(p.body)+'</p>'+
      pollCard(p,c)+row(member?b((p.liked?'Apoiado':'Útil')+' ('+(p.likes||0)+')','likePost',num(p.id)):'',b(p.saved?'Remover dos salvos':'Salvar','savePost',num(p.id)),b(p.flag?'Denúncia registrada':'Denunciar','flagPost',num(p.id)))+
      '<details '+(c.selectedPost===p.id?'open':'')+'><summary>'+((p.comments||[]).filter(comment=>!blockedAuthor(c,comment.author)).length)+' comentários'+(member?' · comentar':'')+'</summary><div class="stack">'+comments+(member?form(field('pc'+p.id,'Seu comentário','Compartilhe uma observação útil.')+btnSubmit('Comentar'),inline('commentPost',num(p.id))):b('Participar do espaço para comentar','joinSpace',param(p.space),'primary'))+'</div></details>');
  }
  function feed(s) {
    const c=ensure(s);
    const posts=c.posts.filter(p=>canReadPost(c,p)
      &&(!c.activeSpace||p.space===c.activeSpace)
      &&(c.feedMode!=='Meus espaços'||c.joined.includes(p.space))
      &&(c.feedMode!=='Salvos'||p.saved)
      &&contains([p.title,p.body,p.author,nameOf(p.space)].join(' '),c.search));
    if(c.feedSort==='Mais úteis') posts.sort((a,b)=>(b.likes||0)-(a.likes||0));
    const space=groups.find(g=>g.id===c.activeSpace), writable=space?canPost(c,space.id):c.joined.length>0;
    const availableGroups=groups.filter(g=>canPost(c,g.id));
    return heading('Comunidade',space?space.name:'Publicações da comunidade',space?space.description:'Compartilhe descobertas, perguntas e soluções com outros alunos.')+
      (space?card(row(tag(space.id==='sql'?'Turma · acesso demonstrativo':'Espaço aberto aos membros'),b('Todos os espaços','spaceOpen',param('')),space.id!=='sql'?b(writable?'Sair do espaço':'Participar deste espaço','joinSpace',param(space.id),writable?'':'primary'):'')):'')+
      '<div class="cf-community-grid"><section class="stack">'+(writable?card(form(select('ps','Espaço',availableGroups,c.activeSpace||availableGroups[0]?.id||'sql')+textfield('pt','Título','','Ex.: Conferindo a receita depois do JOIN')+field('pb','O que gostaria de compartilhar?','Use apenas dados fictícios ou públicos.')+'<details><summary>Adicionar enquete</summary><p class="muted">Uma opção por linha. Os participantes podem votar e rever seu voto.</p>'+field('po','Opções da enquete','Ex.: Agregação por chave\nSUM(DISTINCT valor)')+'</details><p class="muted">Público: membros da comunidade com acesso ao espaço escolhido. Revise seu texto antes de publicar.</p>'+btnSubmit('Publicar na comunidade'),inline('post'))):card('<p>Participe deste espaço para compartilhar uma publicação ou comentar.</p>'+go('spaces','Conhecer espaços','primary')))+
      card(form(input('fs','Buscar publicações',c.search,'Assunto, pessoa ou palavra')+select('fm','Mostrar',['Todos','Meus espaços','Salvos'],c.feedMode)+select('fo','Ordenar',['Recentes','Mais úteis'],c.feedSort)+select('fp','Espaço',[{id:'',name:'Todos os espaços'},...groups],c.activeSpace)+btnSubmit('Aplicar filtros'),inline('filterFeed')))+
      (posts.length?posts.map(p=>postCard(p,c)).join(''):empty('Nenhuma publicação corresponde aos filtros.'))+'</section><aside class="stack">'+card('<div class="eyebrow">APOIO ENTRE COLEGAS</div><h2>Estude em dupla</h2><p>Compare uma consulta, explique o raciocínio e receba uma sugestão de teste.</p>'+go('connections','Encontrar dupla','primary'))+
      card('<h2>Perguntas da turma</h2><p>'+visibleQuestions(s).filter(q=>q.status==='Aberta').length+' aguardando uma resposta.</p>'+go('questions','Ver perguntas'))+
      card('<h2>Próximo encontro</h2><p>'+safe(c.events.find(e=>eventVisible(e,s))?.title||'Nenhum evento publicado')+'</p>'+go('events','Ver agenda'))+
      card('<h2>Modo de convivência</h2><p class="muted">Respeite o ritmo dos colegas, preserve dados pessoais e denuncie conteúdo inadequado.</p>')+'</aside></div>';
  }
  function spaces(s) {
    const c=ensure(s);
    return heading('COMUNIDADE','Espaços','Encontre as conversas relacionadas à sua trilha, seus projetos e sua carreira.')+card('<div class="row between"><div><h3>Precisa de ajuda?</h3><p class="muted">Seu atendimento individual fica separado dos espaços públicos.</p></div>'+go('support-chat','Abrir suporte privado')+'</div>')+
      cols(...groups.map(g=>card(
        '<div class="cf-card-main"><div class="row"><span class="cf-feature-icon" aria-hidden="true">'+lineIcon(g.icon)+'</span><span class="eyebrow">'+safe(g.category)+'</span></div><h2>'+safe(g.name)+'</h2><p>'+safe(g.description)+'</p></div>'+
        '<div class="cf-card-meta">'+row(tag(g.id==='sql'?'Acesso por matrícula':'Espaço aberto'),tag(c.joined.includes(g.id)?'Participando':'Não inscrito'))+'<p class="muted">'+g.count+' participantes fictícios</p></div>'+
        '<div class="cf-card-footer">'+row(g.id==='sql'?b('Abrir turma','spaceOpen',param(g.id)):b(c.joined.includes(g.id)?'Sair do espaço':'Participar','joinSpace',param(g.id),c.joined.includes(g.id)?'':'primary'),g.id==='sql'?'':b('Abrir espaço','spaceOpen',param(g.id)))+'</div>','cf-uniform-card cf-space-card')));
  }
  function questionCard(q,c) {
    const following=c.following.includes(q.id), liked=c.helpful.includes(q.id);
    const expanded=c.selectedQuestion===q.id,link=lessonLink(q),available=link&&window.studentActions?.canOpenLesson?.(link.courseId,link.lessonIndex);
    const reply=q.reply?'<div class="cf-answer"><div class="eyebrow">RESPOSTA DA TUTORIA</div><strong>'+safe(q.owner||'Tutoria')+'</strong><p class="cf-wrap">'+safe(q.reply)+'</p>'+b((liked?'Marcada como útil':'Esta resposta ajudou')+' ('+(Number(q.helpful)||0)+')','helpfulQuestion',num(q.id))+'</div>':'';
    return card(row(tag(q.status),'<small class="muted">Turma '+safe(q.group)+' · '+safe(q.time)+'</small>')+
      '<h2>'+safe(q.title)+'</h2><p class="cf-wrap">'+safe(q.body)+'</p><p class="muted">'+safe(q.author)+' · Aula: '+safe(q.lesson||'Discussão geral')+'</p>'+
      (reply && (expanded||q.status!=='Aberta')?reply:'')+
      row(b(expanded?'Ocultar detalhes':'Abrir pergunta','selectQuestion',num(q.id)),b(following?'Deixar de acompanhar':'Acompanhar','followQuestion',num(q.id)),(available?b('Retornar à aula','returnLesson',num(q.id)):'<span class="muted">'+(link?'Aula em revisão':'Sem aula vinculada')+'</span>'))+
      (expanded?'<div class="stack">'+(q.replyHistory?.length?'<details><summary>Respostas anteriores ('+q.replyHistory.length+')</summary>'+q.replyHistory.map(previous=>'<div class="cf-answer"><strong>'+safe(previous.owner||'Tutoria')+'</strong><p>'+safe(previous.reply)+'</p></div>').join('')+'</details>':'')+(q.status==='Aberta'&&q.own?'<p class="muted">Sua pergunta aguarda resposta. Você pode testar a ideia com um colega enquanto isso.</p><p>Veja a <button class="btn" type="button" onclick="navigate(\'connections\')">revisão por pares</button>.</p>':'')+
      (q.own&&q.status==='Respondida'?b('Confirmar que resolveu','resolve',num(q.id),'primary'):'')+
      (q.own&&q.status!=='Aberta'?b('Reabrir dúvida','reopen',num(q.id)):'')+(q.peerReplies||[]).map(pr=>'<div class="cf-answer"><strong>'+safe(pr.author)+'</strong><p>'+safe(pr.text)+'</p></div>').join('')+(!q.own&&q.status!=='Resolvida'?form(field('qr'+q.id,'Contribua com a discussão','Explique uma estratégia e um teste de validação.')+btnSubmit('Responder à pergunta'),inline('peerReply',num(q.id))):'')+b(q.flag?'Denúncia registrada':'Denunciar conteúdo','flagQuestion',num(q.id))+'</div>':''));
  }
  function questions(s) {
    const c=ensure(s);
    const list=visibleQuestions(s).filter(q=>(c.questionFilter==='Todas'||c.questionFilter==='Minhas'&&q.own||c.questionFilter===q.status||c.questionFilter==='Acompanhadas'&&c.following.includes(q.id))&&contains([q.title,q.body,q.lesson,q.reply].join(' '),c.questionSearch));
    const featured=visibleQuestions(s).find(q=>q.status==='Respondida'&&q.own);
    const unanswered=visibleQuestions(s).filter(q=>q.status==='Aberta').length;
    return heading('APRENDIZAGEM COMUNITÁRIA','Perguntas e respostas','As dúvidas das aulas aparecem aqui e na fila de atendimento dos tutores.')+
      (featured?card('<div class="eyebrow">NOVA RESPOSTA</div><h2>'+safe(featured.title)+'</h2><p>'+safe(featured.reply)+'</p>'+b('Revisar e confirmar','openQuestion',num(featured.id),'primary')):'')+
      '<div class="cf-community-grid"><section class="stack">'+card(form(input('qs','Buscar uma resposta antes de perguntar',c.questionSearch,'Título, tema ou aula')+select('qf','Estado',['Todas','Minhas','Acompanhadas','Aberta','Respondida','Resolvida'],c.questionFilter)+btnSubmit('Buscar'),inline('filterQuestions')))+
      (list.length?list.map(q=>questionCard(q,c)).join(''):empty('Nenhuma pergunta encontrada. Tente outro termo ou registre uma dúvida.'))+'</section><aside class="stack">'+card('<h2>Faça uma pergunta</h2><p class="muted">Visível à turma SQL A e aos tutores. Não inclua dados pessoais ou confidenciais.</p>'+
      form(textfield('ql','Aula ou assunto',c.composedLesson||'Junções que duplicam linhas')+textfield('qt','Título','','Ex.: Por que a receita dobrou?')+field('qb','Descreva sua dúvida','Explique o que tentou e onde ficou a dúvida.')+btnSubmit('Enviar pergunta'),inline('createQuestion')))+
      card('<h2>Acompanhamento</h2><p>'+unanswered+' perguntas abertas da turma.</p><p>Uma resposta aguarda confirmação do autor. É possível reabrir uma dúvida quando a solução não resolve seu caso.</p>'+go('lesson','Voltar à prática'))+'</aside></div>';
  }
  function memberCard(p,c) {
    const joined=c.connections.includes(p.id), pending=c.pending.includes(p.id);
    return card(row(avatar(p),'<div><h2>'+safe(p.name)+'</h2><p class="muted">'+safe(p.role)+' · '+safe(p.group)+'</p></div>')+
      '<p>'+safe(p.bio)+'</p>'+row(...p.interests.map(tag))+'<p>'+safe(p.available?'Disponível para conversar':'Disponibilidade não informada')+'</p>'+
      row(b('Ver perfil','memberDetail',param(p.id)),joined?(c.dmEnabled?b('Mensagem','chatOpen',param(p.id),'primary'):tag('Mensagens desativadas')):b(pending?'Cancelar solicitação':'Conectar','connect',param(p.id),'primary'))+
      (c.memberProfile===p.id?'<div class="cf-answer"><strong>Interesses de aprendizagem</strong><p>'+safe(p.interests.join(', '))+'</p><p class="muted">Perfil visível nesta demonstração, sem telefone ou e-mail.</p>'+b('Bloquear perfil','block',param(p.id))+'</div>':''));
  }
  function members(s) {
    const c=ensure(s);
    const list=people.filter(p=>p.group==='SQL A'&&!c.blocked.includes(p.id)&&(!c.memberAvailable||p.available)&&(c.memberInterest==='Todos'||p.interests.includes(c.memberInterest))&&contains([p.name,p.role,p.interests.join(' '),p.bio].join(' '),c.memberSearch));
    return heading('COMUNIDADE','Pessoas da sua turma','Descubra colegas pelo que estão aprendendo e por seus objetivos profissionais.')+
      card(form(input('ms','Buscar por nome, competência ou interesse',c.memberSearch,'Ex.: SQL, carreira, Power BI')+select('mi','Interesse',['Todos',...new Set(people.flatMap(p=>p.interests))],c.memberInterest)+'<label class="field"><input type="checkbox" id="ma" '+(c.memberAvailable?'checked':'')+'> Disponíveis para conversar</label>'+btnSubmit('Buscar'),inline('memberFilter')))+
      card('<h2>Minha privacidade na comunidade</h2><p class="muted">Preferências demonstrativas. Elas são armazenadas apenas no navegador.</p>'+row(b(c.directoryVisible?'Ocultar meu perfil do diretório e ranking':'Tornar meu perfil visível','toggleDirectory'),b(c.dmEnabled?'Desativar mensagens diretas':'Ativar mensagens diretas','toggleDM'))+'<p class="muted">A visibilidade do conteúdo que você publicou segue o acesso ao espaço.</p>')+
      (list.length?cols(...list.map(p=>memberCard(p,c))):empty('Nenhum perfil corresponde à busca.'));
  }
  function connections(s) {
    const c=ensure(s), pair=people.find(p=>p.id==='lia'), available=!c.blocked.includes(pair.id);
    return heading('CONEXÕES','Prática em dupla','Converse, compartilhe uma tentativa e revise soluções de forma voluntária.')+
      cols(card('<div class="eyebrow">REVISÃO POR PARES</div><h2>Compare a lógica do JOIN</h2><p>Você escolhe participar. Se preferir estudar sozinho, o exemplo da aula continua disponível.</p>'+
      (!available?'<p class="muted">A dupla demonstrativa está bloqueada. Desbloqueie em Perfis bloqueados para retomar ou estude sozinho.</p>':c.peer?'<div class="cf-answer">'+row(avatar(pair),'<strong>'+safe(pair.name)+'</strong>')+'<p>Minha consulta soma pedidos por chave. Você consegue imaginar um caso que permita validar o resultado?</p>'+
      (c.peerReviewed?'<p><strong>Revisão registrada.</strong> '+safe(c.peerFeedback)+'</p>':form(field('pf','Seu feedback','Dê uma sugestão específica de teste.')+btnSubmit('Compartilhar revisão'),inline('peerReview')))+b('Sair da dupla','togglePeer')+'</div>':b('Quero revisar em dupla','togglePeer','','primary'))+
      row(go('lesson','Continuar sozinho'),go('questions','Ver perguntas'))),
      card('<h2>Conexões aceitas</h2><div class="stack">'+(c.connections.filter(id=>!c.blocked.includes(id)).map(id=>people.find(p=>p.id===id)).filter(Boolean).map(p=>row(avatar(p),'<strong>'+safe(p.name)+'</strong>',b('Conversar','chatOpen',param(p.id)),b('Remover conexão','removeConnection',param(p.id)))).join('')||'<p class="muted">Nenhuma conexão ainda.</p>')+'</div><h3>Solicitações enviadas</h3>'+
      (c.pending.map(id=>people.find(p=>p.id===id)).filter(Boolean).map(p=>row('<span>'+safe(p.name)+'</span>',b('Simular aceite do colega','accept',param(p.id)),b('Cancelar','connect',param(p.id)))).join('')||'<p class="muted">Nenhuma solicitação pendente.</p>')+go('members','Explorar membros')+
      '<h3>Perfis bloqueados</h3>'+(c.blocked.map(id=>people.find(p=>p.id===id)).filter(Boolean).map(p=>row('<span>'+safe(p.name)+'</span>',b('Desbloquear','unblock',param(p.id)))).join('')||'<p class="muted">Nenhum perfil bloqueado.</p>')));
  }
  function messages(s) {
    const c=ensure(s);
    if(!c.dmEnabled) return heading('Conexões','Mensagens desativadas','Você controla a participação em conversas privadas.')+card('<p>Ative mensagens diretas para conversar com conexões aceitas. O histórico continua local.</p>'+b('Ativar mensagens diretas','toggleDM','','primary'));
    const list=people.filter(p=>c.connections.includes(p.id)&&!c.blocked.includes(p.id));
    const person=list.find(p=>p.id===c.activeChat)||list[0];
    if(!person) return heading('CONEXÕES','Mensagens','Conversas individuais com conexões aceitas.')+empty('Conecte-se a um colega para começar uma conversa.')+go('members','Encontrar colegas','primary');
    c.activeChat=person.id;
    const report=chatReport(c,person.id),hidden=report?.moderation==='Ocultada';
    const history=hidden?[]:c.messages[person.id]||[];
    return heading('CONEXÕES','Mensagens','Troque mensagens com quem aceitou sua conexão. O histórico desta demonstração fica no navegador.')+
      '<div class="cf-community-grid"><section class="stack">'+card('<div class="row">'+avatar(person)+'<h2>'+safe(person.name)+'</h2></div>'+row(b(c.chatMuted.includes(person.id)?'Ativar avisos':'Silenciar','muteChat',param(person.id)),(hidden?'<span class="badge">Conversa ocultada</span>':report?.flag?'<span class="badge">Denúncia em revisão</span>':b('Denunciar conversa','reportChat',param(person.id))),b('Bloquear','block',param(person.id)))+
      '<div class="cf-thread" role="log" aria-label="Histórico da conversa">'+(history.map(m=>'<div class="cf-bubble '+(m.author==='Você'?'own':'')+'"><strong>'+safe(m.author)+'</strong><p>'+safe(m.text)+'</p><small class="muted">'+safe(m.time)+'</small></div>').join('')||(hidden?'<p class="muted">Histórico ocultado pela moderação na demonstração.</p>':'<p class="muted">Envie uma saudação para começar.</p>'))+'</div>'+
      (hidden?'<p>Envio indisponível enquanto a decisão estiver em vigor.</p>':!c.dmEnabled?'<p>Mensagens diretas desativadas nas suas preferências. '+go('members','Rever privacidade')+'</p>':form(field('dm','Sua mensagem','Escreva algo relacionado à aprendizagem.')+btnSubmit('Enviar mensagem'),inline('sendChat',param(person.id)))))+'</section><aside class="stack">'+card('<h2>Conversas</h2>'+list.map(p=>row(avatar(p),b(p.name,'chatOpen',param(p.id),p.id===person.id?'primary':''))).join(''))+'</aside></div>';
  }
  function eventDate(e){const date=new Date(e.day+'T12:00:00');return Number.isNaN(date.getTime())?safe(e.day):new Intl.DateTimeFormat('pt-BR',{day:'numeric',month:'long',weekday:'short'}).format(date);}
  function events(s) {
    const c=ensure(s), list=c.events.filter(e=>eventVisible(e)&&(c.eventFilter!=='Confirmados'||e.joined));
    return heading('ENCONTROS','Agenda da comunidade','Plantões, encontros de estudo e apresentações de projetos. Horários de Brasília.')+
      card(row(b('Todos os eventos','eventFilter',param('Todos'),c.eventFilter==='Todos'?'primary':''),b('Minhas inscrições','eventFilter',param('Confirmados'),c.eventFilter==='Confirmados'?'primary':'')))+
      (list.length?cols(...list.map(e=>card(
        '<div class="cf-card-main"><div class="eyebrow">'+safe(eventDate(e))+' · '+safe(e.hour)+'</div><h2>'+safe(e.title)+'</h2><p>'+safe(e.description)+'</p></div>'+
        '<div class="cf-card-meta"><p class="muted">'+safe(e.host)+' · '+safe(e.space)+'</p><progress aria-label="Vagas preenchidas" value="'+Math.max(0,Math.min(Number(e.capacity)||0,Number(e.attendees)||0))+'" max="'+Math.max(1,Number(e.capacity)||0)+'"></progress><p class="muted">'+safe(e.attendees)+' de '+safe(e.capacity)+' vagas preenchidas</p></div>'+
        (c.selectedEvent===String(e.id)?'<div class="cf-answer"><h3>Sobre este encontro</h3><p>'+safe(e.description)+'</p><p>Organizado por '+safe(e.host)+' · '+safe(e.day)+' às '+safe(e.hour)+' (Brasília).</p><p class="muted">Sala demonstrativa. Nenhuma transmissão, convite por e-mail ou videoconferência conectada.</p></div>':'')+
        '<div class="cf-card-footer">'+row(b(e.joined?'Cancelar inscrição':Number(e.attendees)>=Number(e.capacity)?'Ver disponibilidade':'Confirmar presença','rsvp',param(e.id),e.joined?'':'primary'),b(c.selectedEvent===String(e.id)?'Ocultar detalhes':'Detalhes do encontro','eventDetails',param(e.id)),e.joined?b('Baixar convite .ics','eventCalendar',param(e.id)):'')+'</div>','cf-uniform-card cf-event-card'))):empty('Não há eventos nesta seleção.'));
  }
  function challenges(s) {
    const c=ensure(s);
    return heading('PRÁTICA','Desafios da comunidade','Aplique suas habilidades e ajude os colegas a aprender com casos de negócio.')+
      cols(...c.challenges.map(ch=>card(
        '<div class="cf-card-main">'+row(tag(ch.level),tag(challengeReward(ch.id)+' pontos'))+'<h2>'+safe(ch.title)+'</h2><p>'+safe(ch.desc)+'</p>'+
        (ch.done?'<div class="cf-answer"><strong>Entrega concluída</strong><p>'+safe(ch.answer)+'</p></div>':ch.joined?form(field('ca'+ch.id,'Descreva sua resposta','Explique como conferiu o resultado.',ch.answer)+btnSubmit('Registrar entrega'),inline('challengeDone',param(ch.id))):'')+'</div>'+
        '<div class="cf-card-footer">'+(!ch.done&&!ch.joined?b('Participar do desafio','challengeJoin',param(ch.id),'primary'):'')+row(go('lesson','Praticar'),go('community-feed','Conversar com a turma'))+'</div>','cf-uniform-card cf-challenge-card')));
  }
  function leaderboard(s) {
    const c=ensure(s);
    return window.Gamification.renderRanking(people.filter(p=>p.group==='SQL A'),c);
  }
  function resources(s) {
    const c=ensure(s), list=assetList.filter(a=>(c.resourceMode!=='Favoritos'||c.resourceSaved.includes(a.id))&&contains([a.title,a.category,a.desc].join(' '),c.resourceSearch));
    return heading('REPERTÓRIO','Biblioteca de recursos','Guia, exemplos e templates para usar durante os estudos e no seu portfólio.')+
      card(form(input('rs','Buscar na biblioteca',c.resourceSearch,'Ex.: SQL, portfólio')+select('rm','Mostrar',['Todos','Favoritos'],c.resourceMode)+btnSubmit('Buscar'),inline('resourceFilter')))+
      (list.length?cols(...list.map(a=>card(row(tag(a.type),tag(a.category))+'<h2>'+safe(a.title)+'</h2><p>'+safe(a.desc)+'</p><details><summary>Ler recurso</summary><p class="cf-wrap">'+safe(a.text)+'</p></details>'+row(b(c.resourceSaved.includes(a.id)?'Remover favorito':'Favoritar','resourceSave',param(a.id)),b('Baixar texto','resourceDownload',param(a.id)))))):empty('Nenhum recurso encontrado.'));
  }
  function syncReplies(s) {
    const c=ensure(s);
    for (const q of visibleQuestions(s).filter(q=>q.own&&q.status==='Respondida')) {
      const version=replyKey(q);
      if(!c.notifications.some(n=>n.questionId===q.id&&n.target==='questions'&&(n.version===version||n.version===undefined))) note(s,'Sua dúvida recebeu uma resposta: '+q.title,'questions',q.id,version);
    }
  }
  function notifications(s) {
    const c=ensure(s);
    syncReplies(s);
    const live=c.notifications.filter(n=>!n.archived&&(!n.questionId||visibleQuestions(s).some(q=>q.id===n.questionId)));
    const list=c.notifications.filter(n=>(!n.questionId||visibleQuestions(s).some(q=>q.id===n.questionId))&&(c.noticeFilter==='Arquivadas'?n.archived:!n.archived&&(c.noticeFilter==='Caixa de entrada'||c.noticeFilter==='Não lidas'&&!n.read||c.noticeFilter===(n.category||categoryOf(n.target)))));
    return heading('ATIVIDADE','Notificações','Volte diretamente à pergunta, conversa ou encontro que precisa da sua atenção.')+
      card(row('<strong>'+live.filter(n=>!n.read).length+' não lidas</strong>',b('Marcar todas como lidas','allRead'))+
      form(select('nf','Mostrar',['Caixa de entrada','Não lidas','Perguntas','Conexões','Eventos','Reconhecimento','Publicações','Mensagens','Arquivadas'],c.noticeFilter)+btnSubmit('Filtrar'),inline('noticeFilter')))+
      card('<details '+(c.preferencesOpen?'open':'')+'><summary>Preferências de avisos</summary><p class="muted">Selecione as categorias de avisos locais que deseja receber. E-mail e push ainda dependem de integração.</p>'+
      form(Object.keys(c.preferences).map(key=>'<label class="field"><input type="checkbox" id="pref-'+safe(key)+'" '+(c.preferences[key]?'checked':'')+'> '+safe(key==='Resumo'?'Resumo de atividade (prévia nesta tela)':key)+'</label>').join('')+btnSubmit('Salvar preferências'),inline('savePreferences'))+'</details>'+
      (c.preferences.Resumo?'<details><summary>Prévia do resumo das suas comunidades</summary><ul><li>'+c.posts.filter(p=>c.joined.includes(p.space)&&canReadPost(c,p)).length+' publicações de espaços que você acompanha</li><li>'+visibleQuestions(s).filter(q=>q.own&&q.status==='Respondida').length+' respostas aguardando sua revisão</li><li>'+c.events.filter(e=>e.joined&&eventVisible(e,s)).length+' inscrições em encontros</li></ul></details>':''))+
      (list.length?list.map(n=>card(row(tag(n.archived?'Arquivada':n.read?'Lida':'Nova'),tag(n.category||categoryOf(n.target)),'<small class="muted">'+safe(n.time)+'</small>')+'<h2>'+safe(n.text)+'</h2>'+row(b('Abrir','openNotification',num(n.id)),n.read?'':b('Marcar como lida','readNotification',num(n.id)),b(n.archived?'Restaurar à caixa':'Arquivar','archiveNotification',num(n.id))))).join(''):empty('Nenhuma notificação corresponde aos filtros.'));
  }
  function findQuestion(id){return visibleQuestions(state).find(q=>q.id===id);}
  function findPost(id){const c=get();return c.posts.find(p=>p.id===id&&canReadPost(c,p));}
  function downloadText(name,text,type) {
    const url=URL.createObjectURL(new Blob([text],{type}));
    const link=document.createElement('a');
    link.href=url;link.download=name;document.body.appendChild(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),500);
  }
  const api = {
    init:ensure,
    setLearningPreferences(profile){
      const {publicProfile,notifications,digest}=profile;
      const c=get();
      c.directoryVisible=publicProfile;c.preferences.Perguntas=notifications;c.preferences.Resumo=digest;
      if(!c.directoryVisible)c.shownRank=false;
      ensure();
    },
    newQuestion(lesson){const c=get();c.composedLesson=lesson;const linked=window.studentActions?.resolveLesson?.(lesson,state.student?.course,state.student?.lesson);c.composedCourse=linked?.courseId;c.composedIndex=linked?.lessonIndex;c.questionFilter='Todas';c.questionSearch='';save();navigate('questions');},
    notify(text,target,questionId=null){
      const q=questionId!=null&&state.questions.find(item=>item.id===questionId);
      const version=q?replyKey(q):'';
      if(q&&get().notifications.some(n=>n.questionId===q.id&&n.target===target&&n.version===version))return;
      note(state,text,target,questionId,version);save();
    },
    unreadCount(){syncReplies(state);return get().notifications.filter(n=>!n.read&&!n.archived&&(!n.questionId||findQuestion(n.questionId))).length;},
    searchContent(query){
      if(!String(query||'').trim())return [];
      const c=get(), hits=[];
      const add=(title,detail,route,action,body='')=>{if(contains([title,detail,body].join(' '),query))hits.push({title,detail,route,action});};
      groups.filter(g=>g.id!=='sql'||canPost(c,g.id)).forEach(g=>add(g.name,'Espaço · '+g.category,'spaces',inline('spaceOpen',param(g.id)),g.description));
      c.posts.filter(p=>canReadPost(c,p)).forEach(p=>add(p.title,'Publicação · '+nameOf(p.space),'community-feed',inline('openPost',num(p.id)),p.body));
      visibleQuestions(state).forEach(q=>add(q.title,'Dúvida · '+q.lesson,'questions',inline('openQuestion',num(q.id)),[q.body,q.reply].join(' ')));
      people.filter(p=>p.group==='SQL A'&&!c.blocked.includes(p.id)).forEach(p=>add(p.name,'Perfil · '+p.role,'members',inline('openMember',param(p.id)),p.interests.join(' ')));
      c.events.filter(e=>eventVisible(e,state)).forEach(e=>add(e.title,'Evento · '+e.day,'events',inline('openEvent',param(e.id)),e.description));
      assetList.forEach(a=>add(a.title,'Biblioteca · '+a.category,'resources',inline('openResource',param(a.id)),a.text));
      return hits;
    },
    openPost(id){const p=findPost(id);if(!p)return;const c=get();c.selectedPost=id;c.activeSpace=p.space;c.feedMode='Todos';c.search='';save();navigate('community-feed');},
    openMember(id){const c=get(),p=people.find(item=>item.id===id&&item.group==='SQL A'&&!c.blocked.includes(item.id));if(!p)return;c.memberProfile=id;c.memberSearch=p.name;c.memberInterest='Todos';c.memberAvailable=false;save();navigate('members');},
    openEvent(id){const c=get();if(!c.events.some(e=>String(e.id)===String(id)&&eventVisible(e)))return toast('Encontro indisponível.');c.selectedEvent=String(id);c.eventFilter='Todos';save();navigate('events');},
    openResource(id){const a=assetList.find(item=>item.id===id);if(!a)return;get().resourceSearch=a.title;get().resourceMode='Todos';save();navigate('resources');},
    post(){
      const c=get(),title=val('pt'),body=val('pb'),space=val('ps'),options=val('po').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
      if(!title||!body||!groups.some(g=>g.id===space)||!canPost(c,space)){toast('Preencha título, texto e um espaço do qual participa.');return;}
      if(options.length&&(options.length<2||options.length>5||new Set(options.map(normalize)).size!==options.length)){toast('A enquete precisa de 2 a 5 opções diferentes.');return;}
      if(c.posts.some(p=>same(p.title,title)&&same(p.body,body)&&p.space===space)){toast('Esta publicação já está registrada.');return;}
      c.posts.unshift({id:nextId(c.posts),author:'Você',title,body,space,time:'Agora',likes:0,liked:false,saved:false,comments:[],flag:false,moderation:'Liberada',...(options.length?{poll:options.map(label=>({label,votes:0}))}:{})});record('post_create',c.posts[0].id,{subject:title});
      c.activeSpace=space;c.search='';c.feedMode='Todos';c.feedSort='Recentes';finish('Publicação registrada na demonstração.');
    },
    votePoll(id,choice){
      const p=findPost(id),c=get();if(!p?.poll||!canPost(c,p.space)||!p.poll[choice])return;
      const old=c.pollAnswers[id];if(old===choice){delete c.pollAnswers[id];p.poll[choice].votes=Math.max(0,p.poll[choice].votes-1);finish('Voto removido.');return;}
      if(old!==undefined&&p.poll[old])p.poll[old].votes=Math.max(0,p.poll[old].votes-1);
      c.pollAnswers[id]=choice;p.poll[choice].votes=(p.poll[choice].votes||0)+1;record('poll_vote',id,{postId:id});finish('Voto registrado.');
    },
    shareProject(title,desc,id=null){const c=get();if(!title||!desc)return false;const existing=c.posts.find(p=>p.space==='projetos'&&p.author==='Você'&&((id!==null&&p.projectId===id)||same(p.title,title)&&same(p.body,desc)));if(!c.joined.includes('projetos'))c.joined.push('projetos');if(!existing)c.posts.unshift({id:nextId(c.posts),projectId:id,author:'Você',title,body:desc,space:'projetos',time:'Agora',likes:0,liked:false,saved:false,comments:[],flag:false,moderation:'Liberada'});c.activeSpace='projetos';c.selectedPost=existing?.id||c.posts[0].id;c.search='';c.feedMode='Todos';c.feedSort='Recentes';save();return true;},
    filterFeed(){const c=get();c.search=val('fs');c.feedMode=val('fm');c.feedSort=val('fo')||'Recentes';c.activeSpace=val('fp');finish();},
    likePost(id){const p=findPost(id);if(!p||!canPost(get(),p.space))return;p.liked=!p.liked;p.likes=Math.max(0,(p.likes||0)+(p.liked?1:-1));if(p.liked)record('post_like',id,{postId:id});finish();},
    savePost(id){const p=findPost(id);if(!p)return;p.saved=!p.saved;if(p.saved)record('post_save',id,{postId:id});finish(p.saved?'Publicação salva.':'Publicação removida dos salvos.');},
    flagPost(id){const p=findPost(id);if(!p||p.flag)return;p.flag=true;p.moderation='Em revisão';finish('Publicação encaminhada à moderação.');},
    commentPost(id){const p=findPost(id),text=val('pc'+id);if(!p||!text||!canPost(get(),p.space)){toast('Participe do espaço e escreva um comentário.');return;}p.comments||=[];if(p.comments.some(c=>c.author==='Você'&&same(c.text,text))){toast('Este comentário já está registrado.');return;}p.comments.push({author:'Você',text});record('post_comment',id+':comment-'+p.comments.length,{postId:id,subject:p.title});get().selectedPost=id;finish('Comentário registrado.');},
    joinSpace(id){const c=get();if(id==='sql'||!groups.some(g=>g.id===id)){toast('O acesso à turma acompanha a matrícula demonstrativa.');return;}const joined=toggle(c.joined,id);if(joined)record('space_join',id,{spaceId:id});finish(joined?'Você entrou no espaço.':'Você saiu do espaço.');},
    spaceOpen(id){const c=get();if(id&&groups.some(g=>g.id===id)&&(id!=='sql'||canPost(c,id)))record('space_open',id,{spaceId:id});c.activeSpace=id;c.feedMode='Todos';c.search='';save();navigate('community-feed');},
    filterQuestions(){const c=get();c.questionSearch=val('qs');c.questionFilter=val('qf');finish();},
    createQuestion(){const c=get();const lesson=val('ql'),title=val('qt'),body=val('qb');if(!lesson||!title||!body){toast('Preencha a aula, o título e a dúvida.');return;}const existing=state.questions.find(q=>q.group==='SQL A'&&same(q.lesson,lesson)&&same(q.title,title)&&q.moderation!=='Ocultada');if(existing){c.selectedQuestion=existing.id;c.questionSearch='';c.questionFilter='Todas';finish('Já existe uma pergunta com este título nesta aula. Acompanhe a discussão.');return;}const link=window.studentActions?.resolveLesson?.(lesson,c.composedCourse,c.composedIndex);const q={id:nextId(state.questions),title,body,author:'Você',group:'SQL A',lesson,status:'Aberta',owner:'',reply:'',flag:false,time:'Agora',own:true,helpful:0,...link};state.questions.unshift(q);if(typeof track==='function')track('question_create',{questionId:q.id,author:'Você',course:q.courseId,lesson:q.lesson,group:q.group});c.selectedQuestion=q.id;c.questionSearch='';c.questionFilter='Todas';c.composedLesson=lesson;c.composedCourse=link?.courseId;c.composedIndex=link?.lessonIndex;finish('Pergunta registrada e disponível à tutoria.');},
    returnLesson(id){const q=findQuestion(id);if(!q){toast('Pergunta indisponível.');return;}const link=lessonLink(q);if(!link){toast('Esta pergunta não tem uma aula vinculada.');return;}if(!window.studentActions?.canOpenLesson?.(link.courseId,link.lessonIndex))return toast('A aula vinculada está temporariamente indisponível.');if(q.reply||q.peerReplies?.length||q.replyHistory?.length)record('return_to_lesson',id,{questionId:id,author:'Você',lesson:q.lesson,course:link.courseId,group:q.group});window.studentActions.open(link.courseId,link.lessonIndex);},
    selectQuestion(id){const c=get();c.selectedQuestion=c.selectedQuestion===id?null:id;finish();},
    openQuestion(id){if(!findQuestion(id)){toast('Esta pergunta não está disponível para a sua turma.');return;}const c=get();c.selectedQuestion=id;c.questionFilter='Todas';c.questionSearch='';save();navigate('questions');},
    resolve(id){const q=findQuestion(id);if(!q?.own||q.status!=='Respondida')return;q.status='Resolvida';if(typeof track==='function')track('question_resolve',{questionId:q.id,author:'Você',lesson:q.lesson,group:q.group});finish('Dúvida resolvida. Retome sua prática para testar a solução.');},
    reopen(id){const q=findQuestion(id);if(!q?.own||q.status==='Aberta')return;if(q.reply){q.replyHistory||=[];q.replyHistory.push({owner:q.owner,reply:q.reply});}q.status='Aberta';q.owner='';q.reply='';q.replyVersion=(Number(q.replyVersion)||0)+1;if(typeof track==='function')track('question_reopen',{questionId:q.id,author:'Você'});finish('Pergunta reaberta para revisão da tutoria.');},
    followQuestion(id){const c=get();if(!findQuestion(id))return;const following=toggle(c.following,id);if(following)record('question_follow',id,{questionId:id});finish(following?'Você acompanha esta pergunta.':'Você deixou de acompanhar esta pergunta.');},
    helpfulQuestion(id){const c=get(),q=findQuestion(id);if(!q?.reply)return;const marked=toggle(c.helpful,id);q.helpful=Math.max(0,(Number(q.helpful)||0)+(marked?1:-1));if(marked)record('helpful_question',id,{questionId:id});finish(marked?'Resposta marcada como útil.':'Avaliação removida.');},
    peerReply(id){
      const q=findQuestion(id),text=val('qr'+id);
      if(!q||q.own||q.status==='Resolvida'||!text){toast('Escreva uma contribuição para uma pergunta ativa de um colega.');return;}
      q.peerReplies||=[];
      if(q.peerReplies.some(reply=>reply.author==='Você'&&same(reply.text,text))){toast('Esta contribuição já está registrada.');return;}
      q.peerReplies.push({author:'Você',text,time:'Agora'});
      record('peer_reply',id,{questionId:id,author:'Você',recipient:q.author,subject:q.title});
      finish('Resposta registrada para o colega. A confirmação da dúvida continua disponível ao autor.');
    },
    flagQuestion(id){const q=findQuestion(id);if(!q||q.flag)return;q.flag=true;q.moderation='Em revisão';finish('Pergunta encaminhada à moderação.');},
    memberFilter(){const c=get();c.memberSearch=val('ms');c.memberInterest=val('mi')||'Todos';c.memberAvailable=Boolean(byId('ma')?.checked);finish();},
    toggleDirectory(){const c=get();c.directoryVisible=!c.directoryVisible;if(!c.directoryVisible)c.shownRank=false;finish('Preferência de visibilidade salva.');},
    toggleDM(){const c=get();c.dmEnabled=!c.dmEnabled;finish(c.dmEnabled?'Mensagens diretas ativadas.':'Mensagens diretas desativadas.');},
    memberDetail(id){const c=get();c.memberProfile=c.memberProfile===id?'':id;finish();},
    connect(id){const c=get();if(c.blocked.includes(id)||c.connections.includes(id)||!people.some(p=>p.id===id&&p.group==='SQL A'))return;const pending=toggle(c.pending,id);if(pending)record('connection_request',id,{memberId:id});finish(pending?'Solicitação registrada. Aguarde o aceite.':'Solicitação cancelada.');},
    accept(id){const c=get();if(!c.pending.includes(id)||c.blocked.includes(id))return;toggle(c.pending,id);if(!c.connections.includes(id))c.connections.push(id);record('connection_accept',id,{memberId:id});note(state,'Nova conexão aceita na simulação.','connections');finish('Aceite simulado.');},
    removeConnection(id){const c=get();if(c.connections.includes(id))toggle(c.connections,id);finish('Conexão removida.');},
    block(id){const c=get();if(!c.blocked.includes(id))c.blocked.push(id);if(c.connections.includes(id))toggle(c.connections,id);if(c.pending.includes(id))toggle(c.pending,id);if(id==='lia')c.peer=false;finish('Perfil bloqueado nesta demonstração.');},
    unblock(id){const c=get();if(c.blocked.includes(id))toggle(c.blocked,id);finish('Perfil desbloqueado.');},
    togglePeer(){const c=get();if(c.blocked.includes('lia')){toast('A dupla está bloqueada.');return;}c.peer=!c.peer;finish(c.peer?'Sua participação é voluntária.':'Você saiu da dupla.');},
    peerReview(){const c=get(),value=val('pf');if(!c.peer||c.blocked.includes('lia')||!value||c.peerReviewed){toast('Participe de uma dupla e registre um feedback específico.');return;}c.peerFeedback=value;c.peerReviewed=true;if(typeof track==='function')track('peer_review',{id:'sql-join-01',author:'Você',recipient:'Lia Martins'});note(state,'Sua revisão foi registrada. Confira a evolução.','leaderboard');finish('Revisão registrada.');},
    chatOpen(id){const c=get();if(!c.dmEnabled||c.blocked.includes(id)||!c.connections.includes(id)){toast('É necessário ativar mensagens e aceitar a conexão para conversar.');return;}c.activeChat=id;save();navigate('messages');},
    muteChat(id){const c=get();finish(toggle(c.chatMuted,id)?'Avisos silenciados.':'Avisos ativados.');},
    reportChat(id){const c=get();if(!c.connections.includes(id)||c.blocked.includes(id))return toast('Conversa indisponível.');const report=chatReport(c,id);if(report?.moderation==='Ocultada')return toast('Conversa já ocultada pela moderação.');if(report?.flag)return toast('Esta denúncia já está em revisão.');if(report){report.flag=true;report.moderation='Em revisão';report.body=makeChatReport(c,id,report.id).body;}else c.chatReports.push(makeChatReport(c,id,nextId(c.chatReports)));finish('Conversa sinalizada para moderação.');},
    sendChat(id){const c=get(),text=val('dm');if(chatReport(c,id)?.moderation==='Ocultada')return toast('Conversa ocultada pela moderação.');if(!c.dmEnabled||!text||!c.connections.includes(id)||c.blocked.includes(id)){toast('Ative mensagens e escreva para uma conexão aceita.');return;}c.messages[id]||=[];c.messages[id].push({author:'Você',text,time:'Agora'});record('peer_message',id+':message-'+c.messages[id].length,{memberId:id});finish('Mensagem registrada localmente.');},
    eventFilter(value){get().eventFilter=value;finish();},
    rsvp(id){const c=get(),e=c.events.find(e=>String(e.id)===String(id));if(!e||!eventVisible(e))return;if(e.studyGroupId)return window.StudyGroups.toggleMeeting(e.id);if(!e.joined&&Number(e.attendees)>=Number(e.capacity)){toast('Este encontro está lotado.');return;}e.joined=!e.joined;e.attendees=Math.max(0,(Number(e.attendees)||0)+(e.joined?1:-1));if(e.joined){record('event_rsvp',id,{eventId:id,subject:e.title});note(state,'Inscrição confirmada: '+e.title,'events');}finish(e.joined?'Presença confirmada.':'Inscrição cancelada.');},
    eventDetails(id){const c=get();const e=c.events.find(item=>String(item.id)===String(id)&&eventVisible(item));if(e){c.selectedEvent=c.selectedEvent===String(id)?'':String(id);finish();}},
    eventCalendar(id){
      const e=get().events.find(item=>String(item.id)===String(id)&&item.joined&&eventVisible(item));if(!e)return;
      const begin=new Date(e.day+'T'+e.hour+':00-03:00');if(!Number.isFinite(begin.getTime())){toast('A data deste encontro precisa ser atualizada.');return;}
      const format=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
      const escapeICS=v=>String(v||'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
      const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//LakeForge//Forge Learn Demo//PT-BR','BEGIN:VEVENT','UID:forge-learn-demo-'+String(id).replace(/[^a-zA-Z0-9-]/g,'')+'@example.invalid','DTSTAMP:'+format(new Date()),'DTSTART:'+format(begin),'DURATION:PT1H','SUMMARY:'+escapeICS(e.title)+' (Demonstração)','DESCRIPTION:'+escapeICS(e.description+' · Duração fictícia de 1 hora. Confirme a duração antes de usar em evento real.'),'END:VEVENT','END:VCALENDAR',''].join('\r\n');
      downloadText('forge-learn-evento.ics',data,'text/calendar;charset=utf-8');toast('Convite demonstrativo baixado.');
    },
    challengeJoin(id){const ch=get().challenges.find(x=>x.id===id);if(ch&&!ch.joined){ch.joined=true;record('challenge_join',id,{subject:ch.title});finish('Desafio adicionado às suas práticas.');}},
    challengeDone(id){const ch=get().challenges.find(x=>x.id===id),answer=val('ca'+id);if(!ch||!ch.joined||ch.done||!answer){toast('Escreva sua solução.');return;}ch.done=true;ch.answer=answer;record('challenge_submit',ch.id,{id:ch.id,subject:ch.title,author:'Você'});note(state,'Você concluiu o desafio '+ch.title+'.','leaderboard');finish('Desafio concluído.');},
    rankOpt(){const c=get();if(!c.directoryVisible){toast('Seu perfil está oculto do diretório.');return;}c.shownRank=!c.shownRank;finish(c.shownRank?'Perfil demonstrativo visível no ranking.':'Seu perfil foi ocultado do ranking.');},
    resourceFilter(){const c=get();c.resourceSearch=val('rs');c.resourceMode=val('rm')||'Todos';finish();},
    resourceSave(id){const c=get();if(!assetList.some(a=>a.id===id))return;const saved=toggle(c.resourceSaved,id);if(saved)record('resource_save',id,{resourceId:id});finish(saved?'Recurso salvo.':'Recurso removido.');},
    resourceDownload(id){const a=assetList.find(a=>a.id===id);if(!a)return;downloadText(a.id+'-forge-learn.txt',a.title+'\n\n'+a.text,'text/plain;charset=utf-8');record('community_resource_download',id,{resourceId:id,subject:a.title});toast('Recurso baixado.');},
    noticeFilter(){get().noticeFilter=val('nf')||'Caixa de entrada';finish();},
    savePreferences(){const c=get();for(const key of Object.keys(c.preferences))if(byId('pref-'+key))c.preferences[key]=Boolean(byId('pref-'+key).checked);c.preferencesOpen=true;finish('Preferências de avisos locais salvas.');},
    archiveNotification(id){const n=get().notifications.find(n=>n.id===id);if(n){n.archived=!n.archived;n.read=true;finish(n.archived?'Aviso arquivado.':'Aviso restaurado.');}},
    readNotification(id){const n=get().notifications.find(n=>n.id===id);if(n){n.read=true;finish();}},
    allRead(){get().notifications.forEach(n=>n.read=true);finish('Notificações marcadas como lidas.');},
    openNotification(id){const c=get(),n=c.notifications.find(n=>n.id===id);if(!n)return;if(n.questionId&&!findQuestion(n.questionId)){toast('A pergunta não está mais disponível.');return;}n.read=true;if(n.questionId){c.selectedQuestion=n.questionId;c.questionFilter='Todas';c.questionSearch='';}save();navigate(n.target);}
  };
  globalThis.Community=api;
  if (typeof document!=='undefined') {
    const style=document.createElement('style');
    style.textContent=`
      .cf-community-grid {display:grid;grid-template-columns:minmax(0,1.7fr) minmax(240px,1fr);gap:1rem;align-items:start}
      .cf-community-grid>* {min-width:0}
      .cf-community-grid .card {margin-bottom:0}
      .cf-avatar,.cf-feature-icon {display:inline-grid;place-items:center;flex:0 0 auto;width:44px;height:44px;border-radius:50%;font-weight:600;background:#E8833A;color:#0B1E2D;font-size:14px}
      .cf-feature-icon {border-radius:12px;width:52px;height:52px;background:var(--soft);color:var(--blue);border:1px solid var(--line)}
      .cf-feature-icon svg{display:block;width:27px;height:27px}
      .cf-community-grid small,.cf-community-grid .muted {display:block}
      .cf-wrap,.cf-answer,.cf-comment,.cf-bubble {overflow-wrap:anywhere;white-space:pre-wrap}
      .cf-answer,.cf-comment {padding:.8rem;border:1px solid currentColor;border-radius:10px;margin:.5rem 0}
      .cf-thread {display:grid;gap:.8rem;max-height:400px;overflow:auto;padding:.6rem 0}
      .cf-bubble {padding:.8rem;border:1px solid currentColor;border-radius:12px;max-width:88%;justify-self:start}
      .cf-bubble.own {justify-self:end;border-color:#E8833A}
      .cf-bubble p,.cf-comment p {margin:.35rem 0}
      .cf-community-grid summary {margin-top:.8rem;cursor:pointer}
      .cf-community-grid details[open] summary {margin-bottom:.8rem}
      .cf-community-grid input,.cf-community-grid select,.cf-community-grid textarea {max-width:100%;min-width:0}
      @media(max-width:850px){.cf-community-grid {grid-template-columns:1fr}}
    `;
    document.head.append(style);
  }
  register('community-feed','Comunidade',feed);
  register('spaces','Espaços',spaces);
  register('questions','Perguntas e respostas',questions);
  register('members','Membros',members);
  register('connections','Conexões e revisão em dupla',connections);
  register('messages','Mensagens',s=>card('<div class="row between"><div><h3>Suporte ao aluno</h3><p class="muted">Converse com a equipe em um histórico individual.</p></div>'+go('support-chat','Abrir suporte privado')+'</div>')+messages(s));
  register('events','Eventos e agenda',events);
  register('challenges','Desafios',challenges);
  register('leaderboard','Reconhecimento',leaderboard);
  register('resources','Biblioteca',resources);
  register('notifications','Notificações',notifications);
  if(typeof state!=='undefined') ensure(state);
})();
