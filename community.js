/* Comunidade Forge Learn — demonstração local com perfis e conteúdos fictícios. */
(() => {
  const groups = [
    {id:'sql', name:'SQL e análise de dados', category:'Turmas e trilhas', description:'Investigue indicadores, junções e consultas úteis.', icon:'SQL', count:24},
    {id:'python', name:'Python e automação', category:'Turmas e trilhas', description:'Compartilhe scripts e automatize tarefas de análise.', icon:'PY', count:17},
    {id:'bi', name:'BI e visualização', category:'Turmas e trilhas', description:'Construa dashboards que ajudam o negócio a decidir.', icon:'BI', count:21},
    {id:'carreira', name:'Carreira em dados', category:'Conexões e carreira', description:'Troque experiências sobre portfólio, entrevistas e evolução.', icon:'CA', count:48},
    {id:'projetos', name:'Projetos e portfólios', category:'Prática e colaboração', description:'Apresente seus projetos e peça uma avaliação estruturada.', icon:'PR', count:33},
    {id:'boas-vindas', name:'Boas-vindas', category:'Conexões e carreira', description:'Conheça a comunidade, seus colegas e os combinados de convivência.', icon:'BV', count:52}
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
    following:[], helpful:[], resourceSaved:[], shownRank:false, points:0, peer:false, peerFeedback:'', peerReviewed:false, chatMuted:[], search:'', feedMode:'Todos', activeSpace:'', questionFilter:'Todas', questionSearch:'', memberSearch:'', eventFilter:'Todos', selectedQuestion:null, composedLesson:'', memberProfile:'', resourceSearch:''
  };
  const clone=value=>JSON.parse(JSON.stringify(value));
  function ensure(s=state) {
    s.community ||= clone(defaults);
    for (const [key,value] of Object.entries(defaults)) if (s.community[key]===undefined) s.community[key]=clone(value);
    if (!Array.isArray(s.questions)) s.questions=clone(initialQuestions);
    return s.community;
  }
  const get = () => ensure();
  const nextId = items => Math.max(0,...items.map(i=>Number(i.id)||0))+1;
  const nameOf = id => groups.find(g=>g.id===id)?.name || id;
  const same = (a,b)=>String(a||'').trim().normalize('NFC').toLocaleLowerCase('pt-BR')===String(b||'').trim().normalize('NFC').toLocaleLowerCase('pt-BR');
  const contains = (text,query)=>String(text||'').toLocaleLowerCase('pt-BR').includes(String(query||'').toLocaleLowerCase('pt-BR'));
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
  const card = content=>'<article class="card">'+content+'</article>';
  const cols = (...content)=>'<div class="grid '+(content.length>2?'three':'two')+'">'+content.join('')+'</div>';
  const row = (...content)=>'<div class="row">'+content.join(' ')+'</div>';
  const empty = message=>card('<p class="muted" role="status">'+safe(message)+'</p>');
  const heading = (label,title,description) => '<section class="hero"><div><div class="eyebrow">'+safe(label)+'</div><h1>'+safe(title)+'</h1><p>'+safe(description)+'</p></div></section>';
  const avatar = p=>'<span aria-hidden="true" class="cf-avatar">'+safe(p.initials||p.author?.split(' ').slice(0,2).map(x=>x[0]).join('')||'FL')+'</span>';
  const byId = id => document.getElementById(id);
  const val = id => byId(id)?.value?.trim()||'';
  function finish(message='') {save();refresh();if(message) toast(message);}
  function form(content,submit) {return '<form class="stack" onsubmit="event.preventDefault();'+safe(submit)+'">'+content+'</form>';}
  function btnSubmit(label) {return '<button class="btn primary" type="submit">'+label+'</button>';}
  function visibleQuestions(s) {return (s.questions||[]).filter(q=>q.group==='SQL A'&&q.moderation!=='Ocultada'&&!ensure(s).blocked.includes(people.find(p=>p.name===q.author)?.id));}
  function note(s,text,target,questionId=null) {
    const c=ensure(s);
    c.notifications.unshift({id:nextId(c.notifications),text,target,time:'Agora',read:false,questionId});
  }
  function updatePoints(n) {get().points+=n;}
  function toggle(list,id) {const i=list.indexOf(id);if(i>=0){list.splice(i,1);return false;}list.push(id);return true;}
  function postCard(p,c) {
    const comments=(p.comments||[]).map(comment=>'<div class="cf-comment"><strong>'+safe(comment.author)+'</strong><p>'+safe(comment.text)+'</p></div>').join('');
    return card('<div class="row">'+avatar(p)+'<div><strong>'+safe(p.author)+'</strong><small class="muted">'+safe(nameOf(p.space))+' · '+safe(p.time)+'</small></div></div><h2>'+safe(p.title)+'</h2><p class="cf-wrap">'+safe(p.body)+'</p>'+
      row(b((p.liked?'Apoiado':'Útil')+' ('+(p.likes||0)+')','likePost',num(p.id)),b(p.saved?'Remover dos salvos':'Salvar','savePost',num(p.id)),b(p.flag?'Denúncia registrada':'Denunciar','flagPost',num(p.id)))+
      '<details><summary>'+((p.comments||[]).length)+' comentários · comentar</summary><div class="stack">'+comments+form(field('pc'+p.id,'Seu comentário','Compartilhe uma observação útil.')+btnSubmit('Comentar'),inline('commentPost',num(p.id)))+'</div></details>');
  }
  function feed(s) {
    const c=ensure(s);
    const posts=c.posts.filter(p=>p.moderation!=='Ocultada'&&!c.blocked.includes(people.find(person=>person.name===p.author)?.id)
      &&(!c.activeSpace||p.space===c.activeSpace)
      &&(c.feedMode!=='Meus espaços'||c.joined.includes(p.space))
      &&(c.feedMode!=='Salvos'||p.saved)
      &&contains([p.title,p.body,p.author,nameOf(p.space)].join(' '),c.search));
    return heading('COMUNIDADE','Aprenda com quem está construindo','Traga uma descoberta, uma pergunta ou uma solução. Encontre pessoas que querem avançar junto com você.')+
      '<div class="cf-community-grid"><section class="stack">'+card(form(select('ps','Espaço',groups,c.activeSpace||'sql')+textfield('pt','Título','','Ex.: Conferindo a receita depois do JOIN')+field('pb','O que gostaria de compartilhar?','Use apenas dados fictícios ou públicos.')+'<p class="muted">Visível aos participantes do espaço. Revise seu texto antes de publicar.</p>'+btnSubmit('Publicar na comunidade'),inline('post')))+
      card(form(input('fs','Buscar publicações',c.search,'Assunto, pessoa ou palavra')+select('fm','Mostrar',['Todos','Meus espaços','Salvos'],c.feedMode)+select('fp','Espaço',[{id:'',name:'Todos os espaços'},...groups],c.activeSpace)+btnSubmit('Aplicar filtros'),inline('filterFeed')))+
      (posts.length?posts.map(p=>postCard(p,c)).join(''):empty('Nenhuma publicação corresponde aos filtros.'))+'</section><aside class="stack">'+card('<div class="eyebrow">APOIO ENTRE COLEGAS</div><h2>Estude em dupla</h2><p>Compare uma consulta, explique o raciocínio e receba uma sugestão de teste.</p>'+go('connections','Encontrar dupla','primary'))+
      card('<h2>Perguntas da turma</h2><p>'+visibleQuestions(s).filter(q=>q.status==='Aberta').length+' aguardando uma resposta.</p>'+go('questions','Ver perguntas'))+
      card('<h2>Próximo encontro</h2><p>'+safe(c.events[0]?.title||'Nenhum evento publicado')+'</p>'+go('events','Ver agenda'))+
      card('<h2>Modo de convivência</h2><p class="muted">Respeite o ritmo dos colegas, preserve dados pessoais e denuncie conteúdo inadequado.</p>')+'</aside></div>';
  }
  function spaces(s) {
    const c=ensure(s);
    return heading('COMUNIDADE','Espaços','Encontre as conversas relacionadas à sua trilha, seus projetos e sua carreira.')+
      cols(...groups.map(g=>card('<div class="row"><span class="cf-feature-icon">'+safe(g.icon)+'</span><span class="eyebrow">'+safe(g.category)+'</span></div><h2>'+safe(g.name)+'</h2><p>'+safe(g.description)+'</p><p class="muted">'+g.count+' participantes fictícios</p>'+row(b(c.joined.includes(g.id)?'Sair do espaço':'Participar','joinSpace',param(g.id),c.joined.includes(g.id)?'':'primary'),b('Abrir espaço','spaceOpen',param(g.id))))));
  }
  function questionCard(q,c) {
    const following=c.following.includes(q.id), liked=c.helpful.includes(q.id);
    const expanded=c.selectedQuestion===q.id;
    const reply=q.reply?'<div class="cf-answer"><div class="eyebrow">RESPOSTA DA TUTORIA</div><strong>'+safe(q.owner||'Tutoria')+'</strong><p class="cf-wrap">'+safe(q.reply)+'</p>'+b((liked?'Marcada como útil':'Esta resposta ajudou')+' ('+(Number(q.helpful)||0)+')','helpfulQuestion',num(q.id))+'</div>':'';
    return card(row(tag(q.status),'<small class="muted">Turma '+safe(q.group)+' · '+safe(q.time)+'</small>')+
      '<h2>'+safe(q.title)+'</h2><p class="cf-wrap">'+safe(q.body)+'</p><p class="muted">'+safe(q.author)+' · Aula: '+safe(q.lesson||'Discussão geral')+'</p>'+
      (reply && (expanded||q.status!=='Aberta')?reply:'')+
      row(b(expanded?'Ocultar detalhes':'Abrir pergunta','selectQuestion',num(q.id)),b(following?'Deixar de acompanhar':'Acompanhar','followQuestion',num(q.id)),b('Retornar à aula','returnLesson',num(q.id)))+
      (expanded?'<div class="stack">'+(q.status==='Aberta'&&q.own?'<p class="muted">Sua pergunta aguarda resposta. Você pode testar a ideia com um colega enquanto isso.</p><p>Veja a <button class="btn" type="button" onclick="navigate(\'connections\')">revisão por pares</button>.</p>':'')+
      (q.own&&q.status==='Respondida'?b('Confirmar que resolveu','resolve',num(q.id),'primary'):'')+
      (q.own&&q.status!=='Aberta'?b('Reabrir dúvida','reopen',num(q.id)):'')+b(q.flag?'Denúncia registrada':'Denunciar conteúdo','flagQuestion',num(q.id))+'</div>':''));
  }
  function questions(s) {
    const c=ensure(s);
    const list=visibleQuestions(s).filter(q=>(c.questionFilter==='Todas'||c.questionFilter==='Minhas'&&q.own||c.questionFilter===q.status||c.questionFilter==='Acompanhadas'&&c.following.includes(q.id))&&contains([q.title,q.body,q.lesson,q.reply].join(' '),c.questionSearch));
    const featured=visibleQuestions(s).find(q=>q.status==='Respondida'&&q.own);
    const unanswered=visibleQuestions(s).filter(q=>q.status==='Aberta').length;
    return heading('APRENDIZAGEM COMUNITÁRIA','Perguntas e respostas','Um único registro liga a dúvida da aula à comunidade e à fila da tutoria.')+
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
      row(b('Ver perfil','memberDetail',param(p.id)),joined?b('Mensagem','chatOpen',param(p.id),'primary'):b(pending?'Cancelar solicitação':'Conectar','connect',param(p.id),'primary'))+
      (c.memberProfile===p.id?'<div class="cf-answer"><strong>Interesses de aprendizagem</strong><p>'+safe(p.interests.join(', '))+'</p><p class="muted">Perfil visível nesta demonstração, sem telefone ou e-mail.</p>'+b('Bloquear perfil','block',param(p.id))+'</div>':''));
  }
  function members(s) {
    const c=ensure(s);
    const list=people.filter(p=>p.group==='SQL A'&&!c.blocked.includes(p.id)&&contains([p.name,p.role,p.interests.join(' '),p.bio].join(' '),c.memberSearch));
    return heading('COMUNIDADE','Pessoas da sua turma','Descubra colegas pelo que estão aprendendo e por seus objetivos profissionais.')+
      card(form(input('ms','Buscar por nome, competência ou interesse',c.memberSearch,'Ex.: SQL, carreira, Power BI')+btnSubmit('Buscar'),inline('memberFilter')))+
      (list.length?cols(...list.map(p=>memberCard(p,c))):empty('Nenhum perfil corresponde à busca.'));
  }
  function connections(s) {
    const c=ensure(s), pair=people.find(p=>p.id==='lia');
    return heading('CONEXÕES','Prática em dupla','Converse, compartilhe uma tentativa e revise soluções de forma voluntária.')+
      cols(card('<div class="eyebrow">REVISÃO POR PARES</div><h2>Compare a lógica do JOIN</h2><p>Você escolhe participar. Se preferir estudar sozinho, o exemplo da aula continua disponível.</p>'+
      (c.peer?'<div class="cf-answer">'+row(avatar(pair),'<strong>'+safe(pair.name)+'</strong>')+'<p>Minha consulta soma pedidos por chave. Você consegue imaginar um caso que permita validar o resultado?</p>'+
      (c.peerReviewed?'<p><strong>Revisão registrada.</strong> '+safe(c.peerFeedback)+'</p>':form(field('pf','Seu feedback','Dê uma sugestão específica de teste.')+btnSubmit('Compartilhar revisão'),inline('peerReview')))+b('Sair da dupla','togglePeer')+'</div>':b('Quero revisar em dupla','togglePeer','','primary'))+
      row(go('lesson','Continuar sozinho'),go('questions','Ver perguntas'))),
      card('<h2>Conexões aceitas</h2><div class="stack">'+(c.connections.filter(id=>!c.blocked.includes(id)).map(id=>people.find(p=>p.id===id)).filter(Boolean).map(p=>row(avatar(p),'<strong>'+safe(p.name)+'</strong>',b('Conversar','chatOpen',param(p.id)),b('Remover conexão','removeConnection',param(p.id)))).join('')||'<p class="muted">Nenhuma conexão ainda.</p>')+'</div><h3>Solicitações enviadas</h3>'+
      (c.pending.map(id=>people.find(p=>p.id===id)).filter(Boolean).map(p=>row('<span>'+safe(p.name)+'</span>',b('Simular aceite do colega','accept',param(p.id)),b('Cancelar','connect',param(p.id)))).join('')||'<p class="muted">Nenhuma solicitação pendente.</p>')+go('members','Explorar membros')+
      '<h3>Perfis bloqueados</h3>'+(c.blocked.map(id=>people.find(p=>p.id===id)).filter(Boolean).map(p=>row('<span>'+safe(p.name)+'</span>',b('Desbloquear','unblock',param(p.id)))).join('')||'<p class="muted">Nenhum perfil bloqueado.</p>')));
  }
  function messages(s) {
    const c=ensure(s);
    const list=people.filter(p=>c.connections.includes(p.id)&&!c.blocked.includes(p.id));
    const person=list.find(p=>p.id===c.activeChat)||list[0];
    if(!person) return heading('CONEXÕES','Mensagens','Conversas individuais com conexões aceitas.')+empty('Conecte-se a um colega para começar uma conversa.')+go('members','Encontrar colegas','primary');
    c.activeChat=person.id;
    const history=c.messages[person.id]||[];
    return heading('CONEXÕES','Mensagens','Troque mensagens com quem aceitou sua conexão. O histórico desta demonstração fica no navegador.')+
      '<div class="cf-community-grid"><section class="stack">'+card('<div class="row">'+avatar(person)+'<h2>'+safe(person.name)+'</h2></div>'+row(b(c.chatMuted.includes(person.id)?'Ativar avisos':'Silenciar','muteChat',param(person.id)),b('Denunciar conversa','reportChat',param(person.id)),b('Bloquear','block',param(person.id)))+
      '<div class="cf-thread" role="log" aria-label="Histórico da conversa">'+(history.map(m=>'<div class="cf-bubble '+(m.author==='Você'?'own':'')+'"><strong>'+safe(m.author)+'</strong><p>'+safe(m.text)+'</p><small class="muted">'+safe(m.time)+'</small></div>').join('')||'<p class="muted">Envie uma saudação para começar.</p>')+'</div>'+
      form(field('dm','Sua mensagem','Escreva algo relacionado à aprendizagem.')+btnSubmit('Enviar mensagem'),inline('sendChat',param(person.id))))+'</section><aside class="stack">'+card('<h2>Conversas</h2>'+list.map(p=>row(avatar(p),b(p.name,'chatOpen',param(p.id),p.id===person.id?'primary':''))).join(''))+'</aside></div>';
  }
  function eventDate(e){const date=new Date(e.day+'T12:00:00');return Number.isNaN(date.getTime())?safe(e.day):new Intl.DateTimeFormat('pt-BR',{day:'numeric',month:'long',weekday:'short'}).format(date);}
  function events(s) {
    const c=ensure(s), list=c.events.filter(e=>e.status!=='Cancelado'&&(c.eventFilter!=='Confirmados'||e.joined));
    return heading('ENCONTROS','Agenda da comunidade','Plantões, encontros de estudo e apresentações de projetos. Horários de Brasília.')+
      card(row(b('Todos os eventos','eventFilter',param('Todos'),c.eventFilter==='Todos'?'primary':''),b('Minhas inscrições','eventFilter',param('Confirmados'),c.eventFilter==='Confirmados'?'primary':'')))+
      (list.length?cols(...list.map(e=>card('<div class="eyebrow">'+safe(eventDate(e))+' · '+safe(e.hour)+'</div><h2>'+safe(e.title)+'</h2><p>'+safe(e.description)+'</p><p class="muted">'+safe(e.host)+' · '+safe(e.space)+'</p>'+
      '<progress aria-label="Vagas preenchidas" value="'+Math.max(0,Math.min(Number(e.capacity)||0,Number(e.attendees)||0))+'" max="'+Math.max(1,Number(e.capacity)||0)+'"></progress><p class="muted">'+safe(e.attendees)+' de '+safe(e.capacity)+' vagas preenchidas</p>'+
      row(b(e.joined?'Cancelar inscrição':'Confirmar presença','rsvp',param(e.id),e.joined?'':'primary'),e.joined?b('Detalhes do encontro','eventDetails',param(e.id)):'')))):empty('Não há eventos nesta seleção.'));
  }
  function challenges(s) {
    const c=ensure(s);
    return heading('PRÁTICA','Desafios da comunidade','Aplique suas habilidades e ajude os colegas a aprender com casos de negócio.')+
      cols(...c.challenges.map(ch=>card(row(tag(ch.level),tag(ch.reward+' pontos'))+'<h2>'+safe(ch.title)+'</h2><p>'+safe(ch.desc)+'</p>'+
      (ch.done?'<div class="cf-answer"><strong>Entrega concluída</strong><p>'+safe(ch.answer)+'</p></div>':ch.joined?form(field('ca'+ch.id,'Descreva sua resposta','Explique como conferiu o resultado.',ch.answer)+btnSubmit('Registrar entrega'),inline('challengeDone',param(ch.id))):b('Participar do desafio','challengeJoin',param(ch.id),'primary'))+
      row(go('lesson','Praticar'),go('community-feed','Conversar com a turma')))));
  }
  function leaderboard(s) {
    const c=ensure(s);
    return heading('RECONHECIMENTO','Evolução e contribuições','Pontos reconhecem práticas e revisões úteis. Participar é opcional.')+
      cols(card('<div class="eyebrow">SEUS PONTOS</div><div class="metric">'+safe(c.points)+'</div><p>Ganhos por entregas de desafios e revisão entre pares nesta demonstração.</p>'+go('challenges','Praticar um desafio','primary')),
      card('<h2>Visibilidade do perfil</h2><p>'+safe(c.shownRank?'Seu perfil fictício aparece no ranking.':'Você não está participando do ranking público.')+'</p>'+b(c.shownRank?'Ocultar meu perfil':'Exibir meu perfil no ranking','rankOpt')),
      card('<h2>Conquista da semana</h2><p>'+safe(c.peerReviewed?'Revisor em formação · uma avaliação compartilhada.':'Conquiste o reconhecimento de revisor ao ajudar um colega.')+'</p>'+go('connections','Revisar com um colega')))+
      card('<h2>Ranking demonstrativo</h2><div class="list">'+[{name:'Lia Martins',p:180},{name:'Rafael Nunes',p:150},{name:'Ana Castro',p:120},...(c.shownRank?[{name:'Você',p:c.points}]:[])].sort((a,b)=>b.p-a.p).map((p,i)=>row('<strong>'+(i+1)+'. '+safe(p.name)+'</strong>',tag(p.p+' pontos'))).join('')+'</div>');
  }
  function resources(s) {
    const c=ensure(s), list=assetList.filter(a=>contains([a.title,a.category,a.desc].join(' '),c.resourceSearch));
    return heading('REPERTÓRIO','Biblioteca de recursos','Guia, exemplos e templates para usar durante os estudos e no seu portfólio.')+
      card(form(input('rs','Buscar na biblioteca',c.resourceSearch,'Ex.: SQL, portfólio')+btnSubmit('Buscar'),inline('resourceFilter')))+
      (list.length?cols(...list.map(a=>card(row(tag(a.type),tag(a.category))+'<h2>'+safe(a.title)+'</h2><p>'+safe(a.desc)+'</p><details><summary>Ler recurso</summary><p class="cf-wrap">'+safe(a.text)+'</p></details>'+row(b(c.resourceSaved.includes(a.id)?'Remover favorito':'Favoritar','resourceSave',param(a.id)),b('Baixar texto','resourceDownload',param(a.id)))))):empty('Nenhum recurso encontrado.'));
  }
  function notifications(s) {
    const c=ensure(s);
    for (const q of visibleQuestions(s).filter(q=>q.own&&q.status==='Respondida')) {
      if(!c.notifications.some(n=>n.questionId===q.id&&n.target==='questions')) note(s,'Sua dúvida recebeu uma resposta: '+q.title,'questions',q.id);
    }
    return heading('ATIVIDADE','Notificações','Volte diretamente à pergunta, conversa ou encontro que precisa da sua atenção.')+
      card(row('<strong>'+c.notifications.filter(n=>!n.read).length+' não lidas</strong>',b('Marcar todas como lidas','allRead')))+
      (c.notifications.length?c.notifications.map(n=>card(row(tag(n.read?'Lida':'Nova'),'<small class="muted">'+safe(n.time)+'</small>')+'<h2>'+safe(n.text)+'</h2>'+row(b('Abrir','openNotification',num(n.id)),n.read?'':b('Marcar como lida','readNotification',num(n.id))))).join(''):empty('Nenhuma notificação no momento.'));
  }
  function findQuestion(id){return state.questions.find(q=>q.id===id&&q.group==='SQL A'&&q.moderation!=='Ocultada');}
  function findPost(id){return get().posts.find(p=>p.id===id&&p.moderation!=='Ocultada');}
  const api = {
    init:ensure, newQuestion(lesson){const c=get();c.composedLesson=lesson;c.composedCourse=state.student?.course;c.composedIndex=state.student?.lesson;c.questionFilter='Todas';c.questionSearch='';save();navigate('questions');},
    notify(text,target,questionId=null){note(state,text,target,questionId);save();},
    post(){const c=get(),title=val('pt'),body=val('pb'),space=val('ps');if(!title||!body||!groups.some(g=>g.id===space)){toast('Preencha título, texto e espaço.');return;}if(c.posts.some(p=>same(p.title,title)&&same(p.body,body)&&p.space===space)){toast('Esta publicação já está registrada.');return;}c.posts.unshift({id:nextId(c.posts),author:'Você',title,body,space,time:'Agora',likes:0,liked:false,saved:false,comments:[],flag:false,moderation:'Liberada'});c.activeSpace=space;c.search='';c.feedMode='Todos';finish('Publicação registrada na demonstração.');},
    shareProject(title,desc,id=null){const c=get();if(!title||!desc)return false;const existing=c.posts.find(p=>p.space==='projetos'&&p.author==='Você'&&((id!==null&&p.projectId===id)||same(p.title,title)&&same(p.body,desc)));if(existing)return true;c.posts.unshift({id:nextId(c.posts),projectId:id,author:'Você',title,body:desc,space:'projetos',time:'Agora',likes:0,liked:false,saved:false,comments:[],flag:false,moderation:'Liberada'});save();return true;},
    filterFeed(){const c=get();c.search=val('fs');c.feedMode=val('fm');c.activeSpace=val('fp');finish();},
    likePost(id){const p=findPost(id);if(!p)return;p.liked=!p.liked;p.likes=Math.max(0,(p.likes||0)+(p.liked?1:-1));finish();},
    savePost(id){const p=findPost(id);if(!p)return;p.saved=!p.saved;finish(p.saved?'Publicação salva.':'Publicação removida dos salvos.');},
    flagPost(id){const p=findPost(id);if(!p||p.flag)return;p.flag=true;p.moderation='Em revisão';finish('Publicação encaminhada à moderação.');},
    commentPost(id){const p=findPost(id),text=val('pc'+id);if(!p||!text){toast('Escreva um comentário.');return;}p.comments||=[];if(p.comments.some(c=>c.author==='Você'&&same(c.text,text))){toast('Este comentário já está registrado.');return;}p.comments.push({author:'Você',text});finish('Comentário registrado.');},
    joinSpace(id){const c=get();const joined=toggle(c.joined,id);finish(joined?'Você entrou no espaço.':'Você saiu do espaço.');},
    spaceOpen(id){const c=get();c.activeSpace=id;c.feedMode='Todos';c.search='';save();navigate('community-feed');},
    filterQuestions(){const c=get();c.questionSearch=val('qs');c.questionFilter=val('qf');finish();},
    createQuestion(){const c=get();const lesson=val('ql'),title=val('qt'),body=val('qb');if(!lesson||!title||!body){toast('Preencha a aula, o título e a dúvida.');return;}const existing=state.questions.find(q=>q.group==='SQL A'&&same(q.lesson,lesson)&&same(q.title,title)&&q.moderation!=='Ocultada');if(existing){c.selectedQuestion=existing.id;c.questionSearch='';c.questionFilter='Todas';finish('Já existe uma pergunta com este título nesta aula. Acompanhe a discussão.');return;}const q={id:nextId(state.questions),title,body,author:'Você',group:'SQL A',lesson,status:'Aberta',owner:'',reply:'',flag:false,time:'Agora',own:true,helpful:0,courseId:same(c.composedLesson,lesson)?c.composedCourse:undefined,lessonIndex:same(c.composedLesson,lesson)?c.composedIndex:undefined};state.questions.unshift(q);if(typeof track==='function')track('question_create',{questionId:q.id,author:'Você',course:q.courseId,lesson:q.lesson,group:q.group});c.selectedQuestion=q.id;c.questionSearch='';c.questionFilter='Todas';c.composedLesson=lesson;finish('Pergunta registrada e disponível à tutoria.');},
    returnLesson(id){const q=findQuestion(id);if(q&&typeof track==='function')track('return_to_lesson',{questionId:id,author:'Você',lesson:q.lesson,course:q.courseId||'sql',group:q.group});if(q&&q.courseId&&Number.isInteger(q.lessonIndex)&&globalThis.studentActions?.open)globalThis.studentActions.open(q.courseId,q.lessonIndex);else navigate('lesson');},
    selectQuestion(id){const c=get();c.selectedQuestion=c.selectedQuestion===id?null:id;finish();},
    openQuestion(id){const c=get();c.selectedQuestion=id;c.questionFilter='Todas';c.questionSearch='';save();navigate('questions');},
    resolve(id){const q=findQuestion(id);if(!q?.own||q.status!=='Respondida')return;q.status='Resolvida';if(typeof track==='function')track('question_resolve',{questionId:q.id,author:'Você',lesson:q.lesson,group:q.group});finish('Dúvida resolvida. Retome sua prática para testar a solução.');},
    reopen(id){const q=findQuestion(id);if(!q?.own||q.status==='Aberta')return;q.status='Aberta';q.owner='';if(typeof track==='function')track('question_reopen',{questionId:q.id,author:'Você'});finish('Pergunta reaberta para revisão da tutoria.');},
    followQuestion(id){const c=get();if(!findQuestion(id))return;const following=toggle(c.following,id);finish(following?'Você acompanha esta pergunta.':'Você deixou de acompanhar esta pergunta.');},
    helpfulQuestion(id){const c=get(),q=findQuestion(id);if(!q)return;const marked=toggle(c.helpful,id);q.helpful=Math.max(0,(Number(q.helpful)||0)+(marked?1:-1));finish(marked?'Resposta marcada como útil.':'Avaliação removida.');},
    flagQuestion(id){const q=findQuestion(id);if(!q||q.flag)return;q.flag=true;q.moderation='Em revisão';finish('Pergunta encaminhada à moderação.');},
    memberFilter(){get().memberSearch=val('ms');finish();},
    memberDetail(id){const c=get();c.memberProfile=c.memberProfile===id?'':id;finish();},
    connect(id){const c=get();if(c.blocked.includes(id)||c.connections.includes(id))return;const pending=toggle(c.pending,id);finish(pending?'Solicitação registrada. Aguarde o aceite.':'Solicitação cancelada.');},
    accept(id){const c=get();if(!c.pending.includes(id)||c.blocked.includes(id))return;toggle(c.pending,id);if(!c.connections.includes(id))c.connections.push(id);note(state,'Nova conexão aceita na simulação.','connections');finish('Aceite simulado.');},
    removeConnection(id){const c=get();if(c.connections.includes(id))toggle(c.connections,id);finish('Conexão removida.');},
    block(id){const c=get();if(!c.blocked.includes(id))c.blocked.push(id);if(c.connections.includes(id))toggle(c.connections,id);if(c.pending.includes(id))toggle(c.pending,id);finish('Perfil bloqueado nesta demonstração.');},
    unblock(id){const c=get();if(c.blocked.includes(id))toggle(c.blocked,id);finish('Perfil desbloqueado.');},
    togglePeer(){const c=get();c.peer=!c.peer;finish(c.peer?'Sua participação é voluntária.':'Você saiu da dupla.');},
    peerReview(){const c=get(),value=val('pf');if(!value||c.peerReviewed){toast('Registre um feedback específico.');return;}c.peerFeedback=value;c.peerReviewed=true;if(typeof track==='function')track('peer_review',{id:'sql-join-01',author:'Você',recipient:'Lia Martins'});updatePoints(25);note(state,'Sua revisão foi registrada. Confira a evolução.','leaderboard');finish('Revisão registrada. +25 pontos de contribuição.');},
    chatOpen(id){const c=get();if(c.blocked.includes(id)||!c.connections.includes(id)){toast('É necessário aceitar a conexão para conversar.');return;}c.activeChat=id;save();navigate('messages');},
    muteChat(id){const c=get();finish(toggle(c.chatMuted,id)?'Avisos silenciados.':'Avisos ativados.');},
    reportChat(id){const c=get();c.chatReports||=[];if(!c.chatReports.includes(id))c.chatReports.push(id);finish('Conversa sinalizada para moderação.');},
    sendChat(id){const c=get(),text=val('dm');if(!text||!c.connections.includes(id)||c.blocked.includes(id)){toast('Escreva uma mensagem para uma conexão aceita.');return;}c.messages[id]||=[];c.messages[id].push({author:'Você',text,time:'Agora'});finish('Mensagem registrada localmente.');},
    eventFilter(value){get().eventFilter=value;finish();},
    rsvp(id){const c=get(),e=c.events.find(e=>String(e.id)===String(id));if(!e)return;if(!e.joined&&Number(e.attendees)>=Number(e.capacity)){toast('Este encontro está lotado.');return;}e.joined=!e.joined;e.attendees=Math.max(0,(Number(e.attendees)||0)+(e.joined?1:-1));if(e.joined)note(state,'Inscrição confirmada: '+e.title,'events');finish(e.joined?'Presença confirmada.':'Inscrição cancelada.');},
    eventDetails(id){const e=get().events.find(e=>String(e.id)===String(id));if(e)toast(e.title+' · '+e.day+' às '+e.hour+' · evento fictício.');},
    challengeJoin(id){const ch=get().challenges.find(x=>x.id===id);if(ch){ch.joined=true;finish('Desafio adicionado às suas práticas.');}},
    challengeDone(id){const ch=get().challenges.find(x=>x.id===id),answer=val('ca'+id);if(!ch||ch.done||!answer){toast('Escreva sua solução.');return;}ch.done=true;ch.answer=answer;if(typeof track==='function')track('challenge_submit',{id:ch.id,author:'Você'});updatePoints(ch.reward);note(state,'Você concluiu o desafio '+ch.title+'.','leaderboard');finish('Desafio concluído. +'+ch.reward+' pontos.');},
    rankOpt(){const c=get();c.shownRank=!c.shownRank;finish(c.shownRank?'Perfil demonstrativo visível no ranking.':'Seu perfil foi ocultado do ranking.');},
    resourceFilter(){get().resourceSearch=val('rs');finish();},
    resourceSave(id){const c=get();finish(toggle(c.resourceSaved,id)?'Recurso salvo.':'Recurso removido.');},
    resourceDownload(id){const a=assetList.find(a=>a.id===id);if(!a)return;const url=URL.createObjectURL(new Blob([a.title+'\n\n'+a.text],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=a.id+'-forge-learn.txt';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),500);toast('Recurso baixado.');},
    readNotification(id){const n=get().notifications.find(n=>n.id===id);if(n){n.read=true;finish();}},
    allRead(){get().notifications.forEach(n=>n.read=true);finish('Notificações marcadas como lidas.');},
    openNotification(id){const c=get(),n=c.notifications.find(n=>n.id===id);if(!n)return;n.read=true;if(n.questionId){c.selectedQuestion=n.questionId;c.questionFilter='Todas';c.questionSearch='';}save();navigate(n.target);}
  };
  globalThis.Community=api;
  if (typeof document!=='undefined') {
    const style=document.createElement('style');
    style.textContent=`
      .cf-community-grid {display:grid;grid-template-columns:minmax(0,1.7fr) minmax(240px,1fr);gap:1rem;align-items:start}
      .cf-community-grid>* {min-width:0}
      .cf-community-grid .card {margin-bottom:0}
      .cf-avatar,.cf-feature-icon {display:inline-grid;place-items:center;flex:0 0 auto;width:44px;height:44px;border-radius:50%;font-weight:600;background:#E8833A;color:#0B1E2D;font-size:14px}
      .cf-feature-icon {border-radius:12px;width:52px;height:52px}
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
  register('messages','Mensagens',messages);
  register('events','Eventos e agenda',events);
  register('challenges','Desafios',challenges);
  register('leaderboard','Reconhecimento',leaderboard);
  register('resources','Biblioteca',resources);
  register('notifications','Notificações',notifications);
  if(typeof state!=='undefined') ensure(state);
})();
